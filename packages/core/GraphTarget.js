import assert from "assert";
import {
  callProp,
  filterOut,
  get,
  groupBy,
  isEmpty,
  isIn,
  map,
  or,
  pipe,
  tap,
  tryCatch,
  values,
} from "riocuru";
import createLogger from "./logger.js";
import { tos } from "./tos.js";
import {
  formatNodeName,
  formatNamespace,
  buildSubGraphClusterNamespace,
  buildSubGraphClusterProvider,
  buildGraphRootLabel,
} from "./GraphCommon.js";
const logger = createLogger({ prefix: "GraphTarget" });

const buildNode =
  ({ cluster }) =>
  (resource) =>
    `"${resource.type}::${resource.name}" [label=<
  <table color='${cluster.node.color}' border="0">
     <tr><td align="text"><FONT color='${
       cluster.node.type.fontColor
     }' POINT-SIZE="${cluster.node.type.pointSize}"><B>${resource.group}::${
      resource.type
    }</B></FONT><br align="left" /></td></tr>
     <tr><td align="text"><FONT color='${
       cluster.node.name.fontColor
     }' POINT-SIZE="${cluster.node.name.pointSize}">${formatNodeName({
      name: resource.name,
    })}</FONT><br align="left" /></td></tr>
  </table>>];\n`;

const buildNodes = ({ options }) =>
  pipe(map(buildNode(options)), callProp("join", "\n"));

const buildEdge =
  ({ options: { edge }, resource }) =>
  (dependency) =>
    `"${resource.type}::${resource.name}" -> "${dependency.type}::${dependency.name}" [color="${edge.color}"];\n`;

const buildNamespaceGraph = ({ options, providerName, namespace, resources }) =>
  pipe(
    () => resources,
    buildNodes({ options, namespace }),
    buildSubGraphClusterNamespace({ namespace, providerName, options })
  )();

const matchesAny = (list) =>
  or(
    pipe(get("group"), isIn(list)),
    pipe(get("type"), isIn(list)),
    pipe(get("groupType"), isIn(list))
  );

const excludeResources = (list = []) => filterOut(matchesAny(list));

const buildSubGraphTargetNode = ({ providerName, resources, options }) =>
  pipe(
    tap(() => {
      logger.debug(`buildSubGraphTargetNode`);
    }),
    () => resources,
    excludeResources(options.typesExclude),
    groupBy("namespace"),
    map.entries(([namespace, resources]) => [
      namespace,
      buildNamespaceGraph({
        providerName,
        options,
        namespace: formatNamespace(namespace),
        resources,
      }),
    ]),
    values,
    callProp("join", "\n"),
    buildSubGraphClusterProvider({ options, providerName })
  )();

const buildSubGraphTargetNodeAssociation = ({ resources, options }) =>
  pipe(
    tap(() => {
      logger.debug(`buildSubGraphTargetNodeAssociation `);
      assert(Array.isArray(resources));
    }),
    () => resources,
    excludeResources(options.typesExclude),
    map((resource) =>
      pipe(
        resource,
        callProp("getDependencyList"),
        tap((deps) => {
          assert(Array.isArray(deps));
        }),
        excludeResources(options.typesExclude),
        map(buildEdge({ options, resource })),
        callProp("join", "\n")
      )
    ),
    filterOut(isEmpty),
    callProp("join", "\n")
  )();

const buildGraphTargetNodes = ({ providers, options }) =>
  pipe(
    () => providers,
    map(
      tryCatch(
        (provider) =>
          buildSubGraphTargetNode({
            providerName: provider.name,
            resources: provider.getTargetResources(),
            options,
          }),
        (error, provider) => ({ error, provider: provider.toString() })
      )
    ),
    tap.if(get("error"), (error) => Promise.reject(error)),
    callProp("join", "\n")
  )();

const buildGraphTargetAssociation = ({ providers, options }) =>
  pipe(
    () => providers,
    map(
      tryCatch(
        (provider) =>
          buildSubGraphTargetNodeAssociation({
            providerName: provider.name,
            resources: provider.getTargetResources(),
            options,
          }),
        (error, provider) =>
          pipe(
            error,
            tap((err) => {
              console.error(err);
            }),
            (err) => ({ error: err, provider: provider.toString() })
          )
      )
    ),
    callProp("join", "\n")
  )();

export const buildGraphTarget = ({ providers, options }) =>
  pipe(
    tap(() => {
      assert(providers);
      logger.info(`buildGraphTarget ${tos(options)}`);
    }),
    () => `digraph graphname {
  ${buildGraphRootLabel({ options })}
  ${buildGraphTargetNodes({ providers, options })}

${buildGraphTargetAssociation({ providers, options })}
}`,
    tap(() => {
      logger.info(`buildGraphTarget done`);
    })
  )();
