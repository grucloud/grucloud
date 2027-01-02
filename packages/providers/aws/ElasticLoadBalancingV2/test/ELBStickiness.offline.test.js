import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { all, forEach, get, identity, noop, pipe, tap } from "riocuru";
import { generateCode } from "../../gencodeTester.js";
import { ElasticLoadBalancingV2Listener } from "../ELBListener.js";
import { ElasticLoadBalancingV2Rule } from "../ELBRule.js";
import { createCost } from "../../AwsCost.js";

const compare = () => identity;

const toSpec = (spec) => ({
  omitPropertiesExtra: [],
  propertiesDefaultArray: [],
  ...spec,
  // The ones of the specs need the other resources
  findName: () => get("id"),
  findId: () => get("id"),
  managedByOther: () => () => false,
  inferName: undefined,
  group: "ElasticLoadBalancingV2",
  groupType: `ElasticLoadBalancingV2::${spec.type}`,
});

const listener = toSpec(
  ElasticLoadBalancingV2Listener({ cost: createCost(), compare })
);

const rule = toSpec(
  ElasticLoadBalancingV2Rule({ cost: createCost(), compare })
);

const toAction = (TargetGroupStickinessConfig) => ({
  Type: "forward",
  TargetGroupArn: "arn:tg",
  ForwardConfig: {
    TargetGroups: [{ TargetGroupArn: "arn:tg", Weight: 1 }],
    TargetGroupStickinessConfig,
  },
});

const redirect = { Type: "redirect", RedirectConfig: { Port: "443" } };

const ACTIONS = { Listener: "DefaultActions", Rule: "Actions" };

const toLive = ({ spec, stickiness }) => ({
  id: "my-id",
  Priority: "1",
  Conditions: [],
  [ACTIONS[spec.type]]: [toAction(stickiness), redirect],
});

const readCode = (directory) =>
  readFile(path.join(directory, "resources.js"), "utf-8");

const generate = pipe(
  all({ spec: get("spec"), lives: all([toLive]) }),
  generateCode,
  readCode
);

const silence = (t) => tap(() => t.mock.method(console, "log", noop));

describe("Load balancer actions", () => {
  it("gencode does not write the default stickiness", (t) =>
    pipe(
      [listener, rule],
      silence(t),
      forEach((spec) =>
        pipe({ spec, stickiness: { Enabled: false } }, generate, (code) => {
          assert.match(code, /TargetGroups: \[/);
          assert.match(code, /RedirectConfig/);
          assert.doesNotMatch(code, /TargetGroupStickinessConfig/);
        })
      )
    ));

  it("gencode writes the stickiness chosen by the user", (t) =>
    pipe(
      [listener, rule],
      silence(t),
      forEach((spec) =>
        pipe(
          { spec, stickiness: { Enabled: true, DurationSeconds: 60 } },
          generate,
          (code) => {
            assert.match(code, /DurationSeconds: 60/);
          }
        )
      )
    ));
});
