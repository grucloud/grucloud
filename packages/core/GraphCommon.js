import {
  pick,
  prepend,
  append,
  gte,
  isEmpty,
  pipe,
  size,
  switchCase,
  when,
} from "riocuru";
import { pascalCase } from "@grucloud/change-case";

const NodeNameMaxLength = 32;

export const optionsDefault = pick(["kind"]);

export const formatNodeName = when(
  gte(size, NodeNameMaxLength),
  (name) => `${name.substring(0, NodeNameMaxLength)}...`
);

export const formatNamespace = when(isEmpty, "");

const buildTitle = switchCase(isEmpty, "", prepend("Project "));
const buildSubtitle = pipe(pascalCase, append(" Diagram"));

// The input of renderGraph
export const buildGraph = ({ options: { title, kind }, frames, arrows }) => ({
  title: buildTitle(title),
  subtitle: buildSubtitle(kind),
  frames,
  arrows,
});

export const buildProviderFrame = ({ providerName, frames }) => ({
  title: `Provider ${providerName}`,
  frames,
});
