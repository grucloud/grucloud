// docs/Providers/AWS/resources/EC2/KeyPair.md
var frontmatter = { "title": "KeyPair" };
var toc = { "children": [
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
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="key-pair">KeyPair</h1>
<p>Provide a reference to an SSH key pair, used to connect to EC2 instances.</p>
<p>See the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">AWS documentation for ec2 key pair</a> to create a new one.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  { type: &quot;KeyPair&quot;, group: &quot;EC2&quot;, name: &quot;kp-ecs&quot; },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  { <span class="hljs-attr">type</span>: <span class="hljs-string">"KeyPair"</span>, <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"kp-ecs"</span> },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/keyPair">simple example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createkeypaircommandinput.html">CreateKeyPairCommandInput</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./Instance.md">EC2</a></li>
</ul>
<h3 id="list">List</h3>
<p>List the available key pairs:</p>
<pre><code class="language-bash hljs" data-code="gc list -t KeyPair
" style="position: relative;">gc list -t KeyPair
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────┐
│ 1 EC2::KeyPair from aws                                       │
├───────────────────────────────────────────────────────────────┤
│ name: kp                                                      │
│ managedByUs: Yes                                              │
│ live:                                                         │
│   KeyPairId: key-0e6bc70ddde611e0c                            │
│   KeyFingerprint: a7:08:53:0d:22:e2:90:5b:43:c3:62:9b:c5:23:… │
│   KeyName: kp                                                 │
│   KeyType: rsa                                                │
│   Tags:                                                       │
│     - Key: gc-created-by-provider                             │
│       Value: aws                                              │
│     - Key: gc-managed-by                                      │
│       Value: grucloud                                         │
│     - Key: gc-project-name                                    │
│       Value: @grucloud/example-aws-ec2-keypair                │
│     - Key: gc-stage                                           │
│       Value: dev                                              │
│     - Key: Name                                               │
│       Value: kp                                               │
│                                                               │
└───────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────┐
│ aws                                                          │
├──────────────┬───────────────────────────────────────────────┤
│ EC2::KeyPair │ kp                                            │
└──────────────┴───────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t KeyPair&quot; executed in 2s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────┐
│ 1 EC2::KeyPair from aws                                       │
├───────────────────────────────────────────────────────────────┤
│ name: kp                                                      │
│ managedByUs: Yes                                              │
│ live:                                                         │
│   KeyPairId: key-0e6bc70ddde611e0c                            │
│   KeyFingerprint: a7:08:53:0d:22:e2:90:5b:43:c3:62:9b:c5:23:… │
│   KeyName: kp                                                 │
│   KeyType: rsa                                                │
│   Tags:                                                       │
│     - Key: gc-created-by-provider                             │
│       Value: aws                                              │
│     - Key: gc-managed-by                                      │
│       Value: grucloud                                         │
│     - Key: gc-project-name                                    │
│       Value: @grucloud/example-aws-ec2-keypair                │
│     - Key: gc-stage                                           │
│       Value: dev                                              │
│     - Key: Name                                               │
│       Value: kp                                               │
│                                                               │
└───────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────┐
│ aws                                                          │
├──────────────┬───────────────────────────────────────────────┤
│ EC2::KeyPair │ kp                                            │
└──────────────┴───────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t KeyPair" executed in 2s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
