// The schemas of AWS, downloaded from github.com/aws/api-models-aws
import assert from "node:assert/strict";
import {
  callProp,
  filter,
  get,
  last,
  map,
  pipe,
  prepend,
  split,
  tap,
} from "riocuru";

const MODELS =
  "https://raw.githubusercontent.com/aws/api-models-aws/main/models";

const TREE =
  "https://api.github.com/repos/aws/api-models-aws/git/trees/main?recursive=1";

const fetchJson = pipe(
  fetch,
  tap(({ ok, status, url }) => assert(ok, `${url}: ${status}`)),
  callProp("json")
);

// "ecr/service/2015-09-21/ecr-2015-09-21.json" => its shapes
export const readShapes = pipe(prepend(`${MODELS}/`), fetchJson, get("shapes"));

const isModel = (file) => /^[^/]+\/service\/.+\.json$/.test(file);

const toPackage = (model) => [model.split("/")[0], model];

// { ecr: "ecr/service/2015-09-21/ecr-2015-09-21.json" }
export const findModels = pipe(
  () => TREE,
  fetchJson,
  get("tree"),
  map(pipe(get("path"), split("models/"), last)),
  filter(isModel),
  map(toPackage),
  Object.fromEntries
);
