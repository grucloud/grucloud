import assert from "assert";
import { filterOut, get, isEmpty, not, pipe, tap } from "riocuru";
export const checkEnv = (mandatoryEnv = []) => {
  const { CONFIG_ENV = "dev" } = process.env;
  pipe(
    mandatoryEnv,
    filterOut((env) => pipe(process.env, get([env]))),
    tap.if(not(isEmpty), (missingEnv) => {
      assert(
        false,
        Error(
          `${missingEnv.join(
            ","
          )} is missing from the environment files "config/default.env" or "config/${CONFIG_ENV}.env" `
        )
      );
    })
  );
};
//TODO do we need this ?
export const checkConfig = ({ config, mandatoryConfigKeys = [] }) => {
  const { CONFIG_ENV = "dev" } = process.env;
  pipe(
    mandatoryConfigKeys,
    filterOut((key) => pipe(config, get([key]))),
    tap.if(not(isEmpty), (missingKeys) => {
      assert(
        false,
        Error(
          `${missingKeys.join(
            ","
          )} is missing from the config files "config/default.js" or "config/${CONFIG_ENV}.js" `
        )
      );
    })
  );
};
