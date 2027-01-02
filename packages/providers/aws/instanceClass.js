import { replace } from "riocuru";

// "db.r6g.2xl" => "db.r6g.2xlarge": the price lists of the databases shorten most of the sizes.
export const toInstanceClass = replace(/(\.\d*)xl$/, "$1xlarge");
