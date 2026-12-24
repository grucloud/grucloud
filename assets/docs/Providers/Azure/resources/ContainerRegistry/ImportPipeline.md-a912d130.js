// docs/Providers/Azure/resources/ContainerRegistry/ImportPipeline.md
var frontmatter = {
	"id": "ImportPipeline",
	"title": "ImportPipeline"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "ImportPipelineCreate",
			"id": "import-pipeline-create",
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
var contentHtml = `<h1 id="import-pipeline">ImportPipeline</h1>
<p>Provides a <strong>ImportPipeline</strong> from the <strong>ContainerRegistry</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="import-pipeline-create">ImportPipelineCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ImportPipeline&quot;,
    group: &quot;ContainerRegistry&quot;,
    name: &quot;myImportPipeline&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      identity: {
        type: &quot;UserAssigned&quot;,
        userAssignedIdentities: {
          &quot;/subscriptions/f9d7ebed-adbd-4cb4-b973-aaf82c136138/resourcegroups/myResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/identity2&quot;:
            {},
        },
      },
      properties: {
        source: {
          type: &quot;AzureStorageBlobContainer&quot;,
          uri: &quot;https://accountname.blob.core.windows.net/containername&quot;,
          keyVaultUri: &quot;https://myvault.vault.azure.net/secrets/acrimportsas&quot;,
        },
        options: [
          &quot;OverwriteTags&quot;,
          &quot;DeleteSourceBlobOnSuccess&quot;,
          &quot;ContinueOnErrors&quot;,
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      registry: &quot;myRegistry&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ImportPipeline"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerRegistry"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myImportPipeline"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">identity</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">"UserAssigned"</span>,
        <span class="hljs-attr">userAssignedIdentities</span>: {
          <span class="hljs-string">"/subscriptions/f9d7ebed-adbd-4cb4-b973-aaf82c136138/resourcegroups/myResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/identity2"</span>:
            {},
        },
      },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">source</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">"AzureStorageBlobContainer"</span>,
          <span class="hljs-attr">uri</span>: <span class="hljs-string">"https://accountname.blob.core.windows.net/containername"</span>,
          <span class="hljs-attr">keyVaultUri</span>: <span class="hljs-string">"https://myvault.vault.azure.net/secrets/acrimportsas"</span>,
        },
        <span class="hljs-attr">options</span>: [
          <span class="hljs-string">"OverwriteTags"</span>,
          <span class="hljs-string">"DeleteSourceBlobOnSuccess"</span>,
          <span class="hljs-string">"ContinueOnErrors"</span>,
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">registry</span>: <span class="hljs-string">"myRegistry"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../ManagedIdentity/UserAssignedIdentity.md">UserAssignedIdentity</a></li>
<li><a href="../ContainerRegistry/Registry.md">Registry</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  description: 'An object that represents an import pipeline for a container registry.',
  type: 'object',
  allOf: [
    {
      description: 'The resource model definition for a ARM proxy resource. It will have everything other than required location and tags.',
      properties: {
        id: {
          description: 'The resource ID.',
          type: 'string',
          readOnly: true
        },
        name: {
          description: 'The name of the resource.',
          type: 'string',
          readOnly: true
        },
        type: {
          description: 'The type of the resource.',
          type: 'string',
          readOnly: true
        },
        systemData: {
          description: 'Metadata pertaining to creation and last modification of the resource.',
          type: 'object',
          readOnly: true,
          properties: {
            createdBy: {
              description: 'The identity that created the resource.',
              type: 'string'
            },
            createdByType: {
              description: 'The type of identity that created the resource.',
              enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
              type: 'string',
              'x-ms-enum': { name: 'createdByType', modelAsString: true }
            },
            createdAt: {
              format: 'date-time',
              description: 'The timestamp of resource creation (UTC).',
              type: 'string'
            },
            lastModifiedBy: {
              description: 'The identity that last modified the resource.',
              type: 'string'
            },
            lastModifiedByType: {
              description: 'The type of identity that last modified the resource.',
              enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
              type: 'string',
              'x-ms-enum': { name: 'lastModifiedByType', modelAsString: true }
            },
            lastModifiedAt: {
              format: 'date-time',
              description: 'The timestamp of resource modification (UTC).',
              type: 'string'
            }
          }
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    location: {
      description: 'The location of the import pipeline.',
      type: 'string'
    },
    identity: {
      description: 'The identity of the import pipeline.',
      type: 'object',
      properties: {
        principalId: {
          description: 'The principal ID of resource identity.',
          type: 'string'
        },
        tenantId: { description: 'The tenant ID of resource.', type: 'string' },
        type: {
          description: 'The identity type.',
          enum: [
            'SystemAssigned',
            'UserAssigned',
            'SystemAssigned, UserAssigned',
            'None'
          ],
          type: 'string',
          'x-ms-enum': { name: 'ResourceIdentityType', modelAsString: false }
        },
        userAssignedIdentities: {
          description: 'The list of user identities associated with the resource. The user identity \\r\\n' +
            'dictionary key references will be ARM resource ids in the form: \\r\\n' +
            &quot;'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/\\r\\n&quot; +
            &quot;    providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.&quot;,
          type: 'object',
          additionalProperties: {
            type: 'object',
            properties: {
              principalId: {
                description: 'The principal id of user assigned identity.',
                type: 'string'
              },
              clientId: {
                description: 'The client id of user assigned identity.',
                type: 'string'
              }
            }
          }
        }
      }
    },
    properties: {
      description: 'The properties of the import pipeline.',
      'x-ms-client-flatten': true,
      required: [ 'source' ],
      type: 'object',
      properties: {
        source: {
          description: 'The source properties of the import pipeline.',
          required: [ 'keyVaultUri' ],
          type: 'object',
          properties: {
            type: {
              description: 'The type of source for the import pipeline.',
              default: 'AzureStorageBlobContainer',
              enum: [ 'AzureStorageBlobContainer' ],
              type: 'string',
              'x-ms-enum': { name: 'PipelineSourceType', modelAsString: true }
            },
            uri: {
              description: 'The source uri of the import pipeline.\\r\\n' +
                \`When 'AzureStorageBlob': &quot;https://accountName.blob.core.windows.net/containerName/blobName&quot;\\r\\n\` +
                \`When 'AzureStorageBlobContainer': &quot;https://accountName.blob.core.windows.net/containerName&quot;\`,
              type: 'string'
            },
            keyVaultUri: {
              description: 'They key vault secret uri to obtain the source storage SAS token.',
              type: 'string'
            }
          }
        },
        trigger: {
          description: 'The properties that describe the trigger of the import pipeline.',
          type: 'object',
          properties: {
            sourceTrigger: {
              description: 'The source trigger properties of the pipeline.',
              required: [ 'status' ],
              type: 'object',
              properties: {
                status: {
                  description: 'The current status of the source trigger.',
                  default: 'Enabled',
                  enum: [ 'Enabled', 'Disabled' ],
                  type: 'string',
                  'x-ms-enum': { name: 'TriggerStatus', modelAsString: true }
                }
              }
            }
          }
        },
        options: {
          description: 'The list of all options configured for the pipeline.',
          type: 'array',
          items: {
            enum: [
              'OverwriteTags',
              'OverwriteBlobs',
              'DeleteSourceBlobOnSuccess',
              'ContinueOnErrors'
            ],
            type: 'string',
            'x-ms-enum': { name: 'PipelineOptions', modelAsString: true }
          }
        },
        provisioningState: {
          description: 'The provisioning state of the pipeline at the time the operation was called.',
          enum: [
            'Creating',
            'Updating',
            'Deleting',
            'Succeeded',
            'Failed',
            'Canceled'
          ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'An object that represents an import pipeline for a container registry.'</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">allOf</span>: [
    {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource model definition for a ARM proxy resource. It will have everything other than required location and tags.'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">id</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource ID.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">name</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the resource.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">type</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of the resource.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">systemData</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Metadata pertaining to creation and last modification of the resource.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">createdBy</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity that created the resource.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">createdByType</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of identity that created the resource.'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'User'</span>, <span class="hljs-string">'Application'</span>, <span class="hljs-string">'ManagedIdentity'</span>, <span class="hljs-string">'Key'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'createdByType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
            },
            <span class="hljs-attr">createdAt</span>: {
              <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The timestamp of resource creation (UTC).'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">lastModifiedBy</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity that last modified the resource.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">lastModifiedByType</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of identity that last modified the resource.'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'User'</span>, <span class="hljs-string">'Application'</span>, <span class="hljs-string">'ManagedIdentity'</span>, <span class="hljs-string">'Key'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'lastModifiedByType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
            },
            <span class="hljs-attr">lastModifiedAt</span>: {
              <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The timestamp of resource modification (UTC).'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            }
          }
        }
      },
      <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
    }
  ],
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">location</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The location of the import pipeline.'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
    },
    <span class="hljs-attr">identity</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity of the import pipeline.'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">principalId</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The principal ID of resource identity.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
        },
        <span class="hljs-attr">tenantId</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'The tenant ID of resource.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
        <span class="hljs-attr">type</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity type.'</span>,
          <span class="hljs-attr">enum</span>: [
            <span class="hljs-string">'SystemAssigned'</span>,
            <span class="hljs-string">'UserAssigned'</span>,
            <span class="hljs-string">'SystemAssigned, UserAssigned'</span>,
            <span class="hljs-string">'None'</span>
          ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ResourceIdentityType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span> }
        },
        <span class="hljs-attr">userAssignedIdentities</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The list of user identities associated with the resource. The user identity \\r\\n'</span> +
            <span class="hljs-string">'dictionary key references will be ARM resource ids in the form: \\r\\n'</span> +
            <span class="hljs-string">"'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/\\r\\n"</span> +
            <span class="hljs-string">"    providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'."</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">additionalProperties</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">principalId</span>: {
                <span class="hljs-attr">description</span>: <span class="hljs-string">'The principal id of user assigned identity.'</span>,
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
              },
              <span class="hljs-attr">clientId</span>: {
                <span class="hljs-attr">description</span>: <span class="hljs-string">'The client id of user assigned identity.'</span>,
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
              }
            }
          }
        }
      }
    },
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The properties of the import pipeline.'</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'source'</span> ],
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">source</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The source properties of the import pipeline.'</span>,
          <span class="hljs-attr">required</span>: [ <span class="hljs-string">'keyVaultUri'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">type</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of source for the import pipeline.'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-string">'AzureStorageBlobContainer'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'AzureStorageBlobContainer'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'PipelineSourceType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
            },
            <span class="hljs-attr">uri</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The source uri of the import pipeline.\\r\\n'</span> +
                <span class="hljs-string">\`When 'AzureStorageBlob': "https://accountName.blob.core.windows.net/containerName/blobName"\\r\\n\`</span> +
                <span class="hljs-string">\`When 'AzureStorageBlobContainer': "https://accountName.blob.core.windows.net/containerName"\`</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">keyVaultUri</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'They key vault secret uri to obtain the source storage SAS token.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            }
          }
        },
        <span class="hljs-attr">trigger</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The properties that describe the trigger of the import pipeline.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">sourceTrigger</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The source trigger properties of the pipeline.'</span>,
              <span class="hljs-attr">required</span>: [ <span class="hljs-string">'status'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">status</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The current status of the source trigger.'</span>,
                  <span class="hljs-attr">default</span>: <span class="hljs-string">'Enabled'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Enabled'</span>, <span class="hljs-string">'Disabled'</span> ],
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'TriggerStatus'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                }
              }
            }
          }
        },
        <span class="hljs-attr">options</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The list of all options configured for the pipeline.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
          <span class="hljs-attr">items</span>: {
            <span class="hljs-attr">enum</span>: [
              <span class="hljs-string">'OverwriteTags'</span>,
              <span class="hljs-string">'OverwriteBlobs'</span>,
              <span class="hljs-string">'DeleteSourceBlobOnSuccess'</span>,
              <span class="hljs-string">'ContinueOnErrors'</span>
            ],
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'PipelineOptions'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
          }
        },
        <span class="hljs-attr">provisioningState</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The provisioning state of the pipeline at the time the operation was called.'</span>,
          <span class="hljs-attr">enum</span>: [
            <span class="hljs-string">'Creating'</span>,
            <span class="hljs-string">'Updating'</span>,
            <span class="hljs-string">'Deleting'</span>,
            <span class="hljs-string">'Succeeded'</span>,
            <span class="hljs-string">'Failed'</span>,
            <span class="hljs-string">'Canceled'</span>
          ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ProvisioningState'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-02-01-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/preview/2022-02-01-preview/containerregistry.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
