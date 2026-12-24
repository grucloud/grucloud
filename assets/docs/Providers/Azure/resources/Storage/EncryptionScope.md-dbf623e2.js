// docs/Providers/Azure/resources/Storage/EncryptionScope.md
var frontmatter = {
	"id": "EncryptionScope",
	"title": "EncryptionScope"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "StorageAccountPutEncryptionScope",
			"id": "storage-account-put-encryption-scope",
			"level": 3,
			"children": []
		}, {
			"value": "StorageAccountPutEncryptionScopeWithInfrastructureEncryption",
			"id": "storage-account-put-encryption-scope-with-infrastructure-encryption",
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
var contentHtml = `<h1 id="encryption-scope">EncryptionScope</h1>
<p>Provides a <strong>EncryptionScope</strong> from the <strong>Storage</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="storage-account-put-encryption-scope">StorageAccountPutEncryptionScope</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;EncryptionScope&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myEncryptionScope&quot;,
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"EncryptionScope"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myEncryptionScope"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="storage-account-put-encryption-scope-with-infrastructure-encryption">StorageAccountPutEncryptionScopeWithInfrastructureEncryption</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;EncryptionScope&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myEncryptionScope&quot;,
    properties: () => ({
      properties: { requireInfrastructureEncryption: true },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"EncryptionScope"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myEncryptionScope"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">requireInfrastructureEncryption</span>: <span class="hljs-literal">true</span> },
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
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      'x-ms-client-name': 'EncryptionScopeProperties',
      description: 'Properties of the encryption scope.',
      properties: {
        source: {
          type: 'string',
          enum: [ 'Microsoft.Storage', 'Microsoft.KeyVault' ],
          'x-ms-enum': { name: 'EncryptionScopeSource', modelAsString: true },
          description: 'The provider for the encryption scope. Possible values (case-insensitive):  Microsoft.Storage, Microsoft.KeyVault.'
        },
        state: {
          type: 'string',
          enum: [ 'Enabled', 'Disabled' ],
          'x-ms-enum': { name: 'EncryptionScopeState', modelAsString: true },
          description: 'The state of the encryption scope. Possible values (case-insensitive):  Enabled, Disabled.'
        },
        creationTime: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'Gets the creation date and time of the encryption scope in UTC.'
        },
        lastModifiedTime: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'Gets the last modification date and time of the encryption scope in UTC.'
        },
        keyVaultProperties: {
          description: &quot;The key vault properties for the encryption scope. This is a required field if encryption scope 'source' attribute is set to 'Microsoft.KeyVault'.&quot;,
          properties: {
            keyUri: {
              type: 'string',
              description: 'The object identifier for a key vault key object. When applied, the encryption scope will use the key referenced by the identifier to enable customer-managed key support on this encryption scope.'
            },
            currentVersionedKeyIdentifier: {
              type: 'string',
              readOnly: true,
              description: 'The object identifier of the current versioned Key Vault Key in use.'
            },
            lastKeyRotationTimestamp: {
              type: 'string',
              readOnly: true,
              format: 'date-time',
              description: 'Timestamp of last rotation of the Key Vault Key.'
            }
          }
        },
        requireInfrastructureEncryption: {
          type: 'boolean',
          description: 'A boolean indicating whether or not the service applies a secondary layer of encryption with platform managed keys for data at rest.'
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
  description: 'The Encryption Scope resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      'x-ms-client-name': 'EncryptionScopeProperties',
      description: 'Properties of the encryption scope.',
      properties: {
        source: {
          type: 'string',
          enum: [ 'Microsoft.Storage', 'Microsoft.KeyVault' ],
          'x-ms-enum': { name: 'EncryptionScopeSource', modelAsString: true },
          description: 'The provider for the encryption scope. Possible values (case-insensitive):  Microsoft.Storage, Microsoft.KeyVault.'
        },
        state: {
          type: 'string',
          enum: [ 'Enabled', 'Disabled' ],
          'x-ms-enum': { name: 'EncryptionScopeState', modelAsString: true },
          description: 'The state of the encryption scope. Possible values (case-insensitive):  Enabled, Disabled.'
        },
        creationTime: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'Gets the creation date and time of the encryption scope in UTC.'
        },
        lastModifiedTime: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'Gets the last modification date and time of the encryption scope in UTC.'
        },
        keyVaultProperties: {
          description: "The key vault properties for the encryption scope. This is a required field if encryption scope 'source' attribute is set to 'Microsoft.KeyVault'.",
          properties: {
            keyUri: {
              type: 'string',
              description: 'The object identifier for a key vault key object. When applied, the encryption scope will use the key referenced by the identifier to enable customer-managed key support on this encryption scope.'
            },
            currentVersionedKeyIdentifier: {
              type: 'string',
              readOnly: true,
              description: 'The object identifier of the current versioned Key Vault Key in use.'
            },
            lastKeyRotationTimestamp: {
              type: 'string',
              readOnly: true,
              format: 'date-time',
              description: 'Timestamp of last rotation of the Key Vault Key.'
            }
          }
        },
        requireInfrastructureEncryption: {
          type: 'boolean',
          description: 'A boolean indicating whether or not the service applies a secondary layer of encryption with platform managed keys for data at rest.'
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
  description: 'The Encryption Scope resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/storage/resource-manager/Microsoft.Storage/stable/2022-05-01/storage.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
