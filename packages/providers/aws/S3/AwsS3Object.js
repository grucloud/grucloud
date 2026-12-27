import assert from "node:assert";
import fs from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

import {
  all,
  append,
  assign,
  callProp,
  defaultsDeep,
  get,
  includes,
  isEmpty,
  map,
  not,
  objOf,
  pick,
  pipe,
  switchCase,
  tap,
  tryCatch,
  unless,
  reject,
} from "riocuru";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "S3Object" });
import { compareAws } from "../AwsCommon.js";

import { retryCall } from "@grucloud/core/Retry.js";
import { findNamespaceInTags } from "../AwsCommon.js";

import { AwsClient } from "../AwsClient.js";

import { tos } from "@grucloud/core/tos.js";
import { md5FileBase64, md5FileHex } from "@grucloud/core/utils/md5.js";
import { convertError } from "@grucloud/core/Common.js";
import { createS3 } from "./AwsS3Common.js";

// Loaded on demand: the project may not have the client of S3.
const require = createRequire(import.meta.url);

const signUrl = (config) => (input) =>
  pipe("@aws-sdk/client-s3", require, ({ S3Client, GetObjectCommand }) =>
    getSignedUrl(new S3Client(config), new GetObjectCommand(input), {})
  );

const tagsSerialize = pipe(
  map(({ Key, Value }) => `${Key}=${Value}`),
  callProp("join", "&")
);

const buildTagsS3Object = ({
  config: {
    managedByKey,
    managedByValue,
    stageTagKey,
    createdByProviderKey,
    providerName,
    stage,
    projectName,
    projectNameKey,
    namespaceKey,
  },
  Tags = [],
  namespace = "",
}) =>
  pipe(
    () =>
      `${managedByKey}=${managedByValue}&${stageTagKey}=${stage}&${createdByProviderKey}=${providerName}&${namespaceKey}=${namespace}&${projectNameKey}=${projectName}`,
    unless(() => isEmpty(Tags), append(`&${tagsSerialize(Tags)}`))
  )();

export { buildTagsS3Object };

const s3ObjectS3 = ({ config }) => createS3()(config);

const s3ObjectClient = ({ spec, config, s3 }) =>
  AwsClient({ spec, config })(s3);

const s3ObjectClientConfig = ({ config }) => ({
  ...config,
  retryDelay: 2000,
  repeatCount: 5,
});

const s3ObjectFindName =
  () =>
  ({ Bucket, Key }) =>
    `${Bucket}/${Key}`;

const s3ObjectFindId = s3ObjectFindName;

const s3ObjectFindNamespace = findNamespaceInTags;

const s3ObjectGetBucket = ({ name, dependencies }) =>
  pipe(
    tap(() => {
      assert(name);
      assert(dependencies, "missing dependencies");
    }),
    () => dependencies(),
    get("bucket"),
    unless(
      Boolean,
      pipe(
        () => ({
          code: 422,
          message: `s3 object '${name}' is missing the bucket dependency'`,
        }),
        reject
      )
    )
  )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#listObjects-property
const s3ObjectGetList =
  ({ getByName }) =>
  ({ resources = [] } = {}) =>
    pipe(
      tap(() => {
        logger.info(`getList s3 #resources ${resources.length}`);
      }),
      () => resources,
      map(getByName)
    )();

const s3ObjectGetByKey =
  ({ s3, config }) =>
  ({ Key, Bucket }) =>
    pipe(
      tap(() => {
        logger.info(`getByKey ${JSON.stringify({ Key, Bucket })}`);
        assert(Key);
        assert(Bucket);
      }),
      () => ({ Key, Bucket }),
      tryCatch(
        pipe(
          all({
            ACL: pipe(s3().getObjectAcl, pick(["Grants", "Owner"])),
            signedUrl: tryCatch(signUrl(config), (error, bucket) =>
              pipe(
                // error happens when using AWS profile
                tap((params) => {
                  logger.error(
                    `getSignedUrl error for ${JSON.stringify(bucket)}`
                  );
                  logger.error(error);
                }),
                () => ({
                  error,
                })
              )()
            ),
            content: pipe(s3().headObject),
            Tags: pipe(
              //https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getObjectTagging-property
              s3().getObjectTagging,
              get("TagSet")
            ),
          }),
          ({ content, ...others }) => ({
            Bucket,
            Key,
            ...content,
            ...others,
          })
        ),
        (error) =>
          pipe(
            () => ["NoSuchBucket", "NoSuchKey", "NotFound"],
            switchCase(includes(error.name), null, () =>
              pipe(
                tap(() => {
                  logger.debug(
                    `getByKey error ${Bucket}/${Key}: ${tos(error)}`
                  );
                }),
                all({
                  Bucket,
                  Key,
                  error: pipe(() => ({ error }), convertError),
                })
              )()
            )
          )()
      )
    )();

