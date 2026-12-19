import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { CodeStarConnectionsConnection } from "./CodeStarConnectionsConnection.js";

//TODO Host

const GROUP = "CodeStarConnections";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

export default pipe([
  () => [
    //
    CodeStarConnectionsConnection({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      }),
    ])
  ),
]);
