// docs/Providers/Azure/resources/Network/IpAllocation.md
var frontmatter = {
	"id": "IpAllocation",
	"title": "IpAllocation"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create IpAllocation",
			"id": "create-ip-allocation",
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
var contentHtml = `<h1 id="ip-allocation">IpAllocation</h1>
<p>Provides a <strong>IpAllocation</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-ip-allocation">Create IpAllocation</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;IpAllocation&quot;,
    group: &quot;Network&quot;,
    name: &quot;myIpAllocation&quot;,
    properties: () => ({
      properties: {
        type: &quot;Hypernet&quot;,
        prefix: &quot;3.2.5.0/24&quot;,
        allocationTags: {
          VNetID:
            &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/HypernetVnet1&quot;,
        },
      },
      location: &quot;centraluseuap&quot;,
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"IpAllocation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myIpAllocation"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">"Hypernet"</span>,
        <span class="hljs-attr">prefix</span>: <span class="hljs-string">"3.2.5.0/24"</span>,
        <span class="hljs-attr">allocationTags</span>: {
          <span class="hljs-title class_">VNetID</span>:
            <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/HypernetVnet1"</span>,
        },
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"centraluseuap"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the IpAllocation.',
      properties: {
        subnet: {
          readOnly: true,
          description: 'The Subnet that using the prefix of this IpAllocation resource.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        virtualNetwork: {
          readOnly: true,
          description: 'The VirtualNetwork that using the prefix of this IpAllocation resource.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        type: {
          description: 'The type for the IpAllocation.',
          type: 'string',
          enum: [ 'Undefined', 'Hypernet' ],
          'x-ms-enum': { name: 'IpAllocationType', modelAsString: true }
        },
        prefix: {
          type: 'string',
          description: 'The address prefix for the IpAllocation.'
        },
        prefixLength: {
          type: 'integer',
          'x-nullable': true,
          default: 0,
          description: 'The address prefix length for the IpAllocation.'
        },
        prefixType: {
          default: null,
          description: 'The address prefix Type for the IpAllocation.',
          type: 'string',
          enum: [ 'IPv4', 'IPv6' ],
          'x-ms-enum': { name: 'IPVersion', modelAsString: true }
        },
        ipamAllocationId: { type: 'string', description: 'The IPAM allocation ID.' },
        allocationTags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'IpAllocation tags.'
        }
      }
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
  description: 'IpAllocation resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the IpAllocation.',
      properties: {
        subnet: {
          readOnly: true,
          description: 'The Subnet that using the prefix of this IpAllocation resource.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        virtualNetwork: {
          readOnly: true,
          description: 'The VirtualNetwork that using the prefix of this IpAllocation resource.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        type: {
          description: 'The type for the IpAllocation.',
          type: 'string',
          enum: [ 'Undefined', 'Hypernet' ],
          'x-ms-enum': { name: 'IpAllocationType', modelAsString: true }
        },
        prefix: {
          type: 'string',
          description: 'The address prefix for the IpAllocation.'
        },
        prefixLength: {
          type: 'integer',
          'x-nullable': true,
          default: 0,
          description: 'The address prefix length for the IpAllocation.'
        },
        prefixType: {
          default: null,
          description: 'The address prefix Type for the IpAllocation.',
          type: 'string',
          enum: [ 'IPv4', 'IPv6' ],
          'x-ms-enum': { name: 'IPVersion', modelAsString: true }
        },
        ipamAllocationId: { type: 'string', description: 'The IPAM allocation ID.' },
        allocationTags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'IpAllocation tags.'
        }
      }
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
  description: 'IpAllocation resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/ipAllocation.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
