import assert from "node:assert";
import { callProp, pipe, tap } from "riocuru";

export const command =
  (name) =>
  (commandOptions = {}) =>
    callProp(name, { commandOptions });

export const force = (name) => command(name)({ force: true });

export const expectFailure = (run, check) => (cli) =>
  assert.rejects(
    run(cli),
    pipe(tap(check), () => true)
  );

export const checkSuccess = (result) => {
  assert(!result.error);
};
