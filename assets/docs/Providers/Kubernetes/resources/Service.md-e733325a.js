// docs/Providers/Kubernetes/resources/Service.md
var frontmatter = {
	"id": "Service",
	"title": "Service"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a NodePort service for a Deployment",
			"id": "create-a-node-port-service-for-a-deployment",
			"level": 3,
			"children": []
		}, {
			"value": "Create a Headless Service for a StatefulSet",
			"id": "create-a-headless-service-for-a-stateful-set",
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
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="service">Service</h1>
<p>Provides a <a href="https://kubernetes.io/docs/concepts/services-networking/service/">Kubernetes Service</a></p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-node-port-service-for-a-deployment">Create a NodePort service for a Deployment</h3>
<p>This example creates a NodePort service for use with a Deployment:</p>
<pre><code class="language-js hljs" data-code="const appLabel = &quot;myLabel&quot;;

provider.makeService({
  properties: () => ({
    metadata: {
      name: &quot;myService&quot;,
      namespace: &quot;monitoring&quot;,
    },
    spec: {
      selector: {
        app: appLabel,
      },
      type: &quot;NodePort&quot;,
      ports: [
        {
          protocol: &quot;TCP&quot;,
          port: 80,
          targetPort: 8080,
        },
      ],
    },
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> appLabel = <span class="hljs-string">"myLabel"</span>;

provider.<span class="hljs-title function_">makeService</span>({
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">name</span>: <span class="hljs-string">"myService"</span>,
      <span class="hljs-attr">namespace</span>: <span class="hljs-string">"monitoring"</span>,
    },
    <span class="hljs-attr">spec</span>: {
      <span class="hljs-attr">selector</span>: {
        <span class="hljs-attr">app</span>: appLabel,
      },
      <span class="hljs-attr">type</span>: <span class="hljs-string">"NodePort"</span>,
      <span class="hljs-attr">ports</span>: [
        {
          <span class="hljs-attr">protocol</span>: <span class="hljs-string">"TCP"</span>,
          <span class="hljs-attr">port</span>: <span class="hljs-number">80</span>,
          <span class="hljs-attr">targetPort</span>: <span class="hljs-number">8080</span>,
        },
      ],
    },
  }),
});
</code></pre>
<h3 id="create-a-headless-service-for-a-stateful-set">Create a Headless Service for a StatefulSet</h3>
<p>This example creates a Headless service for use with a StatefulSet:</p>
<pre><code class="language-js hljs" data-code="const appLabel = &quot;db&quot;;

const service = provider.makeService({
  name: &quot;postgres-service&quot;,
  dependencies: { namespace },
  properties: () => ({
    metadata: {
      name: &quot;postgres-service&quot;,
      namespace: &quot;pg&quot;,
    },
    spec: {
      selector: {
        app: appLabel,
      },
      clusterIP: &quot;None&quot;, // Headless service
      ports: [
        {
          protocol: &quot;TCP&quot;,
          port: &quot;5432&quot;,
          targetPort: &quot;5432&quot;,
        },
      ],
    },
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> appLabel = <span class="hljs-string">"db"</span>;

<span class="hljs-keyword">const</span> service = provider.<span class="hljs-title function_">makeService</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"postgres-service"</span>,
  <span class="hljs-attr">dependencies</span>: { namespace },
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">name</span>: <span class="hljs-string">"postgres-service"</span>,
      <span class="hljs-attr">namespace</span>: <span class="hljs-string">"pg"</span>,
    },
    <span class="hljs-attr">spec</span>: {
      <span class="hljs-attr">selector</span>: {
        <span class="hljs-attr">app</span>: appLabel,
      },
      <span class="hljs-attr">clusterIP</span>: <span class="hljs-string">"None"</span>, <span class="hljs-comment">// Headless service</span>
      <span class="hljs-attr">ports</span>: [
        {
          <span class="hljs-attr">protocol</span>: <span class="hljs-string">"TCP"</span>,
          <span class="hljs-attr">port</span>: <span class="hljs-string">"5432"</span>,
          <span class="hljs-attr">targetPort</span>: <span class="hljs-string">"5432"</span>,
        },
      ],
    },
  }),
});
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/starhackit/base/charts/rest-server.js#L129">NodePort service for rest server</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/packages/modules/k8s/postgres/iac.js#L159">Headless service for postgres</a></p>
</li>
</ul>
<h2 id="listing">Listing</h2>
<p>The following command lists only the <strong>Service</strong> type and services created by GruCloud:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Service --our
" style="position: relative;">gc l -t Service --our
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 2 providers: aws, k8s
✓ aws
  ✓ Initialising
  ✓ Listing
✓ k8s
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 7 Service from k8s                                                                │
├───────────────────────────────────┬────────────────────────────────────────┬──────┤
│ Name                              │ Data                                   │ Our  │
├───────────────────────────────────┼────────────────────────────────────────┼──────┤
│ cert-manager                      │ metadata:                              │ Yes  │
│                                   │   name: cert-manager                   │      │
│                                   │   namespace: cert-manager              │      │
│                                   │   selfLink: /api/v1/namespaces/cert-m… │      │
│                                   │   uid: a6d32acc-800d-4f3a-8b67-d4e222… │      │
│                                   │   resourceVersion: 117972              │      │
│                                   │   creationTimestamp: 2021-03-23T15:36… │      │
│                                   │   labels:                              │      │
│                                   │     app: cert-manager                  │      │
│                                   │     app.kubernetes.io/component: cont… │      │
│                                   │     app.kubernetes.io/instance: cert-… │      │
│                                   │     app.kubernetes.io/name: cert-mana… │      │
│                                   │   annotations:                         │      │
│                                   │     CreatedByProvider: k8s             │      │
│                                   │     ManagedBy: GruCloud                │      │
│                                   │     Name: cert-manager                 │      │
│                                   │     stage: dev                         │      │
│                                   │ spec:                                  │      │
│                                   │   ports:                               │      │
│                                   │     - protocol: TCP                    │      │
│                                   │       port: 9402                       │      │
│                                   │       targetPort: 9402                 │      │
│                                   │   selector:                            │      │
│                                   │     app.kubernetes.io/component: cont… │      │
│                                   │     app.kubernetes.io/instance: cert-… │      │
│                                   │     app.kubernetes.io/name: cert-mana… │      │
│                                   │   clusterIP: 10.100.5.226              │      │
│                                   │   type: ClusterIP                      │      │
│                                   │   sessionAffinity: None                │      │
│                                   │ status:                                │      │
│                                   │   loadBalancer:                        │      │
│                                   │                                        │      │
├───────────────────────────────────┼────────────────────────────────────────┼──────┤
" style="position: relative;">Listing resources on 2 providers: aws, k8s
✓ aws
  ✓ Initialising
  ✓ Listing
✓ k8s
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 7 Service from k8s                                                                │
├───────────────────────────────────┬────────────────────────────────────────┬──────┤
│ Name                              │ Data                                   │ Our  │
├───────────────────────────────────┼────────────────────────────────────────┼──────┤
│ cert-manager                      │ metadata:                              │ Yes  │
│                                   │   name: cert-manager                   │      │
│                                   │   namespace: cert-manager              │      │
│                                   │   selfLink: /api/v1/namespaces/cert-m… │      │
│                                   │   uid: a6d32acc-800d-4f3a-8b67-d4e222… │      │
│                                   │   resourceVersion: 117972              │      │
│                                   │   creationTimestamp: 2021-03-23T15:36… │      │
│                                   │   labels:                              │      │
│                                   │     app: cert-manager                  │      │
│                                   │     app.kubernetes.io/component: cont… │      │
│                                   │     app.kubernetes.io/instance: cert-… │      │
│                                   │     app.kubernetes.io/name: cert-mana… │      │
│                                   │   annotations:                         │      │
│                                   │     CreatedByProvider: k8s             │      │
│                                   │     ManagedBy: GruCloud                │      │
│                                   │     Name: cert-manager                 │      │
│                                   │     stage: dev                         │      │
│                                   │ spec:                                  │      │
│                                   │   ports:                               │      │
│                                   │     - protocol: TCP                    │      │
│                                   │       port: 9402                       │      │
│                                   │       targetPort: 9402                 │      │
│                                   │   selector:                            │      │
│                                   │     app.kubernetes.io/component: cont… │      │
│                                   │     app.kubernetes.io/instance: cert-… │      │
│                                   │     app.kubernetes.io/name: cert-mana… │      │
│                                   │   clusterIP: 10.100.5.226              │      │
│                                   │   type: ClusterIP                      │      │
│                                   │   sessionAffinity: None                │      │
│                                   │ status:                                │      │
│                                   │   loadBalancer:                        │      │
│                                   │                                        │      │
├───────────────────────────────────┼────────────────────────────────────────┼──────┤
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
