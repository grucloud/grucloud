// docs/Providers/Azure/resources/Network/VirtualWan.md
var frontmatter = {
	"id": "VirtualWan",
	"title": "VirtualWan"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "VirtualWANCreate",
			"id": "virtual-wan-create",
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
var contentHtml = `<h1 id="virtual-wan">VirtualWan</h1>
<p>Provides a <strong>VirtualWan</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="virtual-wan-create">VirtualWANCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualWan&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualWan&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      tags: { key1: &quot;value1&quot; },
      properties: { disableVpnEncryption: false, type: &quot;Basic&quot; },
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualWan"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualWan"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span> },
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">disableVpnEncryption</span>: <span class="hljs-literal">false</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">"Basic"</span> },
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
  required: [ 'location' ],
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the virtual WAN.',
      properties: {
        disableVpnEncryption: {
          type: 'boolean',
          description: 'Vpn encryption to be disabled or not.'
        },
        virtualHubs: {
          type: 'array',
          readOnly: true,
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'List of VirtualHubs in the VirtualWAN.'
        },
        vpnSites: {
          type: 'array',
          readOnly: true,
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'List of VpnSites in the VirtualWAN.'
        },
        allowBranchToBranchTraffic: {
          type: 'boolean',
          description: 'True if branch to branch traffic is allowed.'
        },
        allowVnetToVnetTraffic: {
          type: 'boolean',
          description: 'True if Vnet to Vnet traffic is allowed.'
        },
        office365LocalBreakoutCategory: {
          description: 'The office local breakout category.',
          type: 'string',
          readOnly: true,
          enum: [ 'Optimize', 'OptimizeAndAllow', 'All', 'None' ],
          'x-ms-enum': { name: 'OfficeTrafficCategory', modelAsString: true }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the virtual WAN resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        type: { type: 'string', description: 'The type of the VirtualWAN.' }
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
  description: 'VirtualWAN Resource.'
}
" style="position: relative;">{
  required: [ 'location' ],
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the virtual WAN.',
      properties: {
        disableVpnEncryption: {
          type: 'boolean',
          description: 'Vpn encryption to be disabled or not.'
        },
        virtualHubs: {
          type: 'array',
          readOnly: true,
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'List of VirtualHubs in the VirtualWAN.'
        },
        vpnSites: {
          type: 'array',
          readOnly: true,
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'List of VpnSites in the VirtualWAN.'
        },
        allowBranchToBranchTraffic: {
          type: 'boolean',
          description: 'True if branch to branch traffic is allowed.'
        },
        allowVnetToVnetTraffic: {
          type: 'boolean',
          description: 'True if Vnet to Vnet traffic is allowed.'
        },
        office365LocalBreakoutCategory: {
          description: 'The office local breakout category.',
          type: 'string',
          readOnly: true,
          enum: [ 'Optimize', 'OptimizeAndAllow', 'All', 'None' ],
          'x-ms-enum': { name: 'OfficeTrafficCategory', modelAsString: true }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the virtual WAN resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        type: { type: 'string', description: 'The type of the VirtualWAN.' }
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
  description: 'VirtualWAN Resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualWan.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
