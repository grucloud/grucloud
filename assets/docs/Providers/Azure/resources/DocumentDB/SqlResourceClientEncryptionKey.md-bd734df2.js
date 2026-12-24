// docs/Providers/Azure/resources/DocumentDB/SqlResourceClientEncryptionKey.md
var frontmatter = {
	"id": "SqlResourceClientEncryptionKey",
	"title": "SqlResourceClientEncryptionKey"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "CosmosDBClientEncryptionKeyCreateUpdate",
			"id": "cosmos-db-client-encryption-key-create-update",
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
var contentHtml = `<h1 id="sql-resource-client-encryption-key">SqlResourceClientEncryptionKey</h1>
<p>Provides a <strong>SqlResourceClientEncryptionKey</strong> from the <strong>DocumentDB</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="cosmos-db-client-encryption-key-create-update">CosmosDBClientEncryptionKeyCreateUpdate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;SqlResourceClientEncryptionKey&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;mySqlResourceClientEncryptionKey&quot;,
    properties: () => ({
      properties: {
        resource: {
          id: &quot;cekName&quot;,
          encryptionAlgorithm: &quot;AEAD_AES_256_CBC_HMAC_SHA256&quot;,
          wrappedDataEncryptionKey:
            &quot;This is actually an array of bytes. This request/response is being presented as a string for readability in the example&quot;,
          keyWrapMetadata: {
            name: &quot;customerManagedKey&quot;,
            type: &quot;AzureKeyVault&quot;,
            value: &quot;AzureKeyVault Key URL&quot;,
            algorithm: &quot;RSA-OAEP&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myDatabaseAccount&quot;,
      database: &quot;mySqlResourceSqlDatabase&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"SqlResourceClientEncryptionKey"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"mySqlResourceClientEncryptionKey"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">resource</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"cekName"</span>,
          <span class="hljs-attr">encryptionAlgorithm</span>: <span class="hljs-string">"AEAD_AES_256_CBC_HMAC_SHA256"</span>,
          <span class="hljs-attr">wrappedDataEncryptionKey</span>:
            <span class="hljs-string">"This is actually an array of bytes. This request/response is being presented as a string for readability in the example"</span>,
          <span class="hljs-attr">keyWrapMetadata</span>: {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"customerManagedKey"</span>,
            <span class="hljs-attr">type</span>: <span class="hljs-string">"AzureKeyVault"</span>,
            <span class="hljs-attr">value</span>: <span class="hljs-string">"AzureKeyVault Key URL"</span>,
            <span class="hljs-attr">algorithm</span>: <span class="hljs-string">"RSA-OAEP"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myDatabaseAccount"</span>,
      <span class="hljs-attr">database</span>: <span class="hljs-string">"mySqlResourceSqlDatabase"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../DocumentDB/DatabaseAccount.md">DatabaseAccount</a></li>
<li><a href="../DocumentDB/SqlResourceSqlDatabase.md">SqlResourceSqlDatabase</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  description: 'Parameters to create and update ClientEncryptionKey.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to create and update ClientEncryptionKey.',
      type: 'object',
      properties: {
        resource: {
          description: 'The standard JSON format of a ClientEncryptionKey',
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Name of the ClientEncryptionKey'
            },
            encryptionAlgorithm: {
              type: 'string',
              description: 'Encryption algorithm that will be used along with this client encryption key to encrypt/decrypt data.'
            },
            wrappedDataEncryptionKey: {
              type: 'string',
              format: 'byte',
              description: 'Wrapped (encrypted) form of the key represented as a byte array.'
            },
            keyWrapMetadata: {
              description: 'Metadata for the wrapping provider that can be used to unwrap the wrapped client encryption key.',
              type: 'object',
              properties: {
                name: {
                  type: 'string',
                  description: 'The name of associated KeyEncryptionKey (aka CustomerManagedKey).'
                },
                type: {
                  type: 'string',
                  description: 'ProviderName of KeyStoreProvider.'
                },
                value: {
                  type: 'string',
                  description: 'Reference / link to the KeyEncryptionKey.'
                },
                algorithm: {
                  type: 'string',
                  description: 'Algorithm used in wrapping and unwrapping of the data encryption key.'
                }
              }
            }
          }
        }
      },
      required: [ 'resource' ]
    }
  },
  required: [ 'properties' ]
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Parameters to create and update ClientEncryptionKey.'</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Properties to create and update ClientEncryptionKey.'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">resource</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The standard JSON format of a ClientEncryptionKey'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">id</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Name of the ClientEncryptionKey'</span>
            },
            <span class="hljs-attr">encryptionAlgorithm</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Encryption algorithm that will be used along with this client encryption key to encrypt/decrypt data.'</span>
            },
            <span class="hljs-attr">wrappedDataEncryptionKey</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">format</span>: <span class="hljs-string">'byte'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Wrapped (encrypted) form of the key represented as a byte array.'</span>
            },
            <span class="hljs-attr">keyWrapMetadata</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Metadata for the wrapping provider that can be used to unwrap the wrapped client encryption key.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">name</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of associated KeyEncryptionKey (aka CustomerManagedKey).'</span>
                },
                <span class="hljs-attr">type</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'ProviderName of KeyStoreProvider.'</span>
                },
                <span class="hljs-attr">value</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'Reference / link to the KeyEncryptionKey.'</span>
                },
                <span class="hljs-attr">algorithm</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'Algorithm used in wrapping and unwrapping of the data encryption key.'</span>
                }
              }
            }
          }
        }
      },
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'resource'</span> ]
    }
  },
  <span class="hljs-attr">required</span>: [ <span class="hljs-string">'properties'</span> ]
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-15-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/preview/2022-05-15-preview/cosmos-db.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
