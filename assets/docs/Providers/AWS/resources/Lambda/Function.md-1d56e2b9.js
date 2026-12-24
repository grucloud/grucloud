// docs/Providers/AWS/resources/Lambda/Function.md
var frontmatter = {
	"id": "Function",
	"title": "Function"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a Lambda Function",
			"id": "create-a-lambda-function",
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
var contentHtml = `<h1 id="function">Function</h1>
<p>Provides an <a href="https://console.aws.amazon.com/lambda/home">Lambda Function</a></p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-lambda-function">Create a Lambda Function</h3>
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
          {
            Action: [&quot;sqs:*&quot;],
            Effect: &quot;Allow&quot;,
            Resource: &quot;*&quot;,
          },
        ],
      },
      Path: &quot;/&quot;,
      Description: &quot;Allow logs&quot;,
    }),
  },
  {
    type: &quot;Function&quot;,
    group: &quot;Lambda&quot;,
    properties: ({}) => ({
      Configuration: {
        FunctionName: &quot;lambda-hello-world&quot;,
        Handler: &quot;helloworld.handler&quot;,
        Runtime: &quot;nodejs14.x&quot;,
      },
    }),
    dependencies: () => ({
      role: &quot;lambda-role&quot;,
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
          {
            <span class="hljs-title class_">Action</span>: [<span class="hljs-string">"sqs:*"</span>],
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Resource</span>: <span class="hljs-string">"*"</span>,
          },
        ],
      },
      <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"Allow logs"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Function"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Lambda"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Configuration</span>: {
        <span class="hljs-title class_">FunctionName</span>: <span class="hljs-string">"lambda-hello-world"</span>,
        <span class="hljs-title class_">Handler</span>: <span class="hljs-string">"helloworld.handler"</span>,
        <span class="hljs-title class_">Runtime</span>: <span class="hljs-string">"nodejs14.x"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">role</span>: <span class="hljs-string">"lambda-role"</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/ApiGatewayV2/http-lambda">ApiGatewayV2 http-lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Lambda/nodejs/helloworld">hello world lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Lambda/nodejs/lambda-url">lambda url</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Lambda/nodejs/sqs-lambda">lambda sqs</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/AppSync/graphql">AppSync graphql</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/CloudWatchLogs/subscription-filter">CloudWatch Subscription Filter</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EFS/efs-simple">EFS simple</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Firehose/firehose-delivery-stream">Firehose stream</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Kinesis/kinesis-stream">Kinesis stream</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-http-api-eventbridge">serverless-patterns apigw-http-api-eventbridge</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-websocket-api-lambda">serverless-patterns apigw-websocket-api-lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/cdk-lambda-appsync">serverless-patterns cdk-lambda-appsync</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/cdk-vpc-lambda-sfn">serverless-patterns cdk-vpc-lambda-sfn</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CognitoIdentity/cognito-httpapi">serverless-patterns cognito-httpapi</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/lambda">serverless-patterns lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/lambda-aurora-serverless">serverless-patterns lambda-aurora-serverless</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/lambda-cloudwatch">serverless-patterns lambda-cloudwatch</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/lambda-dynamodb">serverless-patterns lambda-dynamodb</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/lambda-layer-terraform">serverless-patterns lambda-layer-terraform</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/lambda-s3">serverless-patterns lambda-s3</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/lambda-ssm-parameter">serverless-patterns lambda-ssm-parameter</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/sfn-apigw">serverless-patterns sfn-apigw</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/sns-lambda">serverless-patterns sns-lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/SQS/sqs-lambda-terraform-python">serverless-patterns sqs-lambda-terraform-python</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/step-function-lambda-terraform">serverless-patterns step-functions-lambda-terraform</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/SSM/systems-manager-automation-to-lambda">serverless-patterns systems-manager-automation-to-lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/XRay/xray-lambdalayers-cdk-python">lambda triggered by a write to an S3 Bucket</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-lambda/interfaces/createfunctioncommandinput.html">CreateFunctionCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../AppSync/GraphqlApi.md">AppSync Graphql</a></li>
<li><a href="../DynamoDB/Table.md">DynamoDB Table</a></li>
<li><a href="../EFS/MountTarget.md">EFS MountTarget</a></li>
<li><a href="../IAM/Role.md">Iam Role</a></li>
<li><a href="../KMS/Key.md">KMS Key</a></li>
<li><a href="./Layer.md">Layer</a></li>
<li><a href="../RDS/DBCluster.md">RDS Cluster</a></li>
<li><a href="../SecretsManager/Secret.md">SecretsManager Secret</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../ApiGatewayV2/Integration.md">ApiGateway Integration</a></li>
<li><a href="../ApplicationAutoScaling/Target.md">ApplicationAutoScaling Target</a></li>
<li><a href="../CloudWatchLogs/SubscriptionFilter.md">CloudWatchLogs Subscription Filter</a></li>
<li><a href="../S3/Bucket.md">S3 Bucket</a></li>
<li><a href="../StepFunctions/StateMachine.md">StepFunctions StateMachine</a></li>
</ul>
<h2 id="list">List</h2>
<p>The list of functions can be displayed and filtered with the type <strong>Function</strong>:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Function
" style="position: relative;">gc list -t Function
</code></pre>
<pre><code class="language-txt hljs" data-code="┌──────────────────────────────────────────────────────────────────┐
│ 2 Lambda::Function from aws                                      │
├──────────────────────────────────────────────────────────────────┤
│ name: LambdaLayerXRayStackStack-BucketNotificationsHandl-1XcDZ1… │
│ managedByUs: Yes                                                 │
│ live:                                                            │
│   Configuration:                                                 │
│     Architectures:                                               │
│       - &quot;x86_64&quot;                                                 │
│     CodeSha256: hzxBwXE8vF5htCF3abiYzTqjRnM2KRxbveRsojrrXhs=     │
│     CodeSize: 1337                                               │
│     Description: AWS CloudFormation handler for &quot;Custom::S3Buck… │
│     EphemeralStorage:                                            │
│       Size: 512                                                  │
│     FunctionArn: arn:aws:lambda:us-east-1:840541460064:function… │
│     FunctionName: LambdaLayerXRayStackStack-BucketNotifications… │
│     Handler: index.handler                                       │
│     LastModified: 2022-04-17T18:32:29.881+0000                   │
│     LastUpdateStatus: Successful                                 │
│     MemorySize: 128                                              │
│     PackageType: Zip                                             │
│     RevisionId: fee4d397-44a6-4dfe-b070-9b0c8204d012             │
│     Role: arn:aws:iam::840541460064:role/LambdaLayerXRayStackSt… │
│     Runtime: python3.7                                           │
│     State: Active                                                │
│     Timeout: 300                                                 │
│     TracingConfig:                                               │
│       Mode: PassThrough                                          │
│     Version: \$LATEST                                             │
│   Code:                                                          │
│     Location: https://prod-04-2014-tasks.s3.us-east-1.amazonaws… │
│     RepositoryType: S3                                           │
│   Tags:                                                          │
│     aws:cloudformation:stack-name: LambdaLayerXRayStackStack     │
│     gc-project-name: xray-lambdalayers-cdk-python                │
│     aws:cloudformation:stack-id: arn:aws:cloudformation:us-east… │
│     aws:cloudformation:logical-id: BucketNotificationsHandler05… │
│     gc-managed-by: grucloud                                      │
│     gc-stage: dev                                                │
│     gc-created-by-provider: aws                                  │
│     Name: LambdaLayerXRayStackStack-BucketNotificationsHandl-1X… │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
" style="position: relative;">┌──────────────────────────────────────────────────────────────────┐
│ 2 Lambda::Function from aws                                      │
├──────────────────────────────────────────────────────────────────┤
│ name: LambdaLayerXRayStackStack-BucketNotificationsHandl-1XcDZ1… │
│ managedByUs: Yes                                                 │
│ live:                                                            │
│   Configuration:                                                 │
│     Architectures:                                               │
│       - "x86_64"                                                 │
│     CodeSha256: hzxBwXE8vF5htCF3abiYzTqjRnM2KRxbveRsojrrXhs=     │
│     CodeSize: 1337                                               │
│     Description: AWS CloudFormation handler for "Custom::S3Buck… │
│     EphemeralStorage:                                            │
│       Size: 512                                                  │
│     FunctionArn: arn:aws:lambda:us-east-1:840541460064:function… │
│     FunctionName: LambdaLayerXRayStackStack-BucketNotifications… │
│     Handler: index.handler                                       │
│     LastModified: 2022-04-17T18:32:29.881+0000                   │
│     LastUpdateStatus: Successful                                 │
│     MemorySize: 128                                              │
│     PackageType: Zip                                             │
│     RevisionId: fee4d397-44a6-4dfe-b070-9b0c8204d012             │
│     Role: arn:aws:iam::840541460064:role/LambdaLayerXRayStackSt… │
│     Runtime: python3.7                                           │
│     State: Active                                                │
│     Timeout: 300                                                 │
│     TracingConfig:                                               │
│       Mode: PassThrough                                          │
│     Version: \$LATEST                                             │
│   Code:                                                          │
│     Location: https://prod-04-2014-tasks.s3.us-east-1.amazonaws… │
│     RepositoryType: S3                                           │
│   Tags:                                                          │
│     aws:cloudformation:stack-name: LambdaLayerXRayStackStack     │
│     gc-project-name: xray-lambdalayers-cdk-python                │
│     aws:cloudformation:stack-id: arn:aws:cloudformation:us-east… │
│     aws:cloudformation:logical-id: BucketNotificationsHandler05… │
│     gc-managed-by: grucloud                                      │
│     gc-stage: dev                                                │
│     gc-created-by-provider: aws                                  │
│     Name: LambdaLayerXRayStackStack-BucketNotificationsHandl-1X… │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
