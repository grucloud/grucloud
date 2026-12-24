// docs/Providers/AWS/resources/EC2/Subnet.md
var frontmatter = { "title": "Subnet" };
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Simple subnet",
				"id": "simple-subnet",
				"level": 3,
				"children": []
			},
			{
				"value": "Subnet with attributes:",
				"id": "subnet-with-attributes",
				"level": 3,
				"children": []
			},
			{
				"value": "Subnet with Tags",
				"id": "subnet-with-tags",
				"level": 3,
				"children": []
			},
			{
				"value": "Ipv6 only Subnet",
				"id": "ipv6-only-subnet",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "Code Examples",
		"id": "code-examples",
		"level": 2,
		"children": []
	},
	{
		"value": "Properties",
		"id": "properties",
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
		"value": "Used By",
		"id": "used-by",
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
var contentHtml = `<h1 id="subnet">Subnet</h1>
<p>Provides an <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html">AWS subnet</a>:</p>
<h2 id="examples">Examples</h2>
<h3 id="simple-subnet">Simple subnet</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Subnet&quot;,
    group: &quot;EC2&quot;,
    name: &quot;PubSubnetAz1&quot;,
    properties: ({ config }) => ({
      CidrBlock: &quot;10.0.0.0/24&quot;,
      AvailabilityZone: \`\${config.region}a\`,
    }),
    dependencies: () => ({
      vpc: &quot;Vpc&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Subnet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"PubSubnetAz1"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"10.0.0.0/24"</span>,
      <span class="hljs-title class_">AvailabilityZone</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>a\`</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"Vpc"</span>,
    }),
  },
];
</code></pre>
<h3 id="subnet-with-attributes">Subnet with attributes:</h3>
<p>The list of attributes can found in <a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/modifysubnetattributecommandinput.html">ModifySubnetAttributeCommandInput</a> function parameter.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Subnet&quot;,
    group: &quot;EC2&quot;,
    name: &quot;PubSubnetAz1&quot;,
    properties: ({ config }) => ({
      CidrBlock: &quot;10.0.0.0/24&quot;,
      AvailabilityZone: \`\${config.region}a\`,
      MapPublicIpOnLaunch: true,
    }),
    dependencies: () => ({
      vpc: &quot;Vpc&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Subnet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"PubSubnetAz1"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"10.0.0.0/24"</span>,
      <span class="hljs-title class_">AvailabilityZone</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>a\`</span>,
      <span class="hljs-title class_">MapPublicIpOnLaunch</span>: <span class="hljs-literal">true</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"Vpc"</span>,
    }),
  },
];
</code></pre>
<h3 id="subnet-with-tags">Subnet with Tags</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Subnet&quot;,
    group: &quot;EC2&quot;,
    name: &quot;PubSubnetAz1&quot;,
    properties: ({ config }) => ({
      CidrBlock: &quot;10.0.0.0/24&quot;,
      AvailabilityZone: \`\${config.region}a\`,
      MapPublicIpOnLaunch: true,
      Tags: [{ Key: &quot;kubernetes.io/role/elb&quot;, Value: &quot;1&quot; }],
    }),
    dependencies: () => ({
      vpc: &quot;Vpc&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Subnet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"PubSubnetAz1"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"10.0.0.0/24"</span>,
      <span class="hljs-title class_">AvailabilityZone</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>a\`</span>,
      <span class="hljs-title class_">MapPublicIpOnLaunch</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-title class_">Tags</span>: [{ <span class="hljs-title class_">Key</span>: <span class="hljs-string">"kubernetes.io/role/elb"</span>, <span class="hljs-title class_">Value</span>: <span class="hljs-string">"1"</span> }],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"Vpc"</span>,
    }),
  },
];
</code></pre>
<h3 id="ipv6-only-subnet">Ipv6 only Subnet</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Subnet&quot;,
    group: &quot;EC2&quot;,
    name: &quot;subnet-public&quot;,
    properties: ({ config }) => ({
      AvailabilityZone: \`\${config.region}d\`,
      Ipv6Native: true,
      PrivateDnsNameOptionsOnLaunch: {
        HostnameType: &quot;resource-name&quot;,
        EnableResourceNameDnsAAAARecord: true,
      },
      Ipv6SubnetPrefix: &quot;01&quot;,
    }),
    dependencies: ({}) => ({
      vpc: &quot;vpc-ipv6&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Subnet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"subnet-public"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">AvailabilityZone</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>d\`</span>,
      <span class="hljs-title class_">Ipv6Native</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-title class_">PrivateDnsNameOptionsOnLaunch</span>: {
        <span class="hljs-title class_">HostnameType</span>: <span class="hljs-string">"resource-name"</span>,
        <span class="hljs-title class_">EnableResourceNameDnsAAAARecord</span>: <span class="hljs-literal">true</span>,
      },
      <span class="hljs-title class_">Ipv6SubnetPrefix</span>: <span class="hljs-string">"01"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"vpc-ipv6"</span>,
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-vpc">simple example</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Subnet/subnet-ipv4-ipv6">dual ipv4/ipv6</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Subnet/subnet-ipv6">ipv6 only</a></p>
</li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createsubnetcommandinput.html">CreateSubnetCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Vpc">Vpc</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../Batch/ComputeEnvironment.md">Batch Compute Environment</a></li>
<li><a href="./SecurityGroup.md">EC2 SecurityGroup</a></li>
<li><a href="./Instance.md">EC2 Instance</a></li>
<li><a href="./RouteTableAssociation.md">EC2 RouteTableAssociation</a></li>
<li><a href="./NatGateway.md">EC2 NatGateway</a></li>
<li><a href="./FlowLogs.md">EC2 Flow Logs</a></li>
<li><a href="../ECS/Service.md">ECS Service</a></li>
<li><a href="../ECS/TaskSet.md">ECS TaskSet</a></li>
<li><a href="../EMRServerless/Application.md">EMRServerless Application</a></li>
<li><a href="../MQ/Broker.md">MQ Broker</a></li>
<li><a href="../MSK/ClusterV2.md">MSK Cluster V2</a></li>
<li><a href="../NetworkManager/VpcAttachment.md">NetworkManager VpcAttachment</a></li>
<li><a href="../RAM/ResourceAssociation.md">RAM Resource Association</a></li>
<li><a href="../RDS/DBSubnetGroup.md">RDS DBSubnetGroup</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List the subnets filtering by the type <code>EC2::Subnet</code></p>
<pre><code class="language-sh hljs" data-code="gc list --types EC2::Subnet
" style="position: relative;">gc list --types EC2::Subnet
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-west-2 oregon
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 5 EC2::Subnet from aws                                                            │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-default::subnet-default-a                                               │
│ managedByUs: NO                                                                   │
│ live:                                                                             │
│   AvailabilityZone: us-west-2a                                                    │
│   AvailabilityZoneId: usw2-az2                                                    │
│   AvailableIpAddressCount: 4091                                                   │
│   CidrBlock: 172.31.16.0/20                                                       │
│   DefaultForAz: true                                                              │
│   MapPublicIpOnLaunch: true                                                       │
│   MapCustomerOwnedIpOnLaunch: false                                               │
│   State: available                                                                │
│   SubnetId: subnet-fe3a088a                                                       │
│   VpcId: vpc-5a011238                                                             │
│   OwnerId: 840541460064                                                           │
│   AssignIpv6AddressOnCreation: false                                              │
│   Ipv6CidrBlockAssociationSet: []                                                 │
│   SubnetArn: arn:aws:ec2:us-west-2:840541460064:subnet/subnet-fe3a088a            │
│   EnableDns64: false                                                              │
│   Ipv6Native: false                                                               │
│   PrivateDnsNameOptionsOnLaunch:                                                  │
│     HostnameType: ip-name                                                         │
│     EnableResourceNameDnsARecord: false                                           │
│     EnableResourceNameDnsAAAARecord: false                                        │
│                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-default::subnet-default-b                                               │
│ managedByUs: NO                                                                   │
│ live:                                                                             │
│   AvailabilityZone: us-west-2b                                                    │
│   AvailabilityZoneId: usw2-az1                                                    │
│   AvailableIpAddressCount: 4091                                                   │
│   CidrBlock: 172.31.32.0/20                                                       │
│   DefaultForAz: true                                                              │
│   MapPublicIpOnLaunch: true                                                       │
│   MapCustomerOwnedIpOnLaunch: false                                               │
│   State: available                                                                │
│   SubnetId: subnet-832a39e1                                                       │
│   VpcId: vpc-5a011238                                                             │
│   OwnerId: 840541460064                                                           │
│   AssignIpv6AddressOnCreation: false                                              │
│   Ipv6CidrBlockAssociationSet: []                                                 │
│   SubnetArn: arn:aws:ec2:us-west-2:840541460064:subnet/subnet-832a39e1            │
│   EnableDns64: false                                                              │
│   Ipv6Native: false                                                               │
│   PrivateDnsNameOptionsOnLaunch:                                                  │
│     HostnameType: ip-name                                                         │
│     EnableResourceNameDnsARecord: false                                           │
│     EnableResourceNameDnsAAAARecord: false                                        │
│                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-default::subnet-default-c                                               │
│ managedByUs: NO                                                                   │
│ live:                                                                             │
│   AvailabilityZone: us-west-2c                                                    │
│   AvailabilityZoneId: usw2-az3                                                    │
│   AvailableIpAddressCount: 4091                                                   │
│   CidrBlock: 172.31.0.0/20                                                        │
│   DefaultForAz: true                                                              │
│   MapPublicIpOnLaunch: true                                                       │
│   MapCustomerOwnedIpOnLaunch: false                                               │
│   State: available                                                                │
│   SubnetId: subnet-49faa70f                                                       │
│   VpcId: vpc-5a011238                                                             │
│   OwnerId: 840541460064                                                           │
│   AssignIpv6AddressOnCreation: false                                              │
│   Ipv6CidrBlockAssociationSet: []                                                 │
│   SubnetArn: arn:aws:ec2:us-west-2:840541460064:subnet/subnet-49faa70f            │
│   EnableDns64: false                                                              │
│   Ipv6Native: false                                                               │
│   PrivateDnsNameOptionsOnLaunch:                                                  │
│     HostnameType: ip-name                                                         │
│     EnableResourceNameDnsARecord: false                                           │
│     EnableResourceNameDnsAAAARecord: false                                        │
│                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-default::subnet-default-d                                               │
│ managedByUs: NO                                                                   │
│ live:                                                                             │
│   AvailabilityZone: us-west-2d                                                    │
│   AvailabilityZoneId: usw2-az4                                                    │
│   AvailableIpAddressCount: 4091                                                   │
│   CidrBlock: 172.31.48.0/20                                                       │
│   DefaultForAz: true                                                              │
│   MapPublicIpOnLaunch: true                                                       │
│   MapCustomerOwnedIpOnLaunch: false                                               │
│   State: available                                                                │
│   SubnetId: subnet-fdeb42d6                                                       │
│   VpcId: vpc-5a011238                                                             │
│   OwnerId: 840541460064                                                           │
│   AssignIpv6AddressOnCreation: false                                              │
│   Ipv6CidrBlockAssociationSet: []                                                 │
│   SubnetArn: arn:aws:ec2:us-west-2:840541460064:subnet/subnet-fdeb42d6            │
│   EnableDns64: false                                                              │
│   Ipv6Native: false                                                               │
│   PrivateDnsNameOptionsOnLaunch:                                                  │
│     HostnameType: ip-name                                                         │
│     EnableResourceNameDnsARecord: false                                           │
│     EnableResourceNameDnsAAAARecord: false                                        │
│                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc::subnet-private1-us-west-2a                                             │
│ managedByUs: NO                                                                   │
│ live:                                                                             │
│   AvailabilityZone: us-west-2a                                                    │
│   AvailabilityZoneId: usw2-az2                                                    │
│   AvailableIpAddressCount: 4091                                                   │
│   CidrBlock: 10.0.128.0/20                                                        │
│   DefaultForAz: false                                                             │
│   MapPublicIpOnLaunch: false                                                      │
│   MapCustomerOwnedIpOnLaunch: false                                               │
│   State: available                                                                │
│   SubnetId: subnet-00c4b54c3723210d3                                              │
│   VpcId: vpc-02867070ad049645c                                                    │
│   OwnerId: 840541460064                                                           │
│   AssignIpv6AddressOnCreation: false                                              │
│   Ipv6CidrBlockAssociationSet: []                                                 │
│   Tags:                                                                           │
│     - Key: Name                                                                   │
│       Value: subnet-private1-us-west-2a                                           │
│   SubnetArn: arn:aws:ec2:us-west-2:840541460064:subnet/subnet-00c4b54c3723210d3   │
│   EnableDns64: false                                                              │
│   Ipv6Native: false                                                               │
│   PrivateDnsNameOptionsOnLaunch:                                                  │
│     HostnameType: ip-name                                                         │
│     EnableResourceNameDnsARecord: false                                           │
│     EnableResourceNameDnsAAAARecord: false                                        │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├─────────────┬────────────────────────────────────────────────────────────────────┤
│ EC2::Subnet │ vpc-default::subnet-default-a                                      │
│             │ vpc-default::subnet-default-b                                      │
│             │ vpc-default::subnet-default-c                                      │
│             │ vpc-default::subnet-default-d                                      │
│             │ vpc::subnet-private1-us-west-2a                                    │
└─────────────┴────────────────────────────────────────────────────────────────────┘
5 resources, 1 type, 1 provider
Command &quot;gc list --types EC2::Subnet&quot; executed in 6s, 105 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-west-2 oregon
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 5 EC2::Subnet from aws                                                            │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-default::subnet-default-a                                               │
│ managedByUs: NO                                                                   │
│ live:                                                                             │
│   AvailabilityZone: us-west-2a                                                    │
│   AvailabilityZoneId: usw2-az2                                                    │
│   AvailableIpAddressCount: 4091                                                   │
│   CidrBlock: 172.31.16.0/20                                                       │
│   DefaultForAz: true                                                              │
│   MapPublicIpOnLaunch: true                                                       │
│   MapCustomerOwnedIpOnLaunch: false                                               │
│   State: available                                                                │
│   SubnetId: subnet-fe3a088a                                                       │
│   VpcId: vpc-5a011238                                                             │
│   OwnerId: 840541460064                                                           │
│   AssignIpv6AddressOnCreation: false                                              │
│   Ipv6CidrBlockAssociationSet: []                                                 │
│   SubnetArn: arn:aws:ec2:us-west-2:840541460064:subnet/subnet-fe3a088a            │
│   EnableDns64: false                                                              │
│   Ipv6Native: false                                                               │
│   PrivateDnsNameOptionsOnLaunch:                                                  │
│     HostnameType: ip-name                                                         │
│     EnableResourceNameDnsARecord: false                                           │
│     EnableResourceNameDnsAAAARecord: false                                        │
│                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-default::subnet-default-b                                               │
│ managedByUs: NO                                                                   │
│ live:                                                                             │
│   AvailabilityZone: us-west-2b                                                    │
│   AvailabilityZoneId: usw2-az1                                                    │
│   AvailableIpAddressCount: 4091                                                   │
│   CidrBlock: 172.31.32.0/20                                                       │
│   DefaultForAz: true                                                              │
│   MapPublicIpOnLaunch: true                                                       │
│   MapCustomerOwnedIpOnLaunch: false                                               │
│   State: available                                                                │
│   SubnetId: subnet-832a39e1                                                       │
│   VpcId: vpc-5a011238                                                             │
│   OwnerId: 840541460064                                                           │
│   AssignIpv6AddressOnCreation: false                                              │
│   Ipv6CidrBlockAssociationSet: []                                                 │
│   SubnetArn: arn:aws:ec2:us-west-2:840541460064:subnet/subnet-832a39e1            │
│   EnableDns64: false                                                              │
│   Ipv6Native: false                                                               │
│   PrivateDnsNameOptionsOnLaunch:                                                  │
│     HostnameType: ip-name                                                         │
│     EnableResourceNameDnsARecord: false                                           │
│     EnableResourceNameDnsAAAARecord: false                                        │
│                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-default::subnet-default-c                                               │
│ managedByUs: NO                                                                   │
│ live:                                                                             │
│   AvailabilityZone: us-west-2c                                                    │
│   AvailabilityZoneId: usw2-az3                                                    │
│   AvailableIpAddressCount: 4091                                                   │
│   CidrBlock: 172.31.0.0/20                                                        │
│   DefaultForAz: true                                                              │
│   MapPublicIpOnLaunch: true                                                       │
│   MapCustomerOwnedIpOnLaunch: false                                               │
│   State: available                                                                │
│   SubnetId: subnet-49faa70f                                                       │
│   VpcId: vpc-5a011238                                                             │
│   OwnerId: 840541460064                                                           │
│   AssignIpv6AddressOnCreation: false                                              │
│   Ipv6CidrBlockAssociationSet: []                                                 │
│   SubnetArn: arn:aws:ec2:us-west-2:840541460064:subnet/subnet-49faa70f            │
│   EnableDns64: false                                                              │
│   Ipv6Native: false                                                               │
│   PrivateDnsNameOptionsOnLaunch:                                                  │
│     HostnameType: ip-name                                                         │
│     EnableResourceNameDnsARecord: false                                           │
│     EnableResourceNameDnsAAAARecord: false                                        │
│                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-default::subnet-default-d                                               │
│ managedByUs: NO                                                                   │
│ live:                                                                             │
│   AvailabilityZone: us-west-2d                                                    │
│   AvailabilityZoneId: usw2-az4                                                    │
│   AvailableIpAddressCount: 4091                                                   │
│   CidrBlock: 172.31.48.0/20                                                       │
│   DefaultForAz: true                                                              │
│   MapPublicIpOnLaunch: true                                                       │
│   MapCustomerOwnedIpOnLaunch: false                                               │
│   State: available                                                                │
│   SubnetId: subnet-fdeb42d6                                                       │
│   VpcId: vpc-5a011238                                                             │
│   OwnerId: 840541460064                                                           │
│   AssignIpv6AddressOnCreation: false                                              │
│   Ipv6CidrBlockAssociationSet: []                                                 │
│   SubnetArn: arn:aws:ec2:us-west-2:840541460064:subnet/subnet-fdeb42d6            │
│   EnableDns64: false                                                              │
│   Ipv6Native: false                                                               │
│   PrivateDnsNameOptionsOnLaunch:                                                  │
│     HostnameType: ip-name                                                         │
│     EnableResourceNameDnsARecord: false                                           │
│     EnableResourceNameDnsAAAARecord: false                                        │
│                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc::subnet-private1-us-west-2a                                             │
│ managedByUs: NO                                                                   │
│ live:                                                                             │
│   AvailabilityZone: us-west-2a                                                    │
│   AvailabilityZoneId: usw2-az2                                                    │
│   AvailableIpAddressCount: 4091                                                   │
│   CidrBlock: 10.0.128.0/20                                                        │
│   DefaultForAz: false                                                             │
│   MapPublicIpOnLaunch: false                                                      │
│   MapCustomerOwnedIpOnLaunch: false                                               │
│   State: available                                                                │
│   SubnetId: subnet-00c4b54c3723210d3                                              │
│   VpcId: vpc-02867070ad049645c                                                    │
│   OwnerId: 840541460064                                                           │
│   AssignIpv6AddressOnCreation: false                                              │
│   Ipv6CidrBlockAssociationSet: []                                                 │
│   Tags:                                                                           │
│     - Key: Name                                                                   │
│       Value: subnet-private1-us-west-2a                                           │
│   SubnetArn: arn:aws:ec2:us-west-2:840541460064:subnet/subnet-00c4b54c3723210d3   │
│   EnableDns64: false                                                              │
│   Ipv6Native: false                                                               │
│   PrivateDnsNameOptionsOnLaunch:                                                  │
│     HostnameType: ip-name                                                         │
│     EnableResourceNameDnsARecord: false                                           │
│     EnableResourceNameDnsAAAARecord: false                                        │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├─────────────┬────────────────────────────────────────────────────────────────────┤
│ EC2::Subnet │ vpc-default::subnet-default-a                                      │
│             │ vpc-default::subnet-default-b                                      │
│             │ vpc-default::subnet-default-c                                      │
│             │ vpc-default::subnet-default-d                                      │
│             │ vpc::subnet-private1-us-west-2a                                    │
└─────────────┴────────────────────────────────────────────────────────────────────┘
5 resources, 1 type, 1 provider
Command "gc list --types EC2::Subnet" executed in 6s, 105 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
