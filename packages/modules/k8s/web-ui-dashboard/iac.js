const Dashboard = require("./resources");
exports.hooks = [];

const adminUsername = "dashboard-admin-user";

exports.createResources = () => [
  {
    type: "ServiceAccount",
    properties: () => ({
      metadata: { name: adminUsername, namespace: "kubernetes-dashboard" },
    }),
  },

  {
    type: "ClusterRoleBinding",
    properties: () => ({
      metadata: { name: adminUsername },
      roleRef: {
        apiGroup: "rbac.authorization.k8s.io",
        kind: "ClusterRole",
        name: "cluster-admin",
      },
      subjects: [
        {
          kind: "ServiceAccount",
          name: adminUsername,
          namespace: "kubernetes-dashboard",
        },
      ],
    }),
  },

  ...Dashboard.createResources(),
];
