import assert from "node:assert";
import { eq, get, not, pipe, tap } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagCertificateAuthority",
  methodUnTagResource: "untagCertificateAuthority",
  ResourceArn: "CertificateAuthorityArn",
  TagsKey: "Tags",
  UnTagsKey: "Tags",
});

export const managedByOtherAccount = ({ config }) =>
  pipe(
    tap((params) => {
      assert(config);
      assert(config.accountId());
    }),
    not(eq(get("SourceAccount"), config.accountId()))
  );
