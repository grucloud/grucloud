// docs/Providers/AWS/AwsRequirements.md
var frontmatter = {
	"id": "AwsRequirements",
	"title": "Requirements"
};
var toc = { "children": [
	{
		"value": "AWS account",
		"id": "aws-account",
		"level": 2,
		"children": []
	},
	{
		"value": "AWS CLI",
		"id": "aws-cli",
		"level": 2,
		"children": []
	},
	{
		"value": "Access Key",
		"id": "access-key",
		"level": 2,
		"children": []
	},
	{
		"value": "Configure AWS CLI",
		"id": "configure-aws-cli",
		"level": 2,
		"children": []
	},
	{
		"value": "Key Pair",
		"id": "key-pair",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="requirements">Requirements</h1>
<p>Ensure that you have the AWS necessary tools, accounts, keys, etc...</p>
<h2 id="aws-account">AWS account</h2>
<p>Ensure access to the <a href="https://console.aws.amazon.com">amazon cloud console</a> and create an account if necessary.</p>
<h2 id="aws-cli">AWS CLI</h2>
<p>Ensure the <em>AWS CLI</em> is installed and configured:</p>
<pre><code class="language-sh hljs" data-code="aws --version
" style="position: relative;">aws --version
</code></pre>
<p>If not, visit <a href="https://docs.aws.amazon.com/cli/latest/userguide/install-cliv2-mac.html">https://docs.aws.amazon.com/cli/latest/userguide/install-cliv2-mac.html</a></p>
<h2 id="access-key">Access Key</h2>
<p>Visit the <a href="https://console.aws.amazon.com/iam/home#/security_credentials">security credentials</a></p>
<ul>
<li>Click on <strong>Access key (access key ID and secret access key).</strong></li>
<li>Click on the button <strong>Create New Access Key</strong>.</li>
</ul>
<p>Write down the <strong>AWSAccessKeyId</strong> and <strong>AWSSecretKey</strong></p>
<h2 id="configure-aws-cli">Configure AWS CLI</h2>
<p>Configure the account, region and zone:</p>
<pre><code data-code="aws configure
" class="hljs" style="position: relative;">aws configure
</code></pre>
<h2 id="key-pair">Key Pair</h2>
<p>Let's create an ssh key pair to access the server.</p>
<p>Some key pairs may already have been created, here is how to list all existing key pairs:</p>
<pre><code class="language-bash hljs" data-code="aws ec2 describe-key-pairs
" style="position: relative;">aws ec2 describe-key-pairs
</code></pre>
<p>If you need to create a new key pair, go to the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">AWS documentation for ec2 key pair</a></p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
