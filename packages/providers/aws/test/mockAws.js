import { NodeHttpHandler } from "@grucloud/node-http-handler";
import {
  all,
  assign,
  callProp,
  get,
  isEmpty,
  objOf,
  pipe,
  prepend,
  unless,
} from "riocuru";

// { acl: "" } => "?acl"
const toSearch = pipe(
  (query) => new URLSearchParams(query),
  String,
  callProp("replace", /=(?=&|$)/g, ""),
  unless(isEmpty, prepend("?"))
);

const toUrl = ({ hostname, path, query }) =>
  new URL(`https://${hostname}${path}${toSearch(query)}`);

const toResponse = pipe(
  all({
    statusCode: get("status"),
    headers: ({ headers }) => Object.fromEntries(headers),
    body: get("body"),
  }),
  objOf("response")
);

// Answers the requests of the clients of AWS, without network.
// answer: { url, headers, body } => a Response
export const mockRequests = ({ t, answer }) =>
  t.mock.method(
    NodeHttpHandler.prototype,
    "handle",
    pipe(assign({ url: toUrl }), answer, toResponse)
  );

// The same answer to all the requests: { status, body }
export const mockAnswer =
  (t) =>
  ({ body, ...options }) =>
    mockRequests({ t, answer: () => new Response(body, options) });
