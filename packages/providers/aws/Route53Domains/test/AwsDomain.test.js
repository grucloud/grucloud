import assert from "node:assert";
import { pipe, tap } from "riocuru";
import { AwsProvider } from "../../AwsProvider.js";

describe("AwsDomain", function () {
  let config;
  let provider;
  let domain;

  const types = ["Domain"];
  const domainName = "grucloud.org";

  const createProvider = () =>
    pipe(
      () =>
        AwsProvider({
          config: () => ({}),
        }),
      tap((provider) => {
        domain = provider.Route53Domains.useDomain({
          name: domainName,
        });
      }),
      tap((provider) => provider.start())
    )();
  before(() =>
    pipe(createProvider, (created) => {
      provider = created;
    })()
  );
});
