import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ElastiCache", async function () {
  it("CacheCluster", () =>
    pipe([
      () => ({
        groupType: "ElastiCache::CacheCluster",
        livesNotFound: ({ config }) => [
          {
            CacheClusterId: "cluster-12345",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("CacheParameterGroup", () =>
    pipe([
      () => ({
        groupType: "ElastiCache::CacheParameterGroup",
        livesNotFound: ({ config }) => [
          {
            CacheParameterGroupName: "p-12345",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("CacheSubnetGroup", () =>
    pipe([
      () => ({
        groupType: "ElastiCache::CacheSubnetGroup",
        livesNotFound: ({ config }) => [
          {
            CacheSubnetGroupName: "s-12345",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("ReplicationGroup", () =>
    pipe([
      () => ({
        groupType: "ElastiCache::ReplicationGroup",
        livesNotFound: ({ config }) => [
          {
            ReplicationGroupId: "r-12345",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("GlobalReplicationGroup", () =>
    pipe([
      () => ({
        groupType: "ElastiCache::GlobalReplicationGroup",
        livesNotFound: ({ config }) => [{ GlobalReplicationGroupId: "g-123" }],
      }),
      awsResourceTest,
    ])());
  it("User", () =>
    pipe([
      () => ({
        groupType: "ElastiCache::User",
        livesNotFound: ({ config }) => [
          {
            UserId: "user-12345",
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("UserGroup", () =>
    pipe([
      () => ({
        groupType: "ElastiCache::UserGroup",
        livesNotFound: ({ config }) => [
          {
            UserGroupId: "user-12345",
          },
        ],
      }),
      awsResourceTest,
    ])());
});
