// docs/Providers/AWS/resources/EKS/Cluster.md
var frontmatter = {
	"id": "Cluster",
	"title": "Cluster"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a cluster",
			"id": "create-a-cluster",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "On Deployed and On Destroyed",
		"id": "on-deployed-and-on-destroyed",
		"level": 2,
		"children": [{
			"value": "On Deployed",
			"id": "on-deployed",
			"level": 3,
			"children": []
		}, {
			"value": "On Destroyed",
			"id": "on-destroyed",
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
var contentHtml = `<h1 id="cluster">Cluster</h1>
<p>Provides an <a href="https://aws.amazon.com/eks">EKS Cluster</a>.</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-cluster">Create a cluster</h3>
<p>In order to create an EKS Cluster, a few resources need to be created before:</p>
<ul>
<li>a VPC</li>
<li>an Internet Gateway</li>
<li>at least 2 public subnet</li>
<li>at least 2 private subnet</li>
<li>a Nat Gateway.</li>
<li>route tables and routes.</li>
<li>a security group</li>
<li>an Iam role</li>
<li>a customer master key</li>
</ul>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Cluster&quot;,
    group: &quot;EKS&quot;,
    properties: ({}) => ({
      name: &quot;my-cluster&quot;,
      version: &quot;1.20&quot;,
    }),
    dependencies: () => ({
      subnets: [
        &quot;SubnetPrivateUSEAST1D&quot;,
        &quot;SubnetPrivateUSEAST1F&quot;,
        &quot;SubnetPublicUSEAST1D&quot;,
        &quot;SubnetPublicUSEAST1F&quot;,
      ],
      securityGroups: [&quot;ControlPlaneSecurityGroup&quot;],
      role: &quot;eksctl-my-cluster-cluster-ServiceRole-1T8YHA5ZIYVRB&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Cluster"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EKS"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">name</span>: <span class="hljs-string">"my-cluster"</span>,
      <span class="hljs-attr">version</span>: <span class="hljs-string">"1.20"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">subnets</span>: [
        <span class="hljs-string">"SubnetPrivateUSEAST1D"</span>,
        <span class="hljs-string">"SubnetPrivateUSEAST1F"</span>,
        <span class="hljs-string">"SubnetPublicUSEAST1D"</span>,
        <span class="hljs-string">"SubnetPublicUSEAST1F"</span>,
      ],
      <span class="hljs-attr">securityGroups</span>: [<span class="hljs-string">"ControlPlaneSecurityGroup"</span>],
      <span class="hljs-attr">role</span>: <span class="hljs-string">"eksctl-my-cluster-cluster-ServiceRole-1T8YHA5ZIYVRB"</span>,
    }),
  },
];
</code></pre>
<h2 id="on-deployed-and-on-destroyed">On Deployed and On Destroyed</h2>
<h3 id="on-deployed">On Deployed</h3>
<p>When the cluster is up and running, the <strong>kubeconfig</strong> is updated with the new endpoint, i.e arn:aws:eks:eu-west-2:840541460064:cluster/myCluster
Under the hood, the <strong>aws eks update-kubeconfig</strong> command is invoked with the right cluster name.</p>
<pre><code data-code="aws eks update-kubeconfig --name myCluster
" class="hljs" style="position: relative;">aws eks update-kubeconfig --name myCluster
</code></pre>
<h3 id="on-destroyed">On Destroyed</h3>
<p>When the cluster is destroyed, the endpoint is removed from <strong>kubeconfig</strong>:</p>
<pre><code data-code="kubectl config delete-cluster arn:aws:eks:eu-west-2:840541460064:cluster/myCluster
" class="hljs" style="position: relative;">kubectl config delete-cluster arn:aws:eks:eu-west-2:840541460064:cluster/myCluster
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EKS/eks-simple">eks simple</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EKS/eks-load-balancer">eks with load balancer</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-eks/interfaces/createclustercommandinput.html">CreateClusterCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EC2/Subnet.md">EC2 Subnet</a></li>
<li><a href="../EC2/SecurityGroup.md">EC2 SecurityGroup</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="../KMS/Key.md">KMS Key</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../Batch/ComputeEnvironment.md">Batch ComputeEnvironment</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t EKS::Cluster
" style="position: relative;">gc l -t EKS::Cluster
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EKS::Cluster from aws                                                                   │
├───────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-cluster                                                                          │
│ managedByUs: Yes                                                                          │
│ live:                                                                                     │
│   name: my-cluster                                                                        │
│   arn: arn:aws:eks:us-east-1:1234567890:cluster/my-cluster                                │
│   createdAt: 2021-10-23T15:13:54.383Z                                                     │
│   version: 1.20                                                                           │
│   endpoint: https://076E04BC82258CCF892CE6C7393099A2.sk1.us-east-1.eks.amazonaws.com      │
│   roleArn: arn:aws:iam::1234567890:role/eksctl-my-cluster-cluster-ServiceRole-13ASK7KN…   │
│   resourcesVpcConfig:                                                                     │
│     subnetIds:                                                                            │
│       - &quot;subnet-0d00758befedaa8c4&quot;                                                        │
│       - &quot;subnet-0418a68064c4c57d9&quot;                                                        │
│       - &quot;subnet-054f90a7bcd3875b8&quot;                                                        │
│       - &quot;subnet-0666abe5c8cb6dc15&quot;                                                        │
│     securityGroupIds:                                                                     │
│       - &quot;sg-08a13c94f85fe6f4a&quot;                                                            │
│     clusterSecurityGroupId: sg-0c6cb4f616e846c91                                          │
│     vpcId: vpc-04d05283d2a788120                                                          │
│     endpointPublicAccess: true                                                            │
│     endpointPrivateAccess: false                                                          │
│     publicAccessCidrs:                                                                    │
│       - &quot;0.0.0.0/0&quot;                                                                       │
│   kubernetesNetworkConfig:                                                                │
│     serviceIpv4Cidr: 10.100.0.0/16                                                        │
│   logging:                                                                                │
│     clusterLogging:                                                                       │
│       - types:                                                                            │
│           - &quot;api&quot;                                                                         │
│           - &quot;audit&quot;                                                                       │
│           - &quot;authenticator&quot;                                                               │
│           - &quot;controllerManager&quot;                                                           │
│           - &quot;scheduler&quot;                                                                   │
│         enabled: false                                                                    │
│   identity:                                                                               │
│     oidc:                                                                                 │
│       issuer: https://oidc.eks.us-east-1.amazonaws.com/id/076E04BC82258CCF892CE6C7393099… │
│   status: ACTIVE                                                                          │
│   certificateAuthority:                                                                   │
│     data: LS0tLS1CRUdJTiBDRVJUSUZJQ0FURS0tLS0tCk1JSUM1ekNDQWMrZ0F3SUJBZ0lCQURBTkJna3Foa2… │
│   clientRequestToken: null                                                                │
│   platformVersion: eks.2                                                                  │
│   tags:                                                                                   │
│     gc-managed-by: grucloud                                                               │
│     gc-project-name: ex-eks-mod                                                           │
│     gc-stage: dev                                                                         │
│     gc-created-by-provider: aws                                                           │
│     Name: my-cluster                                                                      │
│                                                                                           │
└───────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                      │
├──────────────┬───────────────────────────────────────────────────────────────────────────┤
│ EKS::Cluster │ my-cluster                                                                │
└──────────────┴───────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EKS::Cluster&quot; executed in 11s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EKS::Cluster from aws                                                                   │
├───────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-cluster                                                                          │
│ managedByUs: Yes                                                                          │
│ live:                                                                                     │
│   name: my-cluster                                                                        │
│   arn: arn:aws:eks:us-east-1:1234567890:cluster/my-cluster                                │
│   createdAt: 2021-10-23T15:13:54.383Z                                                     │
│   version: 1.20                                                                           │
│   endpoint: https://076E04BC82258CCF892CE6C7393099A2.sk1.us-east-1.eks.amazonaws.com      │
│   roleArn: arn:aws:iam::1234567890:role/eksctl-my-cluster-cluster-ServiceRole-13ASK7KN…   │
│   resourcesVpcConfig:                                                                     │
│     subnetIds:                                                                            │
│       - "subnet-0d00758befedaa8c4"                                                        │
│       - "subnet-0418a68064c4c57d9"                                                        │
│       - "subnet-054f90a7bcd3875b8"                                                        │
│       - "subnet-0666abe5c8cb6dc15"                                                        │
│     securityGroupIds:                                                                     │
│       - "sg-08a13c94f85fe6f4a"                                                            │
│     clusterSecurityGroupId: sg-0c6cb4f616e846c91                                          │
│     vpcId: vpc-04d05283d2a788120                                                          │
│     endpointPublicAccess: true                                                            │
│     endpointPrivateAccess: false                                                          │
│     publicAccessCidrs:                                                                    │
│       - "0.0.0.0/0"                                                                       │
│   kubernetesNetworkConfig:                                                                │
│     serviceIpv4Cidr: 10.100.0.0/16                                                        │
│   logging:                                                                                │
│     clusterLogging:                                                                       │
│       - types:                                                                            │
│           - "api"                                                                         │
│           - "audit"                                                                       │
│           - "authenticator"                                                               │
│           - "controllerManager"                                                           │
│           - "scheduler"                                                                   │
│         enabled: false                                                                    │
│   identity:                                                                               │
│     oidc:                                                                                 │
│       issuer: https://oidc.eks.us-east-1.amazonaws.com/id/076E04BC82258CCF892CE6C7393099… │
│   status: ACTIVE                                                                          │
│   certificateAuthority:                                                                   │
│     data: LS0tLS1CRUdJTiBDRVJUSUZJQ0FURS0tLS0tCk1JSUM1ekNDQWMrZ0F3SUJBZ0lCQURBTkJna3Foa2… │
│   clientRequestToken: null                                                                │
│   platformVersion: eks.2                                                                  │
│   tags:                                                                                   │
│     gc-managed-by: grucloud                                                               │
│     gc-project-name: ex-eks-mod                                                           │
│     gc-stage: dev                                                                         │
│     gc-created-by-provider: aws                                                           │
│     Name: my-cluster                                                                      │
│                                                                                           │
└───────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                      │
├──────────────┬───────────────────────────────────────────────────────────────────────────┤
│ EKS::Cluster │ my-cluster                                                                │
└──────────────┴───────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EKS::Cluster" executed in 11s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
