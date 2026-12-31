import { eq, find, get, pick, pipe } from "riocuru";

// What a service omits, with its readOnlyFields.json: { omitProperties }
export const readOmitted = ({ createSpecs, type }) =>
  pipe({}, createSpecs, find(eq(get("type"), type)), pick(["omitProperties"]));
