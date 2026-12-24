// docs/Providers/Azure/resources/KeyVault/Secret.md
var frontmatter = {
	"id": "Secret",
	"title": "Secret"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a secret",
			"id": "create-a-secret",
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
var contentHtml = `<h1 id="secret">Secret</h1>
<p>Provides a <strong>Secret</strong> from the <strong>KeyVault</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-secret">Create a secret</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Secret&quot;,
    group: &quot;KeyVault&quot;,
    name: &quot;mySecret&quot;,
    properties: () => ({ properties: { value: &quot;secret-value&quot; } }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      vault: &quot;myVault&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Secret"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"KeyVault"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"mySecret"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">properties</span>: { <span class="hljs-attr">value</span>: <span class="hljs-string">"secret-value"</span> } }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">vault</span>: <span class="hljs-string">"myVault"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../KeyVault/Vault.md">Vault</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    tags: {
      type: 'object',
      additionalProperties: { type: 'string' },
      description: 'The tags that will be assigned to the secret. '
    },
    properties: {
      description: 'Properties of the secret',
      properties: {
        value: {
          type: 'string',
          description: &quot;The value of the secret. NOTE: 'value' will never be returned from the service, as APIs using this model are is intended for internal use in ARM deployments. Users should use the data-plane REST service for interaction with vault secrets.&quot;
        },
        contentType: {
          type: 'string',
          description: 'The content type of the secret.'
        },
        attributes: {
          description: 'The attributes of the secret.',
          allOf: [
            {
              properties: {
                enabled: {
                  type: 'boolean',
                  description: 'Determines whether the object is enabled.'
                },
                nbf: {
                  'x-ms-client-name': 'NotBefore',
                  type: 'integer',
                  format: 'unixtime',
                  description: 'Not before date in seconds since 1970-01-01T00:00:00Z.'
                },
                exp: {
                  'x-ms-client-name': 'Expires',
                  type: 'integer',
                  format: 'unixtime',
                  description: 'Expiry date in seconds since 1970-01-01T00:00:00Z.'
                },
                created: {
                  type: 'integer',
                  format: 'unixtime',
                  readOnly: true,
                  description: 'Creation time in seconds since 1970-01-01T00:00:00Z.'
                },
                updated: {
                  type: 'integer',
                  format: 'unixtime',
                  readOnly: true,
                  description: 'Last updated time in seconds since 1970-01-01T00:00:00Z.'
                }
              },
              description: 'The object attributes managed by the KeyVault service.',
              type: 'object'
            }
          ],
          type: 'object'
        },
        secretUri: {
          type: 'string',
          description: 'The URI to retrieve the current version of the secret.',
          readOnly: true
        },
        secretUriWithVersion: {
          type: 'string',
          description: 'The URI to retrieve the specific version of the secret.',
          readOnly: true
        }
      },
      type: 'object'
    }
  },
  description: 'Parameters for creating or updating a secret',
  required: [ 'properties' ],
  'x-ms-azure-resource': true,
  type: 'object'
}
" style="position: relative;">{
  properties: {
    tags: {
      type: 'object',
      additionalProperties: { type: 'string' },
      description: 'The tags that will be assigned to the secret. '
    },
    properties: {
      description: 'Properties of the secret',
      properties: {
        value: {
          type: 'string',
          description: "The value of the secret. NOTE: 'value' will never be returned from the service, as APIs using this model are is intended for internal use in ARM deployments. Users should use the data-plane REST service for interaction with vault secrets."
        },
        contentType: {
          type: 'string',
          description: 'The content type of the secret.'
        },
        attributes: {
          description: 'The attributes of the secret.',
          allOf: [
            {
              properties: {
                enabled: {
                  type: 'boolean',
                  description: 'Determines whether the object is enabled.'
                },
                nbf: {
                  'x-ms-client-name': 'NotBefore',
                  type: 'integer',
                  format: 'unixtime',
                  description: 'Not before date in seconds since 1970-01-01T00:00:00Z.'
                },
                exp: {
                  'x-ms-client-name': 'Expires',
                  type: 'integer',
                  format: 'unixtime',
                  description: 'Expiry date in seconds since 1970-01-01T00:00:00Z.'
                },
                created: {
                  type: 'integer',
                  format: 'unixtime',
                  readOnly: true,
                  description: 'Creation time in seconds since 1970-01-01T00:00:00Z.'
                },
                updated: {
                  type: 'integer',
                  format: 'unixtime',
                  readOnly: true,
                  description: 'Last updated time in seconds since 1970-01-01T00:00:00Z.'
                }
              },
              description: 'The object attributes managed by the KeyVault service.',
              type: 'object'
            }
          ],
          type: 'object'
        },
        secretUri: {
          type: 'string',
          description: 'The URI to retrieve the current version of the secret.',
          readOnly: true
        },
        secretUriWithVersion: {
          type: 'string',
          description: 'The URI to retrieve the specific version of the secret.',
          readOnly: true
        }
      },
      type: 'object'
    }
  },
  description: 'Parameters for creating or updating a secret',
  required: [ 'properties' ],
  'x-ms-azure-resource': true,
  type: 'object'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-07-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/keyvault/resource-manager/Microsoft.KeyVault/stable/2022-07-01/secrets.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
