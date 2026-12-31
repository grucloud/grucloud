import assert from "node:assert";
import { assign, eq, get, not, objOf, pipe, tap, tryCatch } from "riocuru";

import { createTagger, toKeyTags } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagCertificateAuthority",
  methodUnTagResource: "untagCertificateAuthority",
  ResourceArn: "CertificateAuthorityArn",
  TagsKey: "Tags",
  UnTagsKey: "Tags",
  toUnTags: toKeyTags,
});

export const assignTags = ({ buildArn, endpoint }) =>
  pipe(
    assign({
      Tags: tryCatch(
        pipe(
          buildArn,
          objOf("CertificateAuthorityArn"),
          endpoint().listTags,
          get("Tags")
        ),
        // The ones of another account, and the deleted ones
        () => []
      ),
    })
  );

export const managedByOtherAccount = ({ config }) =>
  pipe(
    tap((params) => {
      assert(config);
      assert(config.accountId());
    }),
    not(eq(get("SourceAccount"), config.accountId()))
  );
