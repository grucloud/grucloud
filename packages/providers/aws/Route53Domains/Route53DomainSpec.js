import { assign, map, pick, pipe } from "riocuru";
import { isOurMinion } from "../AwsCommon.js";
import { AwsDomain } from "./AwsDomain.js";

const GROUP = "Route53Domains";

export default () =>
  map(assign({ group: () => GROUP }))([
    {
      type: "Domain",
      Client: AwsDomain,
      listOnly: true,
      isOurMinion,
      filterLive: () => pick([]),
    },
  ]);
