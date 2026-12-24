// docs/Providers/Azure/AzureRequirements.md
var frontmatter = {
	"id": "AzureRequirements",
	"title": "Requirements"
};
var toc = { "children": [
	{
		"value": "Azure Account and Subscription",
		"id": "azure-account-and-subscription",
		"level": 2,
		"children": []
	},
	{
		"value": "Azure CLI",
		"id": "azure-cli",
		"level": 2,
		"children": []
	},
	{
		"value": "Login",
		"id": "login",
		"level": 2,
		"children": [
			{
				"value": "tenantId",
				"id": "tenant-id",
				"level": 3,
				"children": []
			},
			{
				"value": "subscriptionId",
				"id": "subscription-id",
				"level": 3,
				"children": []
			},
			{
				"value": "appId and password",
				"id": "app-id-and-password",
				"level": 3,
				"children": []
			},
			{
				"value": "Register the Microsoft.Network and Microsoft.Compute namespaces",
				"id": "register-the-microsoft-network-and-microsoft-compute-namespaces",
				"level": 3,
				"children": []
			}
		]
	}
] };
var breadcrumbs = [
	{
		"name": "Providers",
		"href": "docs/Providers/Providers"
	},
	{
		"name": "Azure",
		"href": "docs/Providers/Azure/index"
	},
	{
		"name": "Requirements",
		"href": "docs/Providers/Azure/AzureRequirements"
	}
];
var paginationNav = { "previous": {
	"name": "Getting Started",
	"href": "docs/Providers/Azure/AzureGettingStarted"
} };
var contentHtml = `<h1 id="requirements">Requirements</h1>
<h2 id="azure-account-and-subscription">Azure Account and Subscription</h2>
<p>Visit the <a href="https://portal.azure.com">azure portal</a> and ensure you have an azure account as well as a subscription.</p>
<h2 id="azure-cli">Azure CLI</h2>
<p>Install the Azure Command Line Interface from <a href="https://docs.microsoft.com/en-us/cli/azure/install-azure-cli?view=azure-cli-latest">https://docs.microsoft.com/en-us/cli/azure/install-azure-cli?view=azure-cli-latest</a></p>
<p>At this point, ensure the <strong>az</strong> command is installed:</p>
<pre><code class="language-bash hljs" data-code="az --version
" style="position: relative;">az --version
</code></pre>
<h2 id="login">Login</h2>
<p>Login to your Azure account</p>
<pre><code class="language-bash hljs" data-code="az login
" style="position: relative;">az login
</code></pre>
<h3 id="tenant-id">tenantId</h3>
<pre><code class="language-bash hljs" data-code="az account show
" style="position: relative;">az account show
</code></pre>
<h3 id="subscription-id">subscriptionId</h3>
<p>Get the <strong>subscriptionId</strong> from the following command:</p>
<pre><code class="language-bash hljs" data-code="az account show --query id -otsv
" style="position: relative;">az account show --query id -otsv
</code></pre>
<h3 id="app-id-and-password">appId and password</h3>
<p>Create a service principal name for instance <strong>sp1</strong> to manage new resources:</p>
<pre><code class="language-bash hljs" data-code="az ad sp create-for-rbac -n &quot;sp1&quot;
" style="position: relative;">az ad sp create-for-rbac -n "sp1"
</code></pre>
<p>Save somewhere the <strong>appId</strong> and the <strong>password</strong></p>
<h3 id="register-the-microsoft-network-and-microsoft-compute-namespaces">Register the Microsoft.Network and Microsoft.Compute namespaces</h3>
<pre><code data-code="az provider register --namespace Microsoft.Network
az provider register --namespace Microsoft.Compute

" class="hljs" style="position: relative;">az provider register --namespace Microsoft.Network
az provider register --namespace Microsoft.Compute

</code></pre>
<p>See <a href="https://docs.microsoft.com/en-us/azure/azure-resource-manager/templates/error-register-resource-provider">https://docs.microsoft.com/en-us/azure/azure-resource-manager/templates/error-register-resource-provider</a></p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
