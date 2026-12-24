// docs/Providers/AWS/resources/Inspector2/OrganizationConfiguration.md
var frontmatter = {
	"id": "OrganizationConfiguration",
	"title": "Organization Configuration"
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
var contentHtml = `<h1 id="organization-configuration">Organization Configuration</h1>
<p>Manages an <a href="https://console.aws.amazon.com/inspector/v2/home?#/get-started">AWS Inspector2 Organization Configuration</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;OrganizationConfiguration&quot;,
    group: &quot;Inspector2&quot;,
    properties: ({}) => ({
      autoEnable: {
        ec2: true,
        ecr: true,
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"OrganizationConfiguration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Inspector2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">autoEnable</span>: {
        <span class="hljs-attr">ec2</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">ecr</span>: <span class="hljs-literal">true</span>,
      },
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Inspector2/inspector2-simple">inspector2-simple</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-inspector2/interfaces/updateorganizationconfigurationcommandinput.html">UpdateOrganizationConfigurationCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Inspector2::OrganizationConfiguration
" style="position: relative;">gc l -t Inspector2::OrganizationConfiguration
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 Inspector2::OrganizationConfiguration from aws                                  │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                     │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   autoEnable:                                                                     │
│     ec2: true                                                                     │
│     ecr: true                                                                     │
│   maxAccountLimitReached: false                                                   │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├───────────────────────────────────────┬──────────────────────────────────────────┤
│ Inspector2::OrganizationConfiguration │ default                                  │
└───────────────────────────────────────┴──────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Inspector2::OrganizationConfiguration&quot; executed in 3s, 110 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 Inspector2::OrganizationConfiguration from aws                                  │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                     │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   autoEnable:                                                                     │
│     ec2: true                                                                     │
│     ecr: true                                                                     │
│   maxAccountLimitReached: false                                                   │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├───────────────────────────────────────┬──────────────────────────────────────────┤
│ Inspector2::OrganizationConfiguration │ default                                  │
└───────────────────────────────────────┴──────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Inspector2::OrganizationConfiguration" executed in 3s, 110 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
