// docs/Providers/AWS/resources/EC2/ManagedPrefixList.md
var frontmatter = {
	"id": "ManagedPrefixList",
	"title": "Managed Prefix List"
};
var toc = { "children": [
	{
		"value": "Code",
		"id": "code",
		"level": 2,
		"children": []
	},
	{
		"value": "Examples",
		"id": "examples",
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="managed-prefix-list">Managed Prefix List</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#ManagedPrefixLists:">Managed Prefix List</a></p>
<h2 id="code">Code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ManagedPrefixList&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      PrefixListName: &quot;my-prefix&quot;,
      AddressFamily: &quot;IPv4&quot;,
      MaxEntries: 5,
      Entries: [
        {
          Cidr: &quot;10.0.0.0/24&quot;,
        },
        {
          Cidr: &quot;10.0.1.0/24&quot;,
        },
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ManagedPrefixList"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">PrefixListName</span>: <span class="hljs-string">"my-prefix"</span>,
      <span class="hljs-title class_">AddressFamily</span>: <span class="hljs-string">"IPv4"</span>,
      <span class="hljs-title class_">MaxEntries</span>: <span class="hljs-number">5</span>,
      <span class="hljs-title class_">Entries</span>: [
        {
          <span class="hljs-title class_">Cidr</span>: <span class="hljs-string">"10.0.0.0/24"</span>,
        },
        {
          <span class="hljs-title class_">Cidr</span>: <span class="hljs-string">"10.0.1.0/24"</span>,
        },
      ],
    }),
  },
];
</code></pre>
<h2 id="examples">Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/prefix-list">Managed Prefix List simple</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/RouteTable/route-prefix-list">route with prefix list</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/SecurityGroup/security-group-prefix-list">security group with prefix list</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createmanagedprefixlistcommandinput.html">CreateManagedPrefixListCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../EC2/Route.md">EC2 Route</a></li>
<li><a href="../EC2/SecurityGroupRuleIngress.md">EC2 SecurityGroupRuleIngress</a></li>
<li><a href="../EC2/SecurityGroupRuleEgress.md">EC2 SecurityGroupRuleEgress</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t ManagedPrefixList
" style="position: relative;">gc l -t ManagedPrefixList
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 5 EC2::ManagedPrefixList from aws                                                   │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: com.amazonaws.global.cloudfront.origin-facing                                 │
│ managedByUs: NO                                                                     │
│ live:                                                                               │
│   PrefixListId: pl-3b927c52                                                         │
│   AddressFamily: IPv4                                                               │
│   State: create-complete                                                            │
│   PrefixListArn: arn:aws:ec2:us-east-1:aws:prefix-list/pl-3b927c52                  │
│   PrefixListName: com.amazonaws.global.cloudfront.origin-facing                     │
│   Tags:                                                                             │
│     - Key: gc-created-by-provider                                                   │
│       Value: aws                                                                    │
│     - Key: gc-managed-by                                                            │
│       Value: grucloud                                                               │
│     - Key: gc-project-name                                                          │
│       Value: subnet                                                                 │
│     - Key: gc-stage                                                                 │
│       Value: dev                                                                    │
│     - Key: Name                                                                     │
│       Value: com.amazonaws.global.cloudfront.origin-facing                          │
│   OwnerId: AWS                                                                      │
│   Entries:                                                                          │
│     - Cidr: 13.124.199.0/24                                                         │
│     - Cidr: 130.176.0.0/18                                                          │
│     - Cidr: 130.176.128.0/21                                                        │
│     - Cidr: 130.176.136.0/23                                                        │
│     - Cidr: 130.176.140.0/22                                                        │
│     - Cidr: 130.176.144.0/20                                                        │
│     - Cidr: 130.176.160.0/19                                                        │
│     - Cidr: 130.176.192.0/19                                                        │
│     - Cidr: 130.176.64.0/21                                                         │
│     - Cidr: 130.176.72.0/22                                                         │
│     - Cidr: 130.176.76.0/24                                                         │
│     - Cidr: 130.176.78.0/23                                                         │
│     - Cidr: 130.176.80.0/22                                                         │
│     - Cidr: 130.176.86.0/23                                                         │
│     - Cidr: 130.176.88.0/21                                                         │
│     - Cidr: 130.176.96.0/19                                                         │
│     - Cidr: 15.158.0.0/16                                                           │
│     - Cidr: 204.246.166.0/24                                                        │
│     - Cidr: 205.251.218.0/24                                                        │
│     - Cidr: 52.46.0.0/22                                                            │
│     - Cidr: 52.46.16.0/20                                                           │
│     - Cidr: 52.46.32.0/19                                                           │
│     - Cidr: 52.46.4.0/23                                                            │
│     - Cidr: 52.82.128.0/23                                                          │
│     - Cidr: 52.82.134.0/23                                                          │
│     - Cidr: 54.182.128.0/20                                                         │
│     - Cidr: 54.182.144.0/21                                                         │
│     - Cidr: 54.182.154.0/23                                                         │
│     - Cidr: 54.182.156.0/22                                                         │
│     - Cidr: 54.182.160.0/21                                                         │
│     - Cidr: 54.182.172.0/22                                                         │
│     - Cidr: 54.182.176.0/21                                                         │
│     - Cidr: 54.182.184.0/22                                                         │
│     - Cidr: 54.182.188.0/23                                                         │
│     - Cidr: 54.182.224.0/21                                                         │
│     - Cidr: 54.182.240.0/21                                                         │
│     - Cidr: 54.182.248.0/22                                                         │
│     - Cidr: 54.239.134.0/23                                                         │
│     - Cidr: 54.239.170.0/23                                                         │
│     - Cidr: 54.239.204.0/22                                                         │
│     - Cidr: 54.239.208.0/21                                                         │
│     - Cidr: 64.252.128.0/18                                                         │
│     - Cidr: 64.252.64.0/18                                                          │
│     - Cidr: 70.132.0.0/18                                                           │
│                                                                                     │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: com.amazonaws.global.groundstation                                            │
│ managedByUs: NO                                                                     │
│ live:                                                                               │
│   PrefixListId: pl-0e5696d987d033653                                                │
│   AddressFamily: IPv4                                                               │
│   State: create-complete                                                            │
│   PrefixListArn: arn:aws:ec2:us-east-1:aws:prefix-list/pl-0e5696d987d033653         │
│   PrefixListName: com.amazonaws.global.groundstation                                │
│   Tags: []                                                                          │
│   OwnerId: AWS                                                                      │
│   Entries:                                                                          │
│     - Cidr: 3.2.16.0/20                                                             │
│                                                                                     │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: com.amazonaws.us-east-1.dynamodb                                              │
│ managedByUs: NO                                                                     │
│ live:                                                                               │
│   PrefixListId: pl-02cd2c6b                                                         │
│   AddressFamily: IPv4                                                               │
│   State: create-complete                                                            │
│   PrefixListArn: arn:aws:ec2:us-east-1:aws:prefix-list/pl-02cd2c6b                  │
│   PrefixListName: com.amazonaws.us-east-1.dynamodb                                  │
│   Tags:                                                                             │
│     - Key: gc-created-by-provider                                                   │
│       Value: aws                                                                    │
│     - Key: gc-managed-by                                                            │
│       Value: grucloud                                                               │
│     - Key: gc-project-name                                                          │
│       Value: subnet                                                                 │
│     - Key: gc-stage                                                                 │
│       Value: dev                                                                    │
│     - Key: Name                                                                     │
│       Value: com.amazonaws.us-east-1.dynamodb                                       │
│   OwnerId: AWS                                                                      │
│   Entries:                                                                          │
│     - Cidr: 3.218.180.0/23                                                          │
│     - Cidr: 3.218.182.0/24                                                          │
│     - Cidr: 35.71.68.0/23                                                           │
│     - Cidr: 35.71.70.0/24                                                           │
│     - Cidr: 52.119.224.0/20                                                         │
│     - Cidr: 52.94.0.0/22                                                            │
│                                                                                     │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: com.amazonaws.us-east-1.s3                                                    │
│ managedByUs: NO                                                                     │
│ live:                                                                               │
│   PrefixListId: pl-63a5400a                                                         │
│   AddressFamily: IPv4                                                               │
│   State: create-complete                                                            │
│   PrefixListArn: arn:aws:ec2:us-east-1:aws:prefix-list/pl-63a5400a                  │
│   PrefixListName: com.amazonaws.us-east-1.s3                                        │
│   Tags:                                                                             │
│     - Key: gc-created-by-provider                                                   │
│       Value: aws                                                                    │
│     - Key: gc-managed-by                                                            │
│       Value: grucloud                                                               │
│     - Key: gc-project-name                                                          │
│       Value: subnet                                                                 │
│     - Key: gc-stage                                                                 │
│       Value: dev                                                                    │
│     - Key: Name                                                                     │
│       Value: com.amazonaws.us-east-1.s3                                             │
│   OwnerId: AWS                                                                      │
│   Entries:                                                                          │
│     - Cidr: 18.34.0.0/19                                                            │
│     - Cidr: 18.34.232.0/21                                                          │
│     - Cidr: 3.5.0.0/19                                                              │
│     - Cidr: 52.216.0.0/15                                                           │
│     - Cidr: 54.231.0.0/16                                                           │
│                                                                                     │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-prefix                                                                     │
│ managedByUs: Yes                                                                    │
│ live:                                                                               │
│   PrefixListId: pl-0d5a518af093e877a                                                │
│   AddressFamily: IPv4                                                               │
│   State: create-complete                                                            │
│   PrefixListArn: arn:aws:ec2:us-east-1:840541460064:prefix-list/pl-0d5a518af093e87… │
│   PrefixListName: my-prefix                                                         │
│   MaxEntries: 5                                                                     │
│   Version: 1                                                                        │
│   Tags:                                                                             │
│     - Key: gc-created-by-provider                                                   │
│       Value: aws                                                                    │
│     - Key: gc-managed-by                                                            │
│       Value: grucloud                                                               │
│     - Key: gc-project-name                                                          │
│       Value: prefix-list                                                            │
│     - Key: gc-stage                                                                 │
│       Value: dev                                                                    │
│     - Key: Name                                                                     │
│       Value: my-prefix                                                              │
│   OwnerId: 840541460064                                                             │
│   Entries:                                                                          │
│     - Cidr: 10.0.0.0/24                                                             │
│     - Cidr: 10.0.1.0/24                                                             │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                │
├────────────────────────┬───────────────────────────────────────────────────────────┤
│ EC2::ManagedPrefixList │ com.amazonaws.global.cloudfront.origin-facing             │
│                        │ com.amazonaws.global.groundstation                        │
│                        │ com.amazonaws.us-east-1.dynamodb                          │
│                        │ com.amazonaws.us-east-1.s3                                │
│                        │ my-prefix                                                 │
└────────────────────────┴───────────────────────────────────────────────────────────┘
5 resources, 1 type, 1 provider
Command &quot;gc l -t ManagedPrefixList&quot; executed in 5s, 103 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 5 EC2::ManagedPrefixList from aws                                                   │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: com.amazonaws.global.cloudfront.origin-facing                                 │
│ managedByUs: NO                                                                     │
│ live:                                                                               │
│   PrefixListId: pl-3b927c52                                                         │
│   AddressFamily: IPv4                                                               │
│   State: create-complete                                                            │
│   PrefixListArn: arn:aws:ec2:us-east-1:aws:prefix-list/pl-3b927c52                  │
│   PrefixListName: com.amazonaws.global.cloudfront.origin-facing                     │
│   Tags:                                                                             │
│     - Key: gc-created-by-provider                                                   │
│       Value: aws                                                                    │
│     - Key: gc-managed-by                                                            │
│       Value: grucloud                                                               │
│     - Key: gc-project-name                                                          │
│       Value: subnet                                                                 │
│     - Key: gc-stage                                                                 │
│       Value: dev                                                                    │
│     - Key: Name                                                                     │
│       Value: com.amazonaws.global.cloudfront.origin-facing                          │
│   OwnerId: AWS                                                                      │
│   Entries:                                                                          │
│     - Cidr: 13.124.199.0/24                                                         │
│     - Cidr: 130.176.0.0/18                                                          │
│     - Cidr: 130.176.128.0/21                                                        │
│     - Cidr: 130.176.136.0/23                                                        │
│     - Cidr: 130.176.140.0/22                                                        │
│     - Cidr: 130.176.144.0/20                                                        │
│     - Cidr: 130.176.160.0/19                                                        │
│     - Cidr: 130.176.192.0/19                                                        │
│     - Cidr: 130.176.64.0/21                                                         │
│     - Cidr: 130.176.72.0/22                                                         │
│     - Cidr: 130.176.76.0/24                                                         │
│     - Cidr: 130.176.78.0/23                                                         │
│     - Cidr: 130.176.80.0/22                                                         │
│     - Cidr: 130.176.86.0/23                                                         │
│     - Cidr: 130.176.88.0/21                                                         │
│     - Cidr: 130.176.96.0/19                                                         │
│     - Cidr: 15.158.0.0/16                                                           │
│     - Cidr: 204.246.166.0/24                                                        │
│     - Cidr: 205.251.218.0/24                                                        │
│     - Cidr: 52.46.0.0/22                                                            │
│     - Cidr: 52.46.16.0/20                                                           │
│     - Cidr: 52.46.32.0/19                                                           │
│     - Cidr: 52.46.4.0/23                                                            │
│     - Cidr: 52.82.128.0/23                                                          │
│     - Cidr: 52.82.134.0/23                                                          │
│     - Cidr: 54.182.128.0/20                                                         │
│     - Cidr: 54.182.144.0/21                                                         │
│     - Cidr: 54.182.154.0/23                                                         │
│     - Cidr: 54.182.156.0/22                                                         │
│     - Cidr: 54.182.160.0/21                                                         │
│     - Cidr: 54.182.172.0/22                                                         │
│     - Cidr: 54.182.176.0/21                                                         │
│     - Cidr: 54.182.184.0/22                                                         │
│     - Cidr: 54.182.188.0/23                                                         │
│     - Cidr: 54.182.224.0/21                                                         │
│     - Cidr: 54.182.240.0/21                                                         │
│     - Cidr: 54.182.248.0/22                                                         │
│     - Cidr: 54.239.134.0/23                                                         │
│     - Cidr: 54.239.170.0/23                                                         │
│     - Cidr: 54.239.204.0/22                                                         │
│     - Cidr: 54.239.208.0/21                                                         │
│     - Cidr: 64.252.128.0/18                                                         │
│     - Cidr: 64.252.64.0/18                                                          │
│     - Cidr: 70.132.0.0/18                                                           │
│                                                                                     │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: com.amazonaws.global.groundstation                                            │
│ managedByUs: NO                                                                     │
│ live:                                                                               │
│   PrefixListId: pl-0e5696d987d033653                                                │
│   AddressFamily: IPv4                                                               │
│   State: create-complete                                                            │
│   PrefixListArn: arn:aws:ec2:us-east-1:aws:prefix-list/pl-0e5696d987d033653         │
│   PrefixListName: com.amazonaws.global.groundstation                                │
│   Tags: []                                                                          │
│   OwnerId: AWS                                                                      │
│   Entries:                                                                          │
│     - Cidr: 3.2.16.0/20                                                             │
│                                                                                     │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: com.amazonaws.us-east-1.dynamodb                                              │
│ managedByUs: NO                                                                     │
│ live:                                                                               │
│   PrefixListId: pl-02cd2c6b                                                         │
│   AddressFamily: IPv4                                                               │
│   State: create-complete                                                            │
│   PrefixListArn: arn:aws:ec2:us-east-1:aws:prefix-list/pl-02cd2c6b                  │
│   PrefixListName: com.amazonaws.us-east-1.dynamodb                                  │
│   Tags:                                                                             │
│     - Key: gc-created-by-provider                                                   │
│       Value: aws                                                                    │
│     - Key: gc-managed-by                                                            │
│       Value: grucloud                                                               │
│     - Key: gc-project-name                                                          │
│       Value: subnet                                                                 │
│     - Key: gc-stage                                                                 │
│       Value: dev                                                                    │
│     - Key: Name                                                                     │
│       Value: com.amazonaws.us-east-1.dynamodb                                       │
│   OwnerId: AWS                                                                      │
│   Entries:                                                                          │
│     - Cidr: 3.218.180.0/23                                                          │
│     - Cidr: 3.218.182.0/24                                                          │
│     - Cidr: 35.71.68.0/23                                                           │
│     - Cidr: 35.71.70.0/24                                                           │
│     - Cidr: 52.119.224.0/20                                                         │
│     - Cidr: 52.94.0.0/22                                                            │
│                                                                                     │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: com.amazonaws.us-east-1.s3                                                    │
│ managedByUs: NO                                                                     │
│ live:                                                                               │
│   PrefixListId: pl-63a5400a                                                         │
│   AddressFamily: IPv4                                                               │
│   State: create-complete                                                            │
│   PrefixListArn: arn:aws:ec2:us-east-1:aws:prefix-list/pl-63a5400a                  │
│   PrefixListName: com.amazonaws.us-east-1.s3                                        │
│   Tags:                                                                             │
│     - Key: gc-created-by-provider                                                   │
│       Value: aws                                                                    │
│     - Key: gc-managed-by                                                            │
│       Value: grucloud                                                               │
│     - Key: gc-project-name                                                          │
│       Value: subnet                                                                 │
│     - Key: gc-stage                                                                 │
│       Value: dev                                                                    │
│     - Key: Name                                                                     │
│       Value: com.amazonaws.us-east-1.s3                                             │
│   OwnerId: AWS                                                                      │
│   Entries:                                                                          │
│     - Cidr: 18.34.0.0/19                                                            │
│     - Cidr: 18.34.232.0/21                                                          │
│     - Cidr: 3.5.0.0/19                                                              │
│     - Cidr: 52.216.0.0/15                                                           │
│     - Cidr: 54.231.0.0/16                                                           │
│                                                                                     │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-prefix                                                                     │
│ managedByUs: Yes                                                                    │
│ live:                                                                               │
│   PrefixListId: pl-0d5a518af093e877a                                                │
│   AddressFamily: IPv4                                                               │
│   State: create-complete                                                            │
│   PrefixListArn: arn:aws:ec2:us-east-1:840541460064:prefix-list/pl-0d5a518af093e87… │
│   PrefixListName: my-prefix                                                         │
│   MaxEntries: 5                                                                     │
│   Version: 1                                                                        │
│   Tags:                                                                             │
│     - Key: gc-created-by-provider                                                   │
│       Value: aws                                                                    │
│     - Key: gc-managed-by                                                            │
│       Value: grucloud                                                               │
│     - Key: gc-project-name                                                          │
│       Value: prefix-list                                                            │
│     - Key: gc-stage                                                                 │
│       Value: dev                                                                    │
│     - Key: Name                                                                     │
│       Value: my-prefix                                                              │
│   OwnerId: 840541460064                                                             │
│   Entries:                                                                          │
│     - Cidr: 10.0.0.0/24                                                             │
│     - Cidr: 10.0.1.0/24                                                             │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                │
├────────────────────────┬───────────────────────────────────────────────────────────┤
│ EC2::ManagedPrefixList │ com.amazonaws.global.cloudfront.origin-facing             │
│                        │ com.amazonaws.global.groundstation                        │
│                        │ com.amazonaws.us-east-1.dynamodb                          │
│                        │ com.amazonaws.us-east-1.s3                                │
│                        │ my-prefix                                                 │
└────────────────────────┴───────────────────────────────────────────────────────────┘
5 resources, 1 type, 1 provider
Command "gc l -t ManagedPrefixList" executed in 5s, 103 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
