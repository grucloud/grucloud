// docs/Providers/Azure/resources/Web/WebAppPrivateAccessSlot.md
var frontmatter = {
	"id": "WebAppPrivateAccessSlot",
	"title": "WebAppPrivateAccessSlot"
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
var contentHtml = `<h1 id="web-app-private-access-slot">WebAppPrivateAccessSlot</h1>
<p>Provides a <strong>WebAppPrivateAccessSlot</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Web/WebApp.md">WebApp</a></li>
<li><a href="../Web/WebAppSlot.md">WebAppSlot</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Description of the parameters of Private Access for a Web Site.',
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
      description: 'PrivateAccess resource specific properties',
      type: 'object',
      properties: {
        enabled: {
          description: 'Whether private access is enabled or not.',
          type: 'boolean'
        },
        virtualNetworks: {
          description: 'The Virtual Networks (and subnets) allowed to access the site privately.',
          type: 'array',
          items: {
            description: 'Description of a Virtual Network that is useable for private site access.',
            type: 'object',
            properties: {
              name: {
                description: 'The name of the Virtual Network.',
                type: 'string'
              },
              key: {
                format: 'int32',
                description: 'The key (ID) of the Virtual Network.',
                type: 'integer'
              },
              resourceId: {
                description: 'The ARM uri of the Virtual Network',
                type: 'string'
              },
              subnets: {
                description: 'A List of subnets that access is allowed to on this Virtual Network. An empty array (but not null) is interpreted to mean that all subnets are allowed within this Virtual Network.',
                type: 'array',
                items: {
                  description: 'Description of a Virtual Network subnet that is useable for private site access.',
                  type: 'object',
                  properties: {
                    name: {
                      description: 'The name of the subnet.',
                      type: 'string'
                    },
                    key: {
                      format: 'int32',
                      description: 'The key (ID) of the subnet.',
                      type: 'integer'
                    }
                  }
                },
                'x-ms-identifiers': [ 'key' ]
              }
            }
          },
          'x-ms-identifiers': [ 'key' ]
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  description: 'Description of the parameters of Private Access for a Web Site.',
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
      description: 'PrivateAccess resource specific properties',
      type: 'object',
      properties: {
        enabled: {
          description: 'Whether private access is enabled or not.',
          type: 'boolean'
        },
        virtualNetworks: {
          description: 'The Virtual Networks (and subnets) allowed to access the site privately.',
          type: 'array',
          items: {
            description: 'Description of a Virtual Network that is useable for private site access.',
            type: 'object',
            properties: {
              name: {
                description: 'The name of the Virtual Network.',
                type: 'string'
              },
              key: {
                format: 'int32',
                description: 'The key (ID) of the Virtual Network.',
                type: 'integer'
              },
              resourceId: {
                description: 'The ARM uri of the Virtual Network',
                type: 'string'
              },
              subnets: {
                description: 'A List of subnets that access is allowed to on this Virtual Network. An empty array (but not null) is interpreted to mean that all subnets are allowed within this Virtual Network.',
                type: 'array',
                items: {
                  description: 'Description of a Virtual Network subnet that is useable for private site access.',
                  type: 'object',
                  properties: {
                    name: {
                      description: 'The name of the subnet.',
                      type: 'string'
                    },
                    key: {
                      format: 'int32',
                      description: 'The key (ID) of the subnet.',
                      type: 'integer'
                    }
                  }
                },
                'x-ms-identifiers': [ 'key' ]
              }
            }
          },
          'x-ms-identifiers': [ 'key' ]
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/web/resource-manager/Microsoft.Web/stable/2022-03-01/WebApps.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
