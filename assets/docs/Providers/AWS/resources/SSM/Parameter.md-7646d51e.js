// docs/Providers/AWS/resources/SSM/Parameter.md
var frontmatter = {
	"id": "Parameter",
	"title": "Parameter"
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
var contentHtml = `<h1 id="parameter">Parameter</h1>
<p>Manage a <a href="https://console.aws.amazon.com/systems-manager/parameters/">System Manager Parameter</a>.</p>
<h2 id="example">Example</h2>
<p>Create a text parameter:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Parameter&quot;,
    group: &quot;SSM&quot;,
    properties: ({}) => ({
      Name: &quot;text-param&quot;,
      Type: &quot;String&quot;,
      Value: &quot;my-value&quot;,
      DataType: &quot;text&quot;,
      Tags: [
        {
          Key: &quot;TOTOKEY&quot;,
          Value: &quot;TOTOVALUE&quot;,
        },
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Parameter"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"SSM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"text-param"</span>,
      <span class="hljs-title class_">Type</span>: <span class="hljs-string">"String"</span>,
      <span class="hljs-title class_">Value</span>: <span class="hljs-string">"my-value"</span>,
      <span class="hljs-title class_">DataType</span>: <span class="hljs-string">"text"</span>,
      <span class="hljs-title class_">Tags</span>: [
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"TOTOKEY"</span>,
          <span class="hljs-title class_">Value</span>: <span class="hljs-string">"TOTOVALUE"</span>,
        },
      ],
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/SSM/ssm-param">Simple Example</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/SSM/ssm-param-secure-string">Secure String Example</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ssm/interfaces/putparametercommandinput.html">PutParameterCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../KMS/Key.md">KMS Key</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Parameter
" style="position: relative;">gc l -t Parameter
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 ssm::Parameter from aws                                            │
├──────────────────────────────────────────────────────────────────────┤
│ name: text-param                                                     │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   Name: text-param                                                   │
│   Type: String                                                       │
│   Value: my-value                                                    │
│   Version: 1                                                         │
│   LastModifiedDate: 2021-08-29T18:14:11.462Z                         │
│   ARN: arn:aws:ssm:eu-west-2:840541460064:parameter/text-param       │
│   DataType: text                                                     │
│   Tags:                                                              │
│     - Key: gc-created-by-provider                                    │
│       Value: aws                                                     │
│     - Key: gc-managed-by                                             │
│       Value: grucloud                                                │
│     - Key: gc-project-name                                           │
│       Value: example-grucloud-ssm-parameter                          │
│     - Key: gc-stage                                                  │
│       Value: dev                                                     │
│     - Key: Name                                                      │
│       Value: text-param                                              │
│     - Key: TOTOKEY                                                   │
│       Value: TOTOVALUE                                               │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────┐
│ aws                                                             │
├────────────────────────────────┬────────────────────────────────┤
│ ssm::Parameter                 │ text-param                     │
└────────────────────────────────┴────────────────────────────────┘
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 ssm::Parameter from aws                                            │
├──────────────────────────────────────────────────────────────────────┤
│ name: text-param                                                     │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   Name: text-param                                                   │
│   Type: String                                                       │
│   Value: my-value                                                    │
│   Version: 1                                                         │
│   LastModifiedDate: 2021-08-29T18:14:11.462Z                         │
│   ARN: arn:aws:ssm:eu-west-2:840541460064:parameter/text-param       │
│   DataType: text                                                     │
│   Tags:                                                              │
│     - Key: gc-created-by-provider                                    │
│       Value: aws                                                     │
│     - Key: gc-managed-by                                             │
│       Value: grucloud                                                │
│     - Key: gc-project-name                                           │
│       Value: example-grucloud-ssm-parameter                          │
│     - Key: gc-stage                                                  │
│       Value: dev                                                     │
│     - Key: Name                                                      │
│       Value: text-param                                              │
│     - Key: TOTOKEY                                                   │
│       Value: TOTOVALUE                                               │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────┐
│ aws                                                             │
├────────────────────────────────┬────────────────────────────────┤
│ ssm::Parameter                 │ text-param                     │
└────────────────────────────────┴────────────────────────────────┘
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
