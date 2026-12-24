import assert from "node:assert";
import { before, describe, it } from "node:test";
import { pipe } from "riocuru";
import { K8sProvider } from "../K8sProvider.js";
import {
  testPlanDeploy,
  testPlanDestroy,
} from "@grucloud/core/E2ETestUtils.js";

describe("K8sProvider", function () {
  const state = {};

  const myNamespace = "test";

  const deploymentWebName = "web-deployment";

  const configMapName = "postgres-config-map";
  const storageClassName = "my-storage-class";

  const serviceWebName = "web-service";

  const serviceAccountName = "sa-test";

  const secretName = "pg-secret";

  const clusterRoleName = "cluster-role";

  const clusterRoleBindingName = "cluster-binding-role";

  const roleName = "aws-load-balancer-controller-leader-election-role";

  const labelApp = "web";
  const pv = { name: "pv-db" };

  const postgres = {
    statefulSetName: "postgres-statefulset",
    label: "db",
  };

  before(function () {
    state.provider = K8sProvider({
      config: () => ({}),
    });

    state.namespace = state.provider.makeNamespace({
      properties: ({}) => ({
        metadata: {
          name: myNamespace,
        },
      }),
    });

    state.serviceAccount = state.provider.makeServiceAccount({
      name: serviceAccountName,
      dependencies: { namespace: state.namespace },
      properties: () => ({}),
    });

    state.clusterRole = state.provider.makeClusterRole({
      name: clusterRoleName,
      properties: () => ({
        apiVersion: "rbac.authorization.k8s.io/v1",
        kind: "ClusterRole",
        metadata: {
          labels: {
            "app.kubernetes.io/name": "alb-ingress-controller",
          },
        },
        rules: [
          {
            apiGroups: ["", "extensions"],
            resources: [
              "configmaps",
              "endpoints",
              "events",
              "ingresses",
              "ingresses/status",
              "services",
              "pods/status",
            ],
            verbs: ["create", "get", "list", "update", "watch", "patch"],
          },
          {
            apiGroups: ["", "extensions"],
            resources: ["nodes", "pods", "secrets", "services", "namespaces"],
            verbs: ["get", "list", "watch"],
          },
        ],
      }),
    });

    state.clusterRoleBinding = state.provider.makeClusterRole({
      name: clusterRoleBindingName,
      dependencies: {
        clusterRole: state.clusterRole,
        serviceAccount: state.serviceAccount,
      },
      properties: () => ({
        metadata: {
          labels: {
            "app.kubernetes.io/name": "alb-ingress-controller",
          },
        },
        roleRef: {
          apiGroup: "rbac.authorization.k8s.io",
          kind: "ClusterRole",
          name: state.clusterRole.name,
        },
        subjects: [
          {
            kind: "ServiceAccount",
            name: state.serviceAccount.name,
            namespace: "kube-system",
          },
        ],
      }),
    });

    state.role = state.provider.makeClusterRole({
      name: roleName,
      properties: () => ({}),
    });

    state.secret = state.provider.makeSecret({
      name: secretName,
      dependencies: { namespace: state.namespace },
      properties: () => ({}),
    });

    state.configMap = state.provider.makeConfigMap({
      name: configMapName,
      dependencies: { namespace: state.namespace },
      properties: () => ({
        data: {
          POSTGRES_USER: "dbuser",
          POSTGRES_PASSWORD: "peggy went to the market",
          POSTGRES_DB: "main",
        },
      }),
    });

    state.storageClass = state.provider.makeStorageClass({
      name: storageClassName,
      properties: () => ({
        provisioner: "kubernetes.io/no-provisioner",
        volumeBindingMode: "WaitForFirstConsumer",
      }),
    });

    state.serviceWeb = state.provider.makeService({
      name: serviceWebName,
      dependencies: { namespace: state.namespace },
      properties: () => ({
        spec: {
          selector: {
            app: labelApp,
          },
          ports: [
            {
              protocol: "TCP",
              port: 80,
              targetPort: 80,
            },
          ],
        },
      }),
    });

    state.ingress = state.provider.makeIngress({
      name: "ingress",
      dependencies: {
        namespace: state.namespace,
        serviceWeb: state.serviceWeb,
      },
      properties: () => ({
        spec: {
          rules: [
            {
              http: {
                paths: [
                  {
                    path: "/",
                    pathType: "Prefix",
                    backend: {
                      service: {
                        name: serviceWebName,
                        port: {
                          number: 80,
                        },
                      },
                    },
                  },
                ],
              },
            },
          ],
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

    const deploymentContent = ({ labelApp }) => ({
      metadata: {
        labels: {
          app: labelApp,
        },
      },
      spec: {
        replicas: 3,
        selector: {
          matchLabels: {
            app: labelApp,
          },
        },
        template: {
          metadata: {
            labels: {
              app: labelApp,
            },
          },
          spec: {
            containers: [
              {
                name: "nginx",
                image: "nginx:1.14.2",
                ports: [
                  {
                    containerPort: 80,
                  },
                ],
              },
            ],
          },
        },
      },
    });

    state.deployment = state.provider.makeDeployment({
      name: deploymentWebName,
      dependencies: {
        namespace: state.namespace,
        configMap: state.configMap,
      },
      properties: ({ dependencies: { configMap } }) =>
        pipe(() => ({ labelApp, configMap }), deploymentContent)(),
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
                env: [
                  {
                    name: "POSTGRES_USER",
                    valueFrom: {
                      configMapKeyRef: {
                        name: configMapName,
                        key: "POSTGRES_USER",
                      },
                    },
                  },

                  {
                    name: "POSTGRES_PASSWORD",
                    valueFrom: {
                      configMapKeyRef: {
                        name: configMapName,
                        key: "POSTGRES_PASSWORD",
                      },
                    },
                  },
                  {
                    name: "POSTGRES_DB",
                    valueFrom: {
                      configMapKeyRef: {
                        name: configMapName,
                        key: "POSTGRES_DB",
                      },
                    },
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
        configMap: state.configMap,
        persistentVolume: state.persistentVolume,
      },
      properties: ({ dependencies: { configMap } }) =>
        pipe(
          () => ({
            label: postgres.label,
            configMap,
            pvName: pv.name,
          }),
          statefulPostgresContent
        )(),
    });
    return state.provider.start();
  });

  it(
    "k8s deployment apply and destroy",
    pipe(
      () => ({ provider: state.provider }),
      testPlanDeploy,
      () => ({ provider: state.provider }),
      testPlanDestroy
    )
  );
});
