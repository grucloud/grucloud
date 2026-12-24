// docs/Providers/AWS/resources/EC2/VpcEndpoint.md
var frontmatter = {
	"id": "VpcEndpoint",
	"title": "Vpc Endpoint"
};
var toc = { "children": [
	{
		"value": "Sample",
		"id": "sample",
		"level": 3,
		"children": [{
			"value": "Gateway Endpoint",
			"id": "gateway-endpoint",
			"level": 4,
			"children": []
		}, {
			"value": "Interface Endpoint",
			"id": "interface-endpoint",
			"level": 4,
			"children": []
		}]
	},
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
var contentHtml = `<h1 id="vpc-endpoint">Vpc Endpoint</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#Endpoints:">Vpc Endpoint</a></p>
<h3 id="sample">Sample</h3>
<h4 id="gateway-endpoint">Gateway Endpoint</h4>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
 {
    type: &quot;VpcEndpoint&quot;,
    group: &quot;EC2&quot;,
    name: &quot;project-vpc-endpoint-vpce-s3&quot;,
    properties: ({config}) => ({
      ServiceName: \`com.amazonaws.\${config.region}.s3\`,
      VpcEndpointType: &quot;Gateway&quot;,
    }),
    dependencies: () => ({
      vpc: &quot;project-vpc-endpoint-vpc&quot;,
    }),
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
 {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VpcEndpoint"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"project-vpc-endpoint-vpce-s3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{config}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ServiceName</span>: <span class="hljs-string">\`com.amazonaws.<span class="hljs-subst">\${config.region}</span>.s3\`</span>,
      <span class="hljs-title class_">VpcEndpointType</span>: <span class="hljs-string">"Gateway"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"project-vpc-endpoint-vpc"</span>,
    }),
];
</code></pre>
<h4 id="interface-endpoint">Interface Endpoint</h4>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VpcEndpoint&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      PrivateDnsEnabled: true,
      VpcEndpointType: &quot;Interface&quot;,
      ServiceName: \`com.amazonaws.\${config.region}.ec2\`,
    }),
    dependencies: () => ({
      vpc: &quot;spoke-vpc-2&quot;,
      subnets: [
        &quot;spoke-vpc-2-private-subnet-a&quot;,
        &quot;spoke-vpc-2-private-subnet-b&quot;,
        &quot;spoke-vpc-2-private-subnet-c&quot;,
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VpcEndpoint"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">PrivateDnsEnabled</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-title class_">VpcEndpointType</span>: <span class="hljs-string">"Interface"</span>,
      <span class="hljs-title class_">ServiceName</span>: <span class="hljs-string">\`com.amazonaws.<span class="hljs-subst">\${config.region}</span>.ec2\`</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"spoke-vpc-2"</span>,
      <span class="hljs-attr">subnets</span>: [
        <span class="hljs-string">"spoke-vpc-2-private-subnet-a"</span>,
        <span class="hljs-string">"spoke-vpc-2-private-subnet-b"</span>,
        <span class="hljs-string">"spoke-vpc-2-private-subnet-c"</span>,
      ],
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li>
<p><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/Vpc/vpc-endpoint">vpc endpoint simple</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/Vpc/vpc-peering">vpc peering</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/hub-and-spoke-with-inspection-vpc">hub-and-spoke-with-inspection-vpc</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/aws-network-hub-for-terraform">aws-network-hub-for-terraform</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/hub-and-spoke-with-shared-services-vpc-terraform">hub-and-spoke-with-shared-services-vpc-terraform</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Route53/record-vpc-endpoint">record-vpc-endpoint</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/cdk-vpc-lambda-sfn">serverless-patterns/cdk-vpc-lambda-sfn</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ECS/fargate-eventbridge">serverless-patterns/fargate-eventbridge</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/cross-cloud/vpn-aws-azure">vpn-aws-azure</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/cross-cloud/vpn-aws-gcp">vpn-aws-gcp</a></p>
<h3 id="properties">Properties</h3>
</li>
<li>
<p><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createvpcendpointcommandinput.html">CreateVpcEndpointCommandInput</a></p>
</li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Vpc.md">EC2 Vpc</a></li>
<li><a href="./Subnet.md">EC2 Subnet</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./Route.md">EC2 Route</a></li>
<li><a href="../Route53/Record.md">Route53 Record</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t VpcEndpoint
" style="position: relative;">gc l -t VpcEndpoint
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VpcEndpoint from aws                                          │
├──────────────────────────────────────────────────────────────────────┤
│ name: project-vpc::project-vpc-endpoint-vpce-s3                      │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   VpcEndpointId: vpce-04c28f6091f2009c1                              │
│   VpcEndpointType: Gateway                                           │
│   VpcId: vpc-09b4e35939bf3408b                                       │
│   ServiceName: com.amazonaws.us-east-1.s3                            │
│   State: available                                                   │
│   PolicyDocument:                                                    │
│     Version: 2008-10-17                                              │
│     Statement:                                                       │
│       - Effect: Allow                                                │
│         Principal: *                                                 │
│         Action: *                                                    │
│         Resource: *                                                  │
│   RouteTableIds:                                                     │
│     - &quot;rtb-010e7a82091a50e0d&quot;                                        │
│   SubnetIds: []                                                      │
│   Groups: []                                                         │
│   PrivateDnsEnabled: false                                           │
│   RequesterManaged: false                                            │
│   NetworkInterfaceIds: []                                            │
│   DnsEntries: []                                                     │
│   CreationTimestamp: 2022-03-11T21:08:56.000Z                        │
│   Tags:                                                              │
│     - Key: gc-created-by-provider                                    │
│       Value: aws                                                     │
│     - Key: gc-managed-by                                             │
│       Value: grucloud                                                │
│     - Key: gc-project-name                                           │
│       Value: @grucloud/example-aws-ec2-vpb-endpoint                  │
│     - Key: gc-stage                                                  │
│       Value: dev                                                     │
│     - Key: Name                                                      │
│       Value: project-vpc-endpoint-vpce-s3                            │
│   OwnerId: 840541460064                                              │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├──────────────────┬──────────────────────────────────────────────────┤
│ EC2::VpcEndpoint │ project-vpc::project-vpc-endpoint-vpce-s3        │
└──────────────────┴──────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t VpcEndpoint&quot; executed in 3s, 198 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VpcEndpoint from aws                                          │
├──────────────────────────────────────────────────────────────────────┤
│ name: project-vpc::project-vpc-endpoint-vpce-s3                      │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   VpcEndpointId: vpce-04c28f6091f2009c1                              │
│   VpcEndpointType: Gateway                                           │
│   VpcId: vpc-09b4e35939bf3408b                                       │
│   ServiceName: com.amazonaws.us-east-1.s3                            │
│   State: available                                                   │
│   PolicyDocument:                                                    │
│     Version: 2008-10-17                                              │
│     Statement:                                                       │
│       - Effect: Allow                                                │
│         Principal: *                                                 │
│         Action: *                                                    │
│         Resource: *                                                  │
│   RouteTableIds:                                                     │
│     - "rtb-010e7a82091a50e0d"                                        │
│   SubnetIds: []                                                      │
│   Groups: []                                                         │
│   PrivateDnsEnabled: false                                           │
│   RequesterManaged: false                                            │
│   NetworkInterfaceIds: []                                            │
│   DnsEntries: []                                                     │
│   CreationTimestamp: 2022-03-11T21:08:56.000Z                        │
│   Tags:                                                              │
│     - Key: gc-created-by-provider                                    │
│       Value: aws                                                     │
│     - Key: gc-managed-by                                             │
│       Value: grucloud                                                │
│     - Key: gc-project-name                                           │
│       Value: @grucloud/example-aws-ec2-vpb-endpoint                  │
│     - Key: gc-stage                                                  │
│       Value: dev                                                     │
│     - Key: Name                                                      │
│       Value: project-vpc-endpoint-vpce-s3                            │
│   OwnerId: 840541460064                                              │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├──────────────────┬──────────────────────────────────────────────────┤
│ EC2::VpcEndpoint │ project-vpc::project-vpc-endpoint-vpce-s3        │
└──────────────────┴──────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t VpcEndpoint" executed in 3s, 198 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
