import assert from "node:assert";
import {
  all,
  and,
  assign,
  defaultsDeep,
  eq,
  filter,
  filterOut,
  get,
  isDeepEqual,
  isEmpty,
  isIn,
  map,
  not,
  omit,
  or,
  pick,
  pipe,
  size,
  some,
  switchCase,
  tap,
  tryCatch,
  unionWith,
  unless,
  when,
} from "riocuru";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "S3Bucket" });
import { retryCall } from "@grucloud/core/Retry.js";
import { tos } from "@grucloud/core/tos.js";
import { mapPoolSize, omitIfEmpty } from "@grucloud/core/Common.js";
import { CheckAwsTags } from "../AwsTagCheck.js";
import {
  throwIfNotAwsError,
  buildTags,
  findNamespaceInTags,
  isAwsError,
} from "../AwsCommon.js";

import { createS3 } from "./AwsS3Common.js";

const rejectPrefixes = ["appstream", "aws-cloudtrail" /*"cf-template"*/];

const ignorePrefixes = ({ Name }) =>
  pipe(
    tap((params) => {
      assert(Name);
    }),
    () => rejectPrefixes,
    some((prefix) => Name.startsWith(prefix))
  )();

const managedByOther = () => ignorePrefixes;

const putBucketEncryption = ({
  endpoint,
  Bucket,
  ServerSideEncryptionConfiguration,
}) =>
  tap.if(
    get("ServerSideEncryptionConfiguration"),
    pipe(
      () => ({
        Bucket,
        ServerSideEncryptionConfiguration,
      }),
      endpoint().putBucketEncryption
    )
  );

const putBucketNotificationConfiguration = ({
  endpoint,
  Bucket,
  NotificationConfiguration,
}) =>
  tap.if(
    get("NotificationConfiguration"),
    pipe(
      () => ({
        Bucket,
        NotificationConfiguration,
      }),
      endpoint().putBucketNotificationConfiguration
    )
  );

const putBucketPolicy = ({ endpoint, Bucket, Policy }) =>
  tap.if(
    get("Policy"),
    pipe(
      all({ Policy: pipe(() => Policy, JSON.stringify) }),
      defaultsDeep({ Bucket }),
      endpoint().putBucketPolicy
    )
  );

const putBucketVersioning = ({ endpoint, Bucket, VersioningConfiguration }) =>
  tap.if(
    get("VersioningConfiguration"),
    pipe(
      () => ({
        Bucket,
        VersioningConfiguration,
      }),
      endpoint().putBucketVersioning
    )
  );

const putPublicAccessBlockConfiguration = ({
  endpoint,
  Bucket,
  PublicAccessBlockConfiguration = {
    BlockPublicAcls: true,
    BlockPublicPolicy: true,
    IgnorePublicAcls: true,
    RestrictPublicBuckets: true,
  },
}) =>
  pipe(
    () => ({
      Bucket,
      PublicAccessBlockConfiguration,
    }),
    endpoint().putPublicAccessBlock
  );

