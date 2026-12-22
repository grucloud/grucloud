import assert from "assert";

import { DockerClient } from "../src/docker.js";

describe("DockerClient Image", function () {
  before(async () => {
    assert(true);
  });
  after(async () => {});

  it("image pull", async () => {
    const docker = DockerClient({});
    try {
      await docker.image.pull({ image: "fredericheem/grucloud-cli:v1.17.8" });
    } catch (error) {
      throw error;
    }

    assert(true);
  });
});
