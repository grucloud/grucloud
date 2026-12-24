// docs/Providers/Azure/resources/Network/NatGateway.md
var frontmatter = {
	"id": "NatGateway",
	"title": "NatGateway"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create nat gateway",
			"id": "create-nat-gateway",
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
var contentHtml = `<h1 id="nat-gateway">NatGateway</h1>
<p>Provides a <strong>NatGateway</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-nat-gateway">Create nat gateway</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;NatGateway&quot;,
    group: &quot;Network&quot;,
    name: &quot;myNatGateway&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      sku: { name: &quot;Standard&quot; },
      properties: {
        publicIpAddresses: [
          {
            id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPAddresses/PublicIpAddress1&quot;,
          },
        ],
        publicIpPrefixes: [
          {
            id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPPrefixes/PublicIpPrefix1&quot;,
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      publicIpAddresses: [&quot;myPublicIPAddress&quot;],
      publicIpPrefixes: [&quot;myPublicIPPrefix&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"NatGateway"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myNatGateway"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">publicIpAddresses</span>: [
          {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPAddresses/PublicIpAddress1"</span>,
          },
        ],
        <span class="hljs-attr">publicIpPrefixes</span>: [
          {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPPrefixes/PublicIpPrefix1"</span>,
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">publicIpAddresses</span>: [<span class="hljs-string">"myPublicIPAddress"</span>],
      <span class="hljs-attr">publicIpPrefixes</span>: [<span class="hljs-string">"myPublicIPPrefix"</span>],
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/PublicIPAddress.md">PublicIPAddress</a></li>
<li><a href="../Network/PublicIPPrefix.md">PublicIPPrefix</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    sku: {
      description: 'The nat gateway SKU.',
      properties: {
        name: {
          type: 'string',
          description: 'Name of Nat Gateway SKU.',
          enum: [ 'Standard' ],
          'x-ms-enum': { name: 'NatGatewaySkuName', modelAsString: true }
        }
      }
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Nat Gateway properties.',
      properties: {
        idleTimeoutInMinutes: {
          type: 'integer',
          format: 'int32',
          description: 'The idle timeout of the nat gateway.'
        },
        publicIpAddresses: {
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'An array of public ip addresses associated with the nat gateway resource.'
        },
        publicIpPrefixes: {
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'An array of public ip prefixes associated with the nat gateway resource.'
        },
        subnets: {
          readOnly: true,
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'An array of references to the subnets using this nat gateway resource.'
        },
        resourceGuid: {
          readOnly: true,
          type: 'string',
          description: 'The resource GUID property of the NAT gateway resource.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the NAT gateway resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'A list of availability zones denoting the zone in which Nat Gateway should be deployed.'
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    }
  },
  allOf: [
    {
      properties: {
        id: { type: 'string', description: 'Resource ID.' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type.'
        },
        location: { type: 'string', description: 'Resource location.' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags.'
        }
      },
      description: 'Common resource representation.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Nat Gateway resource.'
}
" style="position: relative;">{
  properties: {
    sku: {
      description: 'The nat gateway SKU.',
      properties: {
        name: {
          type: 'string',
          description: 'Name of Nat Gateway SKU.',
          enum: [ 'Standard' ],
          'x-ms-enum': { name: 'NatGatewaySkuName', modelAsString: true }
        }
      }
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Nat Gateway properties.',
      properties: {
        idleTimeoutInMinutes: {
          type: 'integer',
          format: 'int32',
          description: 'The idle timeout of the nat gateway.'
        },
        publicIpAddresses: {
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'An array of public ip addresses associated with the nat gateway resource.'
        },
        publicIpPrefixes: {
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'An array of public ip prefixes associated with the nat gateway resource.'
        },
        subnets: {
          readOnly: true,
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'An array of references to the subnets using this nat gateway resource.'
        },
        resourceGuid: {
          readOnly: true,
          type: 'string',
          description: 'The resource GUID property of the NAT gateway resource.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the NAT gateway resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'A list of availability zones denoting the zone in which Nat Gateway should be deployed.'
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    }
  },
  allOf: [
    {
      properties: {
        id: { type: 'string', description: 'Resource ID.' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type.'
        },
        location: { type: 'string', description: 'Resource location.' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags.'
        }
      },
      description: 'Common resource representation.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Nat Gateway resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/natGateway.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
