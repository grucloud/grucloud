import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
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

export default pipe(
  () => [
    //
    CodeArtifactDomain({ compare }),
    CodeArtifactDomainPermissionsPolicy({ compare }),
    CodeArtifactRepository({ compare }),
    CodeArtifactRepositoryPermissionsPolicy({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
        cost: free,
      })
    )
  )
);
