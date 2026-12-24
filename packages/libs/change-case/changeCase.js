import { callProp, pipe } from "riocuru";

const upperCase = callProp("toUpperCase");

// "getHTTPServer_v2" => "get http server v2"
const lowerWords = pipe(
  // "camelCase" => "camel Case"
  callProp("replace", /([\p{Ll}\d])(\p{Lu})/gu, "$1 $2"),
  // "HTTPServer" => "HTTP Server"
  callProp("replace", /(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2"),
  callProp("replace", /[^\p{L}\d]+/gu, " "),
  callProp("trim"),
  callProp("toLowerCase")
);

export const snakeCase = pipe(lowerWords, callProp("replaceAll", " ", "_"));

// A word starting with a digit keeps a separator: "v1.2" => "v1_2"
export const camelCase = pipe(
  lowerWords,
  callProp("replace", / (\p{L})/gu, (match, letter) => upperCase(letter)),
  callProp("replaceAll", " ", "_")
);

export const pascalCase = pipe(
  camelCase,
  callProp("replace", /^\p{L}/u, upperCase)
);
