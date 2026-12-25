import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["IVS"] });

describe("IVS", function () {
  it(
    "Channel",
    pipe(
      () => ({
        config,
        groupType: "IVS::Channel",
        livesNotFound: ({ config }) => [
          {
            arn: `arn:${config.partition}:ivs:${
              config.region
            }:${config.accountId()}:channel/32no4tl70Fmr`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "PlaybackKeyPair",
    pipe(
      () => ({
        config,
        groupType: "IVS::PlaybackKeyPair",
        livesNotFound: ({ config }) => [
          {
            arn: `arn:${config.partition}:ivs:${
              config.region
            }:${config.accountId()}:playbackkeypair/z1UlkAz4Rlt3`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "RecordingConfiguration",
    pipe(
      () => ({
        config,
        groupType: "IVS::RecordingConfiguration",
        livesNotFound: ({ config }) => [
          {
            arn: `arn:${config.partition}:ivs:${
              config.region
            }:${config.accountId()}:recording-configuration/z1UlkAz4Rlt3`,
          },
        ],
      }),
      awsResourceTest
    )
  );
});
