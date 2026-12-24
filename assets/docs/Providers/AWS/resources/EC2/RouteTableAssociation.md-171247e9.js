// docs/Providers/AWS/resources/EC2/RouteTableAssociation.md
var frontmatter = {
	"id": "RouteTableAssociation",
	"title": "Route Table Association"
};
var toc = { "children": [
	{
		"value": "Code",
		"id": "code",
		"level": 2,
		"children": [{
			"value": "Route Table associated with a subnet",
			"id": "route-table-associated-with-a-subnet",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": []
	},
	{
		"value": "Dependencies",
		"id": "dependencies",
		"level": 2,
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
var contentHtml = `<h1 id="route-table-association">Route Table Association</h1>
<p>Associate a subnet to a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route Table</a></p>
<h2 id="code">Code</h2>
<h3 id="route-table-associated-with-a-subnet">Route Table associated with a subnet</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;RouteTableAssociation&quot;,
    group: &quot;EC2&quot;,
    dependencies: () => ({
      routeTable: &quot;route-table&quot;,
      subnet: &quot;subnet&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"RouteTableAssociation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">routeTable</span>: <span class="hljs-string">"route-table"</span>,
      <span class="hljs-attr">subnet</span>: <span class="hljs-string">"subnet"</span>,
    }),
  },
];
</code></pre>
<h2 id="examples">Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-vpc">simple example</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./RouteTable.md">RouteTable</a></li>
<li><a href="./Subnet.md">Subnet</a></li>
</ul>
<h2 id="list">List</h2>
<p>List only the route tables with the <em>RouteTableAssociation</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t RouteTableAssociation
" style="position: relative;">gc l -t RouteTableAssociation
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 5/5
┌────────────────────────────────────────────────────────────────────────────────┐
│ 2 EC2::RouteTableAssociation from aws                                          │
├────────────────────────────────────────────────────────────────────────────────┤
│ name: rt-assoc::route-table-public::subnet-1                                   │
│ managedByUs: Yes                                                               │
│ live:                                                                          │
│   Main: false                                                                  │
│   RouteTableAssociationId: rtbassoc-0347f6252694e72d0                          │
│   RouteTableId: rtb-0c48ec9583f4e9318                                          │
│   SubnetId: subnet-029068595723f242e                                           │
│   AssociationState:                                                            │
│     State: associated                                                          │
│                                                                                │
├────────────────────────────────────────────────────────────────────────────────┤
│ name: rt-assoc::route-table-public::subnet-2                                   │
│ managedByUs: Yes                                                               │
│ live:                                                                          │
│   Main: false                                                                  │
│   RouteTableAssociationId: rtbassoc-05e975dd7e1adec87                          │
│   RouteTableId: rtb-0c48ec9583f4e9318                                          │
│   SubnetId: subnet-0c9c5cf8b25507188                                           │
│   AssociationState:                                                            │
│     State: associated                                                          │
│                                                                                │
└────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                           │
├────────────────────────────┬──────────────────────────────────────────────────┤
│ EC2::RouteTableAssociation │ rt-assoc::route-table-public::subnet-1           │
│                            │ rt-assoc::route-table-public::subnet-2           │
└────────────────────────────┴──────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t RouteTableAssociation&quot; executed in 5s

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 5/5
┌────────────────────────────────────────────────────────────────────────────────┐
│ 2 EC2::RouteTableAssociation from aws                                          │
├────────────────────────────────────────────────────────────────────────────────┤
│ name: rt-assoc::route-table-public::subnet-1                                   │
│ managedByUs: Yes                                                               │
│ live:                                                                          │
│   Main: false                                                                  │
│   RouteTableAssociationId: rtbassoc-0347f6252694e72d0                          │
│   RouteTableId: rtb-0c48ec9583f4e9318                                          │
│   SubnetId: subnet-029068595723f242e                                           │
│   AssociationState:                                                            │
│     State: associated                                                          │
│                                                                                │
├────────────────────────────────────────────────────────────────────────────────┤
│ name: rt-assoc::route-table-public::subnet-2                                   │
│ managedByUs: Yes                                                               │
│ live:                                                                          │
│   Main: false                                                                  │
│   RouteTableAssociationId: rtbassoc-05e975dd7e1adec87                          │
│   RouteTableId: rtb-0c48ec9583f4e9318                                          │
│   SubnetId: subnet-0c9c5cf8b25507188                                           │
│   AssociationState:                                                            │
│     State: associated                                                          │
│                                                                                │
└────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                           │
├────────────────────────────┬──────────────────────────────────────────────────┤
│ EC2::RouteTableAssociation │ rt-assoc::route-table-public::subnet-1           │
│                            │ rt-assoc::route-table-public::subnet-2           │
└────────────────────────────┴──────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t RouteTableAssociation" executed in 5s

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
