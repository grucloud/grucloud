// docs/Providers/AWS/resources/Route53/Record.md
var frontmatter = {
	"id": "Record",
	"title": "Record"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "CNAME from a certificate",
				"id": "cname-from-a-certificate",
				"level": 3,
				"children": []
			},
			{
				"value": "TXT record",
				"id": "txt-record",
				"level": 3,
				"children": []
			},
			{
				"value": "A record from an elastic IP address",
				"id": "a-record-from-an-elastic-ip-address",
				"level": 3,
				"children": []
			},
			{
				"value": "Alias for a CloudFront Distribution",
				"id": "alias-for-a-cloud-front-distribution",
				"level": 3,
				"children": []
			}
		]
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="record">Record</h1>
<p>Provides a single <a href="https://console.aws.amazon.com/route53/v2/home#Dashboard">Route53 Record</a></p>
<h2 id="examples">Examples</h2>
<h3 id="cname-from-a-certificate">CNAME from a certificate</h3>
<p>Verify a certificate with DNS validation by adding a CNAME record.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  { type: &quot;Certificate&quot;, group: &quot;ACM&quot;, name: &quot;grucloud.org&quot; },
  {
    type: &quot;HostedZone&quot;,
    group: &quot;Route53&quot;,
    name: &quot;grucloud.org.&quot;,
    dependencies: () => ({
      domain: &quot;grucloud.org&quot;,
    }),
  },
  {
    type: &quot;Record&quot;,
    group: &quot;Route53&quot;,
    dependencies: () => ({
      hostedZone: &quot;grucloud.org.&quot;,
      certificate: &quot;grucloud.org&quot;,
    }),
  },
  {
    type: &quot;Domain&quot;,
    group: &quot;Route53Domains&quot;,
    name: &quot;grucloud.org&quot;,
    readOnly: true,
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  { <span class="hljs-attr">type</span>: <span class="hljs-string">"Certificate"</span>, <span class="hljs-attr">group</span>: <span class="hljs-string">"ACM"</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"grucloud.org"</span> },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"HostedZone"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"grucloud.org."</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">domain</span>: <span class="hljs-string">"grucloud.org"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Record"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">hostedZone</span>: <span class="hljs-string">"grucloud.org."</span>,
      <span class="hljs-attr">certificate</span>: <span class="hljs-string">"grucloud.org"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Domain"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53Domains"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"grucloud.org"</span>,
    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
  },
];
</code></pre>
<h3 id="txt-record">TXT record</h3>
<p>Let's add TXT record to verify a domain ownership:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;HostedZone&quot;,
    group: &quot;Route53&quot;,
    name: &quot;grucloud.org.&quot;,
    dependencies: () => ({
      domain: &quot;grucloud.org&quot;,
    }),
  },
  {
    type: &quot;Record&quot;,
    group: &quot;Route53&quot;,
    properties: ({}) => ({
      Name: &quot;gcrun.grucloud.org.&quot;,
      Type: &quot;TXT&quot;,
      TTL: 300,
      ResourceRecords: [
        {
          Value:
            '&quot;google-site-verification=ZXCVBNMF8sKTj__itc4iAXA4my_hB-bzUlCFGHJK&quot;',
        },
      ],
    }),
    dependencies: () => ({
      hostedZone: &quot;grucloud.org.&quot;,
    }),
  },
  {
    type: &quot;Domain&quot;,
    group: &quot;Route53Domains&quot;,
    name: &quot;grucloud.org&quot;,
    readOnly: true,
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"HostedZone"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"grucloud.org."</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">domain</span>: <span class="hljs-string">"grucloud.org"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Record"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"gcrun.grucloud.org."</span>,
      <span class="hljs-title class_">Type</span>: <span class="hljs-string">"TXT"</span>,
      <span class="hljs-attr">TTL</span>: <span class="hljs-number">300</span>,
      <span class="hljs-title class_">ResourceRecords</span>: [
        {
          <span class="hljs-title class_">Value</span>:
            <span class="hljs-string">'"google-site-verification=ZXCVBNMF8sKTj__itc4iAXA4my_hB-bzUlCFGHJK"'</span>,
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">hostedZone</span>: <span class="hljs-string">"grucloud.org."</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Domain"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53Domains"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"grucloud.org"</span>,
    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
  },
];
</code></pre>
<h3 id="a-record-from-an-elastic-ip-address">A record from an elastic IP address</h3>
<p>Ads a IPv4 A record from an elastic IP address</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ElasticIpAddress&quot;,
    group: &quot;EC2&quot;,
    name: &quot;myip&quot;,
  },
  {
    type: &quot;HostedZone&quot;,
    group: &quot;Route53&quot;,
    name: &quot;grucloud.org.&quot;,
    dependencies: () => ({
      domain: &quot;grucloud.org&quot;,
    }),
  },
  {
    type: &quot;Record&quot;,
    group: &quot;Route53&quot;,
    properties: ({ getId }) => ({
      Name: &quot;grucloud.org.&quot;,
      Type: &quot;A&quot;,
      TTL: 300,
      ResourceRecords: [
        {
          Value: getId({
            type: &quot;ElasticIpAddress&quot;,
            group: &quot;EC2&quot;,
            name: &quot;myip&quot;,
            path: &quot;live.PublicIp&quot;,
          }),
        },
      ],
    }),
    dependencies: () => ({
      hostedZone: &quot;grucloud.org.&quot;,
      elasticIpAddress: &quot;myip&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ElasticIpAddress"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myip"</span>,
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"HostedZone"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"grucloud.org."</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">domain</span>: <span class="hljs-string">"grucloud.org"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Record"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"grucloud.org."</span>,
      <span class="hljs-title class_">Type</span>: <span class="hljs-string">"A"</span>,
      <span class="hljs-attr">TTL</span>: <span class="hljs-number">300</span>,
      <span class="hljs-title class_">ResourceRecords</span>: [
        {
          <span class="hljs-title class_">Value</span>: <span class="hljs-title function_">getId</span>({
            <span class="hljs-attr">type</span>: <span class="hljs-string">"ElasticIpAddress"</span>,
            <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myip"</span>,
            <span class="hljs-attr">path</span>: <span class="hljs-string">"live.PublicIp"</span>,
          }),
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">hostedZone</span>: <span class="hljs-string">"grucloud.org."</span>,
      <span class="hljs-attr">elasticIpAddress</span>: <span class="hljs-string">"myip"</span>,
    }),
  },
];
</code></pre>
<h3 id="alias-for-a-cloud-front-distribution">Alias for a CloudFront Distribution</h3>
<p>Add an alias entry to the the CloudFront distribution domain name</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;HostedZone&quot;,
    group: &quot;Route53&quot;,
    name: &quot;dev.cloudfront.aws.test.grucloud.org.&quot;,
    dependencies: () => ({
      domain: &quot;grucloud.org&quot;,
    }),
  },
  {
    type: &quot;Record&quot;,
    group: &quot;Route53&quot;,
    dependencies: () => ({
      hostedZone: &quot;dev.cloudfront.aws.test.grucloud.org.&quot;,
      distribution: &quot;distribution-cloudfront.aws.test.grucloud.org-dev&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"HostedZone"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"dev.cloudfront.aws.test.grucloud.org."</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">domain</span>: <span class="hljs-string">"grucloud.org"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Record"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">hostedZone</span>: <span class="hljs-string">"dev.cloudfront.aws.test.grucloud.org."</span>,
      <span class="hljs-attr">distribution</span>: <span class="hljs-string">"distribution-cloudfront.aws.test.grucloud.org-dev"</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/ACM/certificate">ACM Certificate</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/ApiGatewayV2/http-lambda">ApiGatewayV2 http-lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudFront/website-https">CloudFront Distribution</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/ElasticLoadBalancingV2/load-balancer">ElasticLoadBalancingV2 Alias record for a load balancer</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudFront/website-https">Alias record for a Cloudfront distribution</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Route53/txt-record">TXT record and hosted zone </a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Route53/health-check">health-check simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Route53/dns-record-ip-address">A Record to an elastic IP address</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CognitoIdentityServiceProvider/identity-provider">CognitoIdentityServiceProvider identity-provider</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route-53/interfaces/changeresourcerecordsetscommandinput.html">ChangeResourceRecordSetsCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../ACM/Certificate">ACM Certificate</a></li>
<li><a href="../ApiGatewayV2/DomainName.md">ApiGatewayV2 DomainName</a></li>
<li><a href="../CloudFront/Distribution.md">CloudFront Distribution</a></li>
<li><a href="../EC2/ElasticIpAddress.md">EC2 Elastic IP Address</a></li>
<li><a href="../EC2/VpcEndpoint.md">EC2 Vpc Endpoint</a></li>
<li><a href="../ElasticLoadBalancingV2/LoadBalancer.md">ElasticLoadBalancingV2 LoadBalancer</a></li>
<li><a href="./HostedZone.md">Route53 HostedZone</a></li>
<li><a href="./HealthCheck.md">Route53 HealthCheck</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Route53::Record
" style="position: relative;">gc l -t Route53::Record
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────────┐
│ 3 Route53::Record from aws                                                │
├───────────────────────────────────────────────────────────────────────────┤
│ name: record::NS::grucloud.org.                                           │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud.org.                                                     │
│   Type: NS                                                                │
│   TTL: 172800                                                             │
│   ResourceRecords:                                                        │
│     - Value: ns-39.awsdns-04.com.                                         │
│     - Value: ns-1621.awsdns-10.co.uk.                                     │
│     - Value: ns-1344.awsdns-40.org.                                       │
│     - Value: ns-793.awsdns-35.net.                                        │
│   HostedZoneId: Z0150486BN9SN0JQWCYZ                                      │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: record::SOA::grucloud.org.                                          │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud.org.                                                     │
│   Type: SOA                                                               │
│   TTL: 900                                                                │
│   ResourceRecords:                                                        │
│     - Value: ns-39.awsdns-04.com. awsdns-hostmaster.amazon.com. 1 7200 9… │
│   HostedZoneId: Z0150486BN9SN0JQWCYZ                                      │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: record::TXT::gcrun.grucloud.org.                                    │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: gcrun.grucloud.org.                                               │
│   Type: TXT                                                               │
│   TTL: 300                                                                │
│   ResourceRecords:                                                        │
│     - Value: &quot;google-site-verification=DPVEQ54F8sKTj__itc4iAXA4my_hB-bzU… │
│   HostedZoneId: Z0150486BN9SN0JQWCYZ                                      │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├─────────────────┬────────────────────────────────────────────────────────┤
│ Route53::Record │ record::NS::grucloud.org.                              │
│                 │ record::SOA::grucloud.org.                             │
│                 │ record::TXT::gcrun.grucloud.org.                       │
└─────────────────┴────────────────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command &quot;gc l -t Route53::Record&quot; executed in 6s, 105 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────────┐
│ 3 Route53::Record from aws                                                │
├───────────────────────────────────────────────────────────────────────────┤
│ name: record::NS::grucloud.org.                                           │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud.org.                                                     │
│   Type: NS                                                                │
│   TTL: 172800                                                             │
│   ResourceRecords:                                                        │
│     - Value: ns-39.awsdns-04.com.                                         │
│     - Value: ns-1621.awsdns-10.co.uk.                                     │
│     - Value: ns-1344.awsdns-40.org.                                       │
│     - Value: ns-793.awsdns-35.net.                                        │
│   HostedZoneId: Z0150486BN9SN0JQWCYZ                                      │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: record::SOA::grucloud.org.                                          │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud.org.                                                     │
│   Type: SOA                                                               │
│   TTL: 900                                                                │
│   ResourceRecords:                                                        │
│     - Value: ns-39.awsdns-04.com. awsdns-hostmaster.amazon.com. 1 7200 9… │
│   HostedZoneId: Z0150486BN9SN0JQWCYZ                                      │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: record::TXT::gcrun.grucloud.org.                                    │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: gcrun.grucloud.org.                                               │
│   Type: TXT                                                               │
│   TTL: 300                                                                │
│   ResourceRecords:                                                        │
│     - Value: "google-site-verification=DPVEQ54F8sKTj__itc4iAXA4my_hB-bzU… │
│   HostedZoneId: Z0150486BN9SN0JQWCYZ                                      │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├─────────────────┬────────────────────────────────────────────────────────┤
│ Route53::Record │ record::NS::grucloud.org.                              │
│                 │ record::SOA::grucloud.org.                             │
│                 │ record::TXT::gcrun.grucloud.org.                       │
└─────────────────┴────────────────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command "gc l -t Route53::Record" executed in 6s, 105 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
