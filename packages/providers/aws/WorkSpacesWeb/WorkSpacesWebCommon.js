import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, assign, get, tryCatch, map } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const assignTags = ({ buildArn, endpoint }) =>
  pipe([
    assign({
      tags: tryCatch(
        pipe([
          buildArn,
          (resourceArn) => ({ resourceArn }),
          endpoint().listTagsForResource,
          get("tags"),
        ]),
        (error) => []
      ),
    }),
  ]);

export const associate =
  ({ endpoint, method, arnKey, portals }) =>
  (live) =>
    pipe([
      tap(() => {
        assert(live);
        assert(live[arnKey]);
      }),
      () => portals,
      map(
        pipe([
          tap((portal) => {
            assert(portal.live.portalArn);
          }),
          (portal) => ({
            portalArn: portal.live.portalArn,
            [arnKey]: live[arnKey],
          }),
          endpoint()[method],
        ])
      ),
    ])();

export const disassociate = ({ endpoint, method }) =>
  pipe([
    get("associatedPortalArns"),
    map(pipe([(portalArn) => ({ portalArn }), endpoint()[method]])),
  ]);
