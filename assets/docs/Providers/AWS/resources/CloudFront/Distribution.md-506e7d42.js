// docs/Providers/AWS/resources/CloudFront/Distribution.md
var frontmatter = {
	"id": "Distribution",
	"title": "Distribution"
};
var toc = { "children": [{
	"value": "CloudFront with a S3 bucket as origin",
	"id": "cloud-front-with-a-s3-bucket-as-origin",
	"level": 2,
	"children": [
		{
			"value": "Examples",
			"id": "examples",
			"level": 3,
			"children": []
		},
		{
			"value": "Properties",
			"id": "properties",
			"level": 3,
			"children": []
		},
		{
			"value": "Cache Invalidation",
			"id": "cache-invalidation",
			"level": 3,
			"children": []
		},
		{
			"value": "Dependencies",
			"id": "dependencies",
			"level": 3,
			"children": []
		},
		{
			"value": "Used By",
			"id": "used-by",
			"level": 3,
			"children": []
		},
		{
			"value": "List",
			"id": "list",
			"level": 3,
			"children": []
		}
	]
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="distribution">Distribution</h1>
<p>Provides a Cloud Front distribution.</p>
<h2 id="cloud-front-with-a-s3-bucket-as-origin">CloudFront with a S3 bucket as origin</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Distribution&quot;,
    group: &quot;CloudFront&quot;,
    name: &quot;E2P10W0URYHQV&quot;,
    properties: ({ getId }) => ({
      PriceClass: &quot;PriceClass_100&quot;,
      Aliases: {
        Quantity: 1,
        Items: [
          getId({
            type: &quot;Certificate&quot;,
            group: &quot;ACM&quot;,
            name: &quot;cloudfront-demo.grucloud.org&quot;,
            path: &quot;name&quot;,
          }),
        ],
      },
      DefaultRootObject: &quot;index.html&quot;,
      DefaultCacheBehavior: {
        TargetOriginId: \`\${getId({
          type: &quot;Bucket&quot;,
          group: &quot;S3&quot;,
          name: &quot;cloudfront-demo.grucloud.org&quot;,
          path: &quot;name&quot;,
        })}.s3.us-east-1.amazonaws.com\`,
        TrustedSigners: {
          Enabled: false,
          Quantity: 0,
          Items: [],
        },
        TrustedKeyGroups: {
          Enabled: false,
          Quantity: 0,
          Items: [],
        },
        ViewerProtocolPolicy: &quot;redirect-to-https&quot;,
        AllowedMethods: {
          Quantity: 2,
          Items: [&quot;HEAD&quot;, &quot;GET&quot;],
          CachedMethods: {
            Quantity: 2,
            Items: [&quot;HEAD&quot;, &quot;GET&quot;],
          },
        },
        SmoothStreaming: false,
        Compress: true,
        LambdaFunctionAssociations: {
          Quantity: 0,
          Items: [],
        },
        FunctionAssociations: {
          Quantity: 0,
          Items: [],
        },
        FieldLevelEncryptionId: &quot;&quot;,
        CachePolicyId: &quot;658327ea-f89d-4fab-a63d-7e88639e58f6&quot;,
      },
      Origins: {
        Quantity: 1,
        Items: [
          {
            Id: \`\${getId({
              type: &quot;Bucket&quot;,
              group: &quot;S3&quot;,
              name: &quot;cloudfront-demo.grucloud.org&quot;,
              path: &quot;name&quot;,
            })}.s3.us-east-1.amazonaws.com\`,
            DomainName: \`\${getId({
              type: &quot;Bucket&quot;,
              group: &quot;S3&quot;,
              name: &quot;cloudfront-demo.grucloud.org&quot;,
              path: &quot;name&quot;,
            })}.s3.us-east-1.amazonaws.com\`,
            OriginPath: &quot;&quot;,
            CustomHeaders: {
              Quantity: 0,
              Items: [],
            },
            S3OriginConfig: {
              OriginAccessIdentity: \`origin-access-identity/cloudfront/\${getId({
                type: &quot;OriginAccessIdentity&quot;,
                group: &quot;CloudFront&quot;,
                name: &quot;access-identity-cloudfront-demo.grucloud.org.s3.us-east-1.amazonaws.com&quot;,
              })}\`,
            },
            ConnectionAttempts: 3,
            ConnectionTimeout: 10,
            OriginShield: {
              Enabled: false,
            },
          },
        ],
      },
      Restrictions: {
        GeoRestriction: {
          RestrictionType: &quot;none&quot;,
          Quantity: 0,
          Items: [],
        },
      },
      Comment: &quot;&quot;,
      Logging: {
        Enabled: false,
        IncludeCookies: false,
        Bucket: &quot;&quot;,
        Prefix: &quot;&quot;,
      },
      Tags: [
        {
          Key: &quot;mykey&quot;,
          Value: &quot;myvalue&quot;,
        },
      ],
    }),
    dependencies: () => ({
      buckets: [&quot;cloudfront-demo.grucloud.org&quot;],
      certificate: &quot;cloudfront-demo.grucloud.org&quot;,
      originAccessIdentities: [
        &quot;access-identity-cloudfront-demo.grucloud.org.s3.us-east-1.amazonaws.com&quot;,
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Distribution"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudFront"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"E2P10W0URYHQV"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-title class_">PriceClass</span>: <span class="hljs-string">"PriceClass_100"</span>,
      <span class="hljs-title class_">Aliases</span>: {
        <span class="hljs-title class_">Quantity</span>: <span class="hljs-number">1</span>,
        <span class="hljs-title class_">Items</span>: [
          <span class="hljs-title function_">getId</span>({
            <span class="hljs-attr">type</span>: <span class="hljs-string">"Certificate"</span>,
            <span class="hljs-attr">group</span>: <span class="hljs-string">"ACM"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"cloudfront-demo.grucloud.org"</span>,
            <span class="hljs-attr">path</span>: <span class="hljs-string">"name"</span>,
          }),
        ],
      },
      <span class="hljs-title class_">DefaultRootObject</span>: <span class="hljs-string">"index.html"</span>,
      <span class="hljs-title class_">DefaultCacheBehavior</span>: {
        <span class="hljs-title class_">TargetOriginId</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
          type: <span class="hljs-string">"Bucket"</span>,
          group: <span class="hljs-string">"S3"</span>,
          name: <span class="hljs-string">"cloudfront-demo.grucloud.org"</span>,
          path: <span class="hljs-string">"name"</span>,
        })}</span>.s3.us-east-1.amazonaws.com\`</span>,
        <span class="hljs-title class_">TrustedSigners</span>: {
          <span class="hljs-title class_">Enabled</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-title class_">Quantity</span>: <span class="hljs-number">0</span>,
          <span class="hljs-title class_">Items</span>: [],
        },
        <span class="hljs-title class_">TrustedKeyGroups</span>: {
          <span class="hljs-title class_">Enabled</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-title class_">Quantity</span>: <span class="hljs-number">0</span>,
          <span class="hljs-title class_">Items</span>: [],
        },
        <span class="hljs-title class_">ViewerProtocolPolicy</span>: <span class="hljs-string">"redirect-to-https"</span>,
        <span class="hljs-title class_">AllowedMethods</span>: {
          <span class="hljs-title class_">Quantity</span>: <span class="hljs-number">2</span>,
          <span class="hljs-title class_">Items</span>: [<span class="hljs-string">"HEAD"</span>, <span class="hljs-string">"GET"</span>],
          <span class="hljs-title class_">CachedMethods</span>: {
            <span class="hljs-title class_">Quantity</span>: <span class="hljs-number">2</span>,
            <span class="hljs-title class_">Items</span>: [<span class="hljs-string">"HEAD"</span>, <span class="hljs-string">"GET"</span>],
          },
        },
        <span class="hljs-title class_">SmoothStreaming</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-title class_">Compress</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">LambdaFunctionAssociations</span>: {
          <span class="hljs-title class_">Quantity</span>: <span class="hljs-number">0</span>,
          <span class="hljs-title class_">Items</span>: [],
        },
        <span class="hljs-title class_">FunctionAssociations</span>: {
          <span class="hljs-title class_">Quantity</span>: <span class="hljs-number">0</span>,
          <span class="hljs-title class_">Items</span>: [],
        },
        <span class="hljs-title class_">FieldLevelEncryptionId</span>: <span class="hljs-string">""</span>,
        <span class="hljs-title class_">CachePolicyId</span>: <span class="hljs-string">"658327ea-f89d-4fab-a63d-7e88639e58f6"</span>,
      },
      <span class="hljs-title class_">Origins</span>: {
        <span class="hljs-title class_">Quantity</span>: <span class="hljs-number">1</span>,
        <span class="hljs-title class_">Items</span>: [
          {
            <span class="hljs-title class_">Id</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
              type: <span class="hljs-string">"Bucket"</span>,
              group: <span class="hljs-string">"S3"</span>,
              name: <span class="hljs-string">"cloudfront-demo.grucloud.org"</span>,
              path: <span class="hljs-string">"name"</span>,
            })}</span>.s3.us-east-1.amazonaws.com\`</span>,
            <span class="hljs-title class_">DomainName</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
              type: <span class="hljs-string">"Bucket"</span>,
              group: <span class="hljs-string">"S3"</span>,
              name: <span class="hljs-string">"cloudfront-demo.grucloud.org"</span>,
              path: <span class="hljs-string">"name"</span>,
            })}</span>.s3.us-east-1.amazonaws.com\`</span>,
            <span class="hljs-title class_">OriginPath</span>: <span class="hljs-string">""</span>,
            <span class="hljs-title class_">CustomHeaders</span>: {
              <span class="hljs-title class_">Quantity</span>: <span class="hljs-number">0</span>,
              <span class="hljs-title class_">Items</span>: [],
            },
            <span class="hljs-attr">S3OriginConfig</span>: {
              <span class="hljs-title class_">OriginAccessIdentity</span>: <span class="hljs-string">\`origin-access-identity/cloudfront/<span class="hljs-subst">\${getId({
                type: <span class="hljs-string">"OriginAccessIdentity"</span>,
                group: <span class="hljs-string">"CloudFront"</span>,
                name: <span class="hljs-string">"access-identity-cloudfront-demo.grucloud.org.s3.us-east-1.amazonaws.com"</span>,
              })}</span>\`</span>,
            },
            <span class="hljs-title class_">ConnectionAttempts</span>: <span class="hljs-number">3</span>,
            <span class="hljs-title class_">ConnectionTimeout</span>: <span class="hljs-number">10</span>,
            <span class="hljs-title class_">OriginShield</span>: {
              <span class="hljs-title class_">Enabled</span>: <span class="hljs-literal">false</span>,
            },
          },
        ],
      },
      <span class="hljs-title class_">Restrictions</span>: {
        <span class="hljs-title class_">GeoRestriction</span>: {
          <span class="hljs-title class_">RestrictionType</span>: <span class="hljs-string">"none"</span>,
          <span class="hljs-title class_">Quantity</span>: <span class="hljs-number">0</span>,
          <span class="hljs-title class_">Items</span>: [],
        },
      },
      <span class="hljs-title class_">Comment</span>: <span class="hljs-string">""</span>,
      <span class="hljs-title class_">Logging</span>: {
        <span class="hljs-title class_">Enabled</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-title class_">IncludeCookies</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-title class_">Bucket</span>: <span class="hljs-string">""</span>,
        <span class="hljs-title class_">Prefix</span>: <span class="hljs-string">""</span>,
      },
      <span class="hljs-title class_">Tags</span>: [
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"mykey"</span>,
          <span class="hljs-title class_">Value</span>: <span class="hljs-string">"myvalue"</span>,
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">buckets</span>: [<span class="hljs-string">"cloudfront-demo.grucloud.org"</span>],
      <span class="hljs-attr">certificate</span>: <span class="hljs-string">"cloudfront-demo.grucloud.org"</span>,
      <span class="hljs-attr">originAccessIdentities</span>: [
        <span class="hljs-string">"access-identity-cloudfront-demo.grucloud.org.s3.us-east-1.amazonaws.com"</span>,
      ],
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/CloudFront/website-https/resources.js">HTTPS static website </a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/CloudFront/cloudfront-distribution/resources.js">Cloudfront distribution with origin access identity</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/WAFv2/wafv2-cloudfront">WebACL with CloudFront</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cloudfront/interfaces/createdistributionwithtagscommandinput.html">CreateDistributionWithTagsCommandInput</a></li>
</ul>
<h3 id="cache-invalidation">Cache Invalidation</h3>
<p>When some S3 objects are updated during the <em>gc apply</em> command, a <a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudFront.html#createInvalidation-property"><em>createInvalidation</em></a> call is made to invalide the cache to make sure the new version is available to the node edges.</p>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="../S3/Bucket.md">S3 Bucket</a></li>
<li><a href="../ACM/Certificate.md">Certificate</a></li>
<li><a href="./OriginAccessIdentity.md">OriginAccessIdentity</a></li>
<li><a href="../WAFv2/WebACLCloudFront.md">WAFv2 WebACLCloudFront</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../Route53/Record.md">Route53 Record</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code data-code="gc l -t CloudFront::Distribution
" class="hljs" style="position: relative;">gc l -t CloudFront::Distribution
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CloudFront::Distribution from aws                                                   │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ name: S3-cloudfront.aws.test.grucloud.org                                             │
│ managedByUs: Yes                                                                      │
│ live:                                                                                 │
│   CallerReference: grucloud-192515cd-c5f0-42cc-93a2-1c1b249abb11                      │
│   Aliases:                                                                            │
│     Quantity: 1                                                                       │
│     Items:                                                                            │
│       - &quot;cloudfront.aws.test.grucloud.org&quot;                                            │
│   DefaultRootObject: index.html                                                       │
│   Origins:                                                                            │
│     Quantity: 1                                                                       │
│     Items:                                                                            │
│       - Id: S3-cloudfront.aws.test.grucloud.org                                       │
│         DomainName: cloudfront.aws.test.grucloud.org.s3.amazonaws.com                 │
│         OriginPath:                                                                   │
│         CustomHeaders:                                                                │
│           Quantity: 0                                                                 │
│         S3OriginConfig:                                                               │
│           OriginAccessIdentity:                                                       │
│         ConnectionAttempts: 3                                                         │
│         ConnectionTimeout: 10                                                         │
│         OriginShield:                                                                 │
│           Enabled: false                                                              │
│   OriginGroups:                                                                       │
│     Quantity: 0                                                                       │
│   DefaultCacheBehavior:                                                               │
│     TargetOriginId: S3-cloudfront.aws.test.grucloud.org                               │
│     TrustedSigners:                                                                   │
│       Enabled: false                                                                  │
│       Quantity: 0                                                                     │
│     TrustedKeyGroups:                                                                 │
│       Enabled: false                                                                  │
│       Quantity: 0                                                                     │
│     ViewerProtocolPolicy: redirect-to-https                                           │
│     AllowedMethods:                                                                   │
│       Quantity: 2                                                                     │
│       Items:                                                                          │
│         - &quot;HEAD&quot;                                                                      │
│         - &quot;GET&quot;                                                                       │
│       CachedMethods:                                                                  │
│         Quantity: 2                                                                   │
│         Items:                                                                        │
│           - &quot;HEAD&quot;                                                                    │
│           - &quot;GET&quot;                                                                     │
│     SmoothStreaming: false                                                            │
│     Compress: false                                                                   │
│     LambdaFunctionAssociations:                                                       │
│       Quantity: 0                                                                     │
│     FunctionAssociations:                                                             │
│       Quantity: 0                                                                     │
│     FieldLevelEncryptionId:                                                           │
│     ForwardedValues:                                                                  │
│       QueryString: false                                                              │
│       Cookies:                                                                        │
│         Forward: none                                                                 │
│       Headers:                                                                        │
│         Quantity: 0                                                                   │
│       QueryStringCacheKeys:                                                           │
│         Quantity: 0                                                                   │
│     MinTTL: 600                                                                       │
│     DefaultTTL: 86400                                                                 │
│     MaxTTL: 31536000                                                                  │
│   CacheBehaviors:                                                                     │
│     Quantity: 0                                                                       │
│   CustomErrorResponses:                                                               │
│     Quantity: 0                                                                       │
│   Comment: cloudfront.aws.test.grucloud.org.s3.amazonaws.com                          │
│   Logging:                                                                            │
│     Enabled: false                                                                    │
│     IncludeCookies: false                                                             │
│     Bucket:                                                                           │
│     Prefix:                                                                           │
│   PriceClass: PriceClass_100                                                          │
│   Enabled: true                                                                       │
│   ViewerCertificate:                                                                  │
│     CloudFrontDefaultCertificate: false                                               │
│     ACMCertificateArn: arn:aws:acm:us-east-1:840541460064:certificate/40824773-1a98-… │
│     SSLSupportMethod: sni-only                                                        │
│     MinimumProtocolVersion: TLSv1.2_2019                                              │
│     Certificate: arn:aws:acm:us-east-1:840541460064:certificate/40824773-1a98-4f70-a… │
│     CertificateSource: acm                                                            │
│   Restrictions:                                                                       │
│     GeoRestriction:                                                                   │
│       RestrictionType: none                                                           │
│       Quantity: 0                                                                     │
│   WebACLId:                                                                           │
│   HttpVersion: http2                                                                  │
│   IsIPV6Enabled: true                                                                 │
│   Tags:                                                                               │
│     - Key: gc-created-by-provider                                                     │
│       Value: aws                                                                      │
│     - Key: gc-managed-by                                                              │
│       Value: grucloud                                                                 │
│     - Key: gc-project-name                                                            │
│       Value: @grucloud/example-aws-website-https                                      │
│     - Key: gc-stage                                                                   │
│       Value: dev                                                                      │
│     - Key: Name                                                                       │
│       Value: S3-cloudfront.aws.test.grucloud.org                                      │
│   Id: ENSP11JQNT4WY                                                                   │
│   ARN: arn:aws:cloudfront::840541460064:distribution/ENSP11JQNT4WY                    │
│   Status: Deployed                                                                    │
│   LastModifiedTime: 2022-08-05T11:28:58.586Z                                          │
│   DomainName: d2nnsefnqnrio6.cloudfront.net                                           │
│   AliasICPRecordals:                                                                  │
│     - CNAME: cloudfront.aws.test.grucloud.org                                         │
│       ICPRecordalStatus: APPROVED                                                     │
│                                                                                       │
└───────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                  │
├──────────────────────────┬───────────────────────────────────────────────────────────┤
│ CloudFront::Distribution │ S3-cloudfront.aws.test.grucloud.org                       │
└──────────────────────────┴───────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t CloudFront::Distribution&quot; executed in 5s, 102 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CloudFront::Distribution from aws                                                   │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ name: S3-cloudfront.aws.test.grucloud.org                                             │
│ managedByUs: Yes                                                                      │
│ live:                                                                                 │
│   CallerReference: grucloud-192515cd-c5f0-42cc-93a2-1c1b249abb11                      │
│   Aliases:                                                                            │
│     Quantity: 1                                                                       │
│     Items:                                                                            │
│       - "cloudfront.aws.test.grucloud.org"                                            │
│   DefaultRootObject: index.html                                                       │
│   Origins:                                                                            │
│     Quantity: 1                                                                       │
│     Items:                                                                            │
│       - Id: S3-cloudfront.aws.test.grucloud.org                                       │
│         DomainName: cloudfront.aws.test.grucloud.org.s3.amazonaws.com                 │
│         OriginPath:                                                                   │
│         CustomHeaders:                                                                │
│           Quantity: 0                                                                 │
│         S3OriginConfig:                                                               │
│           OriginAccessIdentity:                                                       │
│         ConnectionAttempts: 3                                                         │
│         ConnectionTimeout: 10                                                         │
│         OriginShield:                                                                 │
│           Enabled: false                                                              │
│   OriginGroups:                                                                       │
│     Quantity: 0                                                                       │
│   DefaultCacheBehavior:                                                               │
│     TargetOriginId: S3-cloudfront.aws.test.grucloud.org                               │
│     TrustedSigners:                                                                   │
│       Enabled: false                                                                  │
│       Quantity: 0                                                                     │
│     TrustedKeyGroups:                                                                 │
│       Enabled: false                                                                  │
│       Quantity: 0                                                                     │
│     ViewerProtocolPolicy: redirect-to-https                                           │
│     AllowedMethods:                                                                   │
│       Quantity: 2                                                                     │
│       Items:                                                                          │
│         - "HEAD"                                                                      │
│         - "GET"                                                                       │
│       CachedMethods:                                                                  │
│         Quantity: 2                                                                   │
│         Items:                                                                        │
│           - "HEAD"                                                                    │
│           - "GET"                                                                     │
│     SmoothStreaming: false                                                            │
│     Compress: false                                                                   │
│     LambdaFunctionAssociations:                                                       │
│       Quantity: 0                                                                     │
│     FunctionAssociations:                                                             │
│       Quantity: 0                                                                     │
│     FieldLevelEncryptionId:                                                           │
│     ForwardedValues:                                                                  │
│       QueryString: false                                                              │
│       Cookies:                                                                        │
│         Forward: none                                                                 │
│       Headers:                                                                        │
│         Quantity: 0                                                                   │
│       QueryStringCacheKeys:                                                           │
│         Quantity: 0                                                                   │
│     MinTTL: 600                                                                       │
│     DefaultTTL: 86400                                                                 │
│     MaxTTL: 31536000                                                                  │
│   CacheBehaviors:                                                                     │
│     Quantity: 0                                                                       │
│   CustomErrorResponses:                                                               │
│     Quantity: 0                                                                       │
│   Comment: cloudfront.aws.test.grucloud.org.s3.amazonaws.com                          │
│   Logging:                                                                            │
│     Enabled: false                                                                    │
│     IncludeCookies: false                                                             │
│     Bucket:                                                                           │
│     Prefix:                                                                           │
│   PriceClass: PriceClass_100                                                          │
│   Enabled: true                                                                       │
│   ViewerCertificate:                                                                  │
│     CloudFrontDefaultCertificate: false                                               │
│     ACMCertificateArn: arn:aws:acm:us-east-1:840541460064:certificate/40824773-1a98-… │
│     SSLSupportMethod: sni-only                                                        │
│     MinimumProtocolVersion: TLSv1.2_2019                                              │
│     Certificate: arn:aws:acm:us-east-1:840541460064:certificate/40824773-1a98-4f70-a… │
│     CertificateSource: acm                                                            │
│   Restrictions:                                                                       │
│     GeoRestriction:                                                                   │
│       RestrictionType: none                                                           │
│       Quantity: 0                                                                     │
│   WebACLId:                                                                           │
│   HttpVersion: http2                                                                  │
│   IsIPV6Enabled: true                                                                 │
│   Tags:                                                                               │
│     - Key: gc-created-by-provider                                                     │
│       Value: aws                                                                      │
│     - Key: gc-managed-by                                                              │
│       Value: grucloud                                                                 │
│     - Key: gc-project-name                                                            │
│       Value: @grucloud/example-aws-website-https                                      │
│     - Key: gc-stage                                                                   │
│       Value: dev                                                                      │
│     - Key: Name                                                                       │
│       Value: S3-cloudfront.aws.test.grucloud.org                                      │
│   Id: ENSP11JQNT4WY                                                                   │
│   ARN: arn:aws:cloudfront::840541460064:distribution/ENSP11JQNT4WY                    │
│   Status: Deployed                                                                    │
│   LastModifiedTime: 2022-08-05T11:28:58.586Z                                          │
│   DomainName: d2nnsefnqnrio6.cloudfront.net                                           │
│   AliasICPRecordals:                                                                  │
│     - CNAME: cloudfront.aws.test.grucloud.org                                         │
│       ICPRecordalStatus: APPROVED                                                     │
│                                                                                       │
└───────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                  │
├──────────────────────────┬───────────────────────────────────────────────────────────┤
│ CloudFront::Distribution │ S3-cloudfront.aws.test.grucloud.org                       │
└──────────────────────────┴───────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t CloudFront::Distribution" executed in 5s, 102 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
