// docs/Providers/AWS/resources/RDS/DBProxyTargetGroup.md
var frontmatter = {
	"id": "DBProxyTargetGroup",
	"title": "DB Proxy Target Group"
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
var contentHtml = `<h1 id="db-proxy-target-group">DB Proxy Target Group</h1>
<p>Manages a <a href="https://console.aws.amazon.com/rds/home?#databases:">DB Proxy Target Group</a>.</p>
<h2 id="example">Example</h2>
<p>Deploy a DB Proxy Target Group:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/apigw-http-api-lambda-rds-proxy">apigw-http-api-lambda-rds-proxy</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-rds/modules/registerdbproxytargetsrequest.html">RegisterDBProxyTargetsRequest</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t RDS::DBProxyTargetGroup
" style="position: relative;">gc l -t RDS::DBProxyTargetGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 RDS::DBProxyTargetGroup from aws                                                      │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                           │
│ managedByUs: NO                                                                         │
│ live:                                                                                   │
│   DBProxyName: rds-proxy                                                                │
│   TargetGroupName: default                                                              │
│   TargetGroupArn: arn:aws:rds:us-east-1:840541460064:target-group:prx-tg-09cfba247a764… │
│   IsDefault: true                                                                       │
│   Status: available                                                                     │
│   ConnectionPoolConfig:                                                                 │
│     MaxConnectionsPercent: 100                                                          │
│     MaxIdleConnectionsPercent: 50                                                       │
│     ConnectionBorrowTimeout: 120                                                        │
│     SessionPinningFilters: []                                                           │
│   CreatedDate: 2022-07-31T10:43:24.093Z                                                 │
│   Tags: []                                                                              │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                    │
├─────────────────────────┬──────────────────────────────────────────────────────────────┤
│ RDS::DBProxyTargetGroup │ default                                                      │
└─────────────────────────┴──────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t RDS::DBProxyTargetGroup&quot; executed in 8s, 117 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 RDS::DBProxyTargetGroup from aws                                                      │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                                           │
│ managedByUs: NO                                                                         │
│ live:                                                                                   │
│   DBProxyName: rds-proxy                                                                │
│   TargetGroupName: default                                                              │
│   TargetGroupArn: arn:aws:rds:us-east-1:840541460064:target-group:prx-tg-09cfba247a764… │
│   IsDefault: true                                                                       │
│   Status: available                                                                     │
│   ConnectionPoolConfig:                                                                 │
│     MaxConnectionsPercent: 100                                                          │
│     MaxIdleConnectionsPercent: 50                                                       │
│     ConnectionBorrowTimeout: 120                                                        │
│     SessionPinningFilters: []                                                           │
│   CreatedDate: 2022-07-31T10:43:24.093Z                                                 │
│   Tags: []                                                                              │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                    │
├─────────────────────────┬──────────────────────────────────────────────────────────────┤
│ RDS::DBProxyTargetGroup │ default                                                      │
└─────────────────────────┴──────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t RDS::DBProxyTargetGroup" executed in 8s, 117 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
