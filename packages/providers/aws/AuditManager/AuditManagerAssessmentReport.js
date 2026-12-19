import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";

import { getField } from "@grucloud/core/ProviderCommon.js";

import { ignoreErrorCodes } from "./AuditManagerCommon.js";

const pickId = pipe([
  pick(["assessmentId", "assessmentReportId"]),
  tap(({ assessmentId, assessmentReportId }) => {
    assert(assessmentId);
    assert(assessmentReportId);
  }),
]);

const toAssessmentReportId = ({ id, ...other }) => ({
  assessmentReportId: id,
  ...other,
});

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    toAssessmentReportId,
    tap((params) => {
      assert(true);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AuditManager.html
export const AuditManagerAssessmentReport = () => ({
  type: "AssessmentReport",
  package: "auditmanager",
  client: "AuditManager",
  propertiesDefault: {},
  omitProperties: [
    "arn",
    "awsAccount",
    "assessmentReportId",
    "status",
    "creationTime",
    "assessmentId",
    "assessmentName",
  ],
  inferName: () =>
    pipe([
      get("name"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("name"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("assessmentReportId"),
      tap((id) => {
        assert(id);
      }),
    ]),
  filterLive: ({ lives, providerConfig }) =>
    pipe([
      tap((params) => {
        assert(true);
      }),
    ]),
  ignoreErrorCodes,
  dependencies: {
    assessment: {
      type: "Assessment",
      group: "AuditManager",
      dependencyId: ({ lives, config }) =>
        pipe([
          get("assessmentId"),
          tap((assessmentId) => {
            assert(assessmentId);
          }),
        ]),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AuditManager.html#getAssessmentReport-property
  getById: {
    method: "getAssessmentReportUrl",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AuditManager.html#listAssessmentReports-property
  getList: {
    method: "listAssessmentReports",
    getParam: "assessmentReports",
    decorate,
    //decorate: ({ getById }) => pipe([getById]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AuditManager.html#createAssessment-property
  create: {
    method: "createAssessmentReport",
    pickCreated: ({ payload }) => pipe([get("assessmentReport")]),
    // status COMPLETE  FAILED
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AuditManager.html#updateAssessmentReport-property
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AuditManager.html#deleteAssessment-property
  destroy: {
    method: "deleteAssessmentReport",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { assessment },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(assessment);
      }),
      () => otherProps,
      defaultsDeep({
        assessmentId: getField(assessment, "assessmentId"),
      }),
    ])(),
});
