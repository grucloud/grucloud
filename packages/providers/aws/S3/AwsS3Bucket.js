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
  identity,
  isDeepEqual,
  isEmpty,
  isIn,
  map,
  not,
  objOf,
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
      when(isEmpty, undefined)
    ),
    (error) => undefined
  );

const s3BucketS3 = ({ config }) => createS3()(config);

const s3BucketClientConfig = ({ config }) => ({
  ...config,
  retryDelay: 2000,
  repeatCount: 5,
});

const s3BucketFindName = () => get("Name");

const s3BucketFindId = s3BucketFindName;

const s3BucketFindNamespace = findNamespaceInTags;

const s3BucketGetAccelerateConfiguration =
  ({ s3 }) =>
  ({}) =>
    tryCatch(
      pipe(
        s3().getBucketAccelerateConfiguration,
        when(isEmpty, undefined)
      ),
      (error) => Promise.reject(error)
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketAcl-property
const s3BucketGetACL =
  ({ s3 }) =>
  ({}) =>
    tryCatch(
      pipe(
        s3().getBucketAcl,
        get("Grants"),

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
        )
      ),
      (error) => Promise.reject(error)
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketCors-property
const s3BucketGetCORSConfiguration =
  ({ s3 }) =>
  ({}) =>
    tryCatch(
      pipe(s3().getBucketCors),
      throwIfNotAwsError("NoSuchCORSConfiguration")
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketEncryption-property
const s3BucketGetServerSideEncryptionConfiguration =
  ({ s3 }) =>
  ({}) =>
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
const s3BucketGetLifecycleConfiguration =
  ({ s3 }) =>
  ({}) =>
    tryCatch(
      pipe(
        s3().getBucketLifecycleConfiguration,
        when(isEmpty, undefined)
      ),
      throwIfNotAwsError("NoSuchLifecycleConfiguration")
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketLocation-property
const s3BucketGetLocationConstraint =
  ({ s3 }) =>
  ({}) =>
    tryCatch(pipe(s3().getBucketLocation, get("LocationConstraint")), (error) =>
      Promise.reject(error)
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketLogging-property
const s3BucketGetBucketLoggingStatus =
  ({ s3 }) =>
  ({}) =>
    tryCatch(
      pipe(
        s3().getBucketLogging,

        omitIfEmpty(["LoggingEnabled"]),
        when(isEmpty, undefined)
      ),
      (error) => Promise.reject(error)
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketNotificationConfiguration-property
const s3BucketGetNotificationConfiguration =
  ({ s3 }) =>
  ({}) =>
    tryCatch(
      pipe(
        s3().getBucketNotificationConfiguration,
        when(isEmpty, undefined)
      ),
      (error) => Promise.reject(error)
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketPolicy-property
const s3BucketGetPolicy =
  ({ s3 }) =>
  ({}) =>
    tryCatch(
      pipe(
        s3().getBucketPolicy,
        get("Policy"),
        tryCatch(JSON.parse, () => undefined)
      ),
      throwIfNotAwsError("NoSuchBucketPolicy")
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketPolicyStatus-property
const s3BucketGetPolicyStatus =
  ({ s3 }) =>
  ({}) =>
    tryCatch(
      pipe(s3().getBucketPolicyStatus, get("PolicyStatus")),
      throwIfNotAwsError("NoSuchBucketPolicy")
    );

//https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketReplication-property
const s3BucketGetReplicationConfiguration =
  ({ s3 }) =>
  ({}) =>
    tryCatch(
      pipe(s3().getBucketReplication, get("ReplicationConfiguration")),
      throwIfNotAwsError("ReplicationConfigurationNotFoundError")
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketRequestPayment-property
const s3BucketGetRequestPaymentConfiguration =
  ({ s3 }) =>
  ({}) =>
    tryCatch(
      pipe(
        s3().getBucketRequestPayment,
        when(eq(get("Payer"), "BucketOwner"), undefined)
      ),
      (err) => Promise.reject(err)
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketVersioning-property
const s3BucketGetVersioningConfiguration =
  ({ s3 }) =>
  ({ name }) =>
    tryCatch(
      pipe(
        tap((input) => {
          assert(name);
        }),
        s3().getBucketVersioning,
        omitIfEmpty(["MFADelete"]),
        when(isEmpty, undefined)
      ),
      (err) => Promise.reject(err)
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketWebsite-property
const s3BucketGetWebsiteConfiguration =
  ({ s3 }) =>
  ({}) =>
    tryCatch(
      pipe(
        s3().getBucketWebsite,
        when(isEmpty, undefined)
      ),
      throwIfNotAwsError("NoSuchWebsiteConfiguration")
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#getBucketTagging-property
const s3BucketGetBucketTagging =
  ({ s3 }) =>
  (params) =>
    tryCatch(
      pipe(
        tap((x) => {
          logger.debug(`getBucketTagging ${params.Bucket}`);
        }),
        all({
          name: () => `getBucketTagging ${params.Bucket}`,
          fn: () =>
            pipe(
              () => params,
              s3().getBucketTagging,
              get("TagSet"),
              tap((TagSet) => {
                logger.debug(
                  `getBucketTagging ${params.Bucket} result: ${tos(TagSet)}`
                );
              })
            ),
          isExpectedException: pipe(() => "NoSuchTagset", isAwsError),
          shouldRetryOnException:
            () =>
            ({ error, name }) =>
              pipe(
                () => error,
                or(
                  () => [503].includes(error.statusCode),
                  isAwsError("NoSuchBucket")
                )
              )(),
          config: () => ({ retryCount: 5, retryDelay: 1e3 }),
        }),
        retryCall
      ),
      throwIfNotAwsError("NoSuchTagSet")
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#listBuckets-property
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#listObjects-property
const s3BucketGetList =
  ({ s3, getBucketTagging, getByName }) =>
  ({ deep = true }) =>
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
                  bucket,
                  all({ name: get("Name"), getTags: false }),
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
const s3BucketGetByName =
  ({
    isUpById,
    getBucketTagging,
    getAccelerateConfiguration,
    getACL,
    getCORSConfiguration,
    getServerSideEncryptionConfiguration,
    getLocationConstraint,
    getBucketLoggingStatus,
    getNotificationConfiguration,
    getPolicy,
    s3,
    getPolicyStatus,
    getReplicationConfiguration,
    getRequestPaymentConfiguration,
    getVersioningConfiguration,
    getLifecycleConfiguration,
    getWebsiteConfiguration,
    config,
  }) =>
  ({ name, deep = true, getTags = true }) =>
    pipe(
      tap(() => {
        logger.info(`getByName ${name}, deep: ${deep}`);
      }),
      switchCase(
        () => isUpById({ Bucket: name }),
        pipe(
          () => ({ Bucket: name }),
          (params) =>
            ({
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
            }), retryCall
        ),
        undefined
      )
    )();

const s3BucketIsUpById =
  ({ s3 }) =>
  ({ Bucket }) =>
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
        pipe(
          tap((error) => {
            logger.error(`headBucket ${Bucket}`);
            logger.error(error);
          }),
          (error) => Promise.reject(error)
        )
      )
    )();

const s3BucketPutTags =
  ({ config, s3 }) =>
  ({ Bucket, paramsTag }) =>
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
        all({ config, tags: identity, name: Bucket }),
        CheckAwsTags
      ),
      config: { retryCount: 5, retryDelay: config.retryDelay },
    });

//TODO
const s3BucketUpdateProperties =
  ({ s3 }) =>
  ({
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

const s3BucketRejectNoAcl = ({ message }) =>
  pipe(
    tap(() => {
      logger.error(message);
    }),
    () => Error(message), (err) => Promise.reject(err)
  )();

const s3BucketCreateWithPayload =
  ({ s3, isUpById, putTags, rejectNoAcl, destroy }) =>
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
      () => ({
        name: `s3 createBucket: ${Bucket}`,
        fn: () => s3().createBucket(otherProperties),
        config: { retryCount: 600 },
      }),
      retryCall,
      tap(({ Location }) => {
        logger.info(`create bucket result ${tos(Location)}`);
      }),
      tap(
        pipe(
          () => ({
            name: `s3 isUpById: ${Bucket}`,
            fn: pipe(() => ({ Bucket }), isUpById),
            config: { repeatCount: 6, retryCount: 10, retryDelay: 1e3 },
          }),
          retryCall
        )
      ),
      tap(
        tryCatch(
          pipe(
            () => ({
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
            putTags,
            () =>
              ({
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
                            eq(() => ACL, "log-delivery-write"),
                            unless(
                              eq(size, 3),
                              pipe(
                                () => ({
                                  message: `no ACL yet for ${Bucket}`,
                                }),
                                rejectNoAcl
                              )
                            ),
                            eq(() => ACL, "public-read"),
                            // TODO retry on this error
                            unless(
                              eq(size, 2),
                              pipe(
                                (Grants) => ({
                                  message: `no ACL yet for ${Bucket}, ${tos({
                                    Grants,
                                  })}`,
                                }),
                                rejectNoAcl
                              )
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
                    () => s3().putBucketLogging({ Bucket, BucketLoggingStatus })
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
                          all({ Bucket, Policy: () => JSON.stringify(Policy) }),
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
              }), retryCall
          ),
          (error) =>
            pipe(
              tap(() => {
                logger.error("s3 bucket put error");
                logger.error(error);
              }),
              () => ({ live: { Name: Bucket } }),
              destroy,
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
const s3BucketCreate =
  ({ config, createWithPayload }) =>
  ({ name: Bucket, namespace, payload }) =>
    pipe(
      tap(() => {
        assert(Bucket);
        assert(payload);
        logger.info(`create bucket ${tos({ Bucket, payload })}`);
      }),
      () => ({ name: Bucket, namespace, config }),
      buildTags,
      (managementTags) =>
        pipe(payload, createWithPayload({ Bucket, managementTags }))
    )();

//TODO
const s3BucketUpdate =
  ({ updateProperties }) =>
  ({ name, payload, diff, live }) =>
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

const s3BucketDeleteObjectsAll =
  ({ s3 }) =>
  ({ Bucket }) =>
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
                all({ Bucket: () => Bucket, Key: get("Key") }),
                //TODO
                s3().deleteObject
              ),
              objOf("error")
            )
          )
        )
      ),
      get("IsTruncated"),
      when(
        Boolean,
        pipe(() => ({ Bucket }), s3BucketDeleteObjectsAll({ s3 }))
      )
    )();

const s3BucketDeleteObjectVersionsAll =
  ({ s3 }) =>
  ({ Bucket }) =>
    pipe(
      () => ({ Bucket }),
      s3().listObjectVersions,
      tap((result) => {
        logger.debug(`listObjectVersions: ${tos({ result })}`);
      }),
      tap(
        switchCase(
          pipe(get("Versions"), not(isEmpty)),
          pipe(
            get("Versions"),
            map(pick(["Key", "VersionId"])),
            (Objects) => ({ Bucket, Delete: { Objects } }),
            s3().deleteObjects
          ),
          () => {
            logger.debug(`listObjectVersions: not versions`);
          }
        )
      ),
      tap(
        switchCase(
          pipe(get("DeleteMarkers"), not(isEmpty)),
          pipe(
            get("DeleteMarkers"),
            map(pick(["Key", "VersionId"])),
            (Objects) => ({ Bucket, Delete: { Objects } }),
            s3().deleteObjects
          ),
          () => {
            logger.debug(`listObjectVersions: no DeleteMarkers `);
          }
        )
      ),
      get("IsTruncated"),
      tap((IsTruncated) => {
        logger.debug(`listObjectVersions IsTruncated: ${IsTruncated}`);
      }),
      when(
        Boolean,
        pipe(() => ({ Bucket }), s3BucketDeleteObjectVersionsAll({ s3 }))
      )
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html#deleteBucket-property
const s3BucketDestroy =
  ({ deleteObjectsAll, deleteObjectVersionsAll, s3 }) =>
  ({ live: { Name: Bucket } }) =>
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
      all({
        name: () => `deleteBucket ${Bucket}`,
        fn: () => pipe(() => ({ Bucket }), s3().deleteBucket),
        isExpectedException: pipe(() => "NoSuchBucket", isAwsError),
        shouldRetryOnException:
          () =>
          ({ error, name }) =>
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
        config: () => ({ retryCount: 12, retryDelay: 5e3 }),
      }),
      retryCall,
      tap(() => {
        logger.info(`destroyed s3 bucket ${tos({ Bucket })}`);
      })
    )();

const s3BucketConfigDefault = ({ name, properties, config }) =>
  pipe(properties, defaultsDeep({ Bucket: name }));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3.html
export const AwsS3Bucket = ({ spec, config }) =>
  pipe(
    {
      spec,
      config,
      findName: s3BucketFindName,
      findId: s3BucketFindId,
      findNamespace: s3BucketFindNamespace,
      rejectNoAcl: s3BucketRejectNoAcl,
      configDefault: s3BucketConfigDefault,
    },
    assign({
      s3: s3BucketS3,
      clientConfig: s3BucketClientConfig,
    }),
    assign({
      getAccelerateConfiguration: s3BucketGetAccelerateConfiguration,
      getACL: s3BucketGetACL,
      getCORSConfiguration: s3BucketGetCORSConfiguration,
      getServerSideEncryptionConfiguration:
        s3BucketGetServerSideEncryptionConfiguration,
      getLifecycleConfiguration: s3BucketGetLifecycleConfiguration,
      getLocationConstraint: s3BucketGetLocationConstraint,
      getBucketLoggingStatus: s3BucketGetBucketLoggingStatus,
      getNotificationConfiguration: s3BucketGetNotificationConfiguration,
      getPolicy: s3BucketGetPolicy,
      getPolicyStatus: s3BucketGetPolicyStatus,
      getReplicationConfiguration: s3BucketGetReplicationConfiguration,
      getRequestPaymentConfiguration: s3BucketGetRequestPaymentConfiguration,
      getVersioningConfiguration: s3BucketGetVersioningConfiguration,
      getWebsiteConfiguration: s3BucketGetWebsiteConfiguration,
      getBucketTagging: s3BucketGetBucketTagging,
      isUpById: s3BucketIsUpById,
      putTags: s3BucketPutTags,
      updateProperties: s3BucketUpdateProperties,
      deleteObjectsAll: s3BucketDeleteObjectsAll,
      deleteObjectVersionsAll: s3BucketDeleteObjectVersionsAll,
    }),
    assign({
      getByName: s3BucketGetByName,
      update: s3BucketUpdate,
      destroy: s3BucketDestroy,
    }),
    assign({
      getList: s3BucketGetList,
      createWithPayload: s3BucketCreateWithPayload,
    }),
    assign({
      create: s3BucketCreate,
    }),
    ({
      spec,
      clientConfig,
      findNamespace,
      findId,
      getByName,
      findName,
      create,
      update,
      destroy,
      getList,
      configDefault,
    }) => ({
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
    })
  );
