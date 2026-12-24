// docs/Providers/AWS/resources/EKS/NodeGroup.md
var frontmatter = {
	"id": "NodeGroup",
	"title": "Node Group"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a Node Group",
			"id": "create-a-node-group",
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
		"value": "Listing",
		"id": "listing",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="node-group">Node Group</h1>
<p>Provides an <a href="https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html">EKS Node Group</a>.</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-node-group">Create a Node Group</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;NodeGroup&quot;,
    group: &quot;EKS&quot;,
    properties: ({}) => ({
      nodegroupName: &quot;ng-1&quot;,
      capacityType: &quot;ON_DEMAND&quot;,
      scalingConfig: {
        minSize: 1,
        maxSize: 1,
        desiredSize: 1,
      },
      labels: {
        &quot;alpha.eksctl.io/cluster-name&quot;: &quot;my-cluster&quot;,
        &quot;alpha.eksctl.io/nodegroup-name&quot;: &quot;ng-1&quot;,
      },
    }),
    dependencies: () => ({
      cluster: &quot;my-cluster&quot;,
      subnets: [&quot;SubnetPublicUSEAST1D&quot;, &quot;SubnetPublicUSEAST1F&quot;],
      role: &quot;eksctl-my-cluster-nodegroup-ng-1-NodeInstanceRole-1LT5OVYUG2SEI&quot;,
      launchTemplate: &quot;eksctl-my-cluster-nodegroup-ng-1&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"NodeGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EKS"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">nodegroupName</span>: <span class="hljs-string">"ng-1"</span>,
      <span class="hljs-attr">capacityType</span>: <span class="hljs-string">"ON_DEMAND"</span>,
      <span class="hljs-attr">scalingConfig</span>: {
        <span class="hljs-attr">minSize</span>: <span class="hljs-number">1</span>,
        <span class="hljs-attr">maxSize</span>: <span class="hljs-number">1</span>,
        <span class="hljs-attr">desiredSize</span>: <span class="hljs-number">1</span>,
      },
      <span class="hljs-attr">labels</span>: {
        <span class="hljs-string">"alpha.eksctl.io/cluster-name"</span>: <span class="hljs-string">"my-cluster"</span>,
        <span class="hljs-string">"alpha.eksctl.io/nodegroup-name"</span>: <span class="hljs-string">"ng-1"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">cluster</span>: <span class="hljs-string">"my-cluster"</span>,
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"SubnetPublicUSEAST1D"</span>, <span class="hljs-string">"SubnetPublicUSEAST1F"</span>],
      <span class="hljs-attr">role</span>: <span class="hljs-string">"eksctl-my-cluster-nodegroup-ng-1-NodeInstanceRole-1LT5OVYUG2SEI"</span>,
      <span class="hljs-attr">launchTemplate</span>: <span class="hljs-string">"eksctl-my-cluster-nodegroup-ng-1"</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EKS/eks-simple">eks simple</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EKS/eks-load-balancer">eks with load balancer</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-eks/interfaces/createnodegroupcommandinput.html">CreateNodegroupCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Cluster.md">Cluster</a></li>
<li><a href="../EC2/Subnet.md">Subnet</a></li>
<li><a href="../EC2/LaunchTemplate.md">LaunchTemplate</a></li>
<li><a href="../IAM/Role.md">Role</a></li>
<li><a href="../AutoScaling/AutoScalingGroup.md">Autoscaling Group</a></li>
</ul>
<h2 id="listing">Listing</h2>
<pre><code class="language-sh hljs" data-code="gc l -t EKS::NodeGroup
" style="position: relative;">gc l -t EKS::NodeGroup
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 19/19
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EKS::NodeGroup from aws                                                                 │
├───────────────────────────────────────────────────────────────────────────────────────────┤
│ name: ng-1                                                                                │
│ managedByUs: Yes                                                                          │
│ live:                                                                                     │
│   nodegroupName: ng-1                                                                     │
│   nodegroupArn: arn:aws:eks:us-east-1:1234567890:nodegroup/my-cluster/ng-1/eabe56e1-9a… │
│   clusterName: my-cluster                                                                 │
│   version: 1.20                                                                           │
│   releaseVersion: 1.20.10-20211013                                                        │
│   createdAt: 2021-10-23T15:27:06.791Z                                                     │
│   modifiedAt: 2021-10-23T15:38:20.659Z                                                    │
│   status: ACTIVE                                                                          │
│   capacityType: ON_DEMAND                                                                 │
│   scalingConfig:                                                                          │
│     minSize: 1                                                                            │
│     maxSize: 1                                                                            │
│     desiredSize: 1                                                                        │
│   instanceTypes:                                                                          │
│     - &quot;t3.medium&quot;                                                                         │
│   subnets:                                                                                │
│     - &quot;subnet-054f90a7bcd3875b8&quot;                                                          │
│     - &quot;subnet-0666abe5c8cb6dc15&quot;                                                          │
│   amiType: AL2_x86_64                                                                     │
│   nodeRole: arn:aws:iam::1234567890:role/eksctl-my-cluster-nodegroup-ng-1-NodeInstance… │
│   labels:                                                                                 │
│     alpha.eksctl.io/cluster-name: my-cluster                                              │
│     alpha.eksctl.io/nodegroup-name: ng-1                                                  │
│   resources:                                                                              │
│     autoScalingGroups:                                                                    │
│       - name: eks-eabe56e1-9ac4-c7f0-26bf-90bf1bcc66bc                                    │
│     remoteAccessSecurityGroup: null                                                       │
│   diskSize: null                                                                          │
│   health:                                                                                 │
│     issues: []                                                                            │
│   updateConfig:                                                                           │
│     maxUnavailable: 1                                                                     │
│     maxUnavailablePercentage: null                                                        │
│   launchTemplate:                                                                         │
│     name: eksctl-my-cluster-nodegroup-ng-1                                                │
│     version: 1                                                                            │
│     id: lt-0045f65b3d11014b2                                                              │
│   tags:                                                                                   │
│     gc-managed-by: grucloud                                                               │
│     gc-project-name: ex-eks-mod                                                           │
│     gc-stage: dev                                                                         │
│     gc-created-by-provider: aws                                                           │
│     Name: ng-1                                                                            │
│                                                                                           │
└───────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                      │
├────────────────┬─────────────────────────────────────────────────────────────────────────┤
│ EKS::NodeGroup │ ng-1                                                                    │
└────────────────┴─────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t NodeGroup&quot; executed in 11s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 19/19
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EKS::NodeGroup from aws                                                                 │
├───────────────────────────────────────────────────────────────────────────────────────────┤
│ name: ng-1                                                                                │
│ managedByUs: Yes                                                                          │
│ live:                                                                                     │
│   nodegroupName: ng-1                                                                     │
│   nodegroupArn: arn:aws:eks:us-east-1:1234567890:nodegroup/my-cluster/ng-1/eabe56e1-9a… │
│   clusterName: my-cluster                                                                 │
│   version: 1.20                                                                           │
│   releaseVersion: 1.20.10-20211013                                                        │
│   createdAt: 2021-10-23T15:27:06.791Z                                                     │
│   modifiedAt: 2021-10-23T15:38:20.659Z                                                    │
│   status: ACTIVE                                                                          │
│   capacityType: ON_DEMAND                                                                 │
│   scalingConfig:                                                                          │
│     minSize: 1                                                                            │
│     maxSize: 1                                                                            │
│     desiredSize: 1                                                                        │
│   instanceTypes:                                                                          │
│     - "t3.medium"                                                                         │
│   subnets:                                                                                │
│     - "subnet-054f90a7bcd3875b8"                                                          │
│     - "subnet-0666abe5c8cb6dc15"                                                          │
│   amiType: AL2_x86_64                                                                     │
│   nodeRole: arn:aws:iam::1234567890:role/eksctl-my-cluster-nodegroup-ng-1-NodeInstance… │
│   labels:                                                                                 │
│     alpha.eksctl.io/cluster-name: my-cluster                                              │
│     alpha.eksctl.io/nodegroup-name: ng-1                                                  │
│   resources:                                                                              │
│     autoScalingGroups:                                                                    │
│       - name: eks-eabe56e1-9ac4-c7f0-26bf-90bf1bcc66bc                                    │
│     remoteAccessSecurityGroup: null                                                       │
│   diskSize: null                                                                          │
│   health:                                                                                 │
│     issues: []                                                                            │
│   updateConfig:                                                                           │
│     maxUnavailable: 1                                                                     │
│     maxUnavailablePercentage: null                                                        │
│   launchTemplate:                                                                         │
│     name: eksctl-my-cluster-nodegroup-ng-1                                                │
│     version: 1                                                                            │
│     id: lt-0045f65b3d11014b2                                                              │
│   tags:                                                                                   │
│     gc-managed-by: grucloud                                                               │
│     gc-project-name: ex-eks-mod                                                           │
│     gc-stage: dev                                                                         │
│     gc-created-by-provider: aws                                                           │
│     Name: ng-1                                                                            │
│                                                                                           │
└───────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                      │
├────────────────┬─────────────────────────────────────────────────────────────────────────┤
│ EKS::NodeGroup │ ng-1                                                                    │
└────────────────┴─────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t NodeGroup" executed in 11s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
