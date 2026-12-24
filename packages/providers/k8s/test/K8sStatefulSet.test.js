import assert from "node:assert";
import { before, describe, it } from "node:test";
import { pipe } from "riocuru";
import { K8sProvider } from "../K8sProvider.js";
import {
  testPlanDeploy,
  testPlanDestroy,
} from "@grucloud/core/E2ETestUtils.js";

describe.skip("K8sStatefulSet", function () {
  const state = {};
  const myNamespace = "test-statefulset";
  const pv = { name: "pv-db" };

  const postgres = {
    statefulSetName: "postgres-statefulset",
    label: "db",
  };

  const types = [
    "StatefulSet",
    "StorageClass",
    "PersistentVolume",
    "PersistentVolumeClaim",
  ];

  before(function () {
    state.provider = K8sProvider({
      config: state.config.k8s,
    });

    state.namespace = state.provider.makeNamespace({
      properties: ({}) => ({
        metadata: {
          name: myNamespace,
        },
      }),
    });

    state.persistentVolume = state.provider.makePersistentVolume({
      name: pv.name,
      dependencies: { namespace: state.namespace },
      properties: () => ({
        spec: {
          accessModes: ["ReadWriteOnce"],
          capacity: {
            storage: "2Gi",
          },
          hostPath: {
            path: "/data/pv0001/",
          },
        },
      }),
    });

    const statefulPostgresContent = ({ label, pvName }) => ({
      metadata: {
        labels: {
          app: label,
        },
      },
      spec: {
        serviceName: "postgres",
        replicas: 1,
        selector: {
          matchLabels: {
            app: label,
          },
        },
        template: {
          metadata: {
            labels: {
              app: label,
            },
          },
          spec: {
            containers: [
              {
                name: "postgres",
                image: "postgres:10-alpine",
                ports: [
                  {
                    containerPort: 5432,
                    name: "postgres",
                  },
                ],
                volumeMounts: [
                  {
                    name: pvName,
                    mountPath: "/var/lib/postgresql",
                  },
                ],
              },
            ],
          },
        },
        volumeClaimTemplates: [
          {
            metadata: {
              name: pvName,
            },
            spec: {
              accessModes: ["ReadWriteOnce"],
              resources: {
                requests: {
                  storage: "1Gi",
                },
              },
            },
          },
        ],
      },
    });

    state.statefulSetPostgres = state.provider.makeStatefulSet({
      name: postgres.statefulSetName,
      dependencies: {
        namespace: state.namespace,
        persistentVolume: state.persistentVolume,
      },
      properties: ({ dependencies: {} }) =>
        pipe(
          () => ({
            label: postgres.label,
            pvName: pv.name,
          }),
          statefulPostgresContent
        )(),
    });
    return state.provider.start();
  });

  it(
    "k8s statefulset apply and destroy",
    pipe(
      () => ({ provider: state.provider, types }),
      testPlanDeploy,
      () => ({ provider: state.provider, types }),
      testPlanDestroy
    )
  );
});
