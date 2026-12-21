import assert from "node:assert";
import { assign, get, map, objOf, pipe, tap, tryCatch } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "resourceArn",
  TagsKey: "tags",
  UnTagsKey: "tagKeys",
});

export const assignTags = ({ buildArn, endpoint }) =>
  pipe(
    assign({
      tags: tryCatch(
        pipe(
          buildArn,
          objOf("resourceArn"),
          endpoint().listTagsForResource,
          get("tags")
        ),
        (error) => []
      ),
    })
  );

export const associate =
  ({ endpoint, method, arnKey, portals }) =>
  (live) =>
    pipe(
      tap(() => {
        assert(live);
        assert(live[arnKey]);
      }),
      () => portals,
      map(
        pipe(
          tap((portal) => {
            assert(portal.live.portalArn);
          }),
          (portal) => ({
            portalArn: portal.live.portalArn,
            [arnKey]: live[arnKey],
          }),
          endpoint()[method]
        )
      )
    )();

export const disassociate = ({ endpoint, method }) =>
  pipe(
    get("associatedPortalArns"),
    map(pipe(objOf("portalArn"), endpoint()[method]))
  );
