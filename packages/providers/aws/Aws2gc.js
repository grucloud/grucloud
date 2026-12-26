import assert from "node:assert";
import {
  all,
  and,
  assign,
  callProp,
  eq,
  filter,
  filterOut,
  get,
  isEmpty,
  isObject,
  isString,
  map,
  not,
  omit,
  or,
  pipe,
  pluck,
  some,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
} from "riocuru";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";

import path from "node:path";
import Fs from "node:fs";
import fs from "node:fs/promises";

const ignoreResourceWithTags = [
  /*"aws:cloudformation", "aws-cdk"*/
];

const ignoredTags = [];

import { removeOurTags, omitIfEmpty } from "@grucloud/core/Common.js";

import {
  generatorMain,
  readModel,
  readMapping,
  createWritersSpec,
} from "@grucloud/core/generatorUtils.js";
import { configTpl } from "./configTpl.js";

const bucketFileNameFromLive = ({ live, commandOptions }) =>
  pipe(
    () => live,
    get("name"),
    tap((name) => {
      assert(name);
    }),
    (name) => `s3/${name}/`
  )();

const bucketFileNameFullFromLive = ({ live, commandOptions, programOptions }) =>
  path.resolve(
    programOptions.workingDirectory,
    bucketFileNameFromLive({ live, commandOptions })
  );

const objectFileNameFromLive = ({
  live: { Bucket, Key, ContentType },
  commandOptions,
}) =>
  pipe(
    tap((params) => {
      assert(Bucket);
      assert(Key);
    }),
    //() => `s3/${Bucket}/${Key}.${mime.extension(ContentType)}`,
    () => `s3/${Bucket}/${Key}`
  )();

const objectFileNameFullFromLive = ({ live, commandOptions, programOptions }) =>
  path.resolve(
    programOptions.workingDirectory,
    objectFileNameFromLive({ live, commandOptions })
  );

const pipeTo = (writer) => (stream) => pipeline(stream, writer);

const downloadAsset = ({ url, assetPath }) =>
  pipe(
    when(
      () => isString(url),
      pipe(
        () => path.resolve(assetPath),

        tap(
          pipe(
            path.dirname,
            tap((dir) => {
              assert(dir);
            }),
            (dir) => fs.mkdir(dir, { recursive: true })
          )
        ),
        Fs.createWriteStream,
        (writer) =>
          tryCatch(
            pipe(
              () => fetch(url),
              get("body"),
              Readable.fromWeb,
              pipeTo(writer)
            ),
            (error) =>
              pipe(
                () => error.message,
                Error,
                (err) => Promise.reject(err)
              )()
          )()
      )
    )
  )();

const downloadS3Objects = ({ lives, commandOptions, programOptions }) =>
  pipe(
    () => lives,
    filter(eq(get("groupType"), "S3::Object")),
    pluck("live"),

    filterOut(
      pipe(
        or(
          pipe(
            get("Bucket"),
            or(
              callProp("startsWith", "cdk-"),
              callProp("startsWith", "aws-sam")
            )
          ),
          pipe(get("Key"), or(callProp("startsWith", "AWSLogs")))
        )
      )
    ),
    map((live) =>
      pipe(
        () => ({ live, commandOptions, programOptions }),
        objectFileNameFullFromLive,
        tap((objectFileName) => {
          console.log(`Downloading ${live.signedUrl} to ${objectFileName}`);
        }),
        tap(
          pipe(
            (assetPath) => ({
              url: live.signedUrl,
              assetPath,
              commandOptions,
              programOptions,
            }),
            downloadAsset
          )
        ),
        tap((objectFileName) => {
          console.log(`${objectFileName} Downloaded`);
        })
      )()
    )
  )();

const createS3Buckets = ({ lives, commandOptions, programOptions }) =>
  pipe(
    () => lives,
    filter(eq(get("groupType"), "S3::Bucket")),
    map((live) =>
      pipe(
        tap(() => {
          assert(live);
        }),
        () => ({ live, commandOptions, programOptions }),
        bucketFileNameFullFromLive,
        tap((bucketFileName) => {
          assert(bucketFileName);
        }),
        (bucketFileName) => fs.mkdir(bucketFileName, { recursive: true })

        // (assetPath) =>
        //   downloadAsset({ url: live.signedUrl, assetPath, options }),
      )()
    )
  )();

const downloadAssets = ({ specs, commandOptions, programOptions }) =>
  pipe(
    tap((params) => {
      assert(specs);
    }),
    all({
      lives: readModel({
        writersSpec: createWritersSpec(specs),
        commandOptions,
        programOptions,
        filterModel: filterModel({ commandOptions }),
      }),
      mapping: readMapping({ commandOptions, programOptions }),
    }),

    ({ lives }) =>
      pipe(
        () => ({ lives, commandOptions, programOptions }),
        createS3Buckets,
        () => ({ lives, commandOptions, programOptions }),
        downloadS3Objects
      )()
  )();

const ignoreTags = (key) =>
  pipe(
    () => ignoredTags,
    some((ingnoredTag) => key.startsWith(ingnoredTag))
  )();

const removeTagsArray = ({ tagsKey, key }) =>
  pipe(
    tap((params) => {
      assert(tagsKey);
      assert(key);
    }),
    when(
      pipe(get(tagsKey), Array.isArray),
      assign({
        [tagsKey]: pipe(
          get(tagsKey),

          filterOut(
            or((tag) =>
              pipe(
                () => tag,

                get(key, tag.TagKey),

                switchCase(isEmpty, true, ignoreTags)
              )()
            )
          ),
          map(
            when(
              isObject,
              omit(["ResourceId", "ResourceType", "PropagateAtLaunch"])
            )
          )
        ),
      }),
      omitIfEmpty([tagsKey])
    )
  );

const filterModel = ({ commandOptions }) =>
  pipe(
    unless(
      () => commandOptions.download,
      filterOut(eq(get("groupType"), "S3::Object"))
    ),
    filterOut(
      pipe(
        get("live.Tags"),
        some(({ Key = "" } = {}) =>
          pipe(
            () => ignoreResourceWithTags,
            some((ignoreTag) => Key.startsWith(ignoreTag))
          )()
        )
      )
    ),
    map(
      assign({
        live: pipe(
          get("live"),
          removeOurTags,
          removeTagsArray({ tagsKey: "Tags", key: "Key" }),
          removeTagsArray({ tagsKey: "TagsList", key: "Key" }),
          removeTagsArray({ tagsKey: "tags", key: "key" })
        ),
      })
    )
  );

export const generateCode = ({
  providers,
  providerName,
  specs,
  providerConfig,
  commandOptions,
  programOptions,
}) =>
  tryCatch(
    pipe(
      tap(() => {
        assert(specs);
        assert(providers);
      }),
      all({
        providers: () => providers,
        name: "aws2gc",
        providerName,
        providerType: "aws",
        specs: () => specs,
        providerConfig: () => providerConfig,
        commandOptions,
        programOptions,
        configTpl: () => configTpl,
        filterModel: pipe(() => ({ commandOptions }), filterModel),
      }),
      generatorMain,

      tap.if(
        pipe(
          () => commandOptions,
          and(get("download"), not(get("skipAssets")))
        ),
        pipe(
          () => ({
            specs,
            commandOptions,
            programOptions,
          }),
          downloadAssets
        )
      )
    ),
    pipe(
      tap((error) => {
        console.error(error);
      }),
      (error) => Promise.reject(error)
    )
  )();
