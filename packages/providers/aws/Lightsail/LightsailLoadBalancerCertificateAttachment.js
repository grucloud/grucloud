import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, switchCase } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

const findName = () => pipe([get("loadBalancerName")]);

const pickId = pipe([
  tap(({ loadBalancerName, instanceName }) => {
    assert(loadBalancerName);
    assert(instanceName);
  }),
  ({ loadBalancerName, instanceName }) => ({
    loadBalancerName,
    instanceNames: [instanceName],
  }),
]);
const decorate = ({ endpoint, live }) =>
  pipe([
    tap((params) => {
      assert(live);
    }),
    switchCase([
      get("isAttached"),
      ({ name, loadBalancerName }) => ({
        certificateName: name,
        loadBalancerName,
      }),
      () => undefined,
    ]),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html
export const LightsailLoadBalancerCertificateAttachment = ({ compare }) => ({
  type: "LoadBalancerCertificateAttachment",
  package: "lightsail",
  client: "Lightsail",
  propertiesDefault: {},
  omitProperties: ["loadBalancerName"],
  inferName: ({ dependenciesSpec: { certificate } }) =>
    pipe([
      tap((params) => {
        assert(certificate);
      }),
      () => certificate,
    ]),
  cannotBeDeleted: () => () => true,
  dependencies: {
    loadBalancer: {
      type: "LoadBalancer",
      group: "Lightsail",
      parent: true,
      dependencyId: ({ lives, config }) => pipe([get("loadBalancerName")]),
    },
    certificate: {
      type: "Certificate",
      group: "Lightsail",
      dependencyId: ({ lives, config }) => pipe([get("certificateName")]),
    },
  },
  findName,
  findId: findName,
  getByName: ({ getById }) =>
    pipe([
      ({ name, resolvedDependencies: { certificate } }) => ({
        loadBalancerName: certificate.live.loadbalancerName,
        certificateName: certificate.live.certificateName,
      }),
      tap((params) => {
        assert(true);
      }),
      getById({}),
    ]),
  getList: ({ client, endpoint, getById, config }) =>
    pipe([
      () =>
        client.getListWithParent({
          parent: { type: "LoadBalancerCertificate", group: "Lightsail" },
          pickKey: pipe([pick(["loadBalancerName"])]),
          method: "getLoadBalancerTlsCertificates",
          getParam: "tlsCertificates",
          config,
          decorate,
        }),
    ])(),
  configDefault: ({
    properties: { ...otherProps },
    dependencies: { loadBalancer, certificate },
  }) =>
    pipe([
      tap((params) => {
        assert(loadBalancer);
        assert(certificate);
      }),
      () => otherProps,
      defaultsDeep({
        loadBalancerName: loadBalancer.config.loadBalancerName,
        certificateName: certificate.config.certificateName,
      }),
      tap(({ loadBalancerName, certificateName }) => {
        assert(loadBalancerName);
        assert(certificateName);
      }),
    ])(),
  ignoreErrorCodes: ["DoesNotExist"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html#getLoadBalancer-property
  getById: {
    method: "getLoadBalancerTlsCertificates",
    getField: "tlsCertificates",
    pickId: pipe([
      tap(({ loadBalancerName }) => {
        assert(loadBalancerName);
      }),
      pick(["loadBalancerName"]),
    ]),
    decorate: ({ endpoint, live }) =>
      pipe([
        tap((params) => {
          assert(live);
        }),
        switchCase([
          get("isAttached"),
          ({ name, loadBalancerName }) => ({
            certificateName: name,
            loadBalancerName,
          }),
          () => undefined,
        ]),
      ]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html#attachLoadBalancerTlsCertificate-property
  create: {
    filtePayload: pickId,
    method: "attachLoadBalancerTlsCertificate",
    pickCreated: ({ payload }) => pipe([() => payload]),
  },
  // No detach API
});
