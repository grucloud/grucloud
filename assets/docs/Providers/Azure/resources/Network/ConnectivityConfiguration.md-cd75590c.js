// docs/Providers/Azure/resources/Network/ConnectivityConfiguration.md
var frontmatter = {
	"id": "ConnectivityConfiguration",
	"title": "ConnectivityConfiguration"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "ConnectivityConfigurationsPut",
			"id": "connectivity-configurations-put",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Dependencies",
		"id": "dependencies",
		"level": 2,
		"children": []
	},
	{
		"value": "Swagger Schema",
		"id": "swagger-schema",
		"level": 2,
		"children": []
	},
	{
		"value": "Misc",
		"id": "misc",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="connectivity-configuration">ConnectivityConfiguration</h1>
<p>Provides a <strong>ConnectivityConfiguration</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="connectivity-configurations-put">ConnectivityConfigurationsPut</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ConnectivityConfiguration&quot;,
    group: &quot;Network&quot;,
    name: &quot;myConnectivityConfiguration&quot;,
    properties: () => ({
      properties: {
        description: &quot;Sample Configuration&quot;,
        connectivityTopology: &quot;HubAndSpoke&quot;,
        hubs: [
          {
            resourceId:
              &quot;subscriptions/subscriptionA/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/myTestConnectivityConfig&quot;,
            resourceType: &quot;Microsoft.Network/virtualNetworks&quot;,
          },
        ],
        deleteExistingPeering: &quot;True&quot;,
        isGlobal: &quot;True&quot;,
        appliesToGroups: [
          {
            networkGroupId:
              &quot;subscriptions/subscriptionA/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkManagers/testNetworkManager/networkGroups/group1&quot;,
            useHubGateway: &quot;True&quot;,
            groupConnectivity: &quot;None&quot;,
            isGlobal: &quot;False&quot;,
          },
        ],
      },
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ConnectivityConfiguration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myConnectivityConfiguration"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">description</span>: <span class="hljs-string">"Sample Configuration"</span>,
        <span class="hljs-attr">connectivityTopology</span>: <span class="hljs-string">"HubAndSpoke"</span>,
        <span class="hljs-attr">hubs</span>: [
          {
            <span class="hljs-attr">resourceId</span>:
              <span class="hljs-string">"subscriptions/subscriptionA/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/myTestConnectivityConfig"</span>,
            <span class="hljs-attr">resourceType</span>: <span class="hljs-string">"Microsoft.Network/virtualNetworks"</span>,
          },
        ],
        <span class="hljs-attr">deleteExistingPeering</span>: <span class="hljs-string">"True"</span>,
        <span class="hljs-attr">isGlobal</span>: <span class="hljs-string">"True"</span>,
        <span class="hljs-attr">appliesToGroups</span>: [
          {
            <span class="hljs-attr">networkGroupId</span>:
              <span class="hljs-string">"subscriptions/subscriptionA/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkManagers/testNetworkManager/networkGroups/group1"</span>,
            <span class="hljs-attr">useHubGateway</span>: <span class="hljs-string">"True"</span>,
            <span class="hljs-attr">groupConnectivity</span>: <span class="hljs-string">"None"</span>,
            <span class="hljs-attr">isGlobal</span>: <span class="hljs-string">"False"</span>,
          },
        ],
      },
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{ '\$ref': '#/definitions/ConnectivityConfiguration' }
" style="position: relative;">{ <span class="hljs-string">'\$ref'</span>: <span class="hljs-string">'#/definitions/ConnectivityConfiguration'</span> }
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/networkManagerConnectivityConfiguration.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