const getPublicAccessBlock = ({ endpoint }) =>
  tryCatch(
    pipe(
      endpoint().getPublicAccessBlock,
      get("PublicAccessBlockConfiguration"),
      when(isEmpty, () => undefined)
    ),
    (error) => undefined
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html
export const AwsS3Bucket = ({ spec, config }) => {
  const s3 = createS3()(config);

  const clientConfig = { ...config, retryDelay: 2000, repeatCount: 5 };

  const findName = () => get("Name");
  const findId = findName;
  const findNamespace = findNamespaceInTags;

  const getAccelerateConfiguration = ({}) =>
    tryCatch(
      pipe(
        s3().getBucketAccelerateConfiguration,
        when(isEmpty, () => undefined)
      ),
      (error) => Promise.reject(error)
    );
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketAcl-property
  const getACL = ({}) =>
    tryCatch(
      pipe(
        s3().getBucketAcl,
        get("Grants"),
        tap((params) => {
          assert(true);
        }),
        switchCase(
          some(
            and(
              eq(
                get("Grantee.URI"),
                "http://acs.amazonaws.com/groups/global/AllUsers"
              ),
              eq(get("Permission"), "READ")
            )
          ),
          "public-read",
          some(
            and(
              eq(
                get("Grantee.URI"),
                "http://acs.amazonaws.com/groups/global/AllUsers"
              ),
              eq(get("Permission"), "WRITE")
            )
          ),
          "public-write",
          undefined
        ),
        tap((params) => {
          assert(true);
        })
      ),
      (error) => Promise.reject(error)
    );
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketCors-property
  const getCORSConfiguration = ({}) =>
    tryCatch(
      pipe(s3().getBucketCors),
      throwIfNotAwsError("NoSuchCORSConfiguration")
    );
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketEncryption-property
  const getServerSideEncryptionConfiguration = ({}) =>
    tryCatch(
      pipe(
        s3().getBucketEncryption,
        get("ServerSideEncryptionConfiguration"),
        assign({
          Rules: pipe(
            get("Rules"),
            map(
              pipe(
                when(
                  eq(get("BucketKeyEnabled"), false),
                  omit(["BucketKeyEnabled"])
                )
              )
            )
          ),
        })
      ),
      throwIfNotAwsError("ServerSideEncryptionConfigurationNotFoundError")
    );
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketLifecycleConfiguration-property
  const getLifecycleConfiguration = ({}) =>
    tryCatch(
      pipe(
        s3().getBucketLifecycleConfiguration,
        when(isEmpty, () => undefined)
      ),
      throwIfNotAwsError("NoSuchLifecycleConfiguration")
    );
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketLocation-property
  const getLocationConstraint = ({}) =>
    tryCatch(pipe(s3().getBucketLocation, get("LocationConstraint")), (error) =>
      Promise.reject(error)
    );
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketLogging-property
  const getBucketLoggingStatus = ({}) =>
    tryCatch(
      pipe(
        s3().getBucketLogging,
        tap((params) => {
          assert(true);
        }),
        omitIfEmpty(["LoggingEnabled"]),
        when(isEmpty, () => undefined)
      ),
      (error) => Promise.reject(error)
    );
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketNotificationConfiguration-property
  const getNotificationConfiguration = ({}) =>
    tryCatch(
      pipe(
        s3().getBucketNotificationConfiguration,
        when(isEmpty, () => undefined)
      ),
      (error) => Promise.reject(error)
    );
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketPolicy-property
  const getPolicy = ({}) =>
    tryCatch(
      pipe(
        s3().getBucketPolicy,
        get("Policy"),
        tryCatch(JSON.parse, () => undefined)
      ),
      throwIfNotAwsError("NoSuchBucketPolicy")
    );
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketPolicyStatus-property
  const getPolicyStatus = ({}) =>
    tryCatch(
      pipe(s3().getBucketPolicyStatus, get("PolicyStatus")),
      throwIfNotAwsError("NoSuchBucketPolicy")
    );
  //https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketReplication-property
  const getReplicationConfiguration = ({}) =>
    tryCatch(
      pipe(s3().getBucketReplication, get("ReplicationConfiguration")),
      throwIfNotAwsError("ReplicationConfigurationNotFoundError")
    );
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketRequestPayment-property
  const getRequestPaymentConfiguration = ({}) =>
    tryCatch(
      pipe(
        s3().getBucketRequestPayment,
        when(eq(get("Payer"), "BucketOwner"), () => undefined)
      ),
      (err) => Promise.reject(err)
    );
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketVersioning-property
  const getVersioningConfiguration = ({ name }) =>
    tryCatch(
      pipe(
        tap((input) => {
          assert(name);
        }),
        s3().getBucketVersioning,
        omitIfEmpty(["MFADelete"]),
        when(isEmpty, () => undefined)
      ),
      (err) => Promise.reject(err)
    );
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketWebsite-property
  const getWebsiteConfiguration = ({}) =>
    tryCatch(
      pipe(
        s3().getBucketWebsite,
        when(isEmpty, () => undefined)
      ),
      throwIfNotAwsError("NoSuchWebsiteConfiguration")
    );

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketTagging-property
  const getBucketTagging = (params) =>
    tryCatch(
      pipe(
        tap((x) => {
          logger.debug(`getBucketTagging ${params.Bucket}`);
        }),
        () =>
          retryCall({
            name: `getBucketTagging ${params.Bucket}`,
            fn: pipe(
              () => params,
              s3().getBucketTagging,
              get("TagSet"),
              tap((TagSet) => {
                logger.debug(
                  `getBucketTagging ${params.Bucket} result: ${tos(TagSet)}`
                );
              })
            ),
            isExpectedException: isAwsError("NoSuchTagset"),
            shouldRetryOnException: ({ error, name }) =>
              pipe(
                () => error,
                or(
                  () => [503].includes(error.statusCode),
                  isAwsError("NoSuchBucket")
                )
              )(),
            config: { retryCount: 5, retryDelay: 1e3 },
          })
      ),
      throwIfNotAwsError("NoSuchTagSet")
    );

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#listBuckets-property
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#listObjects-property
  const getList = ({ deep = true }) =>
    pipe(
      tap(() => {
        logger.info(`getList s3Bucket deep:${deep}`);
      }),
      () => ({}),
      s3().listBuckets,
      get("Buckets", []),
      filterOut(ignorePrefixes),
      tap((Buckets) => {
        logger.info(`getList #s3Bucket ${size(Buckets)}`);
      }),
      map.pool(
        mapPoolSize,
        tryCatch(
          pipe(
            assign({
              Tags: ({ Name }) => getBucketTagging({ Bucket: Name })(),
            }),
            when(
              () => deep,
              (bucket) =>
                pipe(
                  { name: bucket.Name, getTags: false },
                  getByName,
                  (details) => ({ ...bucket, ...details })
                )
            )
          ),
          (error, bucket) => ({
            bucket,
            error,
          })
        )
      ),
      filter(pipe(get("error"), isEmpty))
    )();

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketPolicy-property
  const getByName = ({ name, deep = true, getTags = true }) =>
    pipe(
      tap(() => {
        logger.info(`getByName ${name}, deep: ${deep}`);
      }),
      switchCase(
        () => isUpById({ Bucket: name }),
        pipe(
          () => ({ Bucket: name }),
          (params) =>
            retryCall({
              name: `get s3 properties ${name}`,
              fn: pipe(
                () => params,
                all({
                  Name: () => name,
                  Arn: () => `arn:${config.partition}:s3:::${name}`,
                  ...(getTags && { Tags: getBucketTagging(params) }),
                  ...(deep && {
                    AccelerateConfiguration: getAccelerateConfiguration({
                      name,
                      params,
                    }),
                    ACL: getACL({ name }),
                    CORSConfiguration: getCORSConfiguration({ name }),
                    ServerSideEncryptionConfiguration:
                      getServerSideEncryptionConfiguration({ name }),
                    LocationConstraint: getLocationConstraint({ name }),
                    BucketLoggingStatus: getBucketLoggingStatus({
                      name,
                    }),
                    NotificationConfiguration: getNotificationConfiguration({
                      name,
                    }),
                    Policy: getPolicy({ name, params }),
                    PublicAccessBlockConfiguration: getPublicAccessBlock({
                      endpoint: s3,
                    }),
                    PolicyStatus: getPolicyStatus({ name, params }),
                    ReplicationConfiguration: getReplicationConfiguration({
                      name,
                    }),
                    RequestPaymentConfiguration: getRequestPaymentConfiguration(
                      {
                        name,
                      }
                    ),
                    VersioningConfiguration: getVersioningConfiguration({
                      name,
                    }),
                    LifecycleConfiguration: getLifecycleConfiguration({
                      name,
                    }),
                    WebsiteConfiguration: getWebsiteConfiguration({
                      name,
                    }),
                  }),
                })
              ),
              config: { retryCount: 5, retryDelay: config.retryDelay },
            })
        ),
        undefined
      ),
      tap((s3Bucket) => {
        //logger.debug(`getByName ${name}: ${tos(s3Bucket)}`);
      })
    )();

  const isUpById = ({ Bucket }) =>
    tryCatch(
      pipe(
        tap(() => {
          logger.debug(`headBucket: ${Bucket}`);
        }),
        () => s3().headBucket({ Bucket }),
        () => true
      ),
      switchCase(
        or(
          eq(get("statusCode"), 404),
          and(eq(get("statusCode"), 400), isAwsError("BadRequest")),
          isAwsError("NotFound")
        ),
        false,
        (error) => {
          logger.error(`headBucket ${Bucket}`);
          logger.error(error);
          return Promise.reject(error);
        }
      )
    )();

  const putTags = ({ Bucket, paramsTag }) =>
    retryCall({
      name: `tag ${Bucket}`,
      fn: pipe(
        // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#putBucketTagging-property
        () => s3().putBucketTagging(paramsTag),
        () => s3().getBucketTagging({ Bucket }),
        get("TagSet"),
        tap((TagSet) => {
          logger.debug(`putTags Bucket: ${Bucket}, TagSet: ${tos(TagSet)}`);
        }),
        (TagSet) =>
          CheckAwsTags({
            config,
            tags: TagSet,
            name: Bucket,
          })
      ),
      config: { retryCount: 5, retryDelay: config.retryDelay },
    });

  //TODO
  const updateProperties = ({
    Bucket,
    Policy,
    NotificationConfiguration,
    ServerSideEncryptionConfiguration,
    VersioningConfiguration,
    PublicAccessBlockConfiguration,
  }) =>
    pipe(
      tap((params) => {
        assert(Bucket);
      }),
      putBucketEncryption({
        endpoint: s3,
        Bucket,
        ServerSideEncryptionConfiguration,
      }),
      putBucketNotificationConfiguration({
        endpoint: s3,
        Bucket,
        NotificationConfiguration,
      }),
      putBucketPolicy({
        endpoint: s3,
        Bucket,
        Policy,
      }),
      putBucketVersioning({
        endpoint: s3,
        Bucket,
        VersioningConfiguration,
      }),
      putPublicAccessBlockConfiguration({
        endpoint: s3,
        Bucket,
        PublicAccessBlockConfiguration,
      })
    );

  const rejectNoAcl = ({ message }) =>
    pipe(
      tap(() => {
        logger.error(message);
      }),
      () => Promise.reject(Error(message))
    )();

  const createWithPayload =
    ({ Bucket, managementTags }) =>
    ({
      AccelerateConfiguration,
      ACL,
      AccessControlPolicy,
      GrantFullControl,
      GrantRead,
      GrantReadACP,
      GrantWrite,
      GrantWriteACP,
      AnalyticsConfiguration,
      CORSConfiguration,
      ServerSideEncryptionConfiguration,
      LifecycleConfiguration,
      BucketLoggingStatus,
      NotificationConfiguration,
      Policy,
      ReplicationConfiguration,
      RequestPaymentConfiguration,
      Tags = [],
      VersioningConfiguration,
      WebsiteConfiguration,
      PublicAccessBlockConfiguration = {
        BlockPublicAcls: true,
        BlockPublicPolicy: true,
        IgnorePublicAcls: true,
        RestrictPublicBuckets: true,
      },
      ...otherProperties
    }) =>
      pipe(
        () =>
          retryCall({
            name: `s3 createBucket: ${Bucket}`,
            fn: () => s3().createBucket(otherProperties),
            config: { retryCount: 600 },
          }),
        tap(({ Location }) => {
          logger.info(`create bucket result ${tos(Location)}`);
        }),
        tap(() =>
          retryCall({
            name: `s3 isUpById: ${Bucket}`,
            fn: () => isUpById({ Bucket }),
            config: { repeatCount: 6, retryCount: 10, retryDelay: 1e3 },
          })
        ),
        tap(
          tryCatch(
            pipe(
              () =>
                putTags({
                  Bucket,
                  paramsTag: {
                    Bucket,
                    Tagging: {
                      TagSet: unionWith((left, right) =>
                        isDeepEqual(left)(right)
                      )([Tags, managementTags]),
                    },
                  },
                }),
              () =>
                retryCall({
                  name: `s3 put: ${Bucket}`,
                  fn: pipe(
                    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#putBucketAccelerateConfiguration-property
                    tap.if(
                      () => AccelerateConfiguration,
                      () =>
                        s3().putBucketAccelerateConfiguration({
                          Bucket,
                          AccelerateConfiguration,
                        })
                    ),
                    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#putBucketAcl-property
                    tap.if(
                      pipe(
                        () => [
                          ACL,
                          AccessControlPolicy,
                          GrantFullControl,
                          GrantRead,
                          GrantReadACP,
                          GrantWrite,
                          GrantWriteACP,
                        ],
                        some(Boolean)
                      ),
                      () =>
                        retryCall({
                          name: `s3 getBucketAcl: ${Bucket}`,
                          isExpectedResult: () => true,
                          fn: pipe(
                            () =>
                              s3().putBucketAcl({
                                Bucket,
                                ACL,
                                AccessControlPolicy,
                                GrantFullControl,
                                GrantRead,
                                GrantReadACP,
                                GrantWrite,
                                GrantWriteACP,
                              }),
                            () => s3().getBucketAcl({ Bucket }),
                            get("Grants"),
                            tap((Grants) => {
                              logger.debug(
                                `getBucketAcl ${Bucket}, ACL: ${ACL}, ${tos({
                                  Grants,
                                })}`
                              );
                            }),
                            switchCase(
                              () => ACL === "log-delivery-write",
                              unless(eq(size, 3), () =>
                                rejectNoAcl({
                                  message: `no ACL yet for ${Bucket}`,
                                })
                              ),
                              () => ACL === "public-read",
                              // TODO retry on this error
                              unless(eq(size, 2), (Grants) =>
                                rejectNoAcl({
                                  message: `no ACL yet for ${Bucket}, ${tos({
                                    Grants,
                                  })}`,
                                })
                              ),
                              true
                            )
                          ),
                        })
                    ),
                    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#putBucketVersioning-property
                    // Must be before replication configuration:
                    // "Versioning must be 'Enabled' on the bucket to apply a replication configuration"
                    tap.if(
                      () => VersioningConfiguration,
                      () =>
                        s3().putBucketVersioning({
                          Bucket,
                          VersioningConfiguration,
                        })
                    ),
                    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#putBucketCors-property
                    tap.if(
                      () => CORSConfiguration,
                      () => s3().putBucketCors({ Bucket, CORSConfiguration })
                    ),
                    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#putBucketEncryption-property
                    tap.if(
                      () => ServerSideEncryptionConfiguration,
                      () =>
                        s3().putBucketEncryption({
                          Bucket,
                          ServerSideEncryptionConfiguration,
                        })
                    ),
                    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#putBucketLifecycleConfiguration-property
                    tap.if(
                      () => LifecycleConfiguration,
                      () =>
                        s3().putBucketLifecycleConfiguration({
                          Bucket,
                          LifecycleConfiguration,
                        })
                    ),
                    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#putBucketLogging-property
                    tap.if(
                      () => BucketLoggingStatus,
                      () =>
                        s3().putBucketLogging({ Bucket, BucketLoggingStatus })
                    ),
                    //  https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#putBucketNotificationConfiguration-property
                    tap.if(
                      () => NotificationConfiguration,
                      () =>
                        retryCall({
                          name: `putBucketNotificationConfiguration ${Bucket}`,
                          fn: pipe(
                            () => ({
                              Bucket,
                              NotificationConfiguration,
                            }),
                            s3().putBucketNotificationConfiguration
                          ),
                          shouldRetryOnException: ({ error, name }) =>
                            pipe(
                              () => [
                                "Unable to validate the following destination configurations",
                              ],
                              some(isIn(error.message))
                            )(),
                          config: { retryCount: 12, retryDelay: 5e3 },
                        })
                    ),
                    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#putBucketPolicy-property
                    tap.if(
                      () => Policy,
                      () =>
                        retryCall({
                          name: `putBucketPolicy ${Bucket}`,
                          fn: pipe(
                            () => ({
                              Bucket,
                              Policy: JSON.stringify(Policy),
                            }),
                            s3().putBucketPolicy
                          ),
                          shouldRetryOnException: ({ error, name }) =>
                            pipe(
                              () => ["Invalid principal in policy"],
                              some(isIn(error.message))
                            )(),
                          config: { retryCount: 5, retryDelay: 2e3 },
                        })
                    ),
                    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#putBucketReplication-property
                    // Retry: "Destination bucket must have versioning enabled"
                    tap.if(
                      () => ReplicationConfiguration,
                      () =>
                        s3().putBucketReplication({
                          Bucket,
                          ReplicationConfiguration,
                        })
                    ),
                    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#putBucketRequestPayment-property
                    tap.if(
                      () => RequestPaymentConfiguration,
                      () =>
                        s3().putBucketRequestPayment({
                          Bucket,
                          RequestPaymentConfiguration,
                        })
                    ),
                    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#putBucketWebsite-property
                    tap.if(
                      () => WebsiteConfiguration,
                      pipe(
                        tap(() => {
                          logger.debug(
                            `putBucketWebsite ${Bucket}: ${tos(
                              WebsiteConfiguration
                            )}`
                          );
                        }),
                        () =>
                          s3().putBucketWebsite({
                            Bucket,
                            WebsiteConfiguration,
                          })
                      )
                    ),
                    () =>
                      putPublicAccessBlockConfiguration({
                        endpoint: s3,
                        Bucket,
                        PublicAccessBlockConfiguration,
                      })()
                  ),
                  isExpectedResult: () => true,
                  config: { retryCount: 10, retryDelay: 2e3 },
                })
            ),
            (error) =>
              pipe(
                tap(() => {
                  logger.error("s3 bucket put error");
                  logger.error(error);
                }),
                () => destroy({ live: { Name: Bucket } }),
                () => Promise.reject(error)
              )()
          )
        ),
        tap(() => {
          logger.info(`created final ${Bucket}`);
        }),
        pick(["Location"])
      )();

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#createBucket-property
  const create = ({ name: Bucket, namespace, payload }) =>
    pipe(
      tap(() => {
        assert(Bucket);
        assert(payload);
        logger.info(`create bucket ${tos({ Bucket, payload })}`);
      }),
      () => buildTags({ name: Bucket, namespace, config }),
      (managementTags) =>
        pipe(payload, createWithPayload({ Bucket, managementTags }))
    )();
  //TODO
  const update = ({ name, payload, diff, live }) =>
    pipe(
      tap(() => {
        logger.info(`update s3: ${name}`);
        logger.debug(tos({ payload, diff, live }));
      }),
      () => diff.liveDiff.added,
      tryCatch(updateProperties(payload), (error) => Promise.reject(error)),
      () => diff.liveDiff.updated,
      tryCatch(updateProperties(payload), (error) => Promise.reject(error)),
      () => diff.liveDiff.deleted,
      tryCatch(updateProperties(payload), (error) => Promise.reject(error)),
      tap(() => {
        logger.info(`s3 updated ${name}`);
      })
    )();

  const deleteObjectsAll = ({ Bucket }) =>
    pipe(
      () => ({ Bucket }),
      s3().listObjectsV2,
      tap(
        pipe(
          get("Contents", []),
          tap((Contents) => {
            logger.debug(`listObjects Contents: ${size(Contents)}`);
          }),
          map.pool(
            mapPoolSize,
            tryCatch(
              pipe(
                ({ Key }) => ({
                  Bucket,
                  Key,
                }),
                //TODO
                s3().deleteObject
              ),
              (error) => ({ error })
            )
          )
        )
      ),
      get("IsTruncated"),
      when(Boolean, () => deleteObjectsAll({ Bucket }))
    )();

  const deleteObjectVersionsAll = ({ Bucket }) =>
    pipe(
      () => ({ Bucket }),
      s3().listObjectVersions,
      tap((result) => {
        logger.debug(`listObjectVersions: ${tos({ result })}`);
      }),
      tap(
        switchCase(
          pipe(get("Versions"), not(isEmpty)),
          (object) =>
            s3().deleteObjects({
              Bucket,
              Delete: {
                Objects: object.Versions.map((version) => ({
                  Key: version.Key,
                  VersionId: version.VersionId,
                })),
              },
            }),
          () => {
            logger.debug(`listObjectVersions: not versions`);
          }
        )
      ),
      tap(
        switchCase(
          pipe(get("DeleteMarkers"), not(isEmpty)),
          (object) =>
            s3().deleteObjects({
              Bucket,
              Delete: {
                Objects: object.DeleteMarkers.map((version) => ({
                  Key: version.Key,
                  VersionId: version.VersionId,
                })),
              },
            }),
          () => {
            logger.debug(`listObjectVersions: no DeleteMarkers `);
          }
        )
      ),
      get("IsTruncated"),
      tap((IsTruncated) => {
        logger.debug(`listObjectVersions IsTruncated: ${IsTruncated}`);
      }),
      when(Boolean, () => deleteObjectVersionsAll({ Bucket }))
    )();

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#deleteBucket-property
  const destroy = ({ live: { Name: Bucket } }) =>
    pipe(
      tap(() => {
        assert(Bucket, `destroy invalid s3`);
        logger.debug(`destroy bucket ${tos({ Bucket })}`);
      }),
      tryCatch(
        () => deleteObjectsAll({ Bucket }),
        throwIfNotAwsError("NoSuchBucket")
      ),
      tryCatch(
        () => deleteObjectVersionsAll({ Bucket }),
        throwIfNotAwsError("NoSuchBucket")
      ),
      () =>
        retryCall({
          name: `deleteBucket ${Bucket}`,
          fn: pipe(() => ({ Bucket }), s3().deleteBucket),
          isExpectedException: isAwsError("NoSuchBucket"),
          shouldRetryOnException: ({ error, name }) =>
            pipe(
              () => error,
              get("message"),
              (message) =>
                pipe(
                  () => [
                    "Bucket has access points attached and cannot be deleted",
                  ],
                  some(isIn(message))
                )()
            )(),
          config: { retryCount: 12, retryDelay: 5e3 },
        }),
      tap(() => {
        logger.info(`destroyed s3 bucket ${tos({ Bucket })}`);
      })
    )();

  const configDefault = ({ name, properties, config }) =>
    defaultsDeep({ Bucket: name })(properties);

  return {
    spec,
    config: clientConfig,
    managedByOther,
    findNamespace,
    findId,
    getByName,
    findName,
    create,
    update,
    destroy,
    getList,
    configDefault,
  };
};
