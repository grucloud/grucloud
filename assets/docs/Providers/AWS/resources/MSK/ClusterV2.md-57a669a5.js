// docs/Providers/AWS/resources/MSK/ClusterV2.md
var frontmatter = {
	"id": "ClusterV2",
	"title": "ClusterV2"
};
var toc = { "children": [
	{
		"value": "Sample code",
		"id": "sample-code",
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
		"value": "Full Examples",
		"id": "full-examples",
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
var contentHtml = `<h1 id="cluster-v2">ClusterV2</h1>
<p>Manages a <a href="https://console.aws.amazon.com/msk/home#/home">MSK Cluster V2</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ClusterV2&quot;,
    group: &quot;MSK&quot;,
    properties: ({ getId }) => ({
      ClusterName: &quot;demo-cluster-1&quot;,
      ClusterType: &quot;SERVERLESS&quot;,
      Serverless: {
        ClientAuthentication: {
          Sasl: {
            Iam: {
              Enabled: true,
            },
          },
        },
        VpcConfigs: [
          {
            SecurityGroupIds: [
              \`\${getId({
                type: &quot;SecurityGroup&quot;,
                group: &quot;EC2&quot;,
                name: &quot;sg::vpc-default::default&quot;,
              })}\`,
            ],
            SubnetIds: [
              \`\${getId({
                type: &quot;Subnet&quot;,
                group: &quot;EC2&quot;,
                name: &quot;vpc-default::subnet-default-a&quot;,
              })}\`,
              \`\${getId({
                type: &quot;Subnet&quot;,
                group: &quot;EC2&quot;,
                name: &quot;vpc-default::subnet-default-d&quot;,
              })}\`,
              \`\${getId({
                type: &quot;Subnet&quot;,
                group: &quot;EC2&quot;,
                name: &quot;vpc-default::subnet-default-f&quot;,
              })}\`,
            ],
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      subnets: [
        &quot;vpc-default::subnet-default-a&quot;,
        &quot;vpc-default::subnet-default-d&quot;,
        &quot;vpc-default::subnet-default-f&quot;,
      ],
      securityGroups: [&quot;sg::vpc-default::default&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ClusterV2"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"MSK"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-title class_">ClusterName</span>: <span class="hljs-string">"demo-cluster-1"</span>,
      <span class="hljs-title class_">ClusterType</span>: <span class="hljs-string">"SERVERLESS"</span>,
      <span class="hljs-title class_">Serverless</span>: {
        <span class="hljs-title class_">ClientAuthentication</span>: {
          <span class="hljs-title class_">Sasl</span>: {
            <span class="hljs-title class_">Iam</span>: {
              <span class="hljs-title class_">Enabled</span>: <span class="hljs-literal">true</span>,
            },
          },
        },
        <span class="hljs-title class_">VpcConfigs</span>: [
          {
            <span class="hljs-title class_">SecurityGroupIds</span>: [
              <span class="hljs-string">\`<span class="hljs-subst">\${getId({
                type: <span class="hljs-string">"SecurityGroup"</span>,
                group: <span class="hljs-string">"EC2"</span>,
                name: <span class="hljs-string">"sg::vpc-default::default"</span>,
              })}</span>\`</span>,
            ],
            <span class="hljs-title class_">SubnetIds</span>: [
              <span class="hljs-string">\`<span class="hljs-subst">\${getId({
                type: <span class="hljs-string">"Subnet"</span>,
                group: <span class="hljs-string">"EC2"</span>,
                name: <span class="hljs-string">"vpc-default::subnet-default-a"</span>,
              })}</span>\`</span>,
              <span class="hljs-string">\`<span class="hljs-subst">\${getId({
                type: <span class="hljs-string">"Subnet"</span>,
                group: <span class="hljs-string">"EC2"</span>,
                name: <span class="hljs-string">"vpc-default::subnet-default-d"</span>,
              })}</span>\`</span>,
              <span class="hljs-string">\`<span class="hljs-subst">\${getId({
                type: <span class="hljs-string">"Subnet"</span>,
                group: <span class="hljs-string">"EC2"</span>,
                name: <span class="hljs-string">"vpc-default::subnet-default-f"</span>,
              })}</span>\`</span>,
            ],
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">subnets</span>: [
        <span class="hljs-string">"vpc-default::subnet-default-a"</span>,
        <span class="hljs-string">"vpc-default::subnet-default-d"</span>,
        <span class="hljs-string">"vpc-default::subnet-default-f"</span>,
      ],
      <span class="hljs-attr">securityGroups</span>: [<span class="hljs-string">"sg::vpc-default::default"</span>],
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-kafka/interfaces/createclusterv2commandinput.html">CreateClusterV2CommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EC2/SecurityGroup.md">EC2 Security Group</a></li>
<li><a href="../EC2/Subnet.md">EC2 Subnet</a></li>
<li><a href="../Firehose/DeliveryStream.md">Firehose Delivery Stream</a></li>
<li><a href="../KMS/Key.md">KMS Key</a></li>
<li><a href="./Configuration.md">MSK Configuration</a></li>
<li><a href="../S3/Bucket.md">S3 Bucket</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/MSK/msk-serverless">msk v2 simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t MSK::ClusterV2
" style="position: relative;">gc l -t MSK::ClusterV2
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 MSK::ClusterV2 from aws                                                 │
├───────────────────────────────────────────────────────────────────────────┤
│ name: demo-cluster-1                                                      │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   ClusterArn: arn:aws:kafka:us-east-1:840541460064:cluster/demo-cluster-… │
│   ClusterName: demo-cluster-1                                             │
│   ClusterType: SERVERLESS                                                 │
│   CreationTime: 2022-10-16T16:50:48.007Z                                  │
│   CurrentVersion: K2EUQ1WTGCTBG2                                          │
│   Serverless:                                                             │
│     ClientAuthentication:                                                 │
│       Sasl:                                                               │
│         Iam:                                                              │
│           Enabled: true                                                   │
│     VpcConfigs:                                                           │
│       - SecurityGroupIds:                                                 │
│           - &quot;sg-4e82a670&quot;                                                 │
│         SubnetIds:                                                        │
│           - &quot;subnet-b80a4ff5&quot;                                             │
│           - &quot;subnet-41e85860&quot;                                             │
│           - &quot;subnet-50cca05e&quot;                                             │
│   State: ACTIVE                                                           │
│   Tags:                                                                   │
│     gc-managed-by: grucloud                                               │
│     gc-project-name: msk-serverless                                       │
│     gc-stage: dev                                                         │
│     gc-created-by-provider: aws                                           │
│     Name: demo-cluster-1                                                  │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────────┬─────────────────────────────────────────────────────────┤
│ MSK::ClusterV2 │ demo-cluster-1                                          │
└────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t MSK::ClusterV2&quot; executed in 4s, 100 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 MSK::ClusterV2 from aws                                                 │
├───────────────────────────────────────────────────────────────────────────┤
│ name: demo-cluster-1                                                      │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   ClusterArn: arn:aws:kafka:us-east-1:840541460064:cluster/demo-cluster-… │
│   ClusterName: demo-cluster-1                                             │
│   ClusterType: SERVERLESS                                                 │
│   CreationTime: 2022-10-16T16:50:48.007Z                                  │
│   CurrentVersion: K2EUQ1WTGCTBG2                                          │
│   Serverless:                                                             │
│     ClientAuthentication:                                                 │
│       Sasl:                                                               │
│         Iam:                                                              │
│           Enabled: true                                                   │
│     VpcConfigs:                                                           │
│       - SecurityGroupIds:                                                 │
│           - "sg-4e82a670"                                                 │
│         SubnetIds:                                                        │
│           - "subnet-b80a4ff5"                                             │
│           - "subnet-41e85860"                                             │
│           - "subnet-50cca05e"                                             │
│   State: ACTIVE                                                           │
│   Tags:                                                                   │
│     gc-managed-by: grucloud                                               │
│     gc-project-name: msk-serverless                                       │
│     gc-stage: dev                                                         │
│     gc-created-by-provider: aws                                           │
│     Name: demo-cluster-1                                                  │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────────┬─────────────────────────────────────────────────────────┤
│ MSK::ClusterV2 │ demo-cluster-1                                          │
└────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t MSK::ClusterV2" executed in 4s, 100 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
