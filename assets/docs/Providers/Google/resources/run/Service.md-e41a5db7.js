// docs/Providers/Google/resources/run/Service.md
var frontmatter = {
	"id": "Service",
	"title": "Service"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 3,
		"children": []
	},
	{
		"value": "Properties",
		"id": "properties",
		"level": 3,
		"children": []
	},
	{
		"value": "Used By",
		"id": "used-by",
		"level": 3,
		"children": []
	},
	{
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="service">Service</h1>
<p>Provides a <a href="https://console.cloud.google.com/run">Cloud Run Service</a>:</p>
<pre><code class="language-js hljs" data-code="provider.run.makeService({
  properties: ({ config }) => ({
    apiVersion: &quot;serving.knative.dev/v1&quot;,
    kind: &quot;Service&quot;,
    metadata: {
      name: &quot;starhackit-server&quot;,
    },
    spec: {
      template: {
        metadata: {
          name: &quot;starhackit-server-00005-rud&quot;,
          annotations: {
            &quot;autoscaling.knative.dev/maxScale&quot;: &quot;100&quot;,
          },
        },
        spec: {
          containerConcurrency: 80,
          timeoutSeconds: 300,
          serviceAccountName: \`\${config.projectNumber()}-compute@developer.gserviceaccount.com\`,
          containers: [
            {
              image: &quot;gcr.io/google-samples/hello-app:1.0&quot;,
              resources: {
                limits: {
                  cpu: &quot;2000m&quot;,
                  memory: &quot;512Mi&quot;,
                },
              },
              ports: [
                {
                  name: &quot;http1&quot;,
                  containerPort: 8080,
                },
              ],
            },
          ],
        },
      },
      traffic: [
        {
          percent: 100,
          latestRevision: true,
        },
      ],
    },
  }),
});
" style="position: relative;">provider.<span class="hljs-property">run</span>.<span class="hljs-title function_">makeService</span>({
  <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
    <span class="hljs-attr">apiVersion</span>: <span class="hljs-string">"serving.knative.dev/v1"</span>,
    <span class="hljs-attr">kind</span>: <span class="hljs-string">"Service"</span>,
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">name</span>: <span class="hljs-string">"starhackit-server"</span>,
    },
    <span class="hljs-attr">spec</span>: {
      <span class="hljs-attr">template</span>: {
        <span class="hljs-attr">metadata</span>: {
          <span class="hljs-attr">name</span>: <span class="hljs-string">"starhackit-server-00005-rud"</span>,
          <span class="hljs-attr">annotations</span>: {
            <span class="hljs-string">"autoscaling.knative.dev/maxScale"</span>: <span class="hljs-string">"100"</span>,
          },
        },
        <span class="hljs-attr">spec</span>: {
          <span class="hljs-attr">containerConcurrency</span>: <span class="hljs-number">80</span>,
          <span class="hljs-attr">timeoutSeconds</span>: <span class="hljs-number">300</span>,
          <span class="hljs-attr">serviceAccountName</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.projectNumber()}</span>-compute@developer.gserviceaccount.com\`</span>,
          <span class="hljs-attr">containers</span>: [
            {
              <span class="hljs-attr">image</span>: <span class="hljs-string">"gcr.io/google-samples/hello-app:1.0"</span>,
              <span class="hljs-attr">resources</span>: {
                <span class="hljs-attr">limits</span>: {
                  <span class="hljs-attr">cpu</span>: <span class="hljs-string">"2000m"</span>,
                  <span class="hljs-attr">memory</span>: <span class="hljs-string">"512Mi"</span>,
                },
              },
              <span class="hljs-attr">ports</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"http1"</span>,
                  <span class="hljs-attr">containerPort</span>: <span class="hljs-number">8080</span>,
                },
              ],
            },
          ],
        },
      },
      <span class="hljs-attr">traffic</span>: [
        {
          <span class="hljs-attr">percent</span>: <span class="hljs-number">100</span>,
          <span class="hljs-attr">latestRevision</span>: <span class="hljs-literal">true</span>,
        },
      ],
    },
  }),
});
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/run/run-hello-nodejs/resources.js">basic example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://cloud.google.com/run/docs/reference/rest/v1/namespaces.services#Service">all properties</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./ServiceIamMember.md">Service Iam Member</a></li>
</ul>
<h2 id="list">List</h2>
<p>List all cloud run services with the <strong>run::Service</strong> type</p>
<pre><code class="language-sh hljs" data-code="gc l -t run::Service
" style="position: relative;">gc l -t run::Service
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 run::Service from google                                                                        │
├───────────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: starhackit-server                                                                           │
│ managedByUs: Yes                                                                                  │
│ live:                                                                                             │
│   apiVersion: serving.knative.dev/v1                                                              │
│   kind: Service                                                                                   │
│   metadata:                                                                                       │
│     name: starhackit-server                                                                       │
│     namespace: 91170824493                                                                        │
│     selfLink: /apis/serving.knative.dev/v1/namespaces/91170824493/services/starhackit-server      │
│     uid: b5eddd26-9ba7-4e9b-a9ef-7d31d60e89b6                                                     │
│     resourceVersion: AAXSct2QUIs                                                                  │
│     generation: 1                                                                                 │
│     labels:                                                                                       │
│       cloud.googleapis.com/location: us-central1                                                  │
│     annotations:                                                                                  │
│       serving.knative.dev/creator: grucloud@grucloud-test.iam.gserviceaccount.com                 │
│       serving.knative.dev/lastModifier: grucloud@grucloud-test.iam.gserviceaccount.com            │
│       run.googleapis.com/ingress: all                                                             │
│       run.googleapis.com/ingress-status: all                                                      │
│     creationTimestamp: 2021-12-06T04:41:00.634657Z                                                │
│   spec:                                                                                           │
│     template:                                                                                     │
│       metadata:                                                                                   │
│         name: starhackit-server-00005-rud                                                         │
│         annotations:                                                                              │
│           autoscaling.knative.dev/maxScale: 100                                                   │
│       spec:                                                                                       │
│         containerConcurrency: 80                                                                  │
│         timeoutSeconds: 300                                                                       │
│         serviceAccountName: 91170824493-compute@developer.gserviceaccount.com                     │
│         containers:                                                                               │
│           - image: gcr.io/google-samples/hello-app:1.0                                            │
│             resources:                                                                            │
│               limits:                                                                             │
│                 cpu: 2000m                                                                        │
│                 memory: 512Mi                                                                     │
│             ports:                                                                                │
│               - name: http1                                                                       │
│                 containerPort: 8080                                                               │
│     traffic:                                                                                      │
│       - percent: 100                                                                              │
│         latestRevision: true                                                                      │
│   status:                                                                                         │
│     observedGeneration: 1                                                                         │
│     conditions:                                                                                   │
│       - type: Ready                                                                               │
│         status: True                                                                              │
│         lastTransitionTime: 2021-12-06T04:41:08.880523Z                                           │
│       - type: ConfigurationsReady                                                                 │
│         status: True                                                                              │
│         lastTransitionTime: 2021-12-06T04:41:08.049687Z                                           │
│       - type: RoutesReady                                                                         │
│         status: True                                                                              │
│         lastTransitionTime: 2021-12-06T04:41:08.880523Z                                           │
│     latestReadyRevisionName: starhackit-server-00005-rud                                          │
│     latestCreatedRevisionName: starhackit-server-00005-rud                                        │
│     traffic:                                                                                      │
│       - revisionName: starhackit-server-00005-rud                                                 │
│         percent: 100                                                                              │
│         latestRevision: true                                                                      │
│     url: https://starhackit-server-dbxubuk5wa-uc.a.run.app                                        │
│     address:                                                                                      │
│       url: https://starhackit-server-dbxubuk5wa-uc.a.run.app                                      │
│                                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: google
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│ google                                                                                           │
├──────────────┬───────────────────────────────────────────────────────────────────────────────────┤
│ run::Service │ starhackit-server                                                                 │
└──────────────┴───────────────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t run::Service&quot; executed in 2s
" style="position: relative;">Listing resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 run::Service from google                                                                        │
├───────────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: starhackit-server                                                                           │
│ managedByUs: Yes                                                                                  │
│ live:                                                                                             │
│   apiVersion: serving.knative.dev/v1                                                              │
│   kind: Service                                                                                   │
│   metadata:                                                                                       │
│     name: starhackit-server                                                                       │
│     namespace: 91170824493                                                                        │
│     selfLink: /apis/serving.knative.dev/v1/namespaces/91170824493/services/starhackit-server      │
│     uid: b5eddd26-9ba7-4e9b-a9ef-7d31d60e89b6                                                     │
│     resourceVersion: AAXSct2QUIs                                                                  │
│     generation: 1                                                                                 │
│     labels:                                                                                       │
│       cloud.googleapis.com/location: us-central1                                                  │
│     annotations:                                                                                  │
│       serving.knative.dev/creator: grucloud@grucloud-test.iam.gserviceaccount.com                 │
│       serving.knative.dev/lastModifier: grucloud@grucloud-test.iam.gserviceaccount.com            │
│       run.googleapis.com/ingress: all                                                             │
│       run.googleapis.com/ingress-status: all                                                      │
│     creationTimestamp: 2021-12-06T04:41:00.634657Z                                                │
│   spec:                                                                                           │
│     template:                                                                                     │
│       metadata:                                                                                   │
│         name: starhackit-server-00005-rud                                                         │
│         annotations:                                                                              │
│           autoscaling.knative.dev/maxScale: 100                                                   │
│       spec:                                                                                       │
│         containerConcurrency: 80                                                                  │
│         timeoutSeconds: 300                                                                       │
│         serviceAccountName: 91170824493-compute@developer.gserviceaccount.com                     │
│         containers:                                                                               │
│           - image: gcr.io/google-samples/hello-app:1.0                                            │
│             resources:                                                                            │
│               limits:                                                                             │
│                 cpu: 2000m                                                                        │
│                 memory: 512Mi                                                                     │
│             ports:                                                                                │
│               - name: http1                                                                       │
│                 containerPort: 8080                                                               │
│     traffic:                                                                                      │
│       - percent: 100                                                                              │
│         latestRevision: true                                                                      │
│   status:                                                                                         │
│     observedGeneration: 1                                                                         │
│     conditions:                                                                                   │
│       - type: Ready                                                                               │
│         status: True                                                                              │
│         lastTransitionTime: 2021-12-06T04:41:08.880523Z                                           │
│       - type: ConfigurationsReady                                                                 │
│         status: True                                                                              │
│         lastTransitionTime: 2021-12-06T04:41:08.049687Z                                           │
│       - type: RoutesReady                                                                         │
│         status: True                                                                              │
│         lastTransitionTime: 2021-12-06T04:41:08.880523Z                                           │
│     latestReadyRevisionName: starhackit-server-00005-rud                                          │
│     latestCreatedRevisionName: starhackit-server-00005-rud                                        │
│     traffic:                                                                                      │
│       - revisionName: starhackit-server-00005-rud                                                 │
│         percent: 100                                                                              │
│         latestRevision: true                                                                      │
│     url: https://starhackit-server-dbxubuk5wa-uc.a.run.app                                        │
│     address:                                                                                      │
│       url: https://starhackit-server-dbxubuk5wa-uc.a.run.app                                      │
│                                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: google
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│ google                                                                                           │
├──────────────┬───────────────────────────────────────────────────────────────────────────────────┤
│ run::Service │ starhackit-server                                                                 │
└──────────────┴───────────────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t run::Service" executed in 2s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
