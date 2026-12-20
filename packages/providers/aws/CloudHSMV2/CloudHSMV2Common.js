import assert from "node:assert";
import { assign, first, get, map, pipe, prepend, tap, values } from "riocuru";

import { createTagger } from "../AwsTagger.js";

export const Tagger = createTagger({
  methodTagResource: "tagResource",
  methodUnTagResource: "untagResource",
  ResourceArn: "ResourceId",
  TagsKey: "TagList",
  UnTagsKey: "TagKeyList",
});

const liveToTags = ({ TagList, ...other }) => ({
  ...other,
  Tags: TagList,
});

const findVpcName =
  ({ lives, config }) =>
  (live) =>
    pipe(
      () => live,
      get("VpcId"),
      tap((id) => {
        assert(id);
      }),
      lives.getById({
        type: "Vpc",
        group: "EC2",
        providerName: config.providerName,
      }),
      get("name", live.VpcId),
      tap((name) => {
        assert(name);
      })
    )();

export const decorateCluster = ({ endpoint, config, lives }) =>
  pipe(
    ({ SubnetMapping, ...other }) => ({
      ...other,
      SubnetIds: values(SubnetMapping),
    }),
    assign({
      ClusterName: pipe(findVpcName({ config, lives }), prepend("cluster::")),
    }),
    liveToTags,
    assign({
      Hsms: ({ Hsms, ClusterName }) =>
        pipe(
          tap((params) => {
            assert(ClusterName);
          }),
          () => Hsms,
          map(
            assign({
              HsmName: pipe(
                get("AvailabilityZone"),
                prepend(`${ClusterName}::`)
              ),
            })
          )
        )(),
    })
  );
