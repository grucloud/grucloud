import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../SageMakerPriceLists.js";
import createSpecs from "../SageMakerSpec.js";

const { hour, month, second } = readPrices("SageMaker");
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const G5 = "ml.g5.xlarge";
const M5 = "ml.m5.large";
const T3 = "ml.t3.medium";

const endpoint = (properties) => ({
  type: "Endpoint",
  dependencies: () => ({
    endpointConfig: { getProperties: () => properties },
  }),
});

const variant = (properties) => ({
  InstanceType: M5,
  InitialInstanceCount: 2,
  ...properties,
});

const twoInstances = hour.Host[M5] * 730 * 2;

const serverless = (ServerlessConfig) =>
  endpoint({ ProductionVariants: [{ ServerlessConfig }] });

// The variants of the endpoint configuration => what the endpoint costs
const ENDPOINTS = [
  { ProductionVariants: [variant()], expected: [twoInstances] },
  {
    ProductionVariants: [variant({ VolumeSizeInGB: 50 })],
    expected: [twoInstances, month.HostVolume * 100],
  },
  {
    ProductionVariants: [variant()],
    ShadowProductionVariants: [
      variant({ InstanceType: G5, InitialInstanceCount: 1 }),
    ],
    expected: [twoInstances, hour.Host[G5] * 730],
  },
  {
    AsyncInferenceConfig: {},
    ProductionVariants: [variant()],
    expected: [hour.AsyncHost[M5] * 730 * 2],
  },
  {
    ProductionVariants: [
      {
        InitialInstanceCount: 2,
        InstancePools: [
          { InstanceType: G5, Priority: 2 },
          { InstanceType: M5, Priority: 1 },
        ],
      },
    ],
    expected: [twoInstances],
  },
];

const app = ({ AppType, InstanceType }) => ({
  type: "App",
  properties: { AppType, ResourceSpec: { InstanceType } },
});

const APPS = [
  {
    ...app({ AppType: "JupyterLab", InstanceType: G5 }),
    expected: [hour.App.JupyterLab[G5] * 730],
  },
  {
    ...app({ AppType: "CodeEditor", InstanceType: T3 }),
    expected: [hour.App.CodeEditor[T3] * 730],
  },
  {
    ...app({ AppType: "KernelGateway", InstanceType: "system" }),
    expected: [hour.App.KernelGateway[T3] * 730],
  },
  {
    ...app({ AppType: "RStudioServerPro", InstanceType: "system" }),
    expected: [0],
  },
  {
    ...app({ AppType: "TensorBoard", InstanceType: "system" }),
    expected: [hour.App.TensorBoard["ml.r5.large"] * 730],
  },
  { ...app({ AppType: "Canvas" }), expected: [hour.CanvasSession * 730] },
  {
    ...app({ AppType: "JupyterServer", InstanceType: "system" }),
    expected: [],
  },
];

const space = (SpaceSettings) => ({
  type: "Space",
  properties: { SpaceSettings },
});

const featureGroup = (properties) => ({ type: "FeatureGroup", properties });

const PROVISIONED = {
  ThroughputMode: "Provisioned",
  ProvisionedReadCapacityUnits: 10,
  ProvisionedWriteCapacityUnits: 20,
};

const NOTEBOOK = { type: "NotebookInstance", properties: { InstanceType: T3 } };

describe("SageMakerPrices", () => {
  it("NotebookInstance, with its volume of 5 GB by default", () => {
    assertPriced({
      ...NOTEBOOK,
      expected: [hour.Notebook[T3] * 730, month.NotebookVolume * 5],
    });
    assertPriced({
      ...NOTEBOOK,
      properties: { InstanceType: T3, VolumeSizeInGB: 100 },
      expected: [hour.Notebook[T3] * 730, month.NotebookVolume * 100],
    });
  });

  it("Endpoint, for the instances of its configuration", () =>
    pipe(
      ENDPOINTS,
      forEach(({ expected, ...properties }) =>
        assertPriced({ ...endpoint(properties), expected })
      )
    ));

  it("ignores an empty list of pools", () => {
    assertPriced({
      ...endpoint({ ProductionVariants: [variant({ InstancePools: [] })] }),
      expected: [hour.Host[M5] * 730 * 2],
    });
  });

  it("is supposed to be billed for 1 hour at least", () => {
    assertMinimum({
      ...endpoint({ ProductionVariants: [variant()] }),
      expected: [hour.Host[M5] * 2],
    });
  });

  it("a serverless endpoint is free without provisioned concurrency", () => {
    assertPriced({
      ...serverless({ MemorySizeInMB: 2048, MaxConcurrency: 5 }),
      expected: [],
    });
    assertPriced({
      ...serverless({ MemorySizeInMB: 2048, ProvisionedConcurrency: 3 }),
      expected: [second.ProvisionedConcurrency["2"] * 3600 * 730 * 3],
    });
  });

  it("does not know the price of an endpoint without its configuration", () => {
    assertMonthly({ type: "Endpoint", expected: [NaN] });
    assertMonthly({
      ...endpoint({ ProductionVariants: [{ InstanceType: M5 }] }),
      expected: [NaN],
    });
  });

  it("App, by its type", () => pipe(APPS, forEach(assertPriced)));

  it("does not know the instance that the user profile gives", () => {
    assertMonthly({ ...app({ AppType: "JupyterLab" }), expected: [NaN] });
  });

  it("Space, for its volume", () => {
    assertPriced({
      ...space({ AppType: "JupyterLab" }),
      expected: [month.SpaceVolume * 5],
    });
    assertPriced({
      ...space({
        SpaceStorageSettings: { EbsStorageSettings: { EbsVolumeSizeInGb: 20 } },
      }),
      expected: [month.SpaceVolume * 20],
    });
    assertPriced({ ...space({ AppType: "KernelGateway" }), expected: [] });
  });

  it("FeatureGroup, for what it reserves", () => {
    assertPriced({
      ...featureGroup({ ThroughputConfig: PROVISIONED }),
      expected: [
        hour.FeatureReadUnit * 730 * 10,
        hour.FeatureWriteUnit * 730 * 20,
      ],
    });
    assertPriced({
      ...featureGroup({ OnlineStoreConfig: { StorageType: "InMemory" } }),
      expected: [hour.FeatureMemory * 730 * 5.37],
    });
    assertPriced({ ...featureGroup({}), expected: [] });
  });

  it("has free resources", () =>
    pipe(
      ["Domain", "EndpointConfig", "Model", "UserProfile", "Workteam"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("keeps the instances of the endpoints, the notebooks and the apps", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "EU-Host:ml.t3.medium" },
        { usage: "EU-Train:ml.t3.medium", price: 9 },
        { usage: "EU-UnifiedStudio:Notebook-ml.t3.medium", price: 9 },
        { usage: "EU-Studio:JupyterLab-ml.t3.medium", price: 2 },
        { usage: "EU-RStudio:RServer-ml.t3.medium", price: 0 },
        { usage: "EU-RStudio:RSession-ml.t3.medium", price: 9 },
        {
          usage: "EU-ProvisionedConcurrency:Usage-4GB",
          unit: "seconds",
          price: 3,
        },
        {
          usage: "EU-ProvisionedConcurrency:Mem-4GB",
          unit: "seconds",
          price: 9,
        },
      ],
      expected: [
        { path: ["hour", "Host", T3], price: 1 },
        { path: ["hour", "App", "JupyterLab", T3], price: 2 },
        { path: ["hour", "App", "RStudioServerPro", T3], price: 0 },
        { path: ["second", "ProvisionedConcurrency", "4"], price: 3 },
      ],
    });
  });
});
