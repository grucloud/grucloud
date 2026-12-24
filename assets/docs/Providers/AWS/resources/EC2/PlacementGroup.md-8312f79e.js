// docs/Providers/AWS/resources/EC2/PlacementGroup.md
var frontmatter = {
	"id": "PlacementGroup",
	"title": "Placement Group"
};
var toc = { "children": [
	{
		"value": "Properties",
		"id": "properties",
		"level": 3,
		"children": []
	},
	{
		"value": "Examples",
		"id": "examples",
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
		"value": "Listing",
		"id": "listing",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="placement-group">Placement Group</h1>
<p>Provides an <a href="https://console.aws.amazon.com/ec2/v2/home?#PlacementGroups:">EC2 Placement Group</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;PlacementGroup&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      GroupName: &quot;my-placementgroup&quot;,
      Strategy: &quot;cluster&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"PlacementGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">GroupName</span>: <span class="hljs-string">"my-placementgroup"</span>,
      <span class="hljs-title class_">Strategy</span>: <span class="hljs-string">"cluster"</span>,
    }),
  },
];
</code></pre>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createplacementgroupcommandinput.html">CreatePlacementGroupCommandInput</a></li>
</ul>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/placement-group-cluster">placement group cluster</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../Batch/ComputeEnvironment.md">Batch Compute Environment</a></li>
<li><a href="./Instance.md">EC2 Instance</a></li>
</ul>
<h2 id="listing">Listing</h2>
<pre><code class="language-sh hljs" data-code="gc l -t PlacementGroup
" style="position: relative;">gc l -t PlacementGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::PlacementGroup from aws                                                      │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-placementgroup                                                             │
│ managedByUs: Yes                                                                    │
│ live:                                                                               │
│   GroupName: my-placementgroup                                                      │
│   State: available                                                                  │
│   Strategy: cluster                                                                 │
│   GroupId: pg-090d5c7684292e86e                                                     │
│   Tags:                                                                             │
│     - Key: gc-created-by-provider                                                   │
│       Value: aws                                                                    │
│     - Key: gc-managed-by                                                            │
│       Value: grucloud                                                               │
│     - Key: gc-project-name                                                          │
│       Value: placement-group-cluster                                                │
│     - Key: gc-stage                                                                 │
│       Value: dev                                                                    │
│     - Key: Name                                                                     │
│       Value: my-placementgroup                                                      │
│   GroupArn: arn:aws:ec2:us-east-1:840541460064:placement-group/my-placementgroup    │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                │
├─────────────────────┬──────────────────────────────────────────────────────────────┤
│ EC2::PlacementGroup │ my-placementgroup                                            │
└─────────────────────┴──────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t PlacementGroup&quot; executed in 4s, 100 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::PlacementGroup from aws                                                      │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-placementgroup                                                             │
│ managedByUs: Yes                                                                    │
│ live:                                                                               │
│   GroupName: my-placementgroup                                                      │
│   State: available                                                                  │
│   Strategy: cluster                                                                 │
│   GroupId: pg-090d5c7684292e86e                                                     │
│   Tags:                                                                             │
│     - Key: gc-created-by-provider                                                   │
│       Value: aws                                                                    │
│     - Key: gc-managed-by                                                            │
│       Value: grucloud                                                               │
│     - Key: gc-project-name                                                          │
│       Value: placement-group-cluster                                                │
│     - Key: gc-stage                                                                 │
│       Value: dev                                                                    │
│     - Key: Name                                                                     │
│       Value: my-placementgroup                                                      │
│   GroupArn: arn:aws:ec2:us-east-1:840541460064:placement-group/my-placementgroup    │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                │
├─────────────────────┬──────────────────────────────────────────────────────────────┤
│ EC2::PlacementGroup │ my-placementgroup                                            │
└─────────────────────┴──────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t PlacementGroup" executed in 4s, 100 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
