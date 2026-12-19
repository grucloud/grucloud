import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

// describe("CloudSearch", async function () {
//   it.skip("Domain", () =>
//     pipe([
//       () => ({
//         groupType: "CloudSearch::Domain",
//         livesNotFound: ({ config }) => [
//           {
//             DomainName: "d123.com",
//           },
//         ],
//       }),
//       awsResourceTest,
//     ])());
//   it.skip("ServiceAccessPolicy", () =>
//     pipe([
//       () => ({
//         groupType: "CloudSearch::DomainServiceAccessPolicy",
//         livesNotFound: ({ config }) => [
//           {
//             ChannelArn: "uuid",
//           },
//         ],
//       }),
//       awsResourceTest,
//     ])());
// });
