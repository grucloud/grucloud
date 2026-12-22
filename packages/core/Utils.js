import assert from "assert";
import { filterOut, get, isEmpty, not, pipe, tap } from "riocuru";
export const checkEnv = (mandatoryEnv = []) =>
  pipe(
    mandatoryEnv,
    filterOut((env) => pipe(process.env, get([env]))),
    tap.if(not(isEmpty), (missingEnv) => {
      assert(
        false,
        Error(
          `${missingEnv.join(
            ","
          )} is missing from the environment files "config/default.env" or "config/${
            process.env.CONFIG_ENV ?? "dev"
          }.env" `
        )
      );
    })
  );
//TODO do we need this ?
export const checkConfig = ({ config, mandatoryConfigKeys = [] }) =>
  pipe(
    mandatoryConfigKeys,
    filterOut((key) => pipe(config, get([key]))),
    tap.if(not(isEmpty), (missingKeys) => {
      assert(
        false,
        Error(
          `${missingKeys.join(
            ","
          )} is missing from the config files "config/default.js" or "config/${
            process.env.CONFIG_ENV ?? "dev"
          }.js" `
        )
      );
    })
  );