const s3ObjectGetByName =
  ({ getByKey, config, getBucket }) =>
  ({ name, dependencies, properties }) =>
    pipe(
      tap(() => {
        assert(config);
        assert(dependencies);
        assert(properties);
        logger.info(`getByName ${name}`);
      }),
      all({
        Bucket: pipe(() => ({ dependencies, name }), getBucket, get("name")),
        Key: pipe(() => ({ config }), properties, get("Key")),
      }),
      getByKey
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#headObject-property
const s3ObjectHeadObject =
  ({ s3 }) =>
  ({ Bucket, Key }) =>
    pipe(
      tap(() => {
        assert(Bucket, "headObject Bucket");
        assert(Key, "headObject Key");
      }),
      () => ({ Bucket, Key }),
      tryCatch(switchCase(s3().headObject, true, false), () => false)
    )();

const s3ObjectIsUpById = ({ s3 }) =>
  pipe(s3ObjectHeadObject({ s3 }), not(isEmpty));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#putObject-property
const s3ObjectCreate =
  ({ getBucket, config, s3, clientConfig, isUpById }) =>
  ({
    name,
    namespace,
    payload: { source, ...otherProperties },
    dependencies,
    programOptions,
  }) =>
    pipe(
      tap(() => {
        logger.info(`create ${tos(name)}`);
        assert(name);
        assert(dependencies);
        assert(programOptions);
      }),
      () => ({ dependencies, name }),
      getBucket,
      (bucket) =>
        pipe(
          () => path.resolve(programOptions.workingDirectory, source),
          tap((fullPath) => {
            logger.debug(`create s3 object from file: '${fullPath}'`);
          }),
          all({
            Body: fs.readFile,
            ContentMD5: md5FileBase64,
          }),
          pipe(
            ({ Body, ContentMD5 }) => ({
              ...otherProperties,
              Body,
              ContentMD5,
              Metadata: {
                md5hash: ContentMD5,
              },
            }),
            (params) => ({
              name: `s3 putObject: ${name}`,
              fn: () => s3().putObject(params),
              config,
            }),
            retryCall,
            tap(
              pipe(
                () => ({
                  name: `s3 isUpById: ${bucket.name}/${name}`,
                  fn: pipe(
                    () => ({ Bucket: bucket.name, Key: name }),
                    isUpById
                  ),
                  config: clientConfig,
                }),
                retryCall
              )
            ),
            tap((result) => {
              logger.info(`created object: ${tos(result)}`);
            })
          )
        )()
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#deleteObject-property
const s3ObjectDestroy = ({ client, config }) =>
  client.destroy({
    pickId: pick(["Bucket", "Key"]),
    method: "deleteObject",
    ignoreErrorCodes: ["NoSuchBucket"],
    config,
  });

const s3ObjectConfigDefault = ({
  name,
  namespace,
  properties: { Tags, ...otherProps },
  dependencies: { bucket },
  config,
}) =>
  pipe(
    tap(() => {
      assert(bucket, `missing bucket dependency on S3Object '${name}'`);
      assert(
        otherProps.source,
        `missing source attribute on S3Object '${name}'`
      );
    }),
    () => otherProps,
    defaultsDeep({
      Bucket: pipe(bucket, get("config.Bucket")),
      Tagging: buildTagsS3Object({ config, namespace, Tags }),
    })
  )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html
export const AwsS3Object = ({ spec, config }) =>
  pipe(
    {
      spec,
      config,
      findName: s3ObjectFindName,
      findId: s3ObjectFindId,
      findNamespace: s3ObjectFindNamespace,
      getBucket: s3ObjectGetBucket,
      configDefault: s3ObjectConfigDefault,
    },
    assign({
      s3: s3ObjectS3,
      clientConfig: s3ObjectClientConfig,
    }),
    assign({
      client: s3ObjectClient,
      getByKey: s3ObjectGetByKey,
      headObject: s3ObjectHeadObject,
    }),
    assign({
      getByName: s3ObjectGetByName,
      isUpById: s3ObjectIsUpById,
      destroy: s3ObjectDestroy,
    }),
    assign({
      getList: s3ObjectGetList,
      create: s3ObjectCreate,
    }),
    all({
      spec: get("spec"),
      config: get("clientConfig"),
      findNamespace: get("findNamespace"),
      findId: get("findId"),
      getByName: get("getByName"),
      findName: get("findName"),
      create: get("create"),
      update: get("create"),
      destroy: get("destroy"),
      getList: get("getList"),
      configDefault: get("configDefault"),
    })
  );

export const compareS3Object = pipe(
  compareAws({ getTargetTags: () => [], getLiveTags: () => [] })({
    filterTarget: ({ programOptions }) =>
      pipe(
        tap(() => {
          assert(programOptions);
        }),
        (target) =>
          pipe(
            tap(() => {
              assert(programOptions.workingDirectory);
              assert(target.source, "missing source");
            }),
            () => path.resolve(programOptions.workingDirectory, target.source),
            md5FileHex,
            tap((targetHex) => {
              assert(targetHex);
            })
          )(),
        objOf("ETag")
      ),
    filterLive: () =>
      pipe(get("ETag"), callProp("replaceAll", '"', ""), objOf("ETag")),
  })
);
