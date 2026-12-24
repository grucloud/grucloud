// docs/Providers/AWS/resources/NetworkManager/VpcAttachment.md
var frontmatter = {
	"id": "VpcAttachment",
	"title": "Vpc Attachment"
};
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
		"value": "Dependencies",
		"id": "dependencies",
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
var contentHtml = `<h1 id="vpc-attachment">Vpc Attachment</h1>
<p>Provides a <a href="https://us-west-2.console.aws.amazon.com/networkmanager/home#/networks">Network Manager Vpc Attachment</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/NetworkManager/cloud-wan">cloud-wan</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-networkmanager/classes/createvpcattachmentcommand.html">CreateVpcAttachmentCommand</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./GlobalNetwork.md">NetworkManager Global Network</a></li>
<li><a href="../EC2/Subnet.md">EC2 Subnet</a></li>
<li><a href="../EC2/Vpc.md">EC2 Vpc</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t NetworkManager::VpcAttachment
" style="position: relative;">gc l -t NetworkManager::VpcAttachment
</code></pre>
<pre><code class="language-txt hljs" data-code="" style="position: relative;"></code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
