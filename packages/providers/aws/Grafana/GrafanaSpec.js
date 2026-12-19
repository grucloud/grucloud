import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Grafana.html

//const { GrafanaLicenseAssociation } = require("./GrafanaLicenseAssociation");
//const { GrafanaRoleAssociation } = require("./GrafanaRoleAssociation");
import { GrafanaWorkspace } from "./GrafanaWorkspace.js";
//const { GrafanaWorkspaceApiKey } = require("./GrafanaWorkspaceApiKey");
//const { GrafanaWorkspaceSamlConfiguration } = require("./GrafanaWorkspaceSamlConfiguration");

const GROUP = "Grafana";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe([
  () => [
    // GrafanaLicenseAssociation({})
    // GrafanaRoleAssociation({})
    GrafanaWorkspace({}),
    // GrafanaWorkspaceApiKey({})
    // GrafanaWorkspaceSamlConfiguration({})
  ],
  map(createAwsService),
  map(
    defaultsDeep({
      group: GROUP,
      tagsKey,
      compare: compare({}),
    })
  ),
]);
