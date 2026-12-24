// docs/Providers/AWS/resources/ACM/Certificate.md
var frontmatter = {
	"id": "Certificate",
	"title": "Certificate"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a certificate with DNS validation",
			"id": "create-a-certificate-with-dns-validation",
			"level": 3,
			"children": []
		}, {
			"value": "Import a certificate",
			"id": "import-a-certificate",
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
var contentHtml = `<h1 id="certificate">Certificate</h1>
<p>Provides an SSL certificate.</p>
<blockquote>
<p>Certificates for CloudFront must be created in the us-east-1 region only.</p>
</blockquote>
<h2 id="examples">Examples</h2>
<h3 id="create-a-certificate-with-dns-validation">Create a certificate with DNS validation</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Certificate&quot;,
    group: &quot;ACM&quot;,
    properties: ({}) => ({
      DomainName: &quot;grucloud.org&quot;,
      SubjectAlternativeNames: [&quot;grucloud.org&quot;, &quot;*.grucloud.org&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Certificate"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ACM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DomainName</span>: <span class="hljs-string">"grucloud.org"</span>,
      <span class="hljs-title class_">SubjectAlternativeNames</span>: [<span class="hljs-string">"grucloud.org"</span>, <span class="hljs-string">"*.grucloud.org"</span>],
    }),
  },
];
</code></pre>
<h3 id="import-a-certificate">Import a certificate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Certificate&quot;,
    group: &quot;ACM&quot;,
    properties: () => ({
      privateKeyFile: path.resolve(__dirname, &quot;pki/client1.domain.tld.key&quot;),
      certificateFile: path.resolve(__dirname, &quot;pki/client1.domain.tld.crt&quot;),
      certificateChainFile: path.resolve(__dirname, &quot;pki/ca.crt&quot;),
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Certificate"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ACM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">privateKeyFile</span>: path.<span class="hljs-title function_">resolve</span>(__dirname, <span class="hljs-string">"pki/client1.domain.tld.key"</span>),
      <span class="hljs-attr">certificateFile</span>: path.<span class="hljs-title function_">resolve</span>(__dirname, <span class="hljs-string">"pki/client1.domain.tld.crt"</span>),
      <span class="hljs-attr">certificateChainFile</span>: path.<span class="hljs-title function_">resolve</span>(__dirname, <span class="hljs-string">"pki/ca.crt"</span>),
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/ACM/certificate/resources.js">certificate validated by DNS</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/CloudFront/website-https/resources.js">https static website</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/client-vpn-endpoint">client-vpn-endpoint</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-acm/interfaces/requestcertificatecommandinput.html">RequestCertificateCommandInput</a></li>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-acm/interfaces/importcertificatecommandinput.html">ImportCertificateCommandInput</a></li>
</ul>
<h2 id="used-by">UsedBy</h2>
<ul>
<li><a href="../Route53/Record.md">Route53 Record</a></li>
<li><a href="../CloudFront/Distribution.md">CloudFront Distribution</a></li>
<li><a href="../ApiGatewayV2/DomainName.md">ApiGatewayV2 Domain Name</a></li>
<li><a href="../CloudWatch/MetricAlarm.md">CloudWatch Metric Alarm</a></li>
<li><a href="../EC2/ClientVpnEndpoint.md">Client Vpn Endpoint</a></li>
</ul>
<h2 id="list">List</h2>
<p>The list of certificates can be displayed and filtered with the type <strong>Certificate</strong>:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Certificate
" style="position: relative;">gc list -t Certificate
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────┐
│ 2 ACM::Certificate from aws                                      │
├──────────────────────────────────────────────────────────────────┤
│ name: dev.cloudfront.aws.test.grucloud.org                       │
│ managedByUs: NO                                                  │
│ live:                                                            │
│   CertificateArn: arn:aws:acm:us-east-1:840541460064:certificat… │
│   DomainName: dev.cloudfront.aws.test.grucloud.org               │
│   SubjectAlternativeNames:                                       │
│     - &quot;dev.cloudfront.aws.test.grucloud.org&quot;                     │
│   DomainValidationOptions:                                       │
│     - DomainName: dev.cloudfront.aws.test.grucloud.org           │
│       ValidationDomain: dev.cloudfront.aws.test.grucloud.org     │
│       ValidationStatus: SUCCESS                                  │
│       ResourceRecord:                                            │
│         Name: _1c003a592ed0c0c949c1031f5deaef5e.dev.cloudfront.… │
│         Type: CNAME                                              │
│         Value: _20c68e8d64be718e90d61c5bbb573b2b.bbfvkzsszw.acm… │
│       ValidationMethod: DNS                                      │
│   Serial: 08:be:e5:a5:32:6e:83:1f:04:62:74:ad:35:40:35:59        │
│   Subject: CN=dev.cloudfront.aws.test.grucloud.org               │
│   Issuer: Amazon                                                 │
│   CreatedAt: 2021-09-21T18:09:06.000Z                            │
│   IssuedAt: 2021-09-21T18:10:02.000Z                             │
│   Status: ISSUED                                                 │
│   NotBefore: 2021-09-21T00:00:00.000Z                            │
│   NotAfter: 2022-10-20T23:59:59.000Z                             │
│   KeyAlgorithm: RSA-2048                                         │
│   SignatureAlgorithm: SHA256WITHRSA                              │
│   InUseBy: []                                                    │
│   Type: AMAZON_ISSUED                                            │
│   KeyUsages:                                                     │
│     - Name: DIGITAL_SIGNATURE                                    │
│     - Name: KEY_ENCIPHERMENT                                     │
│   ExtendedKeyUsages:                                             │
│     - Name: TLS_WEB_SERVER_AUTHENTICATION                        │
│       OID: 1.3.6.1.5.5.7.3.1                                     │
│     - Name: TLS_WEB_CLIENT_AUTHENTICATION                        │
│       OID: 1.3.6.1.5.5.7.3.2                                     │
│   RenewalEligibility: INELIGIBLE                                 │
│   Options:                                                       │
│     CertificateTransparencyLoggingPreference: ENABLED            │
│   Tags:                                                          │
│     - Key: gc-created-by-provider                                │
│       Value: aws                                                 │
│     - Key: gc-managed-by                                         │
│       Value: grucloud                                            │
│     - Key: gc-project-name                                       │
│       Value: @grucloud/example-aws-website-https                 │
│     - Key: gc-stage                                              │
│       Value: dev                                                 │
│     - Key: Name                                                  │
│       Value: dev.cloudfront.aws.test.grucloud.org                │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│ name: grucloud.org                                               │
│ managedByUs: NO                                                  │
│ live:                                                            │
│   CertificateArn: arn:aws:acm:us-east-1:840541460064:certificat… │
│   DomainName: grucloud.org                                       │
│   SubjectAlternativeNames:                                       │
│     - &quot;grucloud.org&quot;                                             │
│   DomainValidationOptions:                                       │
│     - DomainName: grucloud.org                                   │
│       ValidationDomain: grucloud.org                             │
│       ValidationStatus: SUCCESS                                  │
│       ResourceRecord:                                            │
│         Name: _691e4a68814938b97e40e8e955bf1a30.grucloud.org.    │
│         Type: CNAME                                              │
│         Value: _19aece4a9123a510cd3c628c73fa754b.wggjkglgrm.acm… │
│       ValidationMethod: DNS                                      │
│   Serial: 04:66:5e:8d:c5:53:94:cc:cd:f7:33:70:73:a4:33:05        │
│   Subject: CN=grucloud.org                                       │
│   Issuer: Amazon                                                 │
│   CreatedAt: 2021-10-27T17:31:03.044Z                            │
│   IssuedAt: 2021-10-27T17:41:51.537Z                             │
│   Status: ISSUED                                                 │
│   NotBefore: 2021-10-27T00:00:00.000Z                            │
│   NotAfter: 2022-11-25T23:59:59.000Z                             │
│   KeyAlgorithm: RSA-2048                                         │
│   SignatureAlgorithm: SHA256WITHRSA                              │
│   InUseBy: []                                                    │
│   Type: AMAZON_ISSUED                                            │
│   KeyUsages:                                                     │
│     - Name: DIGITAL_SIGNATURE                                    │
│     - Name: KEY_ENCIPHERMENT                                     │
│   ExtendedKeyUsages:                                             │
│     - Name: TLS_WEB_SERVER_AUTHENTICATION                        │
│       OID: 1.3.6.1.5.5.7.3.1                                     │
│     - Name: TLS_WEB_CLIENT_AUTHENTICATION                        │
│       OID: 1.3.6.1.5.5.7.3.2                                     │
│   RenewalEligibility: INELIGIBLE                                 │
│   Options:                                                       │
│     CertificateTransparencyLoggingPreference: ENABLED            │
│   Tags: []                                                       │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘


" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────┐
│ 2 ACM::Certificate from aws                                      │
├──────────────────────────────────────────────────────────────────┤
│ name: dev.cloudfront.aws.test.grucloud.org                       │
│ managedByUs: NO                                                  │
│ live:                                                            │
│   CertificateArn: arn:aws:acm:us-east-1:840541460064:certificat… │
│   DomainName: dev.cloudfront.aws.test.grucloud.org               │
│   SubjectAlternativeNames:                                       │
│     - "dev.cloudfront.aws.test.grucloud.org"                     │
│   DomainValidationOptions:                                       │
│     - DomainName: dev.cloudfront.aws.test.grucloud.org           │
│       ValidationDomain: dev.cloudfront.aws.test.grucloud.org     │
│       ValidationStatus: SUCCESS                                  │
│       ResourceRecord:                                            │
│         Name: _1c003a592ed0c0c949c1031f5deaef5e.dev.cloudfront.… │
│         Type: CNAME                                              │
│         Value: _20c68e8d64be718e90d61c5bbb573b2b.bbfvkzsszw.acm… │
│       ValidationMethod: DNS                                      │
│   Serial: 08:be:e5:a5:32:6e:83:1f:04:62:74:ad:35:40:35:59        │
│   Subject: CN=dev.cloudfront.aws.test.grucloud.org               │
│   Issuer: Amazon                                                 │
│   CreatedAt: 2021-09-21T18:09:06.000Z                            │
│   IssuedAt: 2021-09-21T18:10:02.000Z                             │
│   Status: ISSUED                                                 │
│   NotBefore: 2021-09-21T00:00:00.000Z                            │
│   NotAfter: 2022-10-20T23:59:59.000Z                             │
│   KeyAlgorithm: RSA-2048                                         │
│   SignatureAlgorithm: SHA256WITHRSA                              │
│   InUseBy: []                                                    │
│   Type: AMAZON_ISSUED                                            │
│   KeyUsages:                                                     │
│     - Name: DIGITAL_SIGNATURE                                    │
│     - Name: KEY_ENCIPHERMENT                                     │
│   ExtendedKeyUsages:                                             │
│     - Name: TLS_WEB_SERVER_AUTHENTICATION                        │
│       OID: 1.3.6.1.5.5.7.3.1                                     │
│     - Name: TLS_WEB_CLIENT_AUTHENTICATION                        │
│       OID: 1.3.6.1.5.5.7.3.2                                     │
│   RenewalEligibility: INELIGIBLE                                 │
│   Options:                                                       │
│     CertificateTransparencyLoggingPreference: ENABLED            │
│   Tags:                                                          │
│     - Key: gc-created-by-provider                                │
│       Value: aws                                                 │
│     - Key: gc-managed-by                                         │
│       Value: grucloud                                            │
│     - Key: gc-project-name                                       │
│       Value: @grucloud/example-aws-website-https                 │
│     - Key: gc-stage                                              │
│       Value: dev                                                 │
│     - Key: Name                                                  │
│       Value: dev.cloudfront.aws.test.grucloud.org                │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│ name: grucloud.org                                               │
│ managedByUs: NO                                                  │
│ live:                                                            │
│   CertificateArn: arn:aws:acm:us-east-1:840541460064:certificat… │
│   DomainName: grucloud.org                                       │
│   SubjectAlternativeNames:                                       │
│     - "grucloud.org"                                             │
│   DomainValidationOptions:                                       │
│     - DomainName: grucloud.org                                   │
│       ValidationDomain: grucloud.org                             │
│       ValidationStatus: SUCCESS                                  │
│       ResourceRecord:                                            │
│         Name: _691e4a68814938b97e40e8e955bf1a30.grucloud.org.    │
│         Type: CNAME                                              │
│         Value: _19aece4a9123a510cd3c628c73fa754b.wggjkglgrm.acm… │
│       ValidationMethod: DNS                                      │
│   Serial: 04:66:5e:8d:c5:53:94:cc:cd:f7:33:70:73:a4:33:05        │
│   Subject: CN=grucloud.org                                       │
│   Issuer: Amazon                                                 │
│   CreatedAt: 2021-10-27T17:31:03.044Z                            │
│   IssuedAt: 2021-10-27T17:41:51.537Z                             │
│   Status: ISSUED                                                 │
│   NotBefore: 2021-10-27T00:00:00.000Z                            │
│   NotAfter: 2022-11-25T23:59:59.000Z                             │
│   KeyAlgorithm: RSA-2048                                         │
│   SignatureAlgorithm: SHA256WITHRSA                              │
│   InUseBy: []                                                    │
│   Type: AMAZON_ISSUED                                            │
│   KeyUsages:                                                     │
│     - Name: DIGITAL_SIGNATURE                                    │
│     - Name: KEY_ENCIPHERMENT                                     │
│   ExtendedKeyUsages:                                             │
│     - Name: TLS_WEB_SERVER_AUTHENTICATION                        │
│       OID: 1.3.6.1.5.5.7.3.1                                     │
│     - Name: TLS_WEB_CLIENT_AUTHENTICATION                        │
│       OID: 1.3.6.1.5.5.7.3.2                                     │
│   RenewalEligibility: INELIGIBLE                                 │
│   Options:                                                       │
│     CertificateTransparencyLoggingPreference: ENABLED            │
│   Tags: []                                                       │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘


</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
