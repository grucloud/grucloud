import { includes, pipe } from "riocuru";

export const toTagName = ({ name, tag }) => `${name}${tag}`;
export const fromTagName = ({ name, tag }) => name?.replace(tag, "");
export const hasTag = ({ name = "", tag }) => pipe(name, includes(tag));
