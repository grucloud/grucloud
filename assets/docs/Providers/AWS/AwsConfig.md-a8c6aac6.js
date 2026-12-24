// docs/Providers/AWS/AwsConfig.md
var frontmatter = {
	"id": "AwsConfig",
	"title": "Configuration"
};
var toc = { "children": [{
	"value": "Config file",
	"id": "config-file",
	"level": 2,
	"children": []
}, {
	"value": "Environment file",
	"id": "environment-file",
	"level": 2,
	"children": []
}] };
var breadcrumbs = [
	{
		"name": "Providers",
		"href": "docs/Providers/Providers"
	},
	{
		"name": "AWS",
		"href": "docs/Providers/AWS/index"
	},
	{
		"name": "Configuration",
		"href": "docs/Providers/AWS/AwsConfig"
	}
];
var paginationNav = { "previous": {
	"name": "Getting Started",
	"href": "docs/Providers/AWS/AwsGettingStarted"
} };
var contentHtml = `<h1 id="configuration">Configuration</h1>
<p>By default, credentials and config are obtained through files managed by the AWS CLI. These credentials and config can be overidden.</p>
<h2 id="config-file">Config file</h2>
<p>Edit <strong>config.js</strong> and set region and zone, and eventually the profile and the partition for US gov cloud:</p>
<pre><code class="language-js hljs" data-code="module.exports = () => ({
  region: &quot;eu-west-2&quot;,
  credentials: { profile: &quot;default&quot; },
  //partition: &quot;aws-us-gov&quot;
});
" style="position: relative;"><span class="hljs-variable language_">module</span>.<span class="hljs-property">exports</span> = <span class="hljs-function">() =&gt;</span> ({
  <span class="hljs-attr">region</span>: <span class="hljs-string">"eu-west-2"</span>,
  <span class="hljs-attr">credentials</span>: { <span class="hljs-attr">profile</span>: <span class="hljs-string">"default"</span> },
  <span class="hljs-comment">//partition: "aws-us-gov"</span>
});
</code></pre>
<h2 id="environment-file">Environment file</h2>
<p>The AWS access and secret can also be set through environment variable.
Create <strong>default.env</strong> and set the correct values.</p>
<pre><code class="language-sh hljs" data-code="AWSAccessKeyId=
AWSSecretKey=
" style="position: relative;">AWSAccessKeyId=
AWSSecretKey=
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
