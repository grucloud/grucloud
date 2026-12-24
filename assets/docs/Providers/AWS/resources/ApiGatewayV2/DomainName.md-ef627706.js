// docs/Providers/AWS/resources/ApiGatewayV2/DomainName.md
var frontmatter = {
	"id": "DomainName",
	"title": "DomainName"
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
var contentHtml = `<h1 id="domain-name">DomainName</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">Api Gateway V2 Domain Name</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DomainName&quot;,
    group: &quot;ApiGatewayV2&quot;,
    name: &quot;grucloud.org&quot;,
    properties: () => ({
      DomainName: &quot;grucloud.org&quot;,
    }),
    dependencies: () => ({
      certificate: &quot;grucloud.org&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DomainName"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApiGatewayV2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"grucloud.org"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">DomainName</span>: <span class="hljs-string">"grucloud.org"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">certificate</span>: <span class="hljs-string">"grucloud.org"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-apigatewayv2/interfaces/createdomainnamecommandinput.html">CreateDomainNameCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../ACM/Certificate.md">Certificate</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../Route53/Record.md">Route53 Record</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/http-lambda">Http with Lambda</a></li>
</ul>
<h2 id="list">List</h2>
<p>The DomainNames can be filtered with the <em>ApiGatewayV2::DomainName</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ApiGatewayV2::DomainName
" style="position: relative;">gc l -t ApiGatewayV2::DomainName
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::DomainName from aws                                                │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: grucloud.org                                                                 │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   ApiMappingSelectionExpression: \$request.basepath                                 │
│   DomainName: grucloud.org                                                         │
│   DomainNameConfigurations:                                                        │
│     - ApiGatewayDomainName: d-m8wiox98oj.execute-api.eu-west-2.amazonaws.com       │
│       CertificateArn: arn:aws:acm:eu-west-2:840541460064:certificate/d71ce4f7-df6… │
│       CertificateName: null                                                        │
│       CertificateUploadDate: null                                                  │
│       DomainNameStatus: AVAILABLE                                                  │
│       DomainNameStatusMessage: null                                                │
│       EndpointType: REGIONAL                                                       │
│       HostedZoneId: ZJ5UAJN8Y3Z2Q                                                  │
│       SecurityPolicy: TLS_1_2                                                      │
│       OwnershipVerificationCertificateArn: null                                    │
│   Tags:                                                                            │
│     gc-project-name: @grucloud/example-aws-api-gateway-lambda                      │
│     gc-managed-by: grucloud                                                        │
│     gc-stage: dev                                                                  │
│     gc-created-by-provider: aws                                                    │
│     Name: grucloud.org                                                             │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├──────────────────────────┬────────────────────────────────────────────────────────┤
│ ApiGatewayV2::DomainName │ grucloud.org                                           │
└──────────────────────────┴────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ApiGatewayV2::DomainName&quot; executed in 6s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 ApiGatewayV2::DomainName from aws                                                │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: grucloud.org                                                                 │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   ApiMappingSelectionExpression: \$request.basepath                                 │
│   DomainName: grucloud.org                                                         │
│   DomainNameConfigurations:                                                        │
│     - ApiGatewayDomainName: d-m8wiox98oj.execute-api.eu-west-2.amazonaws.com       │
│       CertificateArn: arn:aws:acm:eu-west-2:840541460064:certificate/d71ce4f7-df6… │
│       CertificateName: null                                                        │
│       CertificateUploadDate: null                                                  │
│       DomainNameStatus: AVAILABLE                                                  │
│       DomainNameStatusMessage: null                                                │
│       EndpointType: REGIONAL                                                       │
│       HostedZoneId: ZJ5UAJN8Y3Z2Q                                                  │
│       SecurityPolicy: TLS_1_2                                                      │
│       OwnershipVerificationCertificateArn: null                                    │
│   Tags:                                                                            │
│     gc-project-name: @grucloud/example-aws-api-gateway-lambda                      │
│     gc-managed-by: grucloud                                                        │
│     gc-stage: dev                                                                  │
│     gc-created-by-provider: aws                                                    │
│     Name: grucloud.org                                                             │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├──────────────────────────┬────────────────────────────────────────────────────────┤
│ ApiGatewayV2::DomainName │ grucloud.org                                           │
└──────────────────────────┴────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ApiGatewayV2::DomainName" executed in 6s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
