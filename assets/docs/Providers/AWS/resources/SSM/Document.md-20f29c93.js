// docs/Providers/AWS/resources/SSM/Document.md
var frontmatter = {
	"id": "Document",
	"title": "Document"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
		"level": 2,
		"children": []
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="document">Document</h1>
<p>Manage a <a href="https://console.aws.amazon.com/systems-manager/automation/execute">System Manager Document</a>.</p>
<h2 id="example">Example</h2>
<p>Create a document:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Document&quot;,
    group: &quot;SSM&quot;,
    properties: ({}) => ({
      Content: {
        schemaVersion: &quot;0.3&quot;,
        description: &quot;Automation document for the invoking a lambda function&quot;,
        parameters: {
          SortKeyInput: {
            type: &quot;String&quot;,
          },
          PartitonKeyInput: {
            type: &quot;String&quot;,
          },
          DocumentInputTableName: {
            type: &quot;String&quot;,
          },
        },
        mainSteps: [
          {
            inputs: {
              FunctionName: &quot;sam-app-LambdaFunction-QDYroyPbEfQ2&quot;,
              Payload:
                '{\\n &quot;ssm_automation_parameters&quot;:\\n   {\\n     &quot;table_name&quot;: &quot;{{DocumentInputTableName}}&quot;,\\n     &quot;partition_key_input&quot;: &quot;{{PartitonKeyInput}}&quot;,\\n     &quot;sort_key_input&quot;:&quot;{{SortKeyInput}}&quot;\\n   }\\n}\\n',
            },
            name: &quot;lambda_invoke&quot;,
            action: &quot;aws:invokeLambdaFunction&quot;,
            onFailure: &quot;Abort&quot;,
          },
        ],
      },
      DocumentType: &quot;Automation&quot;,
      Name: &quot;sam-app-SsmAutomationDocument-FSUirGoJvvgN&quot;,
    }),
    dependencies: ({}) => ({
      role: &quot;sam-app-AutomationExecutionRole-1AG1YFJPV5DRK&quot;,
    }),
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Document"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"SSM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Content</span>: {
        <span class="hljs-attr">schemaVersion</span>: <span class="hljs-string">"0.3"</span>,
        <span class="hljs-attr">description</span>: <span class="hljs-string">"Automation document for the invoking a lambda function"</span>,
        <span class="hljs-attr">parameters</span>: {
          <span class="hljs-title class_">SortKeyInput</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">"String"</span>,
          },
          <span class="hljs-title class_">PartitonKeyInput</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">"String"</span>,
          },
          <span class="hljs-title class_">DocumentInputTableName</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">"String"</span>,
          },
        },
        <span class="hljs-attr">mainSteps</span>: [
          {
            <span class="hljs-attr">inputs</span>: {
              <span class="hljs-title class_">FunctionName</span>: <span class="hljs-string">"sam-app-LambdaFunction-QDYroyPbEfQ2"</span>,
              <span class="hljs-title class_">Payload</span>:
                <span class="hljs-string">'{\\n "ssm_automation_parameters":\\n   {\\n     "table_name": "{{DocumentInputTableName}}",\\n     "partition_key_input": "{{PartitonKeyInput}}",\\n     "sort_key_input":"{{SortKeyInput}}"\\n   }\\n}\\n'</span>,
            },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"lambda_invoke"</span>,
            <span class="hljs-attr">action</span>: <span class="hljs-string">"aws:invokeLambdaFunction"</span>,
            <span class="hljs-attr">onFailure</span>: <span class="hljs-string">"Abort"</span>,
          },
        ],
      },
      <span class="hljs-title class_">DocumentType</span>: <span class="hljs-string">"Automation"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"sam-app-SsmAutomationDocument-FSUirGoJvvgN"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">role</span>: <span class="hljs-string">"sam-app-AutomationExecutionRole-1AG1YFJPV5DRK"</span>,
    }),
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/SSM/systems-manager-automation-to-lambda">systems-manager-automation-to-lambda</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ssm/interfaces/createdocumentcommandinput.html">CreateDocumentCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="../Lambda/Function.md">Lamda Function</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t SSM::Document
" style="position: relative;">gc l -t SSM::Document
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 SSM::Document from aws                                                                     │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sam-app-SsmAutomationDocument-FSUirGoJvvgN                                             │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   Content:                                                                                   │
│     schemaVersion: 0.3                                                                       │
│     description: Automation document for the invoking a lambda function                      │
│     assumeRole: arn:aws:iam::840541460064:role/sam-app-AutomationExecutionRole-1AG1YFJPV5DRK │
│     parameters:                                                                              │
│       SortKeyInput:                                                                          │
│         type: String                                                                         │
│       PartitonKeyInput:                                                                      │
│         type: String                                                                         │
│       DocumentInputTableName:                                                                │
│         type: String                                                                         │
│     mainSteps:                                                                               │
│       - inputs:                                                                              │
│           FunctionName: sam-app-LambdaFunction-QDYroyPbEfQ2                                  │
│           Payload: {                                                                         │
│  &quot;ssm_automation_parameters&quot;:                                                                │
│    {                                                                                         │
│      &quot;table_name&quot;: &quot;{{DocumentInputTableName}}&quot;,                                             │
│      &quot;partition_key_input&quot;: &quot;{{PartitonKeyInput}}&quot;,                                          │
│      &quot;sort_key_input&quot;:&quot;{{SortKeyInput}}&quot;                                                     │
│    }                                                                                         │
│ }                                                                                            │
│                                                                                              │
│         name: lambda_invoke                                                                  │
│         action: aws:invokeLambdaFunction                                                     │
│         onFailure: Abort                                                                     │
│   CreatedDate: 2022-08-08T20:00:54.102Z                                                      │
│   DocumentFormat: JSON                                                                       │
│   DocumentType: Automation                                                                   │
│   DocumentVersion: 1                                                                         │
│   Name: sam-app-SsmAutomationDocument-FSUirGoJvvgN                                           │
│   Tags:                                                                                      │
│     - Key: gc-created-by-provider                                                            │
│       Value: aws                                                                             │
│     - Key: gc-managed-by                                                                     │
│       Value: grucloud                                                                        │
│     - Key: gc-project-name                                                                   │
│       Value: systems-manager-automation-to-lambda                                            │
│     - Key: gc-stage                                                                          │
│       Value: dev                                                                             │
│     - Key: Name                                                                              │
│       Value: sam-app-SsmAutomationDocument-FSUirGoJvvgN                                      │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├───────────────┬─────────────────────────────────────────────────────────────────────────────┤
│ SSM::Document │ sam-app-SsmAutomationDocument-FSUirGoJvvgN                                  │
└───────────────┴─────────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Document&quot; executed in 4s, 110 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 SSM::Document from aws                                                                     │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sam-app-SsmAutomationDocument-FSUirGoJvvgN                                             │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   Content:                                                                                   │
│     schemaVersion: 0.3                                                                       │
│     description: Automation document for the invoking a lambda function                      │
│     assumeRole: arn:aws:iam::840541460064:role/sam-app-AutomationExecutionRole-1AG1YFJPV5DRK │
│     parameters:                                                                              │
│       SortKeyInput:                                                                          │
│         type: String                                                                         │
│       PartitonKeyInput:                                                                      │
│         type: String                                                                         │
│       DocumentInputTableName:                                                                │
│         type: String                                                                         │
│     mainSteps:                                                                               │
│       - inputs:                                                                              │
│           FunctionName: sam-app-LambdaFunction-QDYroyPbEfQ2                                  │
│           Payload: {                                                                         │
│  "ssm_automation_parameters":                                                                │
│    {                                                                                         │
│      "table_name": "{{DocumentInputTableName}}",                                             │
│      "partition_key_input": "{{PartitonKeyInput}}",                                          │
│      "sort_key_input":"{{SortKeyInput}}"                                                     │
│    }                                                                                         │
│ }                                                                                            │
│                                                                                              │
│         name: lambda_invoke                                                                  │
│         action: aws:invokeLambdaFunction                                                     │
│         onFailure: Abort                                                                     │
│   CreatedDate: 2022-08-08T20:00:54.102Z                                                      │
│   DocumentFormat: JSON                                                                       │
│   DocumentType: Automation                                                                   │
│   DocumentVersion: 1                                                                         │
│   Name: sam-app-SsmAutomationDocument-FSUirGoJvvgN                                           │
│   Tags:                                                                                      │
│     - Key: gc-created-by-provider                                                            │
│       Value: aws                                                                             │
│     - Key: gc-managed-by                                                                     │
│       Value: grucloud                                                                        │
│     - Key: gc-project-name                                                                   │
│       Value: systems-manager-automation-to-lambda                                            │
│     - Key: gc-stage                                                                          │
│       Value: dev                                                                             │
│     - Key: Name                                                                              │
│       Value: sam-app-SsmAutomationDocument-FSUirGoJvvgN                                      │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├───────────────┬─────────────────────────────────────────────────────────────────────────────┤
│ SSM::Document │ sam-app-SsmAutomationDocument-FSUirGoJvvgN                                  │
└───────────────┴─────────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Document" executed in 4s, 110 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
