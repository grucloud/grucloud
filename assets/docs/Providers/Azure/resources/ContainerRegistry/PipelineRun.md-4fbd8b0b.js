// docs/Providers/Azure/resources/ContainerRegistry/PipelineRun.md
var frontmatter = {
	"id": "PipelineRun",
	"title": "PipelineRun"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "PipelineRunCreate_Export",
			"id": "pipeline-run-create-export",
			"level": 3,
			"children": []
		}, {
			"value": "PipelineRunCreate_Import",
			"id": "pipeline-run-create-import",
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
var contentHtml = `<h1 id="pipeline-run">PipelineRun</h1>
<p>Provides a <strong>PipelineRun</strong> from the <strong>ContainerRegistry</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="pipeline-run-create-export">PipelineRunCreate_Export</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;PipelineRun&quot;,
    group: &quot;ContainerRegistry&quot;,
    name: &quot;myPipelineRun&quot;,
    properties: () => ({
      properties: {
        request: {
          pipelineResourceId:
            &quot;/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/myResourceGroup/providers/Microsoft.ContainerRegistry/registries/myRegistry/exportPipelines/myExportPipeline&quot;,
          target: { type: &quot;AzureStorageBlob&quot;, name: &quot;myblob.tar.gz&quot; },
          artifacts: [
            &quot;sourceRepository/hello-world&quot;,
            &quot;sourceRepository2@sha256:00000000000000000000000000000000000&quot;,
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      registry: &quot;myRegistry&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"PipelineRun"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerRegistry"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myPipelineRun"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">request</span>: {
          <span class="hljs-attr">pipelineResourceId</span>:
            <span class="hljs-string">"/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/myResourceGroup/providers/Microsoft.ContainerRegistry/registries/myRegistry/exportPipelines/myExportPipeline"</span>,
          <span class="hljs-attr">target</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"AzureStorageBlob"</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"myblob.tar.gz"</span> },
          <span class="hljs-attr">artifacts</span>: [
            <span class="hljs-string">"sourceRepository/hello-world"</span>,
            <span class="hljs-string">"sourceRepository2@sha256:00000000000000000000000000000000000"</span>,
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">registry</span>: <span class="hljs-string">"myRegistry"</span>,
    }),
  },
];

</code></pre>
<h3 id="pipeline-run-create-import">PipelineRunCreate_Import</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;PipelineRun&quot;,
    group: &quot;ContainerRegistry&quot;,
    name: &quot;myPipelineRun&quot;,
    properties: () => ({
      properties: {
        request: {
          pipelineResourceId:
            &quot;/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/myResourceGroup/providers/Microsoft.ContainerRegistry/registries/myRegistry/importPipelines/myImportPipeline&quot;,
          source: { type: &quot;AzureStorageBlob&quot;, name: &quot;myblob.tar.gz&quot; },
          catalogDigest: &quot;sha256@&quot;,
        },
        forceUpdateTag: &quot;2020-03-04T17:23:21.9261521+00:00&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      registry: &quot;myRegistry&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"PipelineRun"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerRegistry"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myPipelineRun"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">request</span>: {
          <span class="hljs-attr">pipelineResourceId</span>:
            <span class="hljs-string">"/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/myResourceGroup/providers/Microsoft.ContainerRegistry/registries/myRegistry/importPipelines/myImportPipeline"</span>,
          <span class="hljs-attr">source</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"AzureStorageBlob"</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"myblob.tar.gz"</span> },
          <span class="hljs-attr">catalogDigest</span>: <span class="hljs-string">"sha256@"</span>,
        },
        <span class="hljs-attr">forceUpdateTag</span>: <span class="hljs-string">"2020-03-04T17:23:21.9261521+00:00"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">registry</span>: <span class="hljs-string">"myRegistry"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../ContainerRegistry/Registry.md">Registry</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  description: 'An object that represents a pipeline run for a container registry.',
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
    properties: {
      description: 'The properties of a pipeline run.',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        provisioningState: {
          description: 'The provisioning state of a pipeline run.',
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
        },
        request: {
          description: 'The request parameters for a pipeline run.',
          type: 'object',
          properties: {
            pipelineResourceId: {
              description: 'The resource ID of the pipeline to run.',
              type: 'string'
            },
            artifacts: {
              description: 'List of source artifacts to be transferred by the pipeline. \\r\\n' +
                &quot;Specify an image by repository ('hello-world'). This will use the 'latest' tag.\\r\\n&quot; +
                &quot;Specify an image by tag ('hello-world:latest').\\r\\n&quot; +
                &quot;Specify an image by sha256-based manifest digest ('hello-world@sha256:abc123').&quot;,
              type: 'array',
              items: { type: 'string' }
            },
            source: {
              description: 'The source properties of the pipeline run.',
              type: 'object',
              properties: {
                type: {
                  description: 'The type of the source.',
                  default: 'AzureStorageBlob',
                  enum: [ 'AzureStorageBlob' ],
                  type: 'string',
                  'x-ms-enum': {
                    name: 'PipelineRunSourceType',
                    modelAsString: true
                  }
                },
                name: {
                  description: 'The name of the source.',
                  type: 'string'
                }
              }
            },
            target: {
              description: 'The target properties of the pipeline run.',
              type: 'object',
              properties: {
                type: {
                  description: 'The type of the target.',
                  default: 'AzureStorageBlob',
                  enum: [ 'AzureStorageBlob' ],
                  type: 'string',
                  'x-ms-enum': {
                    name: 'PipelineRunTargetType',
                    modelAsString: true
                  }
                },
                name: {
                  description: 'The name of the target.',
                  type: 'string'
                }
              }
            },
            catalogDigest: {
              description: 'The digest of the tar used to transfer the artifacts.',
              type: 'string'
            }
          }
        },
        response: {
          description: 'The response of a pipeline run.',
          readOnly: true,
          type: 'object',
          properties: {
            status: {
              description: 'The current status of the pipeline run.',
              type: 'string'
            },
            importedArtifacts: {
              description: 'The artifacts imported in the pipeline run.',
              type: 'array',
              items: { type: 'string' }
            },
            progress: {
              description: 'The current progress of the copy operation.',
              type: 'object',
              properties: {
                percentage: {
                  description: 'The percentage complete of the copy operation.',
                  type: 'string'
                }
              }
            },
            startTime: {
              format: 'date-time',
              description: 'The time the pipeline run started.',
              type: 'string'
            },
            finishTime: {
              format: 'date-time',
              description: 'The time the pipeline run finished.',
              type: 'string'
            },
            source: {
              description: 'The source of the pipeline run.',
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
            target: {
              description: 'The target of the pipeline run.',
              required: [ 'keyVaultUri' ],
              type: 'object',
              properties: {
                type: {
                  description: 'The type of target for the export pipeline.',
                  type: 'string'
                },
                uri: {
                  description: 'The target uri of the export pipeline.\\r\\n' +
                    \`When 'AzureStorageBlob': &quot;https://accountName.blob.core.windows.net/containerName/blobName&quot;\\r\\n\` +
                    \`When 'AzureStorageBlobContainer':  &quot;https://accountName.blob.core.windows.net/containerName&quot;\`,
                  type: 'string'
                },
                keyVaultUri: {
                  description: 'They key vault secret uri to obtain the target storage SAS token.',
                  type: 'string'
                }
              }
            },
            catalogDigest: {
              description: 'The digest of the tar used to transfer the artifacts.',
              type: 'string'
            },
            trigger: {
              description: 'The trigger that caused the pipeline run.',
              type: 'object',
              properties: {
                sourceTrigger: {
                  description: 'The source trigger that caused the pipeline run.',
                  type: 'object',
                  properties: {
                    timestamp: {
                      format: 'date-time',
                      description: 'The timestamp when the source update happened.',
                      type: 'string'
                    }
                  }
                }
              }
            },
            pipelineRunErrorMessage: {
              description: 'The detailed error message for the pipeline run in the case of failure.',
              type: 'string'
            }
          }
        },
        forceUpdateTag: {
          description: 'How the pipeline run should be forced to recreate even if the pipeline run configuration has not changed.',
          type: 'string'
        }
      }
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'An object that represents a pipeline run for a container registry.'</span>,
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
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The properties of a pipeline run.'</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">provisioningState</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The provisioning state of a pipeline run.'</span>,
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
        },
        <span class="hljs-attr">request</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The request parameters for a pipeline run.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">pipelineResourceId</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource ID of the pipeline to run.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">artifacts</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'List of source artifacts to be transferred by the pipeline. \\r\\n'</span> +
                <span class="hljs-string">"Specify an image by repository ('hello-world'). This will use the 'latest' tag.\\r\\n"</span> +
                <span class="hljs-string">"Specify an image by tag ('hello-world:latest').\\r\\n"</span> +
                <span class="hljs-string">"Specify an image by sha256-based manifest digest ('hello-world@sha256:abc123')."</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
              <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
            },
            <span class="hljs-attr">source</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The source properties of the pipeline run.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">type</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of the source.'</span>,
                  <span class="hljs-attr">default</span>: <span class="hljs-string">'AzureStorageBlob'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'AzureStorageBlob'</span> ],
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-string">'x-ms-enum'</span>: {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">'PipelineRunSourceType'</span>,
                    <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
                  }
                },
                <span class="hljs-attr">name</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the source.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                }
              }
            },
            <span class="hljs-attr">target</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The target properties of the pipeline run.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">type</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of the target.'</span>,
                  <span class="hljs-attr">default</span>: <span class="hljs-string">'AzureStorageBlob'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'AzureStorageBlob'</span> ],
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-string">'x-ms-enum'</span>: {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">'PipelineRunTargetType'</span>,
                    <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
                  }
                },
                <span class="hljs-attr">name</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the target.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                }
              }
            },
            <span class="hljs-attr">catalogDigest</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The digest of the tar used to transfer the artifacts.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            }
          }
        },
        <span class="hljs-attr">response</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The response of a pipeline run.'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">status</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The current status of the pipeline run.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">importedArtifacts</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The artifacts imported in the pipeline run.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
              <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
            },
            <span class="hljs-attr">progress</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The current progress of the copy operation.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">percentage</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The percentage complete of the copy operation.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                }
              }
            },
            <span class="hljs-attr">startTime</span>: {
              <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The time the pipeline run started.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">finishTime</span>: {
              <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The time the pipeline run finished.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">source</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The source of the pipeline run.'</span>,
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
            <span class="hljs-attr">target</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The target of the pipeline run.'</span>,
              <span class="hljs-attr">required</span>: [ <span class="hljs-string">'keyVaultUri'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">type</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of target for the export pipeline.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">uri</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The target uri of the export pipeline.\\r\\n'</span> +
                    <span class="hljs-string">\`When 'AzureStorageBlob': "https://accountName.blob.core.windows.net/containerName/blobName"\\r\\n\`</span> +
                    <span class="hljs-string">\`When 'AzureStorageBlobContainer':  "https://accountName.blob.core.windows.net/containerName"\`</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">keyVaultUri</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'They key vault secret uri to obtain the target storage SAS token.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                }
              }
            },
            <span class="hljs-attr">catalogDigest</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The digest of the tar used to transfer the artifacts.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">trigger</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The trigger that caused the pipeline run.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">sourceTrigger</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The source trigger that caused the pipeline run.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">timestamp</span>: {
                      <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The timestamp when the source update happened.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    }
                  }
                }
              }
            },
            <span class="hljs-attr">pipelineRunErrorMessage</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The detailed error message for the pipeline run in the case of failure.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            }
          }
        },
        <span class="hljs-attr">forceUpdateTag</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'How the pipeline run should be forced to recreate even if the pipeline run configuration has not changed.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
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
