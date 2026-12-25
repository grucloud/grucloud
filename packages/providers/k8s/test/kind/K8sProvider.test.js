import { describe, it } from "node:test";
import { applyAndDestroy } from "./applyAndDestroy.js";

describe("K8sProvider", function () {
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

  const deploymentContent = {
    metadata: {
      name: deploymentWebName,
      namespace: myNamespace,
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
  };

  const statefulPostgresContent = {
    metadata: {
      name: postgres.statefulSetName,
      namespace: myNamespace,
      labels: {
        app: postgres.label,
      },
    },
    spec: {
      serviceName: "postgres",
      replicas: 1,
      selector: {
        matchLabels: {
          app: postgres.label,
        },
      },
      template: {
        metadata: {
          labels: {
            app: postgres.label,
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
                  name: pv.name,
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
            name: pv.name,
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
  };

  const createResources = () => [
    {
      type: "Namespace",
      properties: ({}) => ({
        metadata: { name: myNamespace },
      }),
    },

    {
      type: "ServiceAccount",
      properties: () => ({
        metadata: { name: serviceAccountName, namespace: myNamespace },
      }),
    },

    {
      type: "ClusterRole",
      properties: () => ({
        apiVersion: "rbac.authorization.k8s.io/v1",
        kind: "ClusterRole",
        metadata: {
          name: clusterRoleName,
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
    },

    {
      type: "ClusterRole",
      properties: () => ({
        metadata: {
          name: clusterRoleBindingName,
          labels: {
            "app.kubernetes.io/name": "alb-ingress-controller",
          },
        },
        roleRef: {
          apiGroup: "rbac.authorization.k8s.io",
          kind: "ClusterRole",
          name: clusterRoleName,
        },
        subjects: [
          {
            kind: "ServiceAccount",
            name: serviceAccountName,
            namespace: "kube-system",
          },
        ],
      }),
    },

    {
      type: "ClusterRole",
      properties: () => ({ metadata: { name: roleName } }),
    },

    {
      type: "Secret",
      properties: () => ({
        metadata: { name: secretName, namespace: myNamespace },
      }),
    },

    {
      type: "ConfigMap",
      properties: () => ({
        metadata: { name: configMapName, namespace: myNamespace },
        data: {
          POSTGRES_USER: "dbuser",
          POSTGRES_PASSWORD: "peggy went to the market",
          POSTGRES_DB: "main",
        },
      }),
    },

    {
      type: "StorageClass",
      properties: () => ({
        metadata: { name: storageClassName },
        provisioner: "kubernetes.io/no-provisioner",
        volumeBindingMode: "WaitForFirstConsumer",
      }),
    },

    {
      type: "Service",
      properties: () => ({
        metadata: { name: serviceWebName, namespace: myNamespace },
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
    },

    {
      type: "PersistentVolume",
      properties: () => ({
        metadata: { name: pv.name },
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
    },

    {
      type: "Deployment",
      properties: () => deploymentContent,
    },

    {
      type: "StatefulSet",
      properties: () => statefulPostgresContent,
    },
  ];

  it("k8s deployment apply and destroy", () =>
    applyAndDestroy(createResources));
});
