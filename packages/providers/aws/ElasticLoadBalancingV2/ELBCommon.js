import rubico from "rubico";
const { pipe, tap } = rubico;

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ELBv2.html#addTags-property
export const tagResource =
  ({ endpoint }) =>
  ({ id }) =>
    pipe([(Tags) => ({ ResourceArns: [id], Tags }), endpoint().addTags]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ELBv2.html#removeTags-property
export const untagResource =
  ({ endpoint }) =>
  ({ id }) =>
    pipe([
      (TagKeys) => ({ ResourceArns: [id], TagKeys }),
      endpoint().removeTags,
    ]);
