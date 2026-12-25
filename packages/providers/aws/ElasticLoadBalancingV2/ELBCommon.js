import { get, isDeepEqual, omit, pipe, tap, when } from "riocuru";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ELBv2.html#addTags-property
export const tagResource =
  ({ endpoint }) =>
  ({ id }) =>
    pipe((Tags) => ({ ResourceArns: [id], Tags }), endpoint().addTags);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ELBv2.html#removeTags-property
export const untagResource =
  ({ endpoint }) =>
  ({ id }) =>
    pipe((TagKeys) => ({ ResourceArns: [id], TagKeys }), endpoint().removeTags);

const STICKINESS = "ForwardConfig.TargetGroupStickinessConfig";

// AWS gives the default value to the actions of the listeners and the rules which do not set it.
export const omitDefaultStickiness = when(
  pipe(get(STICKINESS), isDeepEqual({ Enabled: false })),
  omit([STICKINESS])
);
