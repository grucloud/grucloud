// docs/Providers/AWS/resources/S3/Object.md
var frontmatter = {
	"id": "Object",
	"title": "Object"
};
var toc = { "children": [
	{
		"value": "Bucket Attributes",
		"id": "bucket-attributes",
		"level": 2,
		"children": [{
			"value": "Basic",
			"id": "basic",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Example Code",
		"id": "example-code",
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="object">Object</h1>
<p>Manages a <a href="https://docs.aws.amazon.com/s3/index.html">S3 Object</a></p>
<h2 id="bucket-attributes">Bucket Attributes</h2>
<h3 id="basic">Basic</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,
    properties: ({}) => ({
      Name: &quot;grucloud-simple-bucket&quot;,
    }),
  },
  {
    type: &quot;Object&quot;,
    group: &quot;S3&quot;,
    name: &quot;grucloud-simple-file-test&quot;,
    properties: ({}) => ({
      ACL: &quot;public-read&quot;,
      ContentType: &quot;text/plain&quot;,
      ServerSideEncryption: &quot;AES256&quot;,
      Tags: [
        {
          Key: &quot;Key1&quot;,
          Value: &quot;Value1&quot;,
        },
        {
          Key: &quot;Key2&quot;,
          Value: &quot;Value2&quot;,
        },
      ],
      source: &quot;examples/aws/s3/fixtures/testFile.txt&quot;,
    }),
    dependencies: () => ({
      bucket: &quot;grucloud-simple-bucket&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"grucloud-simple-bucket"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Object"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"grucloud-simple-file-test"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">ACL</span>: <span class="hljs-string">"public-read"</span>,
      <span class="hljs-title class_">ContentType</span>: <span class="hljs-string">"text/plain"</span>,
      <span class="hljs-title class_">ServerSideEncryption</span>: <span class="hljs-string">"AES256"</span>,
      <span class="hljs-title class_">Tags</span>: [
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"Key1"</span>,
          <span class="hljs-title class_">Value</span>: <span class="hljs-string">"Value1"</span>,
        },
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"Key2"</span>,
          <span class="hljs-title class_">Value</span>: <span class="hljs-string">"Value2"</span>,
        },
      ],
      <span class="hljs-attr">source</span>: <span class="hljs-string">"examples/aws/s3/fixtures/testFile.txt"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">bucket</span>: <span class="hljs-string">"grucloud-simple-bucket"</span>,
    }),
  },
];
</code></pre>
<h2 id="example-code">Example Code</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/S3/s3">simple example</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/interfaces/putobjectcommandinput.html">properties list</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc list -t S3::Object
" style="position: relative;">gc list -t S3::Object
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────┐
│ 1 S3::Object from aws                                        │
├──────────────────────────────────────────────────────────────┤
│ name: grucloud-simple-file-test                              │
│ managedByUs: Yes                                             │
│ live:                                                        │
│   Bucket: grucloud-simple-bucket                             │
│   Key: grucloud-simple-file-test                             │
│   AcceptRanges: bytes                                        │
│   LastModified: 2022-02-20T05:06:50.000Z                     │
│   ContentLength: 514                                         │
│   ETag: &quot;68f33a6776c922dea487af22664ce7cf&quot;                   │
│   ContentType: text/plain                                    │
│   ServerSideEncryption: AES256                               │
│   Metadata:                                                  │
│     md5hash: aPM6Z3bJIt6kh68iZkznzw==                        │
│   signedUrl: https://grucloud-simple-bucket.s3.amazonaws.co… │
│   Tags:                                                      │
│     - Key: gc-created-by-provider                            │
│       Value: aws                                             │
│     - Key: gc-managed-by                                     │
│       Value: grucloud                                        │
│     - Key: gc-namespace                                      │
│       Value: My namespace                                    │
│     - Key: gc-project-name                                   │
│       Value: @grucloud/example-aws-s3-simple                 │
│     - Key: gc-stage                                          │
│       Value: dev                                             │
│     - Key: Key1                                              │
│       Value: Value1                                          │
│     - Key: Key2                                              │
│       Value: Value2                                          │
│   ACL:                                                       │
│     Grants:                                                  │
│       - Grantee:                                             │
│           DisplayName: frederic.heem                         │
│           ID: b157b67b4c277b4513d6733cca65598e1394dbe399994… │
│           Type: CanonicalUser                                │
│         Permission: FULL_CONTROL                             │
│       - Grantee:                                             │
│           Type: Group                                        │
│           URI: http://acs.amazonaws.com/groups/global/AllUs… │
│         Permission: READ                                     │
│     Owner:                                                   │
│       DisplayName: frederic.heem                             │
│       ID: b157b67b4c277b4513d6733cca65598e1394dbe399994ea18… │
│                                                              │
└──────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────┐
│ aws                                                         │
├────────────┬────────────────────────────────────────────────┤
│ S3::Object │ grucloud-simple-file-test                      │
└────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t S3::Object&quot; executed in 5s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────┐
│ 1 S3::Object from aws                                        │
├──────────────────────────────────────────────────────────────┤
│ name: grucloud-simple-file-test                              │
│ managedByUs: Yes                                             │
│ live:                                                        │
│   Bucket: grucloud-simple-bucket                             │
│   Key: grucloud-simple-file-test                             │
│   AcceptRanges: bytes                                        │
│   LastModified: 2022-02-20T05:06:50.000Z                     │
│   ContentLength: 514                                         │
│   ETag: "68f33a6776c922dea487af22664ce7cf"                   │
│   ContentType: text/plain                                    │
│   ServerSideEncryption: AES256                               │
│   Metadata:                                                  │
│     md5hash: aPM6Z3bJIt6kh68iZkznzw==                        │
│   signedUrl: https://grucloud-simple-bucket.s3.amazonaws.co… │
│   Tags:                                                      │
│     - Key: gc-created-by-provider                            │
│       Value: aws                                             │
│     - Key: gc-managed-by                                     │
│       Value: grucloud                                        │
│     - Key: gc-namespace                                      │
│       Value: My namespace                                    │
│     - Key: gc-project-name                                   │
│       Value: @grucloud/example-aws-s3-simple                 │
│     - Key: gc-stage                                          │
│       Value: dev                                             │
│     - Key: Key1                                              │
│       Value: Value1                                          │
│     - Key: Key2                                              │
│       Value: Value2                                          │
│   ACL:                                                       │
│     Grants:                                                  │
│       - Grantee:                                             │
│           DisplayName: frederic.heem                         │
│           ID: b157b67b4c277b4513d6733cca65598e1394dbe399994… │
│           Type: CanonicalUser                                │
│         Permission: FULL_CONTROL                             │
│       - Grantee:                                             │
│           Type: Group                                        │
│           URI: http://acs.amazonaws.com/groups/global/AllUs… │
│         Permission: READ                                     │
│     Owner:                                                   │
│       DisplayName: frederic.heem                             │
│       ID: b157b67b4c277b4513d6733cca65598e1394dbe399994ea18… │
│                                                              │
└──────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────┐
│ aws                                                         │
├────────────┬────────────────────────────────────────────────┤
│ S3::Object │ grucloud-simple-file-test                      │
└────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t S3::Object" executed in 5s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
