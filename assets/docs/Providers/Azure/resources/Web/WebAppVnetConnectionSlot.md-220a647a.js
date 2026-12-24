// docs/Providers/Azure/resources/Web/WebAppVnetConnectionSlot.md
var frontmatter = {
	"id": "WebAppVnetConnectionSlot",
	"title": "WebAppVnetConnectionSlot"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": []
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
var contentHtml = `<h1 id="web-app-vnet-connection-slot">WebAppVnetConnectionSlot</h1>
<p>Provides a <strong>WebAppVnetConnectionSlot</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Web/WebApp.md">WebApp</a></li>
<li><a href="../Web/WebAppSlot.md">WebAppSlot</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Virtual Network information ARM resource.',
  type: 'object',
  allOf: [
    {
      description: 'Azure proxy only resource. This resource is not tracked by Azure Resource Manager.',
      type: 'object',
      properties: {
        id: { description: 'Resource Id.', type: 'string', readOnly: true },
        name: {
          description: 'Resource Name.',
          type: 'string',
          readOnly: true
        },
        kind: { description: 'Kind of resource.', type: 'string' },
        type: {
          description: 'Resource type.',
          type: 'string',
          readOnly: true
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'Core resource properties',
      type: 'object',
      'x-ms-client-flatten': true,
      properties: {
        vnetResourceId: {
          description: &quot;The Virtual Network's resource ID.&quot;,
          type: 'string'
        },
        certThumbprint: {
          description: 'The client certificate thumbprint.',
          type: 'string',
          readOnly: true
        },
        certBlob: {
          description: 'A certificate file (.cer) blob containing the public key of the private key used to authenticate a \\n' +
            'Point-To-Site VPN connection.',
          type: 'string'
        },
        routes: {
          description: 'The routes that this Virtual Network connection uses.',
          type: 'array',
          items: {
            description: 'Virtual Network route contract used to pass routing information for a Virtual Network.',
            type: 'object',
            allOf: [
              {
                description: 'Azure proxy only resource. This resource is not tracked by Azure Resource Manager.',
                type: 'object',
                properties: {
                  id: {
                    description: 'Resource Id.',
                    type: 'string',
                    readOnly: true
                  },
                  name: {
                    description: 'Resource Name.',
                    type: 'string',
                    readOnly: true
                  },
                  kind: { description: 'Kind of resource.', type: 'string' },
                  type: {
                    description: 'Resource type.',
                    type: 'string',
                    readOnly: true
                  }
                },
                'x-ms-azure-resource': true
              }
            ],
            properties: {
              properties: {
                description: 'VnetRoute resource specific properties',
                type: 'object',
                properties: {
                  startAddress: {
                    description: 'The starting address for this route. This may also include a CIDR notation, in which case the end address must not be specified.',
                    type: 'string'
                  },
                  endAddress: {
                    description: 'The ending address for this route. If the start address is specified in CIDR notation, this must be omitted.',
                    type: 'string'
                  },
                  routeType: {
                    description: 'The type of route this is:\\n' +
                      'DEFAULT - By default, every app has routes to the local address ranges specified by RFC1918\\n' +
                      'INHERITED - Routes inherited from the real Virtual Network routes\\n' +
                      'STATIC - Static route set on the app only\\n' +
                      '\\n' +
                      &quot;These values will be used for syncing an app's routes with those from a Virtual Network.&quot;,
                    enum: [ 'DEFAULT', 'INHERITED', 'STATIC' ],
                    type: 'string',
                    'x-ms-enum': { name: 'RouteType', modelAsString: true }
                  }
                },
                'x-ms-client-flatten': true
              }
            }
          },
          readOnly: true
        },
        resyncRequired: {
          description: '<code>true</code> if a resync is required; otherwise, <code>false</code>.',
          type: 'boolean',
          readOnly: true
        },
        dnsServers: {
          description: 'DNS servers to be used by this Virtual Network. This should be a comma-separated list of IP addresses.',
          type: 'string'
        },
        isSwift: {
          description: 'Flag that is used to denote if this is VNET injection',
          type: 'boolean'
        }
      }
    }
  }
}
" style="position: relative;">{
  description: 'Virtual Network information ARM resource.',
  type: 'object',
  allOf: [
    {
      description: 'Azure proxy only resource. This resource is not tracked by Azure Resource Manager.',
      type: 'object',
      properties: {
        id: { description: 'Resource Id.', type: 'string', readOnly: true },
        name: {
          description: 'Resource Name.',
          type: 'string',
          readOnly: true
        },
        kind: { description: 'Kind of resource.', type: 'string' },
        type: {
          description: 'Resource type.',
          type: 'string',
          readOnly: true
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'Core resource properties',
      type: 'object',
      'x-ms-client-flatten': true,
      properties: {
        vnetResourceId: {
          description: "The Virtual Network's resource ID.",
          type: 'string'
        },
        certThumbprint: {
          description: 'The client certificate thumbprint.',
          type: 'string',
          readOnly: true
        },
        certBlob: {
          description: 'A certificate file (.cer) blob containing the public key of the private key used to authenticate a \\n' +
            'Point-To-Site VPN connection.',
          type: 'string'
        },
        routes: {
          description: 'The routes that this Virtual Network connection uses.',
          type: 'array',
          items: {
            description: 'Virtual Network route contract used to pass routing information for a Virtual Network.',
            type: 'object',
            allOf: [
              {
                description: 'Azure proxy only resource. This resource is not tracked by Azure Resource Manager.',
                type: 'object',
                properties: {
                  id: {
                    description: 'Resource Id.',
                    type: 'string',
                    readOnly: true
                  },
                  name: {
                    description: 'Resource Name.',
                    type: 'string',
                    readOnly: true
                  },
                  kind: { description: 'Kind of resource.', type: 'string' },
                  type: {
                    description: 'Resource type.',
                    type: 'string',
                    readOnly: true
                  }
                },
                'x-ms-azure-resource': true
              }
            ],
            properties: {
              properties: {
                description: 'VnetRoute resource specific properties',
                type: 'object',
                properties: {
                  startAddress: {
                    description: 'The starting address for this route. This may also include a CIDR notation, in which case the end address must not be specified.',
                    type: 'string'
                  },
                  endAddress: {
                    description: 'The ending address for this route. If the start address is specified in CIDR notation, this must be omitted.',
                    type: 'string'
                  },
                  routeType: {
                    description: 'The type of route this is:\\n' +
                      'DEFAULT - By default, every app has routes to the local address ranges specified by RFC1918\\n' +
                      'INHERITED - Routes inherited from the real Virtual Network routes\\n' +
                      'STATIC - Static route set on the app only\\n' +
                      '\\n' +
                      "These values will be used for syncing an app's routes with those from a Virtual Network.",
                    enum: [ 'DEFAULT', 'INHERITED', 'STATIC' ],
                    type: 'string',
                    'x-ms-enum': { name: 'RouteType', modelAsString: true }
                  }
                },
                'x-ms-client-flatten': true
              }
            }
          },
          readOnly: true
        },
        resyncRequired: {
          description: '&lt;code&gt;true&lt;/code&gt; if a resync is required; otherwise, &lt;code&gt;false&lt;/code&gt;.',
          type: 'boolean',
          readOnly: true
        },
        dnsServers: {
          description: 'DNS servers to be used by this Virtual Network. This should be a comma-separated list of IP addresses.',
          type: 'string'
        },
        isSwift: {
          description: 'Flag that is used to denote if this is VNET injection',
          type: 'boolean'
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/web/resource-manager/Microsoft.Web/stable/2022-03-01/WebApps.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
