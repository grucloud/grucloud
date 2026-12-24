// docs/Providers/AWS/resources/EC2/TransitGatewayRouteTable.md
var frontmatter = {
	"id": "TransitGatewayRouteTable",
	"title": "Transit Gateway Route Table"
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
		"value": "Used By",
		"id": "used-by",
		"level": 3,
		"children": []
	},
	{
		"value": "List",
		"id": "list",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="transit-gateway-route-table">Transit Gateway Route Table</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#TransitGatewayRouteTables:">Transit Gateway Route Table</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;TransitGatewayRouteTable&quot;,
    group: &quot;EC2&quot;,
    name: &quot;tgw-rtb-transit-gateway-default&quot;,
    readOnly: true,
    properties: ({}) => ({
      DefaultAssociationRouteTable: true,
      DefaultPropagationRouteTable: true,
    }),
    dependencies: () => ({
      transitGateway: &quot;transit-gateway&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"TransitGatewayRouteTable"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"tgw-rtb-transit-gateway-default"</span>,
    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DefaultAssociationRouteTable</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-title class_">DefaultPropagationRouteTable</span>: <span class="hljs-literal">true</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">transitGateway</span>: <span class="hljs-string">"transit-gateway"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/TransitGateway/transit-gateway">transit gateway</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/hub-and-spoke-with-inspection-vpc">hub-and-spoke-with-inspection-vpc</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createtransitgatewayroutetablecommandinput.html">CreateTransitGatewayRouteTableCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./TransitGateway.md">TransitGateway</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./TransitGatewayRouteTableAssociation.md">TransitGatewayRouteTableAssociation</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::TransitGatewayRouteTable
" style="position: relative;">gc l -t EC2::TransitGatewayRouteTable
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────┐
│ 2 EC2::TransitGatewayRouteTable from aws                                   │
├────────────────────────────────────────────────────────────────────────────┤
│ name: Inspection_VPC_Route_Table                                           │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   TransitGatewayRouteTableId: tgw-rtb-0b8c3178242478505                    │
│   TransitGatewayId: tgw-0253874e089f68280                                  │
│   State: available                                                         │
│   DefaultAssociationRouteTable: false                                      │
│   DefaultPropagationRouteTable: false                                      │
│   CreationTime: 2022-05-02T13:42:42.000Z                                   │
│   Tags:                                                                    │
│     - Key: gc-created-by-provider                                          │
│       Value: aws                                                           │
│     - Key: gc-managed-by                                                   │
│       Value: grucloud                                                      │
│     - Key: gc-project-name                                                 │
│       Value: hub-and-spoke-with-inspection-vpc                             │
│     - Key: gc-stage                                                        │
│       Value: dev                                                           │
│     - Key: Name                                                            │
│       Value: Inspection_VPC_Route_Table                                    │
│                                                                            │
├────────────────────────────────────────────────────────────────────────────┤
│ name: Spoke_VPC_Route_Table                                                │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   TransitGatewayRouteTableId: tgw-rtb-00c4b3773b8d82089                    │
│   TransitGatewayId: tgw-0253874e089f68280                                  │
│   State: available                                                         │
│   DefaultAssociationRouteTable: false                                      │
│   DefaultPropagationRouteTable: false                                      │
│   CreationTime: 2022-05-02T13:42:42.000Z                                   │
│   Tags:                                                                    │
│     - Key: gc-created-by-provider                                          │
│       Value: aws                                                           │
│     - Key: gc-managed-by                                                   │
│       Value: grucloud                                                      │
│     - Key: gc-project-name                                                 │
│       Value: hub-and-spoke-with-inspection-vpc                             │
│     - Key: gc-stage                                                        │
│       Value: dev                                                           │
│     - Key: Name                                                            │
│       Value: Spoke_VPC_Route_Table                                         │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├───────────────────────────────┬───────────────────────────────────────────┤
│ EC2::TransitGatewayRouteTable │ Inspection_VPC_Route_Table                │
│                               │ Spoke_VPC_Route_Table                     │
└───────────────────────────────┴───────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t EC2::TransitGatewayRouteTable&quot; executed in 4s, 165 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────┐
│ 2 EC2::TransitGatewayRouteTable from aws                                   │
├────────────────────────────────────────────────────────────────────────────┤
│ name: Inspection_VPC_Route_Table                                           │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   TransitGatewayRouteTableId: tgw-rtb-0b8c3178242478505                    │
│   TransitGatewayId: tgw-0253874e089f68280                                  │
│   State: available                                                         │
│   DefaultAssociationRouteTable: false                                      │
│   DefaultPropagationRouteTable: false                                      │
│   CreationTime: 2022-05-02T13:42:42.000Z                                   │
│   Tags:                                                                    │
│     - Key: gc-created-by-provider                                          │
│       Value: aws                                                           │
│     - Key: gc-managed-by                                                   │
│       Value: grucloud                                                      │
│     - Key: gc-project-name                                                 │
│       Value: hub-and-spoke-with-inspection-vpc                             │
│     - Key: gc-stage                                                        │
│       Value: dev                                                           │
│     - Key: Name                                                            │
│       Value: Inspection_VPC_Route_Table                                    │
│                                                                            │
├────────────────────────────────────────────────────────────────────────────┤
│ name: Spoke_VPC_Route_Table                                                │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   TransitGatewayRouteTableId: tgw-rtb-00c4b3773b8d82089                    │
│   TransitGatewayId: tgw-0253874e089f68280                                  │
│   State: available                                                         │
│   DefaultAssociationRouteTable: false                                      │
│   DefaultPropagationRouteTable: false                                      │
│   CreationTime: 2022-05-02T13:42:42.000Z                                   │
│   Tags:                                                                    │
│     - Key: gc-created-by-provider                                          │
│       Value: aws                                                           │
│     - Key: gc-managed-by                                                   │
│       Value: grucloud                                                      │
│     - Key: gc-project-name                                                 │
│       Value: hub-and-spoke-with-inspection-vpc                             │
│     - Key: gc-stage                                                        │
│       Value: dev                                                           │
│     - Key: Name                                                            │
│       Value: Spoke_VPC_Route_Table                                         │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├───────────────────────────────┬───────────────────────────────────────────┤
│ EC2::TransitGatewayRouteTable │ Inspection_VPC_Route_Table                │
│                               │ Spoke_VPC_Route_Table                     │
└───────────────────────────────┴───────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t EC2::TransitGatewayRouteTable" executed in 4s, 165 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
