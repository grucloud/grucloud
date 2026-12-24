// docs/Providers/Azure/resources/Network/VirtualApplianceSite.md
var frontmatter = {
	"id": "VirtualApplianceSite",
	"title": "VirtualApplianceSite"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create Network Virtual Appliance Site",
			"id": "create-network-virtual-appliance-site",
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
var contentHtml = `<h1 id="virtual-appliance-site">VirtualApplianceSite</h1>
<p>Provides a <strong>VirtualApplianceSite</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-network-virtual-appliance-site">Create Network Virtual Appliance Site</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualApplianceSite&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualApplianceSite&quot;,
    properties: () => ({
      properties: {
        addressPrefix: &quot;192.168.1.0/24&quot;,
        o365Policy: {
          breakOutCategories: { allow: true, optimize: true, default: true },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      networkVirtualAppliance: &quot;myNetworkVirtualAppliance&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualApplianceSite"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualApplianceSite"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">addressPrefix</span>: <span class="hljs-string">"192.168.1.0/24"</span>,
        <span class="hljs-attr">o365Policy</span>: {
          <span class="hljs-attr">breakOutCategories</span>: { <span class="hljs-attr">allow</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">optimize</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">default</span>: <span class="hljs-literal">true</span> },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">networkVirtualAppliance</span>: <span class="hljs-string">"myNetworkVirtualAppliance"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/NetworkVirtualAppliance.md">NetworkVirtualAppliance</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'The properties of the Virtual Appliance Sites.',
      properties: {
        addressPrefix: {
          type: 'string',
          readOnly: false,
          description: 'Address Prefix.'
        },
        o365Policy: {
          readOnly: false,
          description: 'Office 365 Policy.',
          properties: {
            breakOutCategories: {
              readOnly: false,
              description: 'Office 365 breakout categories.',
              properties: {
                allow: {
                  type: 'boolean',
                  readOnly: false,
                  description: 'Flag to control breakout of o365 allow category.'
                },
                optimize: {
                  type: 'boolean',
                  readOnly: false,
                  description: 'Flag to control breakout of o365 optimize category.'
                },
                default: {
                  type: 'boolean',
                  readOnly: false,
                  description: 'Flag to control breakout of o365 default category.'
                }
              }
            }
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
    name: {
      type: 'string',
      description: 'Name of the virtual appliance site.'
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    type: { type: 'string', readOnly: true, description: 'Site type.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Virtual Appliance Site resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'The properties of the Virtual Appliance Sites.',
      properties: {
        addressPrefix: {
          type: 'string',
          readOnly: false,
          description: 'Address Prefix.'
        },
        o365Policy: {
          readOnly: false,
          description: 'Office 365 Policy.',
          properties: {
            breakOutCategories: {
              readOnly: false,
              description: 'Office 365 breakout categories.',
              properties: {
                allow: {
                  type: 'boolean',
                  readOnly: false,
                  description: 'Flag to control breakout of o365 allow category.'
                },
                optimize: {
                  type: 'boolean',
                  readOnly: false,
                  description: 'Flag to control breakout of o365 optimize category.'
                },
                default: {
                  type: 'boolean',
                  readOnly: false,
                  description: 'Flag to control breakout of o365 default category.'
                }
              }
            }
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
    name: {
      type: 'string',
      description: 'Name of the virtual appliance site.'
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    type: { type: 'string', readOnly: true, description: 'Site type.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Virtual Appliance Site resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/networkVirtualAppliance.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
