import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, assign, omit, switchCase } = rubico;
import { getField } from "@grucloud/core/ProviderCommon.js";

export const assignDiffTags = ({ diff }) =>
  pipe([
    omit(["Tags"]),
    assign({
      AddTags: pipe([() => diff, get("liveDiff.added.Tags", [])]),
      RemoveTags: pipe([() => diff, get("targetDiff.added.Tags", [])]),
    }),
  ]);

export const resourceId = ({ portfolio, product }) =>
  pipe([
    switchCase([
      () => portfolio,
      () => getField(portfolio, "Id"),
      () => product,
      () => getField(product, "Id"),
      () => {
        assert(false, "missing portfolio or product");
      },
      tap((ResourceId) => {
        assert(ResourceId);
      }),
    ]),
  ])();
