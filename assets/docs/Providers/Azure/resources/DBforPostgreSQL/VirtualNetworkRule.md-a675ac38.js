// docs/Providers/Azure/resources/DBforPostgreSQL/VirtualNetworkRule.md
var frontmatter = {
	"id": "VirtualNetworkRule",
	"title": "VirtualNetworkRule"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or update a virtual network rule",
			"id": "create-or-update-a-virtual-network-rule",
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
var contentHtml = `<h1 id="virtual-network-rule">VirtualNetworkRule</h1>
<p>Provides a <strong>VirtualNetworkRule</strong> from the <strong>DBforPostgreSQL</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-a-virtual-network-rule">Create or update a virtual network rule</h3>
<pre><code class="language-js hljs" data-code="provider.DBforPostgreSQL.makeVirtualNetworkRule({
  name: &quot;myVirtualNetworkRule&quot;,
  properties: () => ({
    properties: {
      ignoreMissingVnetServiceEndpoint: false,
      virtualNetworkSubnetId:
        &quot;/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/TestGroup/providers/Microsoft.Network/virtualNetworks/testvnet/subnets/testsubnet&quot;,
    },
  }),
  dependencies: ({ resources }) => ({
    resourceGroup: resources.Resources.ResourceGroup[&quot;myResourceGroup&quot;],
    subnet: resources.Network.Subnet[&quot;mySubnet&quot;],
    server: resources.DBforPostgreSQL.Server[&quot;myServer&quot;],
  }),
});

" style="position: relative;">provider.<span class="hljs-property">DBforPostgreSQL</span>.<span class="hljs-title function_">makeVirtualNetworkRule</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualNetworkRule"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">ignoreMissingVnetServiceEndpoint</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-attr">virtualNetworkSubnetId</span>:
        <span class="hljs-string">"/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/TestGroup/providers/Microsoft.Network/virtualNetworks/testvnet/subnets/testsubnet"</span>,
    },
  }),
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ resources }</span>) =&gt;</span> ({
    <span class="hljs-attr">resourceGroup</span>: resources.<span class="hljs-property">Resources</span>.<span class="hljs-property">ResourceGroup</span>[<span class="hljs-string">"myResourceGroup"</span>],
    <span class="hljs-attr">subnet</span>: resources.<span class="hljs-property">Network</span>.<span class="hljs-property">Subnet</span>[<span class="hljs-string">"mySubnet"</span>],
    <span class="hljs-attr">server</span>: resources.<span class="hljs-property">DBforPostgreSQL</span>.<span class="hljs-property">Server</span>[<span class="hljs-string">"myServer"</span>],
  }),
});

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/Subnet.md">Subnet</a></li>
<li><a href="../DBforPostgreSQL/Server.md">Server</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  description: 'A virtual network rule.',
  type: 'object',
  allOf: [
    {
      title: 'Proxy Resource',
      description: 'The resource model definition for a Azure Resource Manager proxy resource. It will not have tags and a location',
      type: 'object',
      allOf: [
        {
          title: 'Resource',
          description: 'Common fields that are returned in the response for all Azure Resource Manager resources',
          type: 'object',
          properties: {
            id: {
              readOnly: true,
              type: 'string',
              description: 'Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}'
            },
            name: {
              readOnly: true,
              type: 'string',
              description: 'The name of the resource'
            },
            type: {
              readOnly: true,
              type: 'string',
              description: 'The type of the resource. E.g. &quot;Microsoft.Compute/virtualMachines&quot; or &quot;Microsoft.Storage/storageAccounts&quot;'
            }
          },
          'x-ms-azure-resource': true
        }
      ]
    }
  ],
  properties: {
    properties: {
      description: 'Resource properties.',
      'x-ms-client-flatten': true,
      required: [ 'virtualNetworkSubnetId' ],
      type: 'object',
      properties: {
        virtualNetworkSubnetId: {
          description: 'The ARM resource id of the virtual network subnet.',
          type: 'string'
        },
        ignoreMissingVnetServiceEndpoint: {
          description: 'Create firewall rule before the virtual network has vnet service endpoint enabled.',
          type: 'boolean'
        },
        state: {
          description: 'Virtual Network Rule State',
          enum: [
            'Initializing',
            'InProgress',
            'Ready',
            'Deleting',
            'Unknown'
          ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'VirtualNetworkRuleState', modelAsString: true }
        }
      }
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'A virtual network rule.'</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">allOf</span>: [
    {
      <span class="hljs-attr">title</span>: <span class="hljs-string">'Proxy Resource'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource model definition for a Azure Resource Manager proxy resource. It will not have tags and a location'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">allOf</span>: [
        {
          <span class="hljs-attr">title</span>: <span class="hljs-string">'Resource'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Common fields that are returned in the response for all Azure Resource Manager resources'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">id</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}'</span>
            },
            <span class="hljs-attr">name</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the resource'</span>
            },
            <span class="hljs-attr">type</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"'</span>
            }
          },
          <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
        }
      ]
    }
  ],
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Resource properties.'</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'virtualNetworkSubnetId'</span> ],
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">virtualNetworkSubnetId</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The ARM resource id of the virtual network subnet.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
        },
        <span class="hljs-attr">ignoreMissingVnetServiceEndpoint</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Create firewall rule before the virtual network has vnet service endpoint enabled.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
        },
        <span class="hljs-attr">state</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Virtual Network Rule State'</span>,
          <span class="hljs-attr">enum</span>: [
            <span class="hljs-string">'Initializing'</span>,
            <span class="hljs-string">'InProgress'</span>,
            <span class="hljs-string">'Ready'</span>,
            <span class="hljs-string">'Deleting'</span>,
            <span class="hljs-string">'Unknown'</span>
          ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'VirtualNetworkRuleState'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2017-12-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/stable/2017-12-01/postgresql.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
