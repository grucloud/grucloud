import assert from "node:assert";
import { callProp, eq, find, get, noop, objOf, pipe, tap } from "riocuru";

export default pipe(
  get("stacks"),
  tap(assert),
  find(eq(get("provider.name"), "mock-1")),
  tap(assert),
  get("resources.volume"),
  tap(assert),
  (volume) => ({
    name: "mock",
    onDeployed: {
      init: pipe(
        () => volume,
        callProp("getLive"),
        tap(assert),
        objOf("volumeLive")
      ),
      actions: [
        { name: "Volume test", command: pipe(get("volumeLive"), assert) },
      ],
    },
    onDestroyed: {
      init: noop,
      actions: [{ name: "Check Ping KO", command: noop }],
    },
  })
);
