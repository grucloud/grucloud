import assert from "node:assert";
import {
  all,
  and,
  assign,
  callProp,
  defaultsDeep,
  eq,
  filterOut,
  find,
  first,
  get,
  identity,
  isEmpty,
  isIn,
  isString,
  last,
  map,
  not,
  omit,
  pick,
  pipe,
  size,
  switchCase,
  tap,
  when,
  split,
  startsWith,
} from "riocuru";
import fs from "node:fs";

// The name of a resource is needed at once: inferName cannot return a promise.
// eslint-disable-next-line riocuru/no-sync
const readUtf8 = (file) => fs.readFileSync(file, "utf-8");

import crypto from "node:crypto";

import { retryCall } from "@grucloud/core/Retry.js";
import { getByNameCore } from "@grucloud/core/Common.js";

import { buildTags } from "../AwsCommon.js";
import { tagResource, untagResource } from "./ACMCommon.js";
import {
  importedProperties,
  readCertificate,
  resolveIn,
  saveCertificate,
} from "./certificateFiles.js";
import { certificateItems } from "./ACMCost.js";

//const buildArn = () => get("CertificateArn");

const pickId = pipe(
  pick(["CertificateArn"]),
  tap(({ CertificateArn }) => {
    assert(CertificateArn);
  })
);

const getCommonNameFromCertificate = pipe(
  (certificatePem) => new crypto.X509Certificate(certificatePem),
  callProp("toLegacyObject"),
  get("subject"),
  switchCase(
    isString,
    pipe(
      split("\n"),
      find(startsWith("CN")),
      tap((CN) => {
        assert(CN);
      }),
      split("="),
      last,
      tap((CN) => {
        assert(CN);
      })
    ),
    pipe(
      get("CN"),
      tap((CN) => {
        assert(CN);
      })
    )
  ),
  tap((subject) => {
    assert(subject);
  })
);

export { getCommonNameFromCertificate };

const isImported = eq(get("Type"), "IMPORTED");

// Adds { Certificate, CertificateChain }, for gencode to write them
const assignCertificate = ({ endpoint }) =>
  pipe(
    all([
      identity,
      pipe(
        pickId,
        endpoint().getCertificate,
        pick(["Certificate", "CertificateChain"])
      ),
    ]),
    ([live, certificate]) => ({ ...live, ...certificate })
  );

// Such a certificate can no longer be used, but keeps its name.
// It is not listed, for a new one to be created, unless something still uses it.
const isUnusable = and(
  pipe(
    get("Status"),
    isIn(["EXPIRED", "FAILED", "REVOKED", "VALIDATION_TIMED_OUT"])
  ),
  pipe(get("InUseBy"), isEmpty)
);

const decorate = ({ endpoint }) =>
  pipe(
    assign({
      Tags: pipe(
        pick(["CertificateArn"]),
        endpoint().listTagsForCertificate,
        get("Tags")
      ),
    }),
    when(isImported, assignCertificate({ endpoint }))
  );

const isInstanceUp = pipe(
  get("DomainValidationOptions"),
  first,
  get("ResourceRecord")
);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACM.html#requestCertificate-property
const requestCertificate = ({ endpoint, getById }) =>
  pipe(
    endpoint().requestCertificate,
    (params) => ({
      name: `requestCertificate`,
      fn: pipe(() => params, getById({}), isInstanceUp),
      config: { retryCount: 40 * 12, retryDelay: 5e3 },
    }),
    retryCall
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACM.html#importCertificate-property
// The files are only read here: the private key is neither in the plan nor in the logs.
const importCertificate =
  ({ endpoint }) =>
  ({ payload, programOptions }) =>
    pipe(
      payload,
      readCertificate(programOptions),
      map((text) => Buffer.from(text)),
      assign({ Tags: () => payload.Tags }),
      endpoint().importCertificate
    );

const requestedProperties = pipe(
  pick(["DomainName", "SubjectAlternativeNames"]),
  when(
    ({ DomainName, SubjectAlternativeNames }) =>
      pipe(
        () => SubjectAlternativeNames,
        and(eq(size, 1), pipe(first, eq(DomainName)))
      )(),
    omit(["SubjectAlternativeNames"])
  )
);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACM.html
export const AwsCertificate = ({ compare, cost }) => ({
  type: "Certificate",
  cost: cost.costOf(certificateItems),
  package: "acm",
  client: "ACM",
  findName: () => get("DomainName"),
  findId: () => get("CertificateArn"),
  omitProperties: [],
  compare: compare({
    filterTarget: () => pipe(pick([])),
    //TODO recreate
    filterLive: () => pipe(pick([])),
  }),
  // The certificates of the account which have nothing to do with the project
  ignoreResource: () =>
    and(pipe(get("usedBy"), isEmpty), not(get("managedByUs"))),
  inferName: ({ programOptions: { workingDirectory } }) =>
    pipe(
      switchCase(
        get("certificateFile"),
        pipe(
          get("certificateFile"),
          resolveIn(workingDirectory),
          readUtf8,
          getCommonNameFromCertificate,
          tap((CN) => {
            assert(CN);
          })
        ),
        pipe(
          get("DomainName"),
          tap((DomainName) => {
            assert(DomainName);
          })
        )
      )
    ),
  filterLive: ({ programOptions }) =>
    switchCase(
      isImported,
      pipe(tap(saveCertificate(programOptions)), importedProperties),
      requestedProperties
    ),
  getByName: getByNameCore,
  cannotBeDeleted: () => () => true,
  create: ({ endpoint, getById }) =>
    switchCase(
      get("payload.privateKeyFile"),
      importCertificate({ endpoint }),
      pipe(get("payload"), requestCertificate({ endpoint, getById }))
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACM.html#describeCertificate-property
  getById: {
    method: "describeCertificate",
    pickId,
    getField: "Certificate",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACM.html#listCertificates-property
  getList: {
    method: "listCertificates",
    getParam: "CertificateSummaryList",
    decorate: get("getById"),
    transformListPost: () => filterOut(isUnusable),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ACM.html#deleteCertificate-property
  destroy: { method: "deleteCertificate", pickId },
  tagger: ({ config }) => ({
    tagResource,
    untagResource,
  }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, namespace, config, UserTags: Tags }),
      }),
      switchCase(
        get("privateKeyFile"),
        // Import certificate
        tap(({ certificateFile }) => {
          assert(certificateFile);
        }),
        // AWS issued certificate
        defaultsDeep({
          DomainName: name,
          ValidationMethod: "DNS",
        })
      )
    )(),
});
