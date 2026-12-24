// docs/Providers/Azure/resources/KeyVault/Key.md
var frontmatter = {
	"id": "Key",
	"title": "Key"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a key",
			"id": "create-a-key",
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
var contentHtml = `<h1 id="key">Key</h1>
<p>Provides a <strong>Key</strong> from the <strong>KeyVault</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-key">Create a key</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Key&quot;,
    group: &quot;KeyVault&quot;,
    name: &quot;myKey&quot;,
    properties: () => ({ properties: { kty: &quot;RSA&quot; } }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      vault: &quot;myVault&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Key"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"KeyVault"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myKey"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">properties</span>: { <span class="hljs-attr">kty</span>: <span class="hljs-string">"RSA"</span> } }),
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
      description: 'The tags that will be assigned to the key.'
    },
    properties: {
      description: 'The properties of the key to be created.',
      properties: {
        attributes: {
          description: 'The attributes of the key.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Determines whether or not the object is enabled.'
            },
            nbf: {
              'x-ms-client-name': 'NotBefore',
              type: 'integer',
              format: 'int64',
              description: 'Not before date in seconds since 1970-01-01T00:00:00Z.'
            },
            exp: {
              'x-ms-client-name': 'Expires',
              type: 'integer',
              format: 'int64',
              description: 'Expiry date in seconds since 1970-01-01T00:00:00Z.'
            },
            created: {
              type: 'integer',
              format: 'int64',
              readOnly: true,
              description: 'Creation time in seconds since 1970-01-01T00:00:00Z.'
            },
            updated: {
              type: 'integer',
              format: 'int64',
              readOnly: true,
              description: 'Last updated time in seconds since 1970-01-01T00:00:00Z.'
            },
            recoveryLevel: {
              type: 'string',
              description: &quot;The deletion recovery level currently in effect for the object. If it contains 'Purgeable', then the object can be permanently deleted by a privileged user; otherwise, only the system can purge the object at the end of the retention interval.&quot;,
              enum: [
                'Purgeable',
                'Recoverable+Purgeable',
                'Recoverable',
                'Recoverable+ProtectedSubscription'
              ],
              'x-ms-enum': { name: 'DeletionRecoveryLevel', modelAsString: true },
              readOnly: true,
              'x-nullable': false
            },
            exportable: {
              type: 'boolean',
              description: 'Indicates if the private key can be exported.'
            }
          },
          type: 'object'
        },
        kty: {
          type: 'string',
          minLength: 1,
          description: 'The type of the key. For valid values, see JsonWebKeyType.',
          enum: [ 'EC', 'EC-HSM', 'RSA', 'RSA-HSM' ],
          'x-ms-enum': { name: 'JsonWebKeyType', modelAsString: true }
        },
        keyOps: {
          type: 'array',
          items: {
            type: 'string',
            description: 'The permitted JSON web key operations of the key. For more information, see JsonWebKeyOperation.',
            enum: [
              'encrypt', 'decrypt',
              'sign',    'verify',
              'wrapKey', 'unwrapKey',
              'import',  'release'
            ],
            'x-ms-enum': { name: 'JsonWebKeyOperation', modelAsString: true }
          }
        },
        keySize: {
          type: 'integer',
          format: 'int32',
          description: 'The key size in bits. For example: 2048, 3072, or 4096 for RSA.'
        },
        curveName: {
          type: 'string',
          description: 'The elliptic curve name. For valid values, see JsonWebKeyCurveName.',
          enum: [ 'P-256', 'P-384', 'P-521', 'P-256K' ],
          'x-ms-enum': { name: 'JsonWebKeyCurveName', modelAsString: true }
        },
        keyUri: {
          type: 'string',
          description: 'The URI to retrieve the current version of the key.',
          readOnly: true
        },
        keyUriWithVersion: {
          type: 'string',
          description: 'The URI to retrieve the specific version of the key.',
          readOnly: true
        },
        rotationPolicy: {
          description: 'Key rotation policy in response. It will be used for both output and input. Omitted if empty',
          properties: {
            attributes: {
              description: 'The attributes of key rotation policy.',
              properties: {
                created: {
                  type: 'integer',
                  format: 'int64',
                  readOnly: true,
                  description: 'Creation time in seconds since 1970-01-01T00:00:00Z.'
                },
                updated: {
                  type: 'integer',
                  format: 'int64',
                  readOnly: true,
                  description: 'Last updated time in seconds since 1970-01-01T00:00:00Z.'
                },
                expiryTime: {
                  type: 'string',
                  description: &quot;The expiration time for the new key version. It should be in ISO8601 format. Eg: 'P90D', 'P1Y'.&quot;
                }
              },
              type: 'object'
            },
            lifetimeActions: {
              type: 'array',
              items: {
                properties: {
                  trigger: {
                    description: 'The trigger of key rotation policy lifetimeAction.',
                    properties: {
                      timeAfterCreate: {
                        type: 'string',
                        description: &quot;The time duration after key creation to rotate the key. It only applies to rotate. It will be in ISO 8601 duration format. Eg: 'P90D', 'P1Y'.&quot;
                      },
                      timeBeforeExpiry: {
                        type: 'string',
                        description: &quot;The time duration before key expiring to rotate or notify. It will be in ISO 8601 duration format. Eg: 'P90D', 'P1Y'.&quot;
                      }
                    },
                    type: 'object'
                  },
                  action: {
                    description: 'The action of key rotation policy lifetimeAction.',
                    properties: {
                      type: {
                        type: 'string',
                        description: 'The type of action.',
                        enum: [ 'rotate', 'notify' ],
                        'x-ms-enum': {
                          name: 'KeyRotationPolicyActionType',
                          modelAsString: false
                        }
                      }
                    },
                    type: 'object'
                  }
                },
                type: 'object'
              },
              description: 'The lifetimeActions for key rotation action.'
            }
          },
          type: 'object'
        },
        release_policy: {
          description: 'Key release policy in response. It will be used for both output and input. Omitted if empty',
          properties: {
            contentType: {
              description: 'Content type and version of key release policy',
              type: 'string',
              default: 'application/json; charset=utf-8'
            },
            data: {
              description: 'Blob encoding the policy rules under which the key can be released.',
              type: 'string',
              format: 'base64url'
            }
          },
          type: 'object'
        }
      },
      type: 'object'
    }
  },
  description: 'The parameters used to create a key.',
  required: [ 'properties' ],
  'x-ms-azure-resource': true,
  type: 'object'
}
" style="position: relative;">{
  properties: {
    tags: {
      type: 'object',
      additionalProperties: { type: 'string' },
      description: 'The tags that will be assigned to the key.'
    },
    properties: {
      description: 'The properties of the key to be created.',
      properties: {
        attributes: {
          description: 'The attributes of the key.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Determines whether or not the object is enabled.'
            },
            nbf: {
              'x-ms-client-name': 'NotBefore',
              type: 'integer',
              format: 'int64',
              description: 'Not before date in seconds since 1970-01-01T00:00:00Z.'
            },
            exp: {
              'x-ms-client-name': 'Expires',
              type: 'integer',
              format: 'int64',
              description: 'Expiry date in seconds since 1970-01-01T00:00:00Z.'
            },
            created: {
              type: 'integer',
              format: 'int64',
              readOnly: true,
              description: 'Creation time in seconds since 1970-01-01T00:00:00Z.'
            },
            updated: {
              type: 'integer',
              format: 'int64',
              readOnly: true,
              description: 'Last updated time in seconds since 1970-01-01T00:00:00Z.'
            },
            recoveryLevel: {
              type: 'string',
              description: "The deletion recovery level currently in effect for the object. If it contains 'Purgeable', then the object can be permanently deleted by a privileged user; otherwise, only the system can purge the object at the end of the retention interval.",
              enum: [
                'Purgeable',
                'Recoverable+Purgeable',
                'Recoverable',
                'Recoverable+ProtectedSubscription'
              ],
              'x-ms-enum': { name: 'DeletionRecoveryLevel', modelAsString: true },
              readOnly: true,
              'x-nullable': false
            },
            exportable: {
              type: 'boolean',
              description: 'Indicates if the private key can be exported.'
            }
          },
          type: 'object'
        },
        kty: {
          type: 'string',
          minLength: 1,
          description: 'The type of the key. For valid values, see JsonWebKeyType.',
          enum: [ 'EC', 'EC-HSM', 'RSA', 'RSA-HSM' ],
          'x-ms-enum': { name: 'JsonWebKeyType', modelAsString: true }
        },
        keyOps: {
          type: 'array',
          items: {
            type: 'string',
            description: 'The permitted JSON web key operations of the key. For more information, see JsonWebKeyOperation.',
            enum: [
              'encrypt', 'decrypt',
              'sign',    'verify',
              'wrapKey', 'unwrapKey',
              'import',  'release'
            ],
            'x-ms-enum': { name: 'JsonWebKeyOperation', modelAsString: true }
          }
        },
        keySize: {
          type: 'integer',
          format: 'int32',
          description: 'The key size in bits. For example: 2048, 3072, or 4096 for RSA.'
        },
        curveName: {
          type: 'string',
          description: 'The elliptic curve name. For valid values, see JsonWebKeyCurveName.',
          enum: [ 'P-256', 'P-384', 'P-521', 'P-256K' ],
          'x-ms-enum': { name: 'JsonWebKeyCurveName', modelAsString: true }
        },
        keyUri: {
          type: 'string',
          description: 'The URI to retrieve the current version of the key.',
          readOnly: true
        },
        keyUriWithVersion: {
          type: 'string',
          description: 'The URI to retrieve the specific version of the key.',
          readOnly: true
        },
        rotationPolicy: {
          description: 'Key rotation policy in response. It will be used for both output and input. Omitted if empty',
          properties: {
            attributes: {
              description: 'The attributes of key rotation policy.',
              properties: {
                created: {
                  type: 'integer',
                  format: 'int64',
                  readOnly: true,
                  description: 'Creation time in seconds since 1970-01-01T00:00:00Z.'
                },
                updated: {
                  type: 'integer',
                  format: 'int64',
                  readOnly: true,
                  description: 'Last updated time in seconds since 1970-01-01T00:00:00Z.'
                },
                expiryTime: {
                  type: 'string',
                  description: "The expiration time for the new key version. It should be in ISO8601 format. Eg: 'P90D', 'P1Y'."
                }
              },
              type: 'object'
            },
            lifetimeActions: {
              type: 'array',
              items: {
                properties: {
                  trigger: {
                    description: 'The trigger of key rotation policy lifetimeAction.',
                    properties: {
                      timeAfterCreate: {
                        type: 'string',
                        description: "The time duration after key creation to rotate the key. It only applies to rotate. It will be in ISO 8601 duration format. Eg: 'P90D', 'P1Y'."
                      },
                      timeBeforeExpiry: {
                        type: 'string',
                        description: "The time duration before key expiring to rotate or notify. It will be in ISO 8601 duration format. Eg: 'P90D', 'P1Y'."
                      }
                    },
                    type: 'object'
                  },
                  action: {
                    description: 'The action of key rotation policy lifetimeAction.',
                    properties: {
                      type: {
                        type: 'string',
                        description: 'The type of action.',
                        enum: [ 'rotate', 'notify' ],
                        'x-ms-enum': {
                          name: 'KeyRotationPolicyActionType',
                          modelAsString: false
                        }
                      }
                    },
                    type: 'object'
                  }
                },
                type: 'object'
              },
              description: 'The lifetimeActions for key rotation action.'
            }
          },
          type: 'object'
        },
        release_policy: {
          description: 'Key release policy in response. It will be used for both output and input. Omitted if empty',
          properties: {
            contentType: {
              description: 'Content type and version of key release policy',
              type: 'string',
              default: 'application/json; charset=utf-8'
            },
            data: {
              description: 'Blob encoding the policy rules under which the key can be released.',
              type: 'string',
              format: 'base64url'
            }
          },
          type: 'object'
        }
      },
      type: 'object'
    }
  },
  description: 'The parameters used to create a key.',
  required: [ 'properties' ],
  'x-ms-azure-resource': true,
  type: 'object'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-07-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/keyvault/resource-manager/Microsoft.KeyVault/stable/2022-07-01/keys.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
