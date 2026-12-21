export const toTagName = ({ name, tag }) => `${name}${tag}`;
export const fromTagName = ({ name, tag }) => name?.replace(tag, "");
export const hasTag = ({ name = "", tag }) => name.includes(tag);
