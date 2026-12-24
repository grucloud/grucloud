import assert from "node:assert";
import { before, describe } from "node:test";
import { callProp, pipe, tap } from "riocuru";
import { AwsProvider } from "../../AwsProvider.js";

describe("AwsDomain", function () {
  const state = {};

  const types = ["Domain"];
  const domainName = "grucloud.org";

  const createProvider = pipe(
    () => ({
      config: () => ({}),
    }),
    AwsProvider,
    tap((provider) => {
      state.domain = provider.Route53Domains.useDomain({
        name: domainName,
      });
    }),
    tap(callProp("start"))
  );
  before(() =>
    pipe(createProvider, (created) => {
      state.provider = created;
    })()
  );
});
