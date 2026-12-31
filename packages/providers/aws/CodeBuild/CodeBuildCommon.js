import { get, pipe } from "riocuru";
import { createReplaceTagger } from "../AwsTagger.js";

export const createCodeBuildTagger =
  ({ method, id }) =>
  () =>
    pipe(
      { buildArn: get(id) },
      createReplaceTagger({ method, ResourceArn: id, TagsKey: "tags" })
    );
