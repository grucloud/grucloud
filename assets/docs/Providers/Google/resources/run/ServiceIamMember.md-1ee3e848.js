// docs/Providers/Google/resources/run/ServiceIamMember.md
var frontmatter = {
	"id": "ServiceIamMember",
	"title": "Service Iam Member"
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
		"value": "Dependencies",
		"id": "dependencies",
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
var contentHtml = `<h1 id="service-iam-member">Service Iam Member</h1>
<p>Provides a <a href="https://console.cloud.google.com/run">Cloud Run Service Iam Member</a>:</p>
<pre><code class="language-js hljs" data-code="provider.run.makeServiceIamMember({
  properties: ({ config }) => ({
    location: config.region,
    policy: {
      version: 1,
      bindings: [
        {
          role: &quot;roles/run.invoker&quot;,
          members: [&quot;allUsers&quot;],
        },
      ],
    },
  }),
  dependencies: ({}) => ({
    service: &quot;starhackit-server&quot;,
  }),
});
" style="position: relative;">provider.<span class="hljs-property">run</span>.<span class="hljs-title function_">makeServiceIamMember</span>({
  <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
    <span class="hljs-attr">location</span>: config.<span class="hljs-property">region</span>,
    <span class="hljs-attr">policy</span>: {
      <span class="hljs-attr">version</span>: <span class="hljs-number">1</span>,
      <span class="hljs-attr">bindings</span>: [
        {
          <span class="hljs-attr">role</span>: <span class="hljs-string">"roles/run.invoker"</span>,
          <span class="hljs-attr">members</span>: [<span class="hljs-string">"allUsers"</span>],
        },
      ],
    },
  }),
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
    <span class="hljs-attr">service</span>: <span class="hljs-string">"starhackit-server"</span>,
  }),
});
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/run/run-hello-nodejs/resources.js">basic example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://cloud.google.com/run/docs/reference/rest/v1/projects.locations.services/setIamPolicy">all properties</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Service.md">Service</a></li>
</ul>
<h2 id="list">List</h2>
<p>List all cloud run service iam member with the <strong>ServiceIamMember</strong> type</p>
<pre><code class="language-sh hljs" data-code="gc l -t ServiceIamMember
" style="position: relative;">gc l -t ServiceIamMember
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 run::ServiceIamMember from google                                                               │
├───────────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: starhackit-server::us-central1                                                              │
│ managedByUs: Yes                                                                                  │
│ live:                                                                                             │
│   service: starhackit-server                                                                      │
│   location: us-central1                                                                           │
│   policy:                                                                                         │
│     version: 1                                                                                    │
│     etag: BwXSct3XZdQ=                                                                            │
│     bindings:                                                                                     │
│       - role: roles/run.invoker                                                                   │
│         members:                                                                                  │
│           - &quot;allUsers&quot;                                                                            │
│                                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: google
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│ google                                                                                           │
├───────────────────────┬──────────────────────────────────────────────────────────────────────────┤
│ run::ServiceIamMember │ starhackit-server::us-central1                                           │
└───────────────────────┴──────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ServiceIamMember&quot; executed in 3s
" style="position: relative;">Listing resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 run::ServiceIamMember from google                                                               │
├───────────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: starhackit-server::us-central1                                                              │
│ managedByUs: Yes                                                                                  │
│ live:                                                                                             │
│   service: starhackit-server                                                                      │
│   location: us-central1                                                                           │
│   policy:                                                                                         │
│     version: 1                                                                                    │
│     etag: BwXSct3XZdQ=                                                                            │
│     bindings:                                                                                     │
│       - role: roles/run.invoker                                                                   │
│         members:                                                                                  │
│           - "allUsers"                                                                            │
│                                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: google
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│ google                                                                                           │
├───────────────────────┬──────────────────────────────────────────────────────────────────────────┤
│ run::ServiceIamMember │ starhackit-server::us-central1                                           │
└───────────────────────┴──────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ServiceIamMember" executed in 3s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
