import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppMesh.html

import { AppMeshGatewayRoute } from "./AppMeshGatewayRoute.js";
import { AppMeshMesh } from "./AppMeshMesh.js";
import { AppMeshRoute } from "./AppMeshRoute.js";
import { AppMeshVirtualGateway } from "./AppMeshVirtualGateway.js";
import { AppMeshVirtualNode } from "./AppMeshVirtualNode.js";
import { AppMeshVirtualRouter } from "./AppMeshVirtualRouter.js";
import { AppMeshVirtualService } from "./AppMeshVirtualService.js";

const GROUP = "AppMesh";
const tagsKey = "tags";

const compare = compareAws({ tagsKey, key: "key" });

export default pipe(
  () => [
    AppMeshGatewayRoute({}),
    AppMeshMesh({}),
    AppMeshRoute({}),
    AppMeshVirtualGateway({}),
    AppMeshVirtualNode({}),
    AppMeshVirtualRouter({}),
    AppMeshVirtualService({}),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      })
    )
  )
);
