import assert from "node:assert/strict";
import { text } from "node:stream/consumers";
import { assign, isEmpty, pipe, tap } from "riocuru";

// From the pull of the image to the end of the container
export const runContainer = ({ docker, name }) =>
  pipe(
    { name },
    tap(() => docker.image.pull({ image: "hello-world:latest" })),
    assign({
      created: () =>
        docker.container.create({ name, body: { Image: "hello-world" } }),
    }),
    assign({
      detail: ({ created }) => docker.container.get({ id: created.Id }),
    }),
    tap(docker.container.start),
    assign({ waited: docker.container.wait }),
    assign({
      log: pipe(
        () => ({ name, options: { stdout: 1 } }),
        docker.container.log,
        text
      ),
      list: () => docker.container.list({ all: 1 }),
    }),
    tap(docker.container.delete)
  );

export const checkContainer = ({ detail, waited, log, list }) => {
  assert.equal(detail.State.Status, "created");
  assert.equal(waited.StatusCode, 0);
  assert.match(log, /Hello from Docker!/);
  assert(!isEmpty(list));
};
