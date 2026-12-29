import { omit } from "riocuru";

export const deepOmitByPath = (path) => omit([path]);

export const deepOmit = (paths = []) => omit(paths);
