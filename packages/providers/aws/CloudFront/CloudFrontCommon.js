import { get, pipe } from "riocuru";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html#tagResource-property
export const tagResource =
  ({ buildArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe(
      (Items) => ({ Resource: buildArn(live), Tags: { Items } }),
      endpoint().tagResource
    );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html#untagResource-property
export const untagResource =
  ({ buildArn }) =>
  ({ endpoint }) =>
  ({ live }) =>
    pipe(
      (Items) => ({ Resource: buildArn(live), TagKeys: { Items } }),
      endpoint().untagResource
    );
