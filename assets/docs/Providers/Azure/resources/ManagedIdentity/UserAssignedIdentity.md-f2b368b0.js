// docs/Providers/Azure/resources/ManagedIdentity/UserAssignedIdentity.md
var frontmatter = {
	"id": "UserAssignedIdentity",
	"title": "UserAssignedIdentity"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "IdentityCreate",
			"id": "identity-create",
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
var contentHtml = `<h1 id="user-assigned-identity">UserAssignedIdentity</h1>
<p>Provides a <strong>UserAssignedIdentity</strong> from the <strong>ManagedIdentity</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="identity-create">IdentityCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;UserAssignedIdentity&quot;,
    group: &quot;ManagedIdentity&quot;,
    name: &quot;myUserAssignedIdentity&quot;,
    properties: () => ({
      location: &quot;eastus&quot;,
      tags: { key1: &quot;value1&quot;, key2: &quot;value2&quot; },
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"UserAssignedIdentity"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ManagedIdentity"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myUserAssignedIdentity"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span>, <span class="hljs-attr">key2</span>: <span class="hljs-string">"value2"</span> },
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
      readOnly: true,
      description: 'The properties associated with the identity.',
      type: 'object',
      title: 'User Assigned Identity properties.',
      properties: {
        tenantId: {
          type: 'string',
          readOnly: true,
          format: 'uuid',
          description: 'The id of the tenant which the identity belongs to.'
        },
        principalId: {
          type: 'string',
          readOnly: true,
          format: 'uuid',
          description: 'The id of the service principal object associated with the created identity.'
        },
        clientId: {
          type: 'string',
          readOnly: true,
          format: 'uuid',
          description: 'The id of the app associated with the identity. This is a random generated UUID by MSI.'
        }
      }
    }
  },
  allOf: [
    {
      title: 'Tracked Resource',
      description: &quot;The resource model definition for an Azure Resource Manager tracked top level resource which has 'tags' and a 'location'&quot;,
      type: 'object',
      properties: {
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          'x-ms-mutability': [ 'read', 'create', 'update' ],
          description: 'Resource tags.'
        },
        location: {
          type: 'string',
          'x-ms-mutability': [ 'read', 'create' ],
          description: 'The geo-location where the resource lives'
        }
      },
      required: [ 'location' ],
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
  description: 'Describes an identity resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      readOnly: true,
      description: 'The properties associated with the identity.',
      type: 'object',
      title: 'User Assigned Identity properties.',
      properties: {
        tenantId: {
          type: 'string',
          readOnly: true,
          format: 'uuid',
          description: 'The id of the tenant which the identity belongs to.'
        },
        principalId: {
          type: 'string',
          readOnly: true,
          format: 'uuid',
          description: 'The id of the service principal object associated with the created identity.'
        },
        clientId: {
          type: 'string',
          readOnly: true,
          format: 'uuid',
          description: 'The id of the app associated with the identity. This is a random generated UUID by MSI.'
        }
      }
    }
  },
  allOf: [
    {
      title: 'Tracked Resource',
      description: "The resource model definition for an Azure Resource Manager tracked top level resource which has 'tags' and a 'location'",
      type: 'object',
      properties: {
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          'x-ms-mutability': [ 'read', 'create', 'update' ],
          description: 'Resource tags.'
        },
        location: {
          type: 'string',
          'x-ms-mutability': [ 'read', 'create' ],
          description: 'The geo-location where the resource lives'
        }
      },
      required: [ 'location' ],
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
              description: 'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"'
            }
          },
          'x-ms-azure-resource': true
        }
      ]
    }
  ],
  description: 'Describes an identity resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2018-11-30</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/msi/resource-manager/Microsoft.ManagedIdentity/stable/2018-11-30/ManagedIdentity.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
