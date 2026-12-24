// docs/Providers/Azure/resources/Network/VirtualNetworkGatewayNatRule.md
var frontmatter = {
	"id": "VirtualNetworkGatewayNatRule",
	"title": "VirtualNetworkGatewayNatRule"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "VirtualNetworkGatewayNatRulePut",
			"id": "virtual-network-gateway-nat-rule-put",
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
var contentHtml = `<h1 id="virtual-network-gateway-nat-rule">VirtualNetworkGatewayNatRule</h1>
<p>Provides a <strong>VirtualNetworkGatewayNatRule</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="virtual-network-gateway-nat-rule-put">VirtualNetworkGatewayNatRulePut</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualNetworkGatewayNatRule&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualNetworkGatewayNatRule&quot;,
    properties: () => ({
      properties: {
        type: &quot;Static&quot;,
        mode: &quot;EgressSnat&quot;,
        ipConfigurationId:
          &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworkGateways/gateway1/ipConfigurations/default&quot;,
        internalMappings: [
          { addressSpace: &quot;10.4.0.0/24&quot;, portRange: &quot;200-300&quot; },
        ],
        externalMappings: [
          { addressSpace: &quot;192.168.21.0/24&quot;, portRange: &quot;300-400&quot; },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualHubIpConfiguration: &quot;myVirtualHubIpConfiguration&quot;,
      virtualNetworkGateway: &quot;myVirtualNetworkGateway&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualNetworkGatewayNatRule"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualNetworkGatewayNatRule"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">"Static"</span>,
        <span class="hljs-attr">mode</span>: <span class="hljs-string">"EgressSnat"</span>,
        <span class="hljs-attr">ipConfigurationId</span>:
          <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworkGateways/gateway1/ipConfigurations/default"</span>,
        <span class="hljs-attr">internalMappings</span>: [
          { <span class="hljs-attr">addressSpace</span>: <span class="hljs-string">"10.4.0.0/24"</span>, <span class="hljs-attr">portRange</span>: <span class="hljs-string">"200-300"</span> },
        ],
        <span class="hljs-attr">externalMappings</span>: [
          { <span class="hljs-attr">addressSpace</span>: <span class="hljs-string">"192.168.21.0/24"</span>, <span class="hljs-attr">portRange</span>: <span class="hljs-string">"300-400"</span> },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualHubIpConfiguration</span>: <span class="hljs-string">"myVirtualHubIpConfiguration"</span>,
      <span class="hljs-attr">virtualNetworkGateway</span>: <span class="hljs-string">"myVirtualNetworkGateway"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/VirtualHubIpConfiguration.md">VirtualHubIpConfiguration</a></li>
<li><a href="../Network/VirtualNetworkGateway.md">VirtualNetworkGateway</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the Virtual Network Gateway NAT rule.',
      properties: {
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the NAT Rule resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        type: {
          type: 'string',
          description: 'The type of NAT rule for VPN NAT.',
          enum: [ 'Static', 'Dynamic' ],
          'x-ms-enum': { name: 'VpnNatRuleType', modelAsString: true }
        },
        mode: {
          type: 'string',
          description: 'The Source NAT direction of a VPN NAT.',
          enum: [ 'EgressSnat', 'IngressSnat' ],
          'x-ms-enum': { name: 'VpnNatRuleMode', modelAsString: true }
        },
        internalMappings: {
          type: 'array',
          items: {
            properties: {
              addressSpace: {
                type: 'string',
                description: 'Address space for Vpn NatRule mapping.'
              },
              portRange: {
                type: 'string',
                description: 'Port range for Vpn NatRule mapping.'
              }
            },
            description: 'Vpn NatRule mapping.'
          },
          description: 'The private IP address internal mapping for NAT.'
        },
        externalMappings: {
          type: 'array',
          items: {
            properties: {
              addressSpace: {
                type: 'string',
                description: 'Address space for Vpn NatRule mapping.'
              },
              portRange: {
                type: 'string',
                description: 'Port range for Vpn NatRule mapping.'
              }
            },
            description: 'Vpn NatRule mapping.'
          },
          description: 'The private IP address external mapping for NAT.'
        },
        ipConfigurationId: {
          type: 'string',
          description: 'The IP Configuration ID this NAT rule applies to.'
        }
      }
    },
    name: {
      type: 'string',
      description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    type: { readOnly: true, type: 'string', description: 'Resource type.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'VirtualNetworkGatewayNatRule Resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the Virtual Network Gateway NAT rule.',
      properties: {
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the NAT Rule resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        type: {
          type: 'string',
          description: 'The type of NAT rule for VPN NAT.',
          enum: [ 'Static', 'Dynamic' ],
          'x-ms-enum': { name: 'VpnNatRuleType', modelAsString: true }
        },
        mode: {
          type: 'string',
          description: 'The Source NAT direction of a VPN NAT.',
          enum: [ 'EgressSnat', 'IngressSnat' ],
          'x-ms-enum': { name: 'VpnNatRuleMode', modelAsString: true }
        },
        internalMappings: {
          type: 'array',
          items: {
            properties: {
              addressSpace: {
                type: 'string',
                description: 'Address space for Vpn NatRule mapping.'
              },
              portRange: {
                type: 'string',
                description: 'Port range for Vpn NatRule mapping.'
              }
            },
            description: 'Vpn NatRule mapping.'
          },
          description: 'The private IP address internal mapping for NAT.'
        },
        externalMappings: {
          type: 'array',
          items: {
            properties: {
              addressSpace: {
                type: 'string',
                description: 'Address space for Vpn NatRule mapping.'
              },
              portRange: {
                type: 'string',
                description: 'Port range for Vpn NatRule mapping.'
              }
            },
            description: 'Vpn NatRule mapping.'
          },
          description: 'The private IP address external mapping for NAT.'
        },
        ipConfigurationId: {
          type: 'string',
          description: 'The IP Configuration ID this NAT rule applies to.'
        }
      }
    },
    name: {
      type: 'string',
      description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    type: { readOnly: true, type: 'string', description: 'Resource type.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'VirtualNetworkGatewayNatRule Resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualNetworkGateway.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
