// The prices of AWS that scripts/fetchPrices.js writes in SageMakerPrices.json
import { all, first, get, last, match, pipe, split } from "riocuru";

// "Studio:JupyterLab-ml.t3.medium" => "ml.t3.medium"
const toInstanceType = pipe(get("usage"), split(/[:-](?=ml\.)/), last);

// "ServerlessInf:Mem-4GB" => "4"
const toMemory = pipe(get("usage"), match(/(\d+)GB$/), get([1]));

// The usage of the price list => AppType
const APPS = {
  "Studio:KernelGateway": "KernelGateway",
  "Studio:JupyterLab": "JupyterLab",
  "Studio:CodeEditor": "CodeEditor",
  "RStudio:RSessionGateway": "RSessionGateway",
  "RStudio:RServer": "RStudioServerPro",
  "TensorBoard:TensorBoard": "TensorBoard",
};

const toAppType = pipe(get("usage"), split("-ml."), first, (app) =>
  pipe(APPS, get([app]))
);

const instanceOf = (name) => (line) => ["hour", name, toInstanceType(line)];

const constant = (path) => () => path;

export default [
  {
    offer: "AmazonSageMaker",
    words:
      /Host:|AsyncInf:|Notebk:|Studio:|TensorBoard:|Canvas:Session|ProvisionedConcurrency:Usage|FeatureStore:/,
    rules: [
      { usage: /^Host:ml\./, toPath: instanceOf("Host") },
      { usage: /^AsyncInf:ml\./, toPath: instanceOf("AsyncHost") },
      { usage: /^Notebk:ml\./, toPath: instanceOf("Notebook") },
      {
        usage:
          /^(Studio:(KernelGateway|JupyterLab|CodeEditor)|RStudio:(RSessionGateway|RServer)|TensorBoard:TensorBoard)-ml\./,
        toPath: all([
          constant("hour"),
          constant("App"),
          toAppType,
          toInstanceType,
        ]),
      },
      {
        usage: /^Canvas:Session-Hrs$/,
        toPath: constant(["hour", "CanvasSession"]),
      },
      {
        usage: /^ProvisionedConcurrency:Usage-\d+GB$/,
        toPath: (line) => ["second", "ProvisionedConcurrency", toMemory(line)],
      },
      {
        usage: /^Host:VolumeUsage\.gp2$/,
        toPath: constant(["month", "HostVolume"]),
      },
      {
        usage: /^Notebk:VolumeUsage\.gp2$/,
        toPath: constant(["month", "NotebookVolume"]),
      },
      {
        usage: /^Studio:VolumeUsage\.gp3$/,
        toPath: constant(["month", "SpaceVolume"]),
      },
      {
        usage: /^FeatureStore:ReadCapacityUnit-Hours$/,
        toPath: constant(["hour", "FeatureReadUnit"]),
      },
      {
        usage: /^FeatureStore:WriteCapacityUnit-Hours$/,
        toPath: constant(["hour", "FeatureWriteUnit"]),
      },
      {
        usage: /^FeatureStore:InMemoryStorage$/,
        toPath: constant(["hour", "FeatureMemory"]),
      },
    ],
  },
];
