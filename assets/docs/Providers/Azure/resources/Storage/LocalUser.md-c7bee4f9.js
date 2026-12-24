// docs/Providers/Azure/resources/Storage/LocalUser.md
var frontmatter = {
	"id": "LocalUser",
	"title": "LocalUser"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "CreateLocalUser",
			"id": "create-local-user",
			"level": 3,
			"children": []
		}, {
			"value": "UpdateLocalUser",
			"id": "update-local-user",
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
var contentHtml = `<h1 id="local-user">LocalUser</h1>
<p>Provides a <strong>LocalUser</strong> from the <strong>Storage</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-local-user">CreateLocalUser</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;LocalUser&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myLocalUser&quot;,
    properties: () => ({
      properties: {
        permissionScopes: [
          { permissions: &quot;rwd&quot;, service: &quot;file&quot;, resourceName: &quot;share1&quot; },
          { permissions: &quot;rw&quot;, service: &quot;file&quot;, resourceName: &quot;share2&quot; },
        ],
        homeDirectory: &quot;homedirectory&quot;,
        hasSshPassword: true,
        sshAuthorizedKeys: [
          { description: &quot;key name&quot;, key: &quot;ssh-rsa keykeykeykeykey=&quot; },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"LocalUser"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myLocalUser"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">permissionScopes</span>: [
          { <span class="hljs-attr">permissions</span>: <span class="hljs-string">"rwd"</span>, <span class="hljs-attr">service</span>: <span class="hljs-string">"file"</span>, <span class="hljs-attr">resourceName</span>: <span class="hljs-string">"share1"</span> },
          { <span class="hljs-attr">permissions</span>: <span class="hljs-string">"rw"</span>, <span class="hljs-attr">service</span>: <span class="hljs-string">"file"</span>, <span class="hljs-attr">resourceName</span>: <span class="hljs-string">"share2"</span> },
        ],
        <span class="hljs-attr">homeDirectory</span>: <span class="hljs-string">"homedirectory"</span>,
        <span class="hljs-attr">hasSshPassword</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">sshAuthorizedKeys</span>: [
          { <span class="hljs-attr">description</span>: <span class="hljs-string">"key name"</span>, <span class="hljs-attr">key</span>: <span class="hljs-string">"ssh-rsa keykeykeykeykey="</span> },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="update-local-user">UpdateLocalUser</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;LocalUser&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myLocalUser&quot;,
    properties: () => ({
      properties: {
        homeDirectory: &quot;homedirectory2&quot;,
        hasSharedKey: false,
        hasSshPassword: false,
        hasSshKey: false,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"LocalUser"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myLocalUser"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">homeDirectory</span>: <span class="hljs-string">"homedirectory2"</span>,
        <span class="hljs-attr">hasSharedKey</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">hasSshPassword</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">hasSshKey</span>: <span class="hljs-literal">false</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Storage/StorageAccount.md">StorageAccount</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Storage account local user properties.',
      type: 'object',
      properties: {
        permissionScopes: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              permissions: {
                type: 'string',
                description: 'The permissions for the local user. Possible values include: Read (r), Write (w), Delete (d), List (l), and Create (c).'
              },
              service: {
                type: 'string',
                description: 'The service used by the local user, e.g. blob, file.'
              },
              resourceName: {
                type: 'string',
                description: 'The name of resource, normally the container name or the file share name, used by the local user.'
              }
            },
            required: [ 'permissions', 'service', 'resourceName' ]
          },
          description: 'The permission scopes of the local user.'
        },
        homeDirectory: {
          type: 'string',
          description: 'Optional, local user home directory.'
        },
        sshAuthorizedKeys: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              description: {
                type: 'string',
                description: 'Optional. It is used to store the function/usage of the key'
              },
              key: {
                type: 'string',
                description: &quot;Ssh public key base64 encoded. The format should be: '<keyType> <keyData>', e.g. ssh-rsa AAAABBBB&quot;
              }
            }
          },
          description: 'Optional, local user ssh authorized keys for SFTP.'
        },
        sid: {
          readOnly: true,
          type: 'string',
          description: 'A unique Security Identifier that is generated by the server.'
        },
        hasSharedKey: {
          type: 'boolean',
          description: 'Indicates whether shared key exists. Set it to false to remove existing shared key.'
        },
        hasSshKey: {
          type: 'boolean',
          description: 'Indicates whether ssh key exists. Set it to false to remove existing SSH key.'
        },
        hasSshPassword: {
          type: 'boolean',
          description: 'Indicates whether ssh password exists. Set it to false to remove existing SSH password.'
        }
      }
    },
    systemData: {
      description: 'Metadata pertaining to creation and last modification of the resource.',
      type: 'object',
      readOnly: true,
      properties: {
        createdBy: {
          type: 'string',
          description: 'The identity that created the resource.'
        },
        createdByType: {
          type: 'string',
          description: 'The type of identity that created the resource.',
          enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
          'x-ms-enum': { name: 'createdByType', modelAsString: true }
        },
        createdAt: {
          type: 'string',
          format: 'date-time',
          description: 'The timestamp of resource creation (UTC).'
        },
        lastModifiedBy: {
          type: 'string',
          description: 'The identity that last modified the resource.'
        },
        lastModifiedByType: {
          type: 'string',
          description: 'The type of identity that last modified the resource.',
          enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
          'x-ms-enum': { name: 'createdByType', modelAsString: true }
        },
        lastModifiedAt: {
          type: 'string',
          format: 'date-time',
          description: 'The timestamp of resource last modification (UTC)'
        }
      }
    }
  },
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
  ],
  description: 'The local user associated with the storage accounts.'
}
" style="position: relative;">{
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Storage account local user properties.',
      type: 'object',
      properties: {
        permissionScopes: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              permissions: {
                type: 'string',
                description: 'The permissions for the local user. Possible values include: Read (r), Write (w), Delete (d), List (l), and Create (c).'
              },
              service: {
                type: 'string',
                description: 'The service used by the local user, e.g. blob, file.'
              },
              resourceName: {
                type: 'string',
                description: 'The name of resource, normally the container name or the file share name, used by the local user.'
              }
            },
            required: [ 'permissions', 'service', 'resourceName' ]
          },
          description: 'The permission scopes of the local user.'
        },
        homeDirectory: {
          type: 'string',
          description: 'Optional, local user home directory.'
        },
        sshAuthorizedKeys: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              description: {
                type: 'string',
                description: 'Optional. It is used to store the function/usage of the key'
              },
              key: {
                type: 'string',
                description: "Ssh public key base64 encoded. The format should be: '&lt;keyType&gt; &lt;keyData&gt;', e.g. ssh-rsa AAAABBBB"
              }
            }
          },
          description: 'Optional, local user ssh authorized keys for SFTP.'
        },
        sid: {
          readOnly: true,
          type: 'string',
          description: 'A unique Security Identifier that is generated by the server.'
        },
        hasSharedKey: {
          type: 'boolean',
          description: 'Indicates whether shared key exists. Set it to false to remove existing shared key.'
        },
        hasSshKey: {
          type: 'boolean',
          description: 'Indicates whether ssh key exists. Set it to false to remove existing SSH key.'
        },
        hasSshPassword: {
          type: 'boolean',
          description: 'Indicates whether ssh password exists. Set it to false to remove existing SSH password.'
        }
      }
    },
    systemData: {
      description: 'Metadata pertaining to creation and last modification of the resource.',
      type: 'object',
      readOnly: true,
      properties: {
        createdBy: {
          type: 'string',
          description: 'The identity that created the resource.'
        },
        createdByType: {
          type: 'string',
          description: 'The type of identity that created the resource.',
          enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
          'x-ms-enum': { name: 'createdByType', modelAsString: true }
        },
        createdAt: {
          type: 'string',
          format: 'date-time',
          description: 'The timestamp of resource creation (UTC).'
        },
        lastModifiedBy: {
          type: 'string',
          description: 'The identity that last modified the resource.'
        },
        lastModifiedByType: {
          type: 'string',
          description: 'The type of identity that last modified the resource.',
          enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
          'x-ms-enum': { name: 'createdByType', modelAsString: true }
        },
        lastModifiedAt: {
          type: 'string',
          format: 'date-time',
          description: 'The timestamp of resource last modification (UTC)'
        }
      }
    }
  },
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
  ],
  description: 'The local user associated with the storage accounts.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/storage/resource-manager/Microsoft.Storage/stable/2022-05-01/storage.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
