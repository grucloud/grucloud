import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Grafana.html

//const { GrafanaLicenseAssociation } = require("./GrafanaLicenseAssociation");
//const { GrafanaRoleAssociation } = require("./GrafanaRoleAssociation");
import { GrafanaWorkspace } from "./GrafanaWorkspace.js";
//const { GrafanaWorkspaceApiKey } = require("./GrafanaWorkspaceApiKey");
//const { GrafanaWorkspaceSamlConfiguration } = require("./GrafanaWorkspaceSamlConfiguration");

const GROUP = "Grafana";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe(
  () => [
    // GrafanaLicenseAssociation({})
    // GrafanaRoleAssociation({})
    GrafanaWorkspace({}),
    // GrafanaWorkspaceApiKey({})
    // GrafanaWorkspaceSamlConfiguration({})
  ],
  map(pipe(withReadOnlyFields(import.meta.dirname), createAwsService)),
  map(
    defaultsDeep({
      group: GROUP,
      tagsKey,
      compare: compare({}),
      cost: free,
    })
  )
);
