// docs/Providers/AWS/resources/IAM/Role.md
var frontmatter = {
	"id": "Role",
	"title": "Role"
};
var toc = { "children": [{
	"value": "Sampke Code",
	"id": "sampke-code",
	"level": 2,
	"children": [
		{
			"value": "Role with a pre-defined AWS policy",
			"id": "role-with-a-pre-defined-aws-policy",
			"level": 3,
			"children": []
		},
		{
			"value": "Attach a user defined policy to a role",
			"id": "attach-a-user-defined-policy-to-a-role",
			"level": 3,
			"children": []
		},
		{
			"value": "Add an inline policy to a role",
			"id": "add-an-inline-policy-to-a-role",
			"level": 3,
			"children": []
		},
		{
			"value": "Add a role to an instance profile",
			"id": "add-a-role-to-an-instance-profile",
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
			"value": "Examples",
			"id": "examples",
			"level": 3,
			"children": []
		},
		{
			"value": "List",
			"id": "list",
			"level": 3,
			"children": []
		}
	]
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="role">Role</h1>
<p>Provides an <a href="https://console.aws.amazon.com/iamv2/home#/roles">Iam Role</a></p>
<h2 id="sampke-code">Sampke Code</h2>
<h3 id="role-with-a-pre-defined-aws-policy">Role with a pre-defined AWS policy</h3>
<p>Create an Iam Role and attach an pre-defined AWS Policy</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Role&quot;,
    group: &quot;IAM&quot;,
    name: &quot;ecsInstanceRole&quot;,
    properties: ({}) => ({
      Path: &quot;/&quot;,
      AssumeRolePolicyDocument: {
        Version: &quot;2008-10-17&quot;,
        Statement: [
          {
            Sid: &quot;&quot;,
            Effect: &quot;Allow&quot;,
            Principal: {
              Service: &quot;ec2.amazonaws.com&quot;,
            },
            Action: &quot;sts:AssumeRole&quot;,
          },
        ],
      },
      AttachedPolicies: [
        {
          PolicyName: &quot;AmazonEC2ContainerServiceforEC2Role&quot;,
          PolicyArn:
            &quot;arn:aws:iam::aws:policy/service-role/AmazonEC2ContainerServiceforEC2Role&quot;,
        },
      ],
    }),
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Role"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"ecsInstanceRole"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
      <span class="hljs-title class_">AssumeRolePolicyDocument</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2008-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Sid</span>: <span class="hljs-string">""</span>,
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Principal</span>: {
              <span class="hljs-title class_">Service</span>: <span class="hljs-string">"ec2.amazonaws.com"</span>,
            },
            <span class="hljs-title class_">Action</span>: <span class="hljs-string">"sts:AssumeRole"</span>,
          },
        ],
      },
      <span class="hljs-title class_">AttachedPolicies</span>: [
        {
          <span class="hljs-title class_">PolicyName</span>: <span class="hljs-string">"AmazonEC2ContainerServiceforEC2Role"</span>,
          <span class="hljs-title class_">PolicyArn</span>:
            <span class="hljs-string">"arn:aws:iam::aws:policy/service-role/AmazonEC2ContainerServiceforEC2Role"</span>,
        },
      ],
    }),
];
</code></pre>
<h3 id="attach-a-user-defined-policy-to-a-role">Attach a user defined policy to a role</h3>
<p>Create an Iam Role and attach an user-defined AWS Policy</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Role&quot;,
    group: &quot;IAM&quot;,
    name: &quot;lambda-role&quot;,
    properties: ({}) => ({
      Path: &quot;/&quot;,
      AssumeRolePolicyDocument: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Sid: &quot;&quot;,
            Effect: &quot;Allow&quot;,
            Principal: {
              Service: &quot;lambda.amazonaws.com&quot;,
            },
            Action: &quot;sts:AssumeRole&quot;,
          },
        ],
      },
    }),
    dependencies: () => ({
      policies: [&quot;lambda-policy&quot;],
    }),
  },
  {
    type: &quot;Policy&quot;,
    group: &quot;IAM&quot;,
    name: &quot;lambda-policy&quot;,
    properties: ({}) => ({
      PolicyDocument: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Action: [&quot;logs:*&quot;],
            Effect: &quot;Allow&quot;,
            Resource: &quot;*&quot;,
          },
        ],
      },
      Path: &quot;/&quot;,
      Description: &quot;Allow logs&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Role"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"lambda-role"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
      <span class="hljs-title class_">AssumeRolePolicyDocument</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Sid</span>: <span class="hljs-string">""</span>,
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Principal</span>: {
              <span class="hljs-title class_">Service</span>: <span class="hljs-string">"lambda.amazonaws.com"</span>,
            },
            <span class="hljs-title class_">Action</span>: <span class="hljs-string">"sts:AssumeRole"</span>,
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">policies</span>: [<span class="hljs-string">"lambda-policy"</span>],
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Policy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"lambda-policy"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">PolicyDocument</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Action</span>: [<span class="hljs-string">"logs:*"</span>],
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Resource</span>: <span class="hljs-string">"*"</span>,
          },
        ],
      },
      <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"Allow logs"</span>,
    }),
  },
];
</code></pre>
<h3 id="add-an-inline-policy-to-a-role">Add an inline policy to a role</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Role&quot;,
    group: &quot;IAM&quot;,
    properties: ({}) => ({
      RoleName: &quot;lambda-role&quot;,
      AssumeRolePolicyDocument: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Sid: &quot;&quot;,
            Effect: &quot;Allow&quot;,
            Principal: {
              Service: &quot;lambda.amazonaws.com&quot;,
            },
            Action: &quot;sts:AssumeRole&quot;,
          },
        ],
      },
      Policies: [
        {
          PolicyDocument: {
            Version: &quot;2012-10-17&quot;,
            Statement: [
              {
                Action: &quot;dynamodb:*&quot;,
                Resource: [
                  &quot;arn:aws:dynamodb:eu-west-2:1234567890:table/AppsyncCdkAppStack-CDKNotesTable254A7FD1-3MPG6DUNDCO9&quot;,
                ],
                Effect: &quot;Allow&quot;,
              },
            ],
          },
          PolicyName: &quot;AppSyncNotesHandlerServiceRoleDefaultPolicy12C70C4F&quot;,
        },
      ],
    }),
    dependencies: () => ({
      policies: [&quot;lambda-policy&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Role"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">RoleName</span>: <span class="hljs-string">"lambda-role"</span>,
      <span class="hljs-title class_">AssumeRolePolicyDocument</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Sid</span>: <span class="hljs-string">""</span>,
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Principal</span>: {
              <span class="hljs-title class_">Service</span>: <span class="hljs-string">"lambda.amazonaws.com"</span>,
            },
            <span class="hljs-title class_">Action</span>: <span class="hljs-string">"sts:AssumeRole"</span>,
          },
        ],
      },
      <span class="hljs-title class_">Policies</span>: [
        {
          <span class="hljs-title class_">PolicyDocument</span>: {
            <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
            <span class="hljs-title class_">Statement</span>: [
              {
                <span class="hljs-title class_">Action</span>: <span class="hljs-string">"dynamodb:*"</span>,
                <span class="hljs-title class_">Resource</span>: [
                  <span class="hljs-string">"arn:aws:dynamodb:eu-west-2:1234567890:table/AppsyncCdkAppStack-CDKNotesTable254A7FD1-3MPG6DUNDCO9"</span>,
                ],
                <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
              },
            ],
          },
          <span class="hljs-title class_">PolicyName</span>: <span class="hljs-string">"AppSyncNotesHandlerServiceRoleDefaultPolicy12C70C4F"</span>,
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">policies</span>: [<span class="hljs-string">"lambda-policy"</span>],
    }),
  },
];
</code></pre>
<h3 id="add-a-role-to-an-instance-profile">Add a role to an instance profile</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Role&quot;,
    group: &quot;IAM&quot;,
    properties: ({}) => ({
      RoleName: &quot;role-ecs&quot;,
      Path: &quot;/&quot;,
      AssumeRolePolicyDocument: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Effect: &quot;Allow&quot;,
            Principal: {
              Service: &quot;ec2.amazonaws.com&quot;,
            },
            Action: &quot;sts:AssumeRole&quot;,
          },
        ],
      },
    }),
  },
  {
    type: &quot;InstanceProfile&quot;,
    group: &quot;IAM&quot;,
    name: &quot;role-ecs&quot;,
    dependencies: () => ({
      roles: [&quot;role-ecs&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Role"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">RoleName</span>: <span class="hljs-string">"role-ecs"</span>,
      <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
      <span class="hljs-title class_">AssumeRolePolicyDocument</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Principal</span>: {
              <span class="hljs-title class_">Service</span>: <span class="hljs-string">"ec2.amazonaws.com"</span>,
            },
            <span class="hljs-title class_">Action</span>: <span class="hljs-string">"sts:AssumeRole"</span>,
          },
        ],
      },
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"InstanceProfile"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"IAM"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"role-ecs"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">roles</span>: [<span class="hljs-string">"role-ecs"</span>],
    }),
  },
];
</code></pre>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-iam/interfaces/createrolecommandinput.html">CreateRoleCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Policy.md">IAM Policy</a></li>
<li><a href="./OpenIDConnectProvider.md">IAM OpenIDConnectProvider</a></li>
<li><a href="../DynamoDB/Table.md">DynamoDB Table</a></li>
<li><a href="../SQS/Queue.md">SQS Queue</a></li>
<li><a href="../SNS/Topic.md">SNS Topic</a></li>
<li><a href="../EFS/FileSystem.md">EFS FileSystem</a></li>
<li><a href="../EFS/AccessPoint.md">EFS AccessPoint</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../APIGateway/Account.md">APIGateway Account</a></li>
<li><a href="../APIGateway/RestApi.md">APIGateway RestApi</a></li>
<li><a href="../ApiGatewayV2/Integration.md">ApiGatewayV2 Integration</a></li>
<li><a href="./ConfigurationProfile.md">AppConfig Configuration Profile</a></li>
<li><a href="../AutoScaling/AutoScalingGroup.md">AutoScaling AutoScalingGroup</a></li>
<li><a href="../AppRunner/Service.md">AppRunner Service</a></li>
<li><a href="../AppSync/DataSource.md">AppSync DataSource</a></li>
<li><a href="../AppSync/GraphqlApi.md">AppSync GraphqlApi</a></li>
<li><a href="../Batch/ComputeEnvironment.md">Batch Compute Environment</a></li>
<li><a href="../Batch/JobDefinition.md">Batch Job Definition</a></li>
<li><a href="../CloudFormation/Stack.md">CloudFormation Stack</a></li>
<li><a href="../CloudTrail/Trail.md">CloudTrail Trail</a></li>
<li><a href="../CloudWatchEvents/Target.md">CloudWatchEvents Target</a></li>
<li><a href="../CloudWatchLogs/SubscriptionFilter.md">CloudWatchLogs SubscriptionFilter</a></li>
<li><a href="../CodeBuild/Project.md">CodeBuild Project</a></li>
<li><a href="../CodeDeploy/Application.md">CodeDeploy Application</a></li>
<li><a href="../CodePipeline/Pipeline.md">CodePipeline Pipeline</a></li>
<li><a href="../Config/ConfigurationRecorder.md">Config Configuration Recorder</a></li>
<li><a href="../EC2/FlowLogs.md">EC2 Flow Logs </a></li>
<li><a href="../EC2/VpcEndpoint.md">EC2 Vpc Endpoint</a></li>
<li><a href="../ECS/TaskDefinition.md">ECS TaskDefinition</a></li>
<li><a href="../EKS/Cluster.md">EKS Cluster</a></li>
<li><a href="../EKS/NodeGroup.md">EKS NodeGroup</a></li>
<li><a href="../Firehose/DeliveryStream.md">Firehose DeliveryStream</a></li>
<li><a href="./InstanceProfile.md">IAM Instance Profile</a></li>
<li><a href="../Lambda/Function.md">Lambda Function</a></li>
<li><a href="../Glue/Job.md">Glue Job</a></li>
<li><a href="../RDS/DBInstance.md">RDS DBInstance</a></li>
<li><a href="../RDS/DBCluster.md">RDS DBCluster</a></li>
<li><a href="../RDS/DBProxy.md">RDS DBProxy</a></li>
<li><a href="../SSM/Document.md">SSM Document</a></li>
<li><a href="../StepFunctions/StateMachine.md">StepFunctions StateMachine</a></li>
</ul>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/APIGateway/restapi-lambda">APIGateway restapi-lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/ApiGatewayV2/http-lambda">ApiGatewayV2 http-lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-http-api-eventbridge">apigw-http-api-eventbridge</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/AppRunner/apprunner-simple">AppRunner apprunner-simple</a></li>
<li>[aws-cdk-examples/application-load-balancer-fargate-service]((<a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/aws-cdk-examples/application-load-balancer-fargate-service">https://github.com/grucloud/grucloud/tree/main/examples/aws/aws-cdk-examples/application-load-balancer-fargate-service</a>)</li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/AppSync/graphql">AppSync graphql</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppSync/appsync-eventbridge">serverless-patterns appsync-eventbridge</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CodeBuild/codebuild-simple">CodeBuild codebuild-simple</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CodeDeploy/codedeploy-ecs">Codedeploy codedeploy-ecs</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CodePipeline/code-pipeline-ecr">CodePipeline code-pipeline-ecr</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/flow-logs/flow-logs-vpc">EC2 flow logs on vpc</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EKS/eks-simple">EKS simple</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Firehose/firehose-delivery-stream">Step function invoking a Glue job</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/IAM/iam">IAM simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/RDS/aurora-v2">RDS aurora-v2</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/apigw-http-api-lambda-rds-proxy">apigw-http-api-lambda-rds-proxy</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/sfn-dynamodb">StepFunctions send item to dynamoDB</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc list -t IAM::Role
" style="position: relative;">gc list -t IAM::Role
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ 3 iam::Role from aws                                                                   │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ name: role-cluster                                                                     │
│ managedByUs: Yes                                                                       │
│ live:                                                                                  │
│   Path: /                                                                              │
│   RoleName: role-cluster                                                               │
│   RoleId: AROA4HNBM2ZQBIII7KZ4Z                                                        │
│   Arn: arn:aws:iam::840541460064:role/role-cluster                                     │
│   CreateDate: 2021-07-21T13:29:11.000Z                                                 │
│   AssumeRolePolicyDocument:                                                            │
│     Version: 2012-10-17                                                                │
│     Statement:                                                                         │
│       - Effect: Allow                                                                  │
│         Principal:                                                                     │
│           Service: eks.amazonaws.com                                                   │
│         Action: sts:AssumeRole                                                         │
│   MaxSessionDuration: 3600                                                             │
│   Tags:                                                                                │
│     - Key: Name                                                                        │
│       Value: role-cluster                                                              │
│     - Key: gc-managed-by                                                               │
│       Value: grucloud                                                                  │
│     - Key: gc-created-by-provider                                                      │
│       Value: aws                                                                       │
│     - Key: gc-stage                                                                    │
│       Value: dev                                                                       │
│     - Key: gc-project-name                                                             │
│       Value: @grucloud/example-module-aws-load-balancer-controller                     │
│     - Key: gc-namespace                                                                │
│       Value: EKS                                                                       │
│   InstanceProfiles: []                                                                 │
│   AttachedPolicies:                                                                    │
│     - PolicyName: AmazonEKSClusterPolicy                                               │
│       PolicyArn: arn:aws:iam::aws:policy/AmazonEKSClusterPolicy                        │
│     - PolicyName: AmazonEKSVPCResourceController                                       │
│       PolicyArn: arn:aws:iam::aws:policy/AmazonEKSVPCResourceController                │
│   Policies: []                                                                         │
│                                                                                        │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ name: role-load-balancer                                                               │
│ managedByUs: Yes                                                                       │
│ live:                                                                                  │
│   Path: /                                                                              │
│   RoleName: role-load-balancer                                                         │
│   RoleId: AROA4HNBM2ZQH2RLTJRCD                                                        │
│   Arn: arn:aws:iam::840541460064:role/role-load-balancer                               │
│   CreateDate: 2021-07-21T13:39:48.000Z                                                 │
│   AssumeRolePolicyDocument:                                                            │
│     Version: 2012-10-17                                                                │
│     Statement:                                                                         │
│       - Effect: Allow                                                                  │
│         Principal:                                                                     │
│           Federated: arn:aws:iam::840541460064:oidc-provider/oidc.eks.eu-west-2.amazo… │
│         Action: sts:AssumeRoleWithWebIdentity                                          │
│         Condition:                                                                     │
│           StringEquals:                                                                │
│             oidc.eks.eu-west-2.amazonaws.com/id/9377E3CCC52850A5BC4BEF6D012643E6:aud:… │
│   MaxSessionDuration: 3600                                                             │
│   Tags:                                                                                │
│     - Key: Name                                                                        │
│       Value: role-load-balancer                                                        │
│     - Key: gc-managed-by                                                               │
│       Value: grucloud                                                                  │
│     - Key: gc-created-by-provider                                                      │
│       Value: aws                                                                       │
│     - Key: gc-stage                                                                    │
│       Value: dev                                                                       │
│     - Key: gc-project-name                                                             │
│       Value: @grucloud/example-module-aws-load-balancer-controller                     │
│     - Key: gc-namespace                                                                │
│       Value: LoadBalancerControllerRole                                                │
│   AttachedPolicies:                                                                    │
│     - PolicyName: AWSLoadBalancerControllerIAMPolicy                                   │
│       PolicyArn: arn:aws:iam::840541460064:policy/AWSLoadBalancerControllerIAMPolicy   │
│   InstanceProfiles: []                                                                 │
│   Policies: []                                                                         │
│                                                                                        │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ name: role-node-group                                                                  │
│ managedByUs: Yes                                                                       │
│ live:                                                                                  │
│   Path: /                                                                              │
│   RoleName: role-node-group                                                            │
│   RoleId: AROA4HNBM2ZQAQEEDNKMM                                                        │
│   Arn: arn:aws:iam::840541460064:role/role-node-group                                  │
│   CreateDate: 2021-07-21T13:29:11.000Z                                                 │
│   AssumeRolePolicyDocument:                                                            │
│     Version: 2012-10-17                                                                │
│     Statement:                                                                         │
│       - Effect: Allow                                                                  │
│         Principal:                                                                     │
│           Service: ec2.amazonaws.com                                                   │
│         Action: sts:AssumeRole                                                         │
│   MaxSessionDuration: 3600                                                             │
│   Tags:                                                                                │
│     - Key: Name                                                                        │
│       Value: role-node-group                                                           │
│     - Key: gc-managed-by                                                               │
│       Value: grucloud                                                                  │
│     - Key: gc-created-by-provider                                                      │
│       Value: aws                                                                       │
│     - Key: gc-stage                                                                    │
│       Value: dev                                                                       │
│     - Key: gc-project-name                                                             │
│       Value: @grucloud/example-module-aws-load-balancer-controller                     │
│     - Key: gc-namespace                                                                │
│       Value: EKS                                                                       │
│   AttachedPolicies:                                                                    │
│     - PolicyName: AmazonEKSWorkerNodePolicy                                            │
│       PolicyArn: arn:aws:iam::aws:policy/AmazonEKSWorkerNodePolicy                     │
│     - PolicyName: AmazonEC2ContainerRegistryReadOnly                                   │
│       PolicyArn: arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryReadOnly            │
│     - PolicyName: AmazonEKS_CNI_Policy                                                 │
│       PolicyArn: arn:aws:iam::aws:policy/AmazonEKS_CNI_Policy                          │
│   Policies: []                                                                         │
│   InstanceProfiles:                                                                    │
│     - InstanceProfileName: eks-b6bd64a5-a3dc-30a8-b4a5-f6a7fd37e90d                    │
│       InstanceProfileId: AIPA4HNBM2ZQACXAPZ3H7                                         │
│       Arn: arn:aws:iam::840541460064:instance-profile/eks-b6bd64a5-a3dc-30a8-b4a5-f6a… │
│       Path: /                                                                          │
│                                                                                        │
└────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├────────────────────────────────┬──────────────────────────────────────────────────┤
│ iam::Role                      │ role-cluster                                     │
│                                │ role-load-balancer                               │
│                                │ role-node-group                                  │
└────────────────────────────────┴──────────────────────────────────────────────────┘
3 resources, 2 types, 1 provider
Command &quot;gc l -t Role&quot; executed in 5s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ 3 iam::Role from aws                                                                   │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ name: role-cluster                                                                     │
│ managedByUs: Yes                                                                       │
│ live:                                                                                  │
│   Path: /                                                                              │
│   RoleName: role-cluster                                                               │
│   RoleId: AROA4HNBM2ZQBIII7KZ4Z                                                        │
│   Arn: arn:aws:iam::840541460064:role/role-cluster                                     │
│   CreateDate: 2021-07-21T13:29:11.000Z                                                 │
│   AssumeRolePolicyDocument:                                                            │
│     Version: 2012-10-17                                                                │
│     Statement:                                                                         │
│       - Effect: Allow                                                                  │
│         Principal:                                                                     │
│           Service: eks.amazonaws.com                                                   │
│         Action: sts:AssumeRole                                                         │
│   MaxSessionDuration: 3600                                                             │
│   Tags:                                                                                │
│     - Key: Name                                                                        │
│       Value: role-cluster                                                              │
│     - Key: gc-managed-by                                                               │
│       Value: grucloud                                                                  │
│     - Key: gc-created-by-provider                                                      │
│       Value: aws                                                                       │
│     - Key: gc-stage                                                                    │
│       Value: dev                                                                       │
│     - Key: gc-project-name                                                             │
│       Value: @grucloud/example-module-aws-load-balancer-controller                     │
│     - Key: gc-namespace                                                                │
│       Value: EKS                                                                       │
│   InstanceProfiles: []                                                                 │
│   AttachedPolicies:                                                                    │
│     - PolicyName: AmazonEKSClusterPolicy                                               │
│       PolicyArn: arn:aws:iam::aws:policy/AmazonEKSClusterPolicy                        │
│     - PolicyName: AmazonEKSVPCResourceController                                       │
│       PolicyArn: arn:aws:iam::aws:policy/AmazonEKSVPCResourceController                │
│   Policies: []                                                                         │
│                                                                                        │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ name: role-load-balancer                                                               │
│ managedByUs: Yes                                                                       │
│ live:                                                                                  │
│   Path: /                                                                              │
│   RoleName: role-load-balancer                                                         │
│   RoleId: AROA4HNBM2ZQH2RLTJRCD                                                        │
│   Arn: arn:aws:iam::840541460064:role/role-load-balancer                               │
│   CreateDate: 2021-07-21T13:39:48.000Z                                                 │
│   AssumeRolePolicyDocument:                                                            │
│     Version: 2012-10-17                                                                │
│     Statement:                                                                         │
│       - Effect: Allow                                                                  │
│         Principal:                                                                     │
│           Federated: arn:aws:iam::840541460064:oidc-provider/oidc.eks.eu-west-2.amazo… │
│         Action: sts:AssumeRoleWithWebIdentity                                          │
│         Condition:                                                                     │
│           StringEquals:                                                                │
│             oidc.eks.eu-west-2.amazonaws.com/id/9377E3CCC52850A5BC4BEF6D012643E6:aud:… │
│   MaxSessionDuration: 3600                                                             │
│   Tags:                                                                                │
│     - Key: Name                                                                        │
│       Value: role-load-balancer                                                        │
│     - Key: gc-managed-by                                                               │
│       Value: grucloud                                                                  │
│     - Key: gc-created-by-provider                                                      │
│       Value: aws                                                                       │
│     - Key: gc-stage                                                                    │
│       Value: dev                                                                       │
│     - Key: gc-project-name                                                             │
│       Value: @grucloud/example-module-aws-load-balancer-controller                     │
│     - Key: gc-namespace                                                                │
│       Value: LoadBalancerControllerRole                                                │
│   AttachedPolicies:                                                                    │
│     - PolicyName: AWSLoadBalancerControllerIAMPolicy                                   │
│       PolicyArn: arn:aws:iam::840541460064:policy/AWSLoadBalancerControllerIAMPolicy   │
│   InstanceProfiles: []                                                                 │
│   Policies: []                                                                         │
│                                                                                        │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ name: role-node-group                                                                  │
│ managedByUs: Yes                                                                       │
│ live:                                                                                  │
│   Path: /                                                                              │
│   RoleName: role-node-group                                                            │
│   RoleId: AROA4HNBM2ZQAQEEDNKMM                                                        │
│   Arn: arn:aws:iam::840541460064:role/role-node-group                                  │
│   CreateDate: 2021-07-21T13:29:11.000Z                                                 │
│   AssumeRolePolicyDocument:                                                            │
│     Version: 2012-10-17                                                                │
│     Statement:                                                                         │
│       - Effect: Allow                                                                  │
│         Principal:                                                                     │
│           Service: ec2.amazonaws.com                                                   │
│         Action: sts:AssumeRole                                                         │
│   MaxSessionDuration: 3600                                                             │
│   Tags:                                                                                │
│     - Key: Name                                                                        │
│       Value: role-node-group                                                           │
│     - Key: gc-managed-by                                                               │
│       Value: grucloud                                                                  │
│     - Key: gc-created-by-provider                                                      │
│       Value: aws                                                                       │
│     - Key: gc-stage                                                                    │
│       Value: dev                                                                       │
│     - Key: gc-project-name                                                             │
│       Value: @grucloud/example-module-aws-load-balancer-controller                     │
│     - Key: gc-namespace                                                                │
│       Value: EKS                                                                       │
│   AttachedPolicies:                                                                    │
│     - PolicyName: AmazonEKSWorkerNodePolicy                                            │
│       PolicyArn: arn:aws:iam::aws:policy/AmazonEKSWorkerNodePolicy                     │
│     - PolicyName: AmazonEC2ContainerRegistryReadOnly                                   │
│       PolicyArn: arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryReadOnly            │
│     - PolicyName: AmazonEKS_CNI_Policy                                                 │
│       PolicyArn: arn:aws:iam::aws:policy/AmazonEKS_CNI_Policy                          │
│   Policies: []                                                                         │
│   InstanceProfiles:                                                                    │
│     - InstanceProfileName: eks-b6bd64a5-a3dc-30a8-b4a5-f6a7fd37e90d                    │
│       InstanceProfileId: AIPA4HNBM2ZQACXAPZ3H7                                         │
│       Arn: arn:aws:iam::840541460064:instance-profile/eks-b6bd64a5-a3dc-30a8-b4a5-f6a… │
│       Path: /                                                                          │
│                                                                                        │
└────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├────────────────────────────────┬──────────────────────────────────────────────────┤
│ iam::Role                      │ role-cluster                                     │
│                                │ role-load-balancer                               │
│                                │ role-node-group                                  │
└────────────────────────────────┴──────────────────────────────────────────────────┘
3 resources, 2 types, 1 provider
Command "gc l -t Role" executed in 5s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
