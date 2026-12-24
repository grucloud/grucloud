// docs/Providers/Kubernetes/resources/Ingress.md
var frontmatter = {
	"id": "Ingress",
	"title": "Ingress"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a Ingress for minikube",
			"id": "create-a-ingress-for-minikube",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Source Code Examples",
		"id": "source-code-examples",
		"level": 2,
		"children": []
	},
	{
		"value": "Listing",
		"id": "listing",
		"level": 2,
		"children": []
	},
	{
		"value": "Dependencies",
		"id": "dependencies",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="ingress">Ingress</h1>
<p>Provides a <a href="https://kubernetes.io/docs/concepts/services-networking/ingress/">Kubernetes Ingress</a></p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-ingress-for-minikube">Create a Ingress for minikube</h3>
<pre><code class="language-js hljs" data-code="exports.createIngress = async ({
  provider,
  config: { restServer, ui },
  resources: { namespace, serviceWebServer, serviceRestServer },
}) => {
  return provider.makeIngress({
    dependencies: {
      serviceWebServer,
      serviceRestServer,
    },
    properties: () => ({
      metadata: {
        name: &quot;ingress&quot;,
        namespace: &quot;myNamespace&quot;
        annotations: {
          &quot;nginx.ingress.kubernetes.io/use-regex&quot;: &quot;true&quot;,
        },
      },
      spec: {
        rules: [
          {
            http: {
              paths: [
                {
                  path: &quot;/api/.*&quot;,
                  pathType: &quot;Prefix&quot;,
                  backend: {
                    service: {
                      name: restServer.serviceName,
                      port: {
                        number: restServer.port,
                      },
                    },
                  },
                },
              ],
            },
          },
          {
            http: {
              paths: [
                {
                  path: &quot;/.*&quot;,
                  pathType: &quot;Prefix&quot;,
                  backend: {
                    service: {
                      name: ui.serviceName,
                      port: {
                        number: ui.port,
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
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createIngress</span> = <span class="hljs-keyword">async</span> ({
  provider,
  <span class="hljs-attr">config</span>: { restServer, ui },
  <span class="hljs-attr">resources</span>: { namespace, serviceWebServer, serviceRestServer },
}) =&gt; {
  <span class="hljs-keyword">return</span> provider.<span class="hljs-title function_">makeIngress</span>({
    <span class="hljs-attr">dependencies</span>: {
      serviceWebServer,
      serviceRestServer,
    },
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">metadata</span>: {
        <span class="hljs-attr">name</span>: <span class="hljs-string">"ingress"</span>,
        <span class="hljs-attr">namespace</span>: <span class="hljs-string">"myNamespace"</span>
        <span class="hljs-attr">annotations</span>: {
          <span class="hljs-string">"nginx.ingress.kubernetes.io/use-regex"</span>: <span class="hljs-string">"true"</span>,
        },
      },
      <span class="hljs-attr">spec</span>: {
        <span class="hljs-attr">rules</span>: [
          {
            <span class="hljs-attr">http</span>: {
              <span class="hljs-attr">paths</span>: [
                {
                  <span class="hljs-attr">path</span>: <span class="hljs-string">"/api/.*"</span>,
                  <span class="hljs-attr">pathType</span>: <span class="hljs-string">"Prefix"</span>,
                  <span class="hljs-attr">backend</span>: {
                    <span class="hljs-attr">service</span>: {
                      <span class="hljs-attr">name</span>: restServer.<span class="hljs-property">serviceName</span>,
                      <span class="hljs-attr">port</span>: {
                        <span class="hljs-attr">number</span>: restServer.<span class="hljs-property">port</span>,
                      },
                    },
                  },
                },
              ],
            },
          },
          {
            <span class="hljs-attr">http</span>: {
              <span class="hljs-attr">paths</span>: [
                {
                  <span class="hljs-attr">path</span>: <span class="hljs-string">"/.*"</span>,
                  <span class="hljs-attr">pathType</span>: <span class="hljs-string">"Prefix"</span>,
                  <span class="hljs-attr">backend</span>: {
                    <span class="hljs-attr">service</span>: {
                      <span class="hljs-attr">name</span>: ui.<span class="hljs-property">serviceName</span>,
                      <span class="hljs-attr">port</span>: {
                        <span class="hljs-attr">number</span>: ui.<span class="hljs-property">port</span>,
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
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/starhackit/minikube/ingress.js#L14">ingress on minikube</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/starhackit/eks-lbc/eksIngress.js#L15">ingress on EKS</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>The following command list only the <strong>Ingress</strong> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Ingress
" style="position: relative;">gc l -t Ingress
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 2 providers: aws, k8s
✓ aws
  ✓ Initialising
  ✓ Listing
✓ k8s
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Ingress from k8s                                                                                        │
├──────────┬─────────────────────────────────────────────────────────────────────────────────────────┬──────┤
│ Name     │ Data                                                                                    │ Our  │
├──────────┼─────────────────────────────────────────────────────────────────────────────────────────┼──────┤
│ ingress  │ metadata:                                                                               │ Yes  │
│          │   name: ingress                                                                         │      │
│          │   namespace: default                                                                    │      │
│          │   selfLink: /apis/networking.k8s.io/v1beta1/namespaces/default/ingresses/ingress        │      │
│          │   uid: 03fe436f-8ae8-4fbe-b592-917f18d296ad                                             │      │
│          │   resourceVersion: 132466                                                               │      │
│          │   generation: 1                                                                         │      │
│          │   creationTimestamp: 2021-03-23T15:36:28Z                                               │      │
│          │   annotations:                                                                          │      │
│          │     CreatedByProvider: k8s                                                              │      │
│          │     ManagedBy: GruCloud                                                                 │      │
│          │     Name: ingress                                                                       │      │
│          │     alb.ingress.kubernetes.io/certificate-arn: arn:aws:acm:eu-west-2:840541460064:cert… │      │
│          │     alb.ingress.kubernetes.io/listen-ports: [{&quot;HTTPS&quot;:443}, {&quot;HTTP&quot;:80}]                │      │
│          │     alb.ingress.kubernetes.io/scheme: internet-facing                                   │      │
│          │     kubernetes.io/ingress.class: alb                                                    │      │
│          │     stage: dev                                                                          │      │
│          │   finalizers:                                                                           │      │
│          │     - &quot;ingress.k8s.aws/resources&quot;                                                       │      │
│          │ spec:                                                                                   │      │
│          │   rules:                                                                                │      │
│          │     - http:                                                                             │      │
│          │         paths:                                                                          │      │
│          │           - path: /api/*                                                                │      │
│          │             pathType: Prefix                                                            │      │
│          │             backend:                                                                    │      │
│          │               serviceName: rest                                                         │      │
│          │               servicePort: 9000                                                         │      │
│          │     - http:                                                                             │      │
│          │         paths:                                                                          │      │
│          │           - path: /*                                                                    │      │
│          │             pathType: Prefix                                                            │      │
│          │             backend:                                                                    │      │
│          │               serviceName: web                                                          │      │
│          │               servicePort: 80                                                           │      │
│          │ status:                                                                                 │      │
│          │   loadBalancer:                                                                         │      │
│          │     ingress:                                                                            │      │
│          │       - hostname: k8s-default-ingress-e514cce9f1-51015254.eu-west-2.elb.amazonaws.com   │      │
│          │                                                                                         │      │
└──────────┴─────────────────────────────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                                                      │
├────────────────────┬─────────────────────────────────────────────────────────────────────────────────────┤
│ Ingress            │ ingress                                                                             │
└────────────────────┴─────────────────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 2 providers
Command &quot;gc l -t Ingress&quot; executed in 4s
" style="position: relative;">Listing resources on 2 providers: aws, k8s
✓ aws
  ✓ Initialising
  ✓ Listing
✓ k8s
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Ingress from k8s                                                                                        │
├──────────┬─────────────────────────────────────────────────────────────────────────────────────────┬──────┤
│ Name     │ Data                                                                                    │ Our  │
├──────────┼─────────────────────────────────────────────────────────────────────────────────────────┼──────┤
│ ingress  │ metadata:                                                                               │ Yes  │
│          │   name: ingress                                                                         │      │
│          │   namespace: default                                                                    │      │
│          │   selfLink: /apis/networking.k8s.io/v1beta1/namespaces/default/ingresses/ingress        │      │
│          │   uid: 03fe436f-8ae8-4fbe-b592-917f18d296ad                                             │      │
│          │   resourceVersion: 132466                                                               │      │
│          │   generation: 1                                                                         │      │
│          │   creationTimestamp: 2021-03-23T15:36:28Z                                               │      │
│          │   annotations:                                                                          │      │
│          │     CreatedByProvider: k8s                                                              │      │
│          │     ManagedBy: GruCloud                                                                 │      │
│          │     Name: ingress                                                                       │      │
│          │     alb.ingress.kubernetes.io/certificate-arn: arn:aws:acm:eu-west-2:840541460064:cert… │      │
│          │     alb.ingress.kubernetes.io/listen-ports: [{"HTTPS":443}, {"HTTP":80}]                │      │
│          │     alb.ingress.kubernetes.io/scheme: internet-facing                                   │      │
│          │     kubernetes.io/ingress.class: alb                                                    │      │
│          │     stage: dev                                                                          │      │
│          │   finalizers:                                                                           │      │
│          │     - "ingress.k8s.aws/resources"                                                       │      │
│          │ spec:                                                                                   │      │
│          │   rules:                                                                                │      │
│          │     - http:                                                                             │      │
│          │         paths:                                                                          │      │
│          │           - path: /api/*                                                                │      │
│          │             pathType: Prefix                                                            │      │
│          │             backend:                                                                    │      │
│          │               serviceName: rest                                                         │      │
│          │               servicePort: 9000                                                         │      │
│          │     - http:                                                                             │      │
│          │         paths:                                                                          │      │
│          │           - path: /*                                                                    │      │
│          │             pathType: Prefix                                                            │      │
│          │             backend:                                                                    │      │
│          │               serviceName: web                                                          │      │
│          │               servicePort: 80                                                           │      │
│          │ status:                                                                                 │      │
│          │   loadBalancer:                                                                         │      │
│          │     ingress:                                                                            │      │
│          │       - hostname: k8s-default-ingress-e514cce9f1-51015254.eu-west-2.elb.amazonaws.com   │      │
│          │                                                                                         │      │
└──────────┴─────────────────────────────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                                                      │
├────────────────────┬─────────────────────────────────────────────────────────────────────────────────────┤
│ Ingress            │ ingress                                                                             │
└────────────────────┴─────────────────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 2 providers
Command "gc l -t Ingress" executed in 4s
</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Namespace">Namespace</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
