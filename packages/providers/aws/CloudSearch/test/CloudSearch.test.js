import assert from "node:assert";
import { pipe, tap } from "riocuru";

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
