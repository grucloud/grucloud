import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { CodeArtifactDomain } from "./CodeArtifactDomain.js";
import { CodeArtifactDomainPermissionsPolicy } from "./CodeArtifactDomainPermissionsPolicy.js";
import { CodeArtifactRepository } from "./CodeArtifactRepository.js";
import { CodeArtifactRepositoryPermissionsPolicy } from "./CodeArtifactRepositoryPermissionsPolicy.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CodeArtifact.html

const GROUP = "CodeArtifact";

const tagsKey = "tags";

const compare = compareAws({
  tagsKey,
  key: "key",
});

export default pipe([
  () => [
    //
    CodeArtifactDomain({ compare }),
    CodeArtifactDomainPermissionsPolicy({ compare }),
    CodeArtifactRepository({ compare }),
    CodeArtifactRepositoryPermissionsPolicy({ compare }),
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
