import { filterOut, get, isEmpty, pipe } from "riocuru";
export const checkEnv = (mandatoryEnv = []) => {
  const missingEnv = pipe(
    mandatoryEnv,
    filterOut((env) => pipe(process.env, get([env])))
  );
  const { CONFIG_ENV = "dev" } = process.env;

  if (!isEmpty(missingEnv)) {
    throw Error(
      `${missingEnv.join(
        ","
      )} is missing from the environment files "config/default.env" or "config/${CONFIG_ENV}.env" `
    );
  }
};
//TODO do we need this ?
export const checkConfig = ({ config, mandatoryConfigKeys = [] }) => {
  const missingKeys = pipe(
    mandatoryConfigKeys,
    filterOut((key) => pipe(config, get([key])))
  );
  const { CONFIG_ENV = "dev" } = process.env;

  if (!isEmpty(missingKeys)) {
    throw Error(
      `${missingKeys.join(
        ","
      )} is missing from the config files "config/default.js" or "config/${CONFIG_ENV}.js" `
    );
  }
};
