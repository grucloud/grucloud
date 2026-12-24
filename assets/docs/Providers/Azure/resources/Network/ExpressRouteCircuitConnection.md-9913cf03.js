// docs/Providers/Azure/resources/Network/ExpressRouteCircuitConnection.md
var frontmatter = {
	"id": "ExpressRouteCircuitConnection",
	"title": "ExpressRouteCircuitConnection"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "ExpressRouteCircuitConnectionCreate",
			"id": "express-route-circuit-connection-create",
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
var contentHtml = `<h1 id="express-route-circuit-connection">ExpressRouteCircuitConnection</h1>
<p>Provides a <strong>ExpressRouteCircuitConnection</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="express-route-circuit-connection-create">ExpressRouteCircuitConnectionCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ExpressRouteCircuitConnection&quot;,
    group: &quot;Network&quot;,
    name: &quot;myExpressRouteCircuitConnection&quot;,
    properties: () => ({
      properties: {
        expressRouteCircuitPeering: {
          id: &quot;/subscriptions/subid1/resourceGroups/dedharcktinit/providers/Microsoft.Network/expressRouteCircuits/dedharcktlocal/peerings/AzurePrivatePeering&quot;,
        },
        peerExpressRouteCircuitPeering: {
          id: &quot;/subscriptions/subid2/resourceGroups/dedharcktpeer/providers/Microsoft.Network/expressRouteCircuits/dedharcktremote/peerings/AzurePrivatePeering&quot;,
        },
        authorizationKey: &quot;946a1918-b7a2-4917-b43c-8c4cdaee006a&quot;,
        addressPrefix: &quot;10.0.0.0/29&quot;,
        ipv6CircuitConnectionConfig: { addressPrefix: &quot;aa:bb::/125&quot; },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      expressRouteCircuitPeering: &quot;myExpressRouteCircuitPeering&quot;,
      circuit: &quot;myExpressRouteCircuit&quot;,
      peering: &quot;myExpressRouteCircuitPeering&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ExpressRouteCircuitConnection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myExpressRouteCircuitConnection"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">expressRouteCircuitPeering</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid1/resourceGroups/dedharcktinit/providers/Microsoft.Network/expressRouteCircuits/dedharcktlocal/peerings/AzurePrivatePeering"</span>,
        },
        <span class="hljs-attr">peerExpressRouteCircuitPeering</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid2/resourceGroups/dedharcktpeer/providers/Microsoft.Network/expressRouteCircuits/dedharcktremote/peerings/AzurePrivatePeering"</span>,
        },
        <span class="hljs-attr">authorizationKey</span>: <span class="hljs-string">"946a1918-b7a2-4917-b43c-8c4cdaee006a"</span>,
        <span class="hljs-attr">addressPrefix</span>: <span class="hljs-string">"10.0.0.0/29"</span>,
        <span class="hljs-attr">ipv6CircuitConnectionConfig</span>: { <span class="hljs-attr">addressPrefix</span>: <span class="hljs-string">"aa:bb::/125"</span> },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">expressRouteCircuitPeering</span>: <span class="hljs-string">"myExpressRouteCircuitPeering"</span>,
      <span class="hljs-attr">circuit</span>: <span class="hljs-string">"myExpressRouteCircuit"</span>,
      <span class="hljs-attr">peering</span>: <span class="hljs-string">"myExpressRouteCircuitPeering"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/ExpressRouteCircuitPeering.md">ExpressRouteCircuitPeering</a></li>
<li><a href="../Network/ExpressRouteCircuit.md">ExpressRouteCircuit</a></li>
<li><a href="../Network/ExpressRouteCircuitPeering.md">ExpressRouteCircuitPeering</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the express route circuit connection.',
      properties: {
        expressRouteCircuitPeering: {
          description: 'Reference to Express Route Circuit Private Peering Resource of the circuit initiating connection.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        peerExpressRouteCircuitPeering: {
          description: 'Reference to Express Route Circuit Private Peering Resource of the peered circuit.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        addressPrefix: {
          type: 'string',
          description: '/29 IP address space to carve out Customer addresses for tunnels.'
        },
        authorizationKey: { type: 'string', description: 'The authorization key.' },
        ipv6CircuitConnectionConfig: {
          description: 'IPv6 Address PrefixProperties of the express route circuit connection.',
          properties: {
            addressPrefix: {
              type: 'string',
              description: '/125 IP address space to carve out customer addresses for global reach.'
            },
            circuitConnectionStatus: {
              readOnly: true,
              description: 'Express Route Circuit connection state.',
              type: 'string',
              enum: [ 'Connected', 'Connecting', 'Disconnected' ],
              'x-ms-enum': { name: 'CircuitConnectionStatus', modelAsString: true }
            }
          }
        },
        circuitConnectionStatus: {
          description: 'Express Route Circuit connection state.',
          type: 'string',
          readOnly: true,
          enum: [ 'Connected', 'Connecting', 'Disconnected' ],
          'x-ms-enum': { name: 'CircuitConnectionStatus', modelAsString: true }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the express route circuit connection resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    name: {
      type: 'string',
      description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    type: {
      readOnly: true,
      type: 'string',
      description: 'Type of the resource.'
    }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Express Route Circuit Connection in an ExpressRouteCircuitPeering resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the express route circuit connection.',
      properties: {
        expressRouteCircuitPeering: {
          description: 'Reference to Express Route Circuit Private Peering Resource of the circuit initiating connection.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        peerExpressRouteCircuitPeering: {
          description: 'Reference to Express Route Circuit Private Peering Resource of the peered circuit.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        addressPrefix: {
          type: 'string',
          description: '/29 IP address space to carve out Customer addresses for tunnels.'
        },
        authorizationKey: { type: 'string', description: 'The authorization key.' },
        ipv6CircuitConnectionConfig: {
          description: 'IPv6 Address PrefixProperties of the express route circuit connection.',
          properties: {
            addressPrefix: {
              type: 'string',
              description: '/125 IP address space to carve out customer addresses for global reach.'
            },
            circuitConnectionStatus: {
              readOnly: true,
              description: 'Express Route Circuit connection state.',
              type: 'string',
              enum: [ 'Connected', 'Connecting', 'Disconnected' ],
              'x-ms-enum': { name: 'CircuitConnectionStatus', modelAsString: true }
            }
          }
        },
        circuitConnectionStatus: {
          description: 'Express Route Circuit connection state.',
          type: 'string',
          readOnly: true,
          enum: [ 'Connected', 'Connecting', 'Disconnected' ],
          'x-ms-enum': { name: 'CircuitConnectionStatus', modelAsString: true }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the express route circuit connection resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    name: {
      type: 'string',
      description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    type: {
      readOnly: true,
      type: 'string',
      description: 'Type of the resource.'
    }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Express Route Circuit Connection in an ExpressRouteCircuitPeering resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/expressRouteCircuit.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
