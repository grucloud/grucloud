// docs/Providers/Azure/resources/Network/VirtualRouter.md
var frontmatter = {
	"id": "VirtualRouter",
	"title": "VirtualRouter"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create VirtualRouter",
			"id": "create-virtual-router",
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
var contentHtml = `<h1 id="virtual-router">VirtualRouter</h1>
<p>Provides a <strong>VirtualRouter</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-virtual-router">Create VirtualRouter</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualRouter&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualRouter&quot;,
    properties: () => ({
      tags: { key1: &quot;value1&quot; },
      location: &quot;West US&quot;,
      properties: {
        hostedGateway: {
          id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworkGateways/vnetGateway&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      subnet: &quot;mySubnet&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualRouter"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualRouter"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hostedGateway</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworkGateways/vnetGateway"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">subnet</span>: <span class="hljs-string">"mySubnet"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/Subnet.md">Subnet</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the Virtual Router.',
      properties: {
        virtualRouterAsn: {
          type: 'integer',
          readOnly: false,
          format: 'int64',
          minimum: 0,
          maximum: 4294967295,
          description: 'VirtualRouter ASN.'
        },
        virtualRouterIps: {
          type: 'array',
          readOnly: false,
          description: 'VirtualRouter IPs.',
          items: { type: 'string' }
        },
        hostedSubnet: {
          readOnly: false,
          description: 'The Subnet on which VirtualRouter is hosted.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        hostedGateway: {
          readOnly: false,
          description: 'The Gateway on which VirtualRouter is hosted.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        peerings: {
          type: 'array',
          readOnly: true,
          description: 'List of references to VirtualRouterPeerings.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        provisioningState: {
          description: 'The provisioning state of the resource.',
          readOnly: true,
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    etag: {
      type: 'string',
      readOnly: true,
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
  description: 'VirtualRouter Resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the Virtual Router.',
      properties: {
        virtualRouterAsn: {
          type: 'integer',
          readOnly: false,
          format: 'int64',
          minimum: 0,
          maximum: 4294967295,
          description: 'VirtualRouter ASN.'
        },
        virtualRouterIps: {
          type: 'array',
          readOnly: false,
          description: 'VirtualRouter IPs.',
          items: { type: 'string' }
        },
        hostedSubnet: {
          readOnly: false,
          description: 'The Subnet on which VirtualRouter is hosted.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        hostedGateway: {
          readOnly: false,
          description: 'The Gateway on which VirtualRouter is hosted.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        peerings: {
          type: 'array',
          readOnly: true,
          description: 'List of references to VirtualRouterPeerings.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        provisioningState: {
          description: 'The provisioning state of the resource.',
          readOnly: true,
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    etag: {
      type: 'string',
      readOnly: true,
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
  description: 'VirtualRouter Resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualRouter.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
