import { describe, it } from "node:test";
import { objOf, pipe, switchCase } from "riocuru";
import { findDocker } from "../../findDocker.js";
import { checkContainer, runContainer } from "../runContainer.js";

const runWithName = (container) =>
  runContainer({ ...container, name: `test-${Date.now()}` });

// Downloads an image from Docker Hub
describe("DockerClient online", () => {
  it("runs a container with the real Docker", (t) =>
    pipe(
      {},
      findDocker,
      switchCase(
        Boolean,
        pipe(objOf("docker"), runWithName, checkContainer),
        () => {
          t.skip("Docker is not running");
        }
      )
    ));
});
