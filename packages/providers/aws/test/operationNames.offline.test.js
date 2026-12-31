import assert from "node:assert/strict";
import { glob, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { it } from "node:test";
import {
  all,
  assign,
  callProp,
  eq,
  filter,
  flatMap,
  get,
  identity,
  map,
  match,
  not,
  pipe,
  prepend,
  replace,
  tap,
  toUpperCase,
} from "riocuru";
import { findClientPackage, hasOwnClient } from "../ownClients.js";

const require = createRequire(import.meta.url);

const ROOT = path.join(import.meta.dirname, "..");

// AWS cannot change these resources, or only a part of them: their update always fails.
// Do not add anything here: use the name of an operation that AWS has, or
// updateByOperations({ name, operations: [] }), which fails with a clear message.
const UNKNOWN = [
  "APIGateway/UsagePlanKey.js updateUsagePlanKey",
  "AppRunner/AppRunnerVpcConnector.js updateVpcConnector",
  "AppStream/AppStreamUser.js updateUser",
  "AutoScaling/AutoScalingLaunchConfiguration.js updateMyResource",
  "CloudFormation/CloudFormationType.js updateType",
  "CloudHSMV2/CloudHSMV2Hsm.js updateHsm",
  "CodeArtifact/CodeArtifactDomain.js updateDomain",
  "CodeDeploy/CodeDeployDeploymentConfig.js updateDeploymentConfig",
  "Comprehend/ComprehendDocumentClassifier.js updateDocumentClassifier",
  "Comprehend/ComprehendEntityRecognizer.js updateEntityRecognizer",
  "DirectConnect/DirectConnectBGPPeer.js updateBGPPeer",
  "DirectConnect/DirectConnectConnectionAssociation.js updateConnectionAssociation",
  "ECS/ECSTask.js updateTask",
  "EFS/EFSAccessPoint.js updateAccessPoint",
  "EFS/EFSMountTarget.js updateMountTarget",
  "GlobalAccelerator/GlobalAcceleratorCustomRoutingEndpointGroup.js updateCustomRoutingEndpointGroup",
  "IVS/IVSPlaybackKeyPair.js updatePlaybackKeyPair",
  "Kendra/KendraFaq.js updateFaq",
  "Lambda/LambdaPermission.js updatePermission",
  "Macie2/Macie2CustomDataIdentifier.js updateCustomDataIdentifier",
  "OAM/OAMSink.js updateSink",
  "QuickSight/QuickSightGroupMembership.js updateGroupMembership",
  "QuickSight/QuickSightIngestion.js updateIngestion",
  "SSOAdmin/SSOAdminAccountAssignment.js updateAccountAssignment",
  "SageMaker/SageMakerApp.js updateApp",
  "SageMaker/SageMakerDataQualityJobDefinition.js updateDataQualityJobDefinition",
  "SageMaker/SageMakerEndpointConfig.js updateEndpointConfig",
  "SageMaker/SageMakerFlowDefinition.js updateFlowDefinition",
  "SageMaker/SageMakerModel.js updateModel",
  "SageMaker/SageMakerModelPackageGroup.js updateModelPackageGroup",
  "StorageGateway/StorageGatewayVolume.js updateVolume",
  "VpcLattice/VpcLatticeServiceNetworkServiceAssociation.js updateServiceNetworkServiceAssociation",
];

const readSource = (file) => readFile(path.join(ROOT, file), "utf-8");

const omitComments = replace(/^\s*\/\/.*$/gm, "");

const findPackage = pipe(match(/^ {2}package: "([\w-]+)"/m), get("1", ""));

// method: "getThing", and endpoint().getThing
const findMethods = pipe(
  callProp("matchAll", /\bmethod: "(\w+)"|\bendpoint\([^()]*\)\s*\.(\w+)/g),
  Array.from,
  map(([, method, called]) => method ?? called)
);

const isUnknown = ({ operations }) =>
  pipe(replace(/^./, toUpperCase), (action) =>
    pipe(operations, get([action, "action"]), not(eq(action)))
  );

const findUnknown = ({ file, methods, operations }) =>
  pipe(methods, filter(isUnknown({ operations })), map(prepend(`${file} `)));

const readFiles = () =>
  Array.fromAsync(
    glob("*/*.js", { cwd: ROOT, exclude: ["node_modules/**", "test/**"] })
  );

const readResource = pipe(
  all({ file: identity, source: pipe(readSource, omitComments) }),
  assign({
    packageName: pipe(get("source"), findPackage),
    methods: pipe(get("source"), findMethods),
  })
);

const assertUnknown = (unknown) => assert.deepEqual(unknown, UNKNOWN);

it("only calls operations that AWS has", () =>
  pipe(
    readFiles,
    map(readResource),
    filter(pipe(get("packageName"), hasOwnClient)),
    map(
      assign({
        operations: pipe(get("packageName"), findClientPackage, require),
      })
    ),
    tap((resources) => assert(resources.length > 700)),
    flatMap(findUnknown),
    callProp("toSorted"),
    assertUnknown
  )());
