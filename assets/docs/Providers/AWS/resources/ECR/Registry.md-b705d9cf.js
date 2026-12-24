// docs/Providers/AWS/resources/ECR/Registry.md
var frontmatter = {
	"id": "Registry",
	"title": "Registry"
};
var toc = { "children": [{
	"value": "Sample Code",
	"id": "sample-code",
	"level": 2,
	"children": [
		{
			"value": "Full Examples",
			"id": "full-examples",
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
			"value": "List",
			"id": "list",
			"level": 3,
			"children": []
		}
	]
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="registry">Registry</h1>
<p>Manages a <a href="https://console.aws.amazon.com/ecr/home">Docker Registry</a></p>
<h2 id="sample-code">Sample Code</h2>
<p>The following code describes a repository with a policy and a replication configuration:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Registry&quot;,
    group: &quot;ECR&quot;,
    name: &quot;default&quot;,
    properties: ({ config }) => ({
      policyText: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Sid: &quot;stis-1&quot;,
            Effect: &quot;Allow&quot;,
            Principal: {
              AWS: \`arn:aws:iam::\${config.accountId()}:root\`,
            },
            Action: [&quot;ecr:CreateRepository&quot;, &quot;ecr:ReplicateImage&quot;],
            Resource: \`arn:aws:ecr:\${
              config.region
            }:\${config.accountId()}:repository/*\`,
          },
        ],
      },
      replicationConfiguration: {
        rules: [
          {
            destinations: [
              {
                region: &quot;us-east-2&quot;,
                registryId: config.accountId(),
              },
            ],
          },
        ],
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Registry"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ECR"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"default"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-attr">policyText</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Sid</span>: <span class="hljs-string">"stis-1"</span>,
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-title class_">Principal</span>: {
              <span class="hljs-attr">AWS</span>: <span class="hljs-string">\`arn:aws:iam::<span class="hljs-subst">\${config.accountId()}</span>:root\`</span>,
            },
            <span class="hljs-title class_">Action</span>: [<span class="hljs-string">"ecr:CreateRepository"</span>, <span class="hljs-string">"ecr:ReplicateImage"</span>],
            <span class="hljs-title class_">Resource</span>: <span class="hljs-string">\`arn:aws:ecr:<span class="hljs-subst">\${
              config.region
            }</span>:<span class="hljs-subst">\${config.accountId()}</span>:repository/*\`</span>,
          },
        ],
      },
      <span class="hljs-attr">replicationConfiguration</span>: {
        <span class="hljs-attr">rules</span>: [
          {
            <span class="hljs-attr">destinations</span>: [
              {
                <span class="hljs-attr">region</span>: <span class="hljs-string">"us-east-2"</span>,
                <span class="hljs-attr">registryId</span>: config.<span class="hljs-title function_">accountId</span>(),
              },
            ],
          },
        ],
      },
    }),
  },
];
</code></pre>
<h3 id="full-examples">Full Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ECR/repository">Registry and Repository</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ecr/interfaces/putregistrypolicycommandinput.html">PutRegistryPolicyCommandInput properties</a></li>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ecr/interfaces/putreplicationconfigurationcommandinput.html">PutReplicationConfigurationCommandInput properties</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t ECR::Registry
" style="position: relative;">gc l -t ECR::Registry
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 ECR::Registry from aws                                                  │
├───────────────────────────────────────────────────────────────────────────┤
│ name: default                                                             │
│ managedByUs: NO                                                           │
│ live:                                                                     │
│   registryId: 840541460064                                                │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├───────────────┬──────────────────────────────────────────────────────────┤
│ ECR::Registry │ default                                                  │
└───────────────┴──────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ECR::Registry&quot; executed in 4s, 100 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 ECR::Registry from aws                                                  │
├───────────────────────────────────────────────────────────────────────────┤
│ name: default                                                             │
│ managedByUs: NO                                                           │
│ live:                                                                     │
│   registryId: 840541460064                                                │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├───────────────┬──────────────────────────────────────────────────────────┤
│ ECR::Registry │ default                                                  │
└───────────────┴──────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ECR::Registry" executed in 4s, 100 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
