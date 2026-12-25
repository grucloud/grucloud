import {
  all,
  and,
  assign,
  callProp,
  eq,
  filter,
  filterOut,
  every,
  find,
  flatMap,
  get,
  identity,
  isEmpty,
  isIn,
  map,
  not,
  or,
  pipe,
  pluck,
  size,
  switchCase,
  tap,
  uniq,
} from "riocuru";
import { configProviderDefault } from "./Common.js";

const { projectNameKey } = configProviderDefault;

const isProjectTag = or(
  eq(get("Key"), projectNameKey),
  eq(get("key"), projectNameKey),
  eq(get("TagKey"), projectNameKey)
);

const tagValue = ({ Value, value, TagValue } = {}) =>
  Value ?? value ?? TagValue;

// The tags are { [key]: value }, or an array of { Key, Value }, { key, value } or { TagKey, TagValue }
const projectOfTags = switchCase(
  Array.isArray,
  pipe(find(isProjectTag), tagValue),
  get(projectNameKey)
);

const projectOfLive = pipe(
  ({ Tags, TagsList, tags, labels, Tagging }) => [
    Tags,
    TagsList,
    tags,
    labels,
    Tagging?.TagSet,
  ],
  map(projectOfTags),
  find(identity)
);

// Adds taggedProject, the project written in the tags of each resource.
// The generator removes these tags from the resources afterwards.
export const addTaggedProject = map(
  assign({ taggedProject: pipe(get("live", {}), projectOfLive) })
);

const isTagged = get("taggedProject");

const uris = pluck("uri");
const usersOf = pipe(flatMap(get("usedBy")), uris);

// The resources without a project which use a resource of another project, and are not used with ours:
// the routes, the rules of the security groups, etc.
const findAttached = ({ others, ours, unknown }) =>
  pipe(
    unknown,
    filter(
      and(
        pipe(get("uri"), isIn(usersOf(others))),
        not(pipe(get("uri"), isIn(usersOf(ours))))
      )
    )
  );

const logSkipped = ({ others, skipped }) =>
  console.log(
    `Skipped ${size(skipped)} resources of other projects: ${pipe(
      others,
      pluck("taggedProject"),
      uniq,
      callProp("join", ", ")
    )}.`
  );

const findSkipped = ({ projectName, providerName }) =>
  pipe(
    filter(eq(get("providerName"), providerName)),
    all({
      ours: filter(or(get("managedByUs"), eq(isTagged, projectName))),
      others: filter(
        and(isTagged, not(get("managedByUs")), not(eq(isTagged, projectName)))
      ),
      unknown: filter(and(not(isTagged), not(get("managedByUs")))),
    }),
    assign({ attached: findAttached }),
    ({ others, attached }) => ({
      others,
      candidates: [...others, ...attached],
    }),
    // A resource of another project used by one of ours is a dependency: keep it.
    assign({
      skipped: ({ candidates }) =>
        pipe(
          candidates,
          filter(
            pipe(get("usedBy"), every(pipe(get("uri"), isIn(uris(candidates)))))
          )
        ),
    })
  );

// Leaves out the resources deployed by the other GruCloud projects of the account.
export const omitOtherProjects =
  ({ projectName, providerName }) =>
  (resources) =>
    pipe(
      resources,
      findSkipped({ projectName, providerName }),
      tap.if(pipe(get("skipped"), not(isEmpty)), logSkipped),
      ({ skipped }) =>
        pipe(resources, filterOut(pipe(get("uri"), isIn(uris(skipped)))))
    );
