import assert from "node:assert";
import { all, assign, get, objOf, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { updateByOperations } from "../updateFields.js";

const pickId = pipe(
  tap(({ approvalRuleTemplateName }) => {
    assert(approvalRuleTemplateName);
  }),
  pick(["approvalRuleTemplateName"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assign({
      approvalRuleTemplateContent: pipe(
        get("approvalRuleTemplateContent"),
        JSON.parse
      ),
    })
  );

const filterPayload = pipe(
  assign({
    approvalRuleTemplateContent: pipe(
      get("approvalRuleTemplateContent"),
      JSON.stringify
    ),
  })
);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCommit.html
export const CodeCommitApprovalRuleTemplate = () => ({
  type: "ApprovalRuleTemplate",
  package: "codecommit",
  client: "CodeCommit",
  propertiesDefault: {},
  omitProperties: [
    "approvalRuleTemplateId",
    "ruleContentSha256",
    "lastModifiedDate",
    "creationDate",
    "lastModifiedUser",
  ],
  inferName: () =>
    pipe(
      get("approvalRuleTemplateName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("approvalRuleTemplateName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("approvalRuleTemplateName"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ApprovalRuleTemplateDoesNotExistException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCommit.html#getApprovalRuleTemplate-property
  getById: {
    method: "getApprovalRuleTemplate",
    getField: "approvalRuleTemplate",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCommit.html#listApprovalRuleTemplates-property
  getList: {
    method: "listApprovalRuleTemplates",
    getParam: "approvalRuleTemplateNames",
    decorate: ({ getById }) => pipe(objOf("approvalRuleTemplateName"), getById),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCommit.html#createApprovalRuleTemplate-property
  create: {
    filterPayload,
    method: "createApprovalRuleTemplate",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  update: updateByOperations({
    name: "CodeCommit approval rule template",
    operations: [
      // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCommit.html#updateApprovalRuleTemplateContent-property
      {
        fields: ["approvalRuleTemplateContent"],
        method: "updateApprovalRuleTemplateContent",
        toParams: pipe(
          get("payload"),
          filterPayload,
          all({
            approvalRuleTemplateName: get("approvalRuleTemplateName"),
            newRuleContent: get("approvalRuleTemplateContent"),
          })
        ),
      },
      // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCommit.html#updateApprovalRuleTemplateDescription-property
      {
        fields: ["approvalRuleTemplateDescription"],
        method: "updateApprovalRuleTemplateDescription",
        toParams: pipe(
          get("payload"),
          pick(["approvalRuleTemplateName", "approvalRuleTemplateDescription"])
        ),
      },
    ],
  }),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeCommit.html#deleteApprovalRuleTemplate-property
  destroy: {
    method: "deleteApprovalRuleTemplate",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) => pipe(() => otherProps)(),
});
