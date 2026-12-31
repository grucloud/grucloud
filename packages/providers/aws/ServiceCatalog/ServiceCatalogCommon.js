import assert from "node:assert";
import { get, pipe, switchCase, tap } from "riocuru";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { compareAws } from "../AwsCommon.js";
import { createTagger } from "../AwsTagger.js";

export const compareTags = compareAws({})({});

// The tags change with the operation which updates the resource
export const createCatalogTagger = (method) => () =>
  pipe(
    { buildArn: get("Id") },
    createTagger({
      methodTagResource: method,
      methodUnTagResource: method,
      ResourceArn: "Id",
      TagsKey: "AddTags",
      UnTagsKey: "RemoveTags",
    })
  );

export const resourceId = ({ portfolio, product }) =>
  pipe(
    switchCase(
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
      undefined
    )
  )();
