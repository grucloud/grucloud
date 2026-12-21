import { all, assign, callProp, get, map, pick, pipe, tap } from "riocuru";
import path from "node:path";
import assert from "node:assert";
import { md5FileBase64 } from "@grucloud/core/utils/md5.js";

import * as GoogleTag from "../../GoogleTag.js";
import { compareGoogle } from "../../GoogleCommon.js";

import { GcpBucket } from "./GcpBucket.js";
import { GcpObject, isGcpObjectOurMinion } from "./GcpObject.js";

const GROUP = "storage";

export default () =>
  pipe(
    () => [
      {
        type: "Bucket",
        Client: GcpBucket,
        propertiesDefault: { storageClass: "STANDARD" },
        isOurMinion: GoogleTag.isOurMinion,
        filterLive: () =>
          pipe(
            pick(["name", "storageClass", "iamConfiguration", "iam"]),
            assign({ iam: pipe(get("iam"), pick(["bindings"])) })
          ),
        compare: compareGoogle({
          filterTarget: () =>
            pipe(
              () => ({
                location: pipe(
                  get("location"),
                  pipe(() => "toUpperCase", callProp)
                ),
              }),
              assign
            ),
        }),
      },
      {
        type: "BucketAccessControl",
        managedByOther: () => () => true,
        findName: () =>
          pipe(
            tap(({ bucket, entity }) => {
              assert(bucket);
            }),
            ({ bucket, entity }) => `${bucket}::${entity}`
          ),
      },
      {
        type: "DefaultObjectAccessControl",
        cannotBeDeleted: () => () => true,
        managedByOther: () => () => true,
        findId: () =>
          pipe(
            get("entity"),
            tap((name) => {
              assert(name);
            })
          ),
        findName: () =>
          pipe(
            get("entity"),
            tap((name) => {
              assert(name);
            })
          ),
      },
      {
        type: "ObjectAccessControl",
        managedByOther: () => () => true,
        pathLiveFromParent: ({ live }) =>
          pipe(
            tap((params) => {
              assert(live.bucket);
              assert(live.name);
            }),
            () => `b/${live.bucket}/o/${live.name}/acl`
          ),
        findName: () =>
          pipe(
            ({ bucket, object, entity }) => `${bucket}::${object}::${entity}`
          ),
      },
      {
        type: "Object",
        Client: GcpObject,
        filterLive: () =>
          pipe(() => ["name", "path", "contentType", "storageClass"], pick),
        compare: compareGoogle({
          filterTarget: ({ programOptions }) =>
            pipe((target) =>
              all({
                md5Hash: pipe(
                  tap(() => {
                    assert(programOptions.workingDirectory);
                    assert(target.source, "missing source");
                  }),
                  () =>
                    path.resolve(
                      programOptions.workingDirectory,
                      target.source
                    ),
                  md5FileBase64,
                  tap((targetHash) => {
                    assert(targetHash);
                  })
                ),
              })()
            ),
          filterLive: () => pipe(() => ["md5Hash"], pick),
        }),
        isOurMinion: isGcpObjectOurMinion,
      },
    ],
    map(assign({ group: () => GROUP }))
  )();
