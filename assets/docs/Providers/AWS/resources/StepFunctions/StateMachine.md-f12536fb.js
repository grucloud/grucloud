// docs/Providers/AWS/resources/StepFunctions/StateMachine.md
var frontmatter = {
	"id": "StateMachine",
	"title": "State Machine"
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
		"value": "Dependecies",
		"id": "dependecies",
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
var contentHtml = `<h1 id="state-machine">State Machine</h1>
<p>Manages an <a href="https://console.aws.amazon.com/states/home?#/">Step Function State Machine</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;StateMachine&quot;,
    group: &quot;StepFunctions&quot;,
    properties: ({}) => ({
      definition: {
        StartAt: &quot;SendCustomEvent&quot;,
        States: {
          SendCustomEvent: {
            End: true,
            Parameters: {
              Body: &quot;Hello World&quot;,
              Bucket: &quot;gc-my-sfn-bucket-destination&quot;,
              Key: &quot;filename.txt&quot;,
            },
            Resource: &quot;arn:aws:states:::aws-sdk:s3:putObject&quot;,
            Type: &quot;Task&quot;,
          },
        },
      },
      loggingConfiguration: {
        includeExecutionData: false,
        level: &quot;OFF&quot;,
      },
      name: &quot;MyStateMachine-SwVayjQIlTdv&quot;,
      tags: [
        {
          key: &quot;stateMachine:createdBy&quot;,
          value: &quot;SAM&quot;,
        },
      ],
    }),
    dependencies: () => ({
      role: &quot;sam-app-WorkflowExecutionRole-7I137IX4DEEI&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"StateMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"StepFunctions"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">definition</span>: {
        <span class="hljs-title class_">StartAt</span>: <span class="hljs-string">"SendCustomEvent"</span>,
        <span class="hljs-title class_">States</span>: {
          <span class="hljs-title class_">SendCustomEvent</span>: {
            <span class="hljs-title class_">End</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-title class_">Parameters</span>: {
              <span class="hljs-title class_">Body</span>: <span class="hljs-string">"Hello World"</span>,
              <span class="hljs-title class_">Bucket</span>: <span class="hljs-string">"gc-my-sfn-bucket-destination"</span>,
              <span class="hljs-title class_">Key</span>: <span class="hljs-string">"filename.txt"</span>,
            },
            <span class="hljs-title class_">Resource</span>: <span class="hljs-string">"arn:aws:states:::aws-sdk:s3:putObject"</span>,
            <span class="hljs-title class_">Type</span>: <span class="hljs-string">"Task"</span>,
          },
        },
      },
      <span class="hljs-attr">loggingConfiguration</span>: {
        <span class="hljs-attr">includeExecutionData</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">level</span>: <span class="hljs-string">"OFF"</span>,
      },
      <span class="hljs-attr">name</span>: <span class="hljs-string">"MyStateMachine-SwVayjQIlTdv"</span>,
      <span class="hljs-attr">tags</span>: [
        {
          <span class="hljs-attr">key</span>: <span class="hljs-string">"stateMachine:createdBy"</span>,
          <span class="hljs-attr">value</span>: <span class="hljs-string">"SAM"</span>,
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">role</span>: <span class="hljs-string">"sam-app-WorkflowExecutionRole-7I137IX4DEEI"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-sfn/interfaces/createstatemachinecommandinput.html">CreateStateMachineCommandInput</a></li>
</ul>
<h2 id="dependecies">Dependecies</h2>
<ul>
<li><a href="../Lambda/Function.md">Lamda Function</a></li>
<li><a href="../Glue/Job.md">Glue Job</a></li>
<li><a href="../SQS/Queue.md">SQS Queues</a></li>
<li><a href="../SNS/Topic.md">SNS Topic</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="../CloudWatchLogs/LogGroup.md">CloudWatchLogs LogGroup</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/sfn-s3">create S3 object</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/sfn-dynamodb">send item to dynamoDB</a></li>
</ul>
<h2 id="list">List</h2>
<p>The topics can be filtered with the <em>StateMachine</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t StateMachine
" style="position: relative;">gc l -t StateMachine
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────┐
│ 1 StepFunctions::StateMachine from aws                        │
├───────────────────────────────────────────────────────────────┤
│ name: StateMachinetoDDB-OZxx41bNDei3                          │
│ managedByUs: Yes                                              │
│ live:                                                         │
│   creationDate: 2022-03-31T19:00:26.840Z                      │
│   definition:                                                 │
│     StartAt: SendToDDB                                        │
│     States:                                                   │
│       ReadFromDDB:                                            │
│         End: true                                             │
│         OutputPath: \$.output_from_ddb_get.Item                │
│         Parameters:                                           │
│           Key:                                                │
│             id.\$: \$.id                                        │
│           TableName: my-table                                 │
│         Resource: arn:aws:states:::dynamodb:getItem           │
│         ResultPath: \$.output_from_ddb_get                     │
│         Type: Task                                            │
│       SendToDDB:                                              │
│         Next: ReadFromDDB                                     │
│         Parameters:                                           │
│           Item:                                               │
│             description.\$: States.Format('Hello, my id is {}… │
│             id.\$: \$.id                                        │
│           TableName: my-table                                 │
│         Resource: arn:aws:states:::dynamodb:putItem           │
│         ResultPath: \$.output_from_ddb_put                     │
│         Type: Task                                            │
│   loggingConfiguration:                                       │
│     includeExecutionData: false                               │
│     level: OFF                                                │
│   name: StateMachinetoDDB-OZxx41bNDei3                        │
│   roleArn: arn:aws:iam::840541460064:role/sam-app-MyStateMac… │
│   stateMachineArn: arn:aws:states:us-east-1:840541460064:sta… │
│   status: ACTIVE                                              │
│   tracingConfiguration:                                       │
│     enabled: false                                            │
│   type: STANDARD                                              │
│   tags:                                                       │
│     - key: aws:cloudformation:logical-id                      │
│       value: StateMachinetoDDB                                │
│     - key: aws:cloudformation:stack-id                        │
│       value: arn:aws:cloudformation:us-east-1:840541460064:s… │
│     - key: aws:cloudformation:stack-name                      │
│       value: sam-app                                          │
│     - key: stateMachine:createdBy                             │
│       value: SAM                                              │
│                                                               │
└───────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────┐
│ aws                                                          │
├─────────────────────────────┬────────────────────────────────┤
│ StepFunctions::StateMachine │ StateMachinetoDDB-OZxx41bNDei3 │
└─────────────────────────────┴────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t StateMachine&quot; executed in 4s, 162 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────┐
│ 1 StepFunctions::StateMachine from aws                        │
├───────────────────────────────────────────────────────────────┤
│ name: StateMachinetoDDB-OZxx41bNDei3                          │
│ managedByUs: Yes                                              │
│ live:                                                         │
│   creationDate: 2022-03-31T19:00:26.840Z                      │
│   definition:                                                 │
│     StartAt: SendToDDB                                        │
│     States:                                                   │
│       ReadFromDDB:                                            │
│         End: true                                             │
│         OutputPath: \$.output_from_ddb_get.Item                │
│         Parameters:                                           │
│           Key:                                                │
│             id.\$: \$.id                                        │
│           TableName: my-table                                 │
│         Resource: arn:aws:states:::dynamodb:getItem           │
│         ResultPath: \$.output_from_ddb_get                     │
│         Type: Task                                            │
│       SendToDDB:                                              │
│         Next: ReadFromDDB                                     │
│         Parameters:                                           │
│           Item:                                               │
│             description.\$: States.Format('Hello, my id is {}… │
│             id.\$: \$.id                                        │
│           TableName: my-table                                 │
│         Resource: arn:aws:states:::dynamodb:putItem           │
│         ResultPath: \$.output_from_ddb_put                     │
│         Type: Task                                            │
│   loggingConfiguration:                                       │
│     includeExecutionData: false                               │
│     level: OFF                                                │
│   name: StateMachinetoDDB-OZxx41bNDei3                        │
│   roleArn: arn:aws:iam::840541460064:role/sam-app-MyStateMac… │
│   stateMachineArn: arn:aws:states:us-east-1:840541460064:sta… │
│   status: ACTIVE                                              │
│   tracingConfiguration:                                       │
│     enabled: false                                            │
│   type: STANDARD                                              │
│   tags:                                                       │
│     - key: aws:cloudformation:logical-id                      │
│       value: StateMachinetoDDB                                │
│     - key: aws:cloudformation:stack-id                        │
│       value: arn:aws:cloudformation:us-east-1:840541460064:s… │
│     - key: aws:cloudformation:stack-name                      │
│       value: sam-app                                          │
│     - key: stateMachine:createdBy                             │
│       value: SAM                                              │
│                                                               │
└───────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────┐
│ aws                                                          │
├─────────────────────────────┬────────────────────────────────┤
│ StepFunctions::StateMachine │ StateMachinetoDDB-OZxx41bNDei3 │
└─────────────────────────────┴────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t StateMachine" executed in 4s, 162 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
