import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, not, eq } = rubico;

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagCertificateAuthority",
  methodUnTagResource: "untagCertificateAuthority",
  ResourceArn: "CertificateAuthorityArn",
  TagsKey: "Tags",
  UnTagsKey: "Tags",
});

export const managedByOtherAccount = ({ config }) =>
  pipe([
    tap((params) => {
      assert(config);
      assert(config.accountId());
    }),
    not(eq(get("SourceAccount"), config.accountId())),
  ]);
