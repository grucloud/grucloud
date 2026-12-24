// docs/Providers/AWS/resources/Lambda/Layer.md
var frontmatter = {
	"id": "Layer",
	"title": "Layer"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a Layer for a Function",
			"id": "create-a-layer-for-a-function",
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
		"value": "UsedBy",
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
var contentHtml = `<h1 id="layer">Layer</h1>
<p>Provides an <a href="https://console.aws.amazon.com/lambda/home?/layers">Lambda Layer</a></p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-layer-for-a-function">Create a Layer for a Function</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Layer&quot;,
    group: &quot;Lambda&quot;,
    properties: ({}) => ({
      LayerName: &quot;lambda-layer&quot;,
      Description: &quot;My Layer&quot;,
      CompatibleRuntimes: [&quot;nodejs&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Layer"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Lambda"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">LayerName</span>: <span class="hljs-string">"lambda-layer"</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"My Layer"</span>,
      <span class="hljs-title class_">CompatibleRuntimes</span>: [<span class="hljs-string">"nodejs"</span>],
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/nodejs/helloworld">hello world lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Lambda/lambda-layer-terraform">serverless-patterns lamdba-layer-terraform</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-lambda/interfaces/publishlayerversioncommandinput.html">PublishLayerVersionCommandInput</a></li>
</ul>
<h2 id="used-by">UsedBy</h2>
<ul>
<li><a href="./Function.md">Lambda Function</a></li>
</ul>
<h2 id="list">List</h2>
<p>The list of layers can be displayed and filtered with the type <strong>Layer</strong>:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Layer
" style="position: relative;">gc list -t Layer
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────┐
│ 1 Lambda::Layer from aws                                     │
├──────────────────────────────────────────────────────────────┤
│ name: lambda-layer                                           │
│ managedByUs: Yes                                             │
│ live:                                                        │
│   LayerVersionArn: arn:aws:lambda:us-east-1:840541460064:la… │
│   Version: 76                                                │
│   Description: My Layer                                      │
│   CreatedDate: 2022-02-20T04:43:59.382+0000                  │
│   CompatibleRuntimes:                                        │
│     - &quot;nodejs&quot;                                               │
│   LicenseInfo: null                                          │
│   LayerName: lambda-layer                                    │
│   LayerArn: arn:aws:lambda:us-east-1:840541460064:layer:lam… │
│   Tags:                                                      │
│     Name: lambda-layer                                       │
│     gc-managed-by: grucloud                                  │
│     gc-created-by-provider: aws                              │
│     gc-stage: dev                                            │
│     gc-project-name: @grucloud/example-aws-lambda-nodejs-he… │
│   Content:                                                   │
│     Location: https://prod-04-2014-layers.s3.us-east-1.amaz… │
│     CodeSha256: m0OVorKW9quIKFgQSOX3h27KIi2ckpGG3W1T6pqByYc= │
│     CodeSize: 145                                            │
│     SigningProfileVersionArn: null                           │
│     SigningJobArn: null                                      │
│                                                              │
└──────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────┐
│ aws                                                         │
├───────────────┬─────────────────────────────────────────────┤
│ Lambda::Layer │ lambda-layer                                │
└───────────────┴─────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t Layer&quot; executed in 3s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────┐
│ 1 Lambda::Layer from aws                                     │
├──────────────────────────────────────────────────────────────┤
│ name: lambda-layer                                           │
│ managedByUs: Yes                                             │
│ live:                                                        │
│   LayerVersionArn: arn:aws:lambda:us-east-1:840541460064:la… │
│   Version: 76                                                │
│   Description: My Layer                                      │
│   CreatedDate: 2022-02-20T04:43:59.382+0000                  │
│   CompatibleRuntimes:                                        │
│     - "nodejs"                                               │
│   LicenseInfo: null                                          │
│   LayerName: lambda-layer                                    │
│   LayerArn: arn:aws:lambda:us-east-1:840541460064:layer:lam… │
│   Tags:                                                      │
│     Name: lambda-layer                                       │
│     gc-managed-by: grucloud                                  │
│     gc-created-by-provider: aws                              │
│     gc-stage: dev                                            │
│     gc-project-name: @grucloud/example-aws-lambda-nodejs-he… │
│   Content:                                                   │
│     Location: https://prod-04-2014-layers.s3.us-east-1.amaz… │
│     CodeSha256: m0OVorKW9quIKFgQSOX3h27KIi2ckpGG3W1T6pqByYc= │
│     CodeSize: 145                                            │
│     SigningProfileVersionArn: null                           │
│     SigningJobArn: null                                      │
│                                                              │
└──────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────┐
│ aws                                                         │
├───────────────┬─────────────────────────────────────────────┤
│ Lambda::Layer │ lambda-layer                                │
└───────────────┴─────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t Layer" executed in 3s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
