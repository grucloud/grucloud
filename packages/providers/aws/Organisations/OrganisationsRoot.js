import assert from "node:assert";
import { get, pipe, tap } from "riocuru";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Organizations.html
export const OrganisationsRoot = ({}) => ({
  type: "Root",
  package: "organizations",
  client: "Organizations",
  omitProperties: ["Arn", "Id"],
  inferName: () => get("Name"),
  findName: () => pipe(get("Name")),
  findId: () => pipe(get("Id")),
  managedByOther: () => () => true,
  cannotBeDeleted: () => () => true,
  getList: {
    method: "listRoots",
    getParam: "Roots",
    decorate: ({ endpoint }) =>
      pipe(
        tap((params) => {
          assert(true);
        })
      ),
  },
});
