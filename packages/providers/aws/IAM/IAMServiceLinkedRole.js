import { all, callProp, get, last, pipe, tap, values, every } from "riocuru";

// The first group of the pattern
const matchFirstGroup = (pattern) => pipe(callProp("match", pattern), last);

// A service with several roles has a suffix in their names. AWS does not create these roles
// itself, for instance a Lex bot is created with the role AWSServiceRoleForLexV2Bots_Z80NG3D6K5.
// The other roles, AWSServiceRoleForConfig for instance, are left to AWS.
// https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateServiceLinkedRole.html
export const createServiceLinkedRole = ({ endpoint }) =>
  pipe(
    get("properties"),
    all({
      AWSServiceName: pipe(
        get("Path", ""),
        matchFirstGroup(/^\/aws-service-role\/([^/]+)\/$/)
      ),
      CustomSuffix: pipe(
        get("RoleName", ""),
        matchFirstGroup(/^AWSServiceRoleFor[^_]+_(.+)$/)
      ),
    }),
    tap.if(pipe(values, every(Boolean)), (params) =>
      endpoint().createServiceLinkedRole(params)
    )
  );
