import { pipe, replace, replaceAll, toLowerCase, toUpperCase, trim } from "riocuru";

const upperCase = toUpperCase;

// "getHTTPServer_v2" => "get http server v2"
const lowerWords = pipe(
  // "camelCase" => "camel Case"
  replace(/([\p{Ll}\d])(\p{Lu})/gu, "$1 $2"),
  // "HTTPServer" => "HTTP Server"
  replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2"),
  replace(/[^\p{L}\d]+/gu, " "),
  trim,
  toLowerCase
);

export const snakeCase = pipe(lowerWords, replaceAll(" ", "_"));

// A word starting with a digit keeps a separator: "v1.2" => "v1_2"
export const camelCase = pipe(
  lowerWords,
  replace(/ (\p{L})/gu, (match, letter) => upperCase(letter)),
  replaceAll(" ", "_")
);

export const pascalCase = pipe(
  camelCase,
  replace(/^\p{L}/u, upperCase)
);
