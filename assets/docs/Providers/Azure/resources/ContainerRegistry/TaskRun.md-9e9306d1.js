// docs/Providers/Azure/resources/ContainerRegistry/TaskRun.md
var frontmatter = {
	"id": "TaskRun",
	"title": "TaskRun"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "TaskRuns_Create",
			"id": "task-runs-create",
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
var contentHtml = `<h1 id="task-run">TaskRun</h1>
<p>Provides a <strong>TaskRun</strong> from the <strong>ContainerRegistry</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="task-runs-create">TaskRuns_Create</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;TaskRun&quot;,
    group: &quot;ContainerRegistry&quot;,
    name: &quot;myTaskRun&quot;,
    properties: () => ({
      properties: {
        forceUpdateTag: &quot;test&quot;,
        runRequest: {
          type: &quot;EncodedTaskRunRequest&quot;,
          encodedTaskContent:
            &quot;c3RlcHM6IAogIC0gY21kOiB7eyAuVmFsdWVzLmNvbW1hbmQgfX0K&quot;,
          encodedValuesContent:
            &quot;Y29tbWFuZDogYmFzaCBlY2hvIHt7LlJ1bi5SZWdpc3RyeX19Cg==&quot;,
          values: [],
          platform: { os: &quot;Linux&quot;, architecture: &quot;amd64&quot; },
          credentials: {},
        },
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"TaskRun"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerRegistry"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myTaskRun"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">forceUpdateTag</span>: <span class="hljs-string">"test"</span>,
        <span class="hljs-attr">runRequest</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">"EncodedTaskRunRequest"</span>,
          <span class="hljs-attr">encodedTaskContent</span>:
            <span class="hljs-string">"c3RlcHM6IAogIC0gY21kOiB7eyAuVmFsdWVzLmNvbW1hbmQgfX0K"</span>,
          <span class="hljs-attr">encodedValuesContent</span>:
            <span class="hljs-string">"Y29tbWFuZDogYmFzaCBlY2hvIHt7LlJ1bi5SZWdpc3RyeX19Cg=="</span>,
          <span class="hljs-attr">values</span>: [],
          <span class="hljs-attr">platform</span>: { <span class="hljs-attr">os</span>: <span class="hljs-string">"Linux"</span>, <span class="hljs-attr">architecture</span>: <span class="hljs-string">"amd64"</span> },
          <span class="hljs-attr">credentials</span>: {},
        },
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
  description: 'The task run that has the ARM resource and properties. \\r\\n' +
    'The task run will have the information of request and result of a run.',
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
    identity: {
      description: 'Identity for the resource.',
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
      description: 'The properties associated with the task run, i.e., request and result of the run',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        provisioningState: {
          description: 'The provisioning state of this task run',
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
        runRequest: {
          description: 'The request (parameters) for the run',
          required: [ 'type' ],
          type: 'object',
          properties: {
            type: {
              description: 'The type of the run request.',
              type: 'string'
            },
            isArchiveEnabled: {
              description: 'The value that indicates whether archiving is enabled for the run or not.',
              default: false,
              type: 'boolean'
            },
            agentPoolName: {
              description: 'The dedicated agent pool for the run.',
              type: 'string'
            },
            logTemplate: {
              description: 'The template that describes the repository and tag information for run log artifact.',
              type: 'string'
            }
          },
          discriminator: 'type'
        },
        runResult: {
          description: 'The result of this task run',
          readOnly: true,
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
                      enum: [
                        'User',
                        'Application',
                        'ManagedIdentity',
                        'Key'
                      ],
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
                      enum: [
                        'User',
                        'Application',
                        'ManagedIdentity',
                        'Key'
                      ],
                      type: 'string',
                      'x-ms-enum': {
                        name: 'lastModifiedByType',
                        modelAsString: true
                      }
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
              description: 'The properties of a run.',
              'x-ms-client-flatten': true,
              type: 'object',
              properties: {
                runId: {
                  description: 'The unique identifier for the run.',
                  type: 'string'
                },
                status: {
                  description: 'The current status of the run.',
                  enum: [
                    'Queued',  'Started',
                    'Running', 'Succeeded',
                    'Failed',  'Canceled',
                    'Error',   'Timeout'
                  ],
                  type: 'string',
                  'x-ms-enum': { name: 'RunStatus', modelAsString: true }
                },
                lastUpdatedTime: {
                  format: 'date-time',
                  description: 'The last updated time for the run.',
                  type: 'string'
                },
                runType: {
                  description: 'The type of run.',
                  enum: [ 'QuickBuild', 'QuickRun', 'AutoBuild', 'AutoRun' ],
                  type: 'string',
                  'x-ms-enum': { name: 'RunType', modelAsString: true }
                },
                agentPoolName: {
                  description: 'The dedicated agent pool for the run.',
                  type: 'string'
                },
                createTime: {
                  format: 'date-time',
                  description: 'The time the run was scheduled.',
                  type: 'string'
                },
                startTime: {
                  format: 'date-time',
                  description: 'The time the run started.',
                  type: 'string'
                },
                finishTime: {
                  format: 'date-time',
                  description: 'The time the run finished.',
                  type: 'string'
                },
                outputImages: {
                  description: 'The list of all images that were generated from the run. This is applicable if the run generates base image dependencies.',
                  type: 'array',
                  items: {
                    description: 'Properties for a registry image.',
                    type: 'object',
                    properties: {
                      registry: {
                        description: 'The registry login server.',
                        type: 'string'
                      },
                      repository: {
                        description: 'The repository name.',
                        type: 'string'
                      },
                      tag: { description: 'The tag name.', type: 'string' },
                      digest: {
                        description: 'The sha256-based digest of the image manifest.',
                        type: 'string'
                      }
                    }
                  },
                  'x-ms-identifiers': [ 'registry' ]
                },
                task: {
                  description: 'The task against which run was scheduled.',
                  type: 'string'
                },
                imageUpdateTrigger: {
                  description: 'The image update trigger that caused the run. This is applicable if the task has base image trigger configured.',
                  type: 'object',
                  properties: {
                    id: {
                      description: 'The unique ID of the trigger.',
                      type: 'string'
                    },
                    timestamp: {
                      format: 'date-time',
                      description: 'The timestamp when the image update happened.',
                      type: 'string'
                    },
                    images: {
                      description: 'The list of image updates that caused the build.',
                      type: 'array',
                      items: {
                        description: 'Properties for a registry image.',
                        type: 'object',
                        properties: {
                          registry: {
                            description: 'The registry login server.',
                            type: 'string'
                          },
                          repository: {
                            description: 'The repository name.',
                            type: 'string'
                          },
                          tag: {
                            description: 'The tag name.',
                            type: 'string'
                          },
                          digest: {
                            description: 'The sha256-based digest of the image manifest.',
                            type: 'string'
                          }
                        }
                      },
                      'x-ms-identifiers': [ 'registry' ]
                    }
                  }
                },
                sourceTrigger: {
                  description: 'The source trigger that caused the run.',
                  type: 'object',
                  properties: {
                    id: {
                      description: 'The unique ID of the trigger.',
                      type: 'string'
                    },
                    eventType: {
                      description: 'The event type of the trigger.',
                      type: 'string'
                    },
                    commitId: {
                      description: 'The unique ID that identifies a commit.',
                      type: 'string'
                    },
                    pullRequestId: {
                      description: 'The unique ID that identifies pull request.',
                      type: 'string'
                    },
                    repositoryUrl: {
                      description: 'The repository URL.',
                      type: 'string'
                    },
                    branchName: {
                      description: 'The branch name in the repository.',
                      type: 'string'
                    },
                    providerType: {
                      description: 'The source control provider type.',
                      type: 'string'
                    }
                  }
                },
                timerTrigger: {
                  description: 'The timer trigger that caused the run.',
                  type: 'object',
                  properties: {
                    timerTriggerName: {
                      description: 'The timer trigger name that caused the run.',
                      type: 'string'
                    },
                    scheduleOccurrence: {
                      description: 'The occurrence that triggered the run.',
                      type: 'string'
                    }
                  }
                },
                platform: {
                  description: 'The platform properties against which the run will happen.',
                  required: [ 'os' ],
                  type: 'object',
                  properties: {
                    os: {
                      description: 'The operating system type required for the run.',
                      enum: [ 'Windows', 'Linux' ],
                      type: 'string',
                      'x-ms-enum': { name: 'OS', modelAsString: true }
                    },
                    architecture: {
                      description: 'The OS architecture.',
                      enum: [ 'amd64', 'x86', '386', 'arm', 'arm64' ],
                      type: 'string',
                      'x-ms-enum': { name: 'Architecture', modelAsString: true }
                    },
                    variant: {
                      description: 'Variant of the CPU.',
                      enum: [ 'v6', 'v7', 'v8' ],
                      type: 'string',
                      'x-ms-enum': { name: 'Variant', modelAsString: true }
                    }
                  }
                },
                agentConfiguration: {
                  description: 'The machine configuration of the run agent.',
                  type: 'object',
                  properties: {
                    cpu: {
                      format: 'int32',
                      description: 'The CPU configuration in terms of number of cores required for the run.',
                      type: 'integer'
                    }
                  }
                },
                sourceRegistryAuth: {
                  description: 'The scope of the credentials that were used to login to the source registry during this run.',
                  type: 'string'
                },
                customRegistries: {
                  description: 'The list of custom registries that were logged in during this run.',
                  type: 'array',
                  items: { type: 'string' }
                },
                runErrorMessage: {
                  description: 'The error message received from backend systems after the run is scheduled.',
                  type: 'string',
                  readOnly: true
                },
                updateTriggerToken: {
                  description: 'The update trigger token passed for the Run.',
                  type: 'string'
                },
                logArtifact: {
                  description: 'The image description for the log artifact.',
                  readOnly: true,
                  type: 'object',
                  properties: {
                    registry: {
                      description: 'The registry login server.',
                      type: 'string'
                    },
                    repository: {
                      description: 'The repository name.',
                      type: 'string'
                    },
                    tag: { description: 'The tag name.', type: 'string' },
                    digest: {
                      description: 'The sha256-based digest of the image manifest.',
                      type: 'string'
                    }
                  }
                },
                provisioningState: {
                  description: 'The provisioning state of a run.',
                  enum: [
                    'Creating',
                    'Updating',
                    'Deleting',
                    'Succeeded',
                    'Failed',
                    'Canceled'
                  ],
                  type: 'string',
                  'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                },
                isArchiveEnabled: {
                  description: 'The value that indicates whether archiving is enabled or not.',
                  default: false,
                  type: 'boolean'
                }
              }
            }
          }
        },
        forceUpdateTag: {
          description: 'How the run should be forced to rerun even if the run request configuration has not changed',
          type: 'string'
        }
      }
    },
    location: { description: 'The location of the resource', type: 'string' }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'The task run that has the ARM resource and properties. \\r\\n'</span> +
    <span class="hljs-string">'The task run will have the information of request and result of a run.'</span>,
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
    <span class="hljs-attr">identity</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Identity for the resource.'</span>,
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
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The properties associated with the task run, i.e., request and result of the run'</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">provisioningState</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The provisioning state of this task run'</span>,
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
        <span class="hljs-attr">runRequest</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The request (parameters) for the run'</span>,
          <span class="hljs-attr">required</span>: [ <span class="hljs-string">'type'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">type</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of the run request.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">isArchiveEnabled</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The value that indicates whether archiving is enabled for the run or not.'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-literal">false</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
            },
            <span class="hljs-attr">agentPoolName</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The dedicated agent pool for the run.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">logTemplate</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The template that describes the repository and tag information for run log artifact.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            }
          },
          <span class="hljs-attr">discriminator</span>: <span class="hljs-string">'type'</span>
        },
        <span class="hljs-attr">runResult</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The result of this task run'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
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
                      <span class="hljs-attr">enum</span>: [
                        <span class="hljs-string">'User'</span>,
                        <span class="hljs-string">'Application'</span>,
                        <span class="hljs-string">'ManagedIdentity'</span>,
                        <span class="hljs-string">'Key'</span>
                      ],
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
                      <span class="hljs-attr">enum</span>: [
                        <span class="hljs-string">'User'</span>,
                        <span class="hljs-string">'Application'</span>,
                        <span class="hljs-string">'ManagedIdentity'</span>,
                        <span class="hljs-string">'Key'</span>
                      ],
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                      <span class="hljs-string">'x-ms-enum'</span>: {
                        <span class="hljs-attr">name</span>: <span class="hljs-string">'lastModifiedByType'</span>,
                        <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
                      }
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
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The properties of a run.'</span>,
              <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">runId</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The unique identifier for the run.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">status</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The current status of the run.'</span>,
                  <span class="hljs-attr">enum</span>: [
                    <span class="hljs-string">'Queued'</span>,  <span class="hljs-string">'Started'</span>,
                    <span class="hljs-string">'Running'</span>, <span class="hljs-string">'Succeeded'</span>,
                    <span class="hljs-string">'Failed'</span>,  <span class="hljs-string">'Canceled'</span>,
                    <span class="hljs-string">'Error'</span>,   <span class="hljs-string">'Timeout'</span>
                  ],
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'RunStatus'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                },
                <span class="hljs-attr">lastUpdatedTime</span>: {
                  <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The last updated time for the run.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">runType</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of run.'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'QuickBuild'</span>, <span class="hljs-string">'QuickRun'</span>, <span class="hljs-string">'AutoBuild'</span>, <span class="hljs-string">'AutoRun'</span> ],
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'RunType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                },
                <span class="hljs-attr">agentPoolName</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The dedicated agent pool for the run.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">createTime</span>: {
                  <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The time the run was scheduled.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">startTime</span>: {
                  <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The time the run started.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">finishTime</span>: {
                  <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The time the run finished.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">outputImages</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The list of all images that were generated from the run. This is applicable if the run generates base image dependencies.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                  <span class="hljs-attr">items</span>: {
                    <span class="hljs-attr">description</span>: <span class="hljs-string">'Properties for a registry image.'</span>,
                    <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                    <span class="hljs-attr">properties</span>: {
                      <span class="hljs-attr">registry</span>: {
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'The registry login server.'</span>,
                        <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                      },
                      <span class="hljs-attr">repository</span>: {
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'The repository name.'</span>,
                        <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                      },
                      <span class="hljs-attr">tag</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'The tag name.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
                      <span class="hljs-attr">digest</span>: {
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'The sha256-based digest of the image manifest.'</span>,
                        <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                      }
                    }
                  },
                  <span class="hljs-string">'x-ms-identifiers'</span>: [ <span class="hljs-string">'registry'</span> ]
                },
                <span class="hljs-attr">task</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The task against which run was scheduled.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">imageUpdateTrigger</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The image update trigger that caused the run. This is applicable if the task has base image trigger configured.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">id</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The unique ID of the trigger.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">timestamp</span>: {
                      <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The timestamp when the image update happened.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">images</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The list of image updates that caused the build.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                      <span class="hljs-attr">items</span>: {
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'Properties for a registry image.'</span>,
                        <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                        <span class="hljs-attr">properties</span>: {
                          <span class="hljs-attr">registry</span>: {
                            <span class="hljs-attr">description</span>: <span class="hljs-string">'The registry login server.'</span>,
                            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                          },
                          <span class="hljs-attr">repository</span>: {
                            <span class="hljs-attr">description</span>: <span class="hljs-string">'The repository name.'</span>,
                            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                          },
                          <span class="hljs-attr">tag</span>: {
                            <span class="hljs-attr">description</span>: <span class="hljs-string">'The tag name.'</span>,
                            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                          },
                          <span class="hljs-attr">digest</span>: {
                            <span class="hljs-attr">description</span>: <span class="hljs-string">'The sha256-based digest of the image manifest.'</span>,
                            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                          }
                        }
                      },
                      <span class="hljs-string">'x-ms-identifiers'</span>: [ <span class="hljs-string">'registry'</span> ]
                    }
                  }
                },
                <span class="hljs-attr">sourceTrigger</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The source trigger that caused the run.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">id</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The unique ID of the trigger.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">eventType</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The event type of the trigger.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">commitId</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The unique ID that identifies a commit.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">pullRequestId</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The unique ID that identifies pull request.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">repositoryUrl</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The repository URL.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">branchName</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The branch name in the repository.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">providerType</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The source control provider type.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    }
                  }
                },
                <span class="hljs-attr">timerTrigger</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The timer trigger that caused the run.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">timerTriggerName</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The timer trigger name that caused the run.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">scheduleOccurrence</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The occurrence that triggered the run.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    }
                  }
                },
                <span class="hljs-attr">platform</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The platform properties against which the run will happen.'</span>,
                  <span class="hljs-attr">required</span>: [ <span class="hljs-string">'os'</span> ],
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">os</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The operating system type required for the run.'</span>,
                      <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Windows'</span>, <span class="hljs-string">'Linux'</span> ],
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                      <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'OS'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                    },
                    <span class="hljs-attr">architecture</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The OS architecture.'</span>,
                      <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'amd64'</span>, <span class="hljs-string">'x86'</span>, <span class="hljs-string">'386'</span>, <span class="hljs-string">'arm'</span>, <span class="hljs-string">'arm64'</span> ],
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                      <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'Architecture'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                    },
                    <span class="hljs-attr">variant</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'Variant of the CPU.'</span>,
                      <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'v6'</span>, <span class="hljs-string">'v7'</span>, <span class="hljs-string">'v8'</span> ],
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                      <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'Variant'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                    }
                  }
                },
                <span class="hljs-attr">agentConfiguration</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The machine configuration of the run agent.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">cpu</span>: {
                      <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>,
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The CPU configuration in terms of number of cores required for the run.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>
                    }
                  }
                },
                <span class="hljs-attr">sourceRegistryAuth</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The scope of the credentials that were used to login to the source registry during this run.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">customRegistries</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The list of custom registries that were logged in during this run.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                  <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
                },
                <span class="hljs-attr">runErrorMessage</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The error message received from backend systems after the run is scheduled.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
                },
                <span class="hljs-attr">updateTriggerToken</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The update trigger token passed for the Run.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">logArtifact</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The image description for the log artifact.'</span>,
                  <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">registry</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The registry login server.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">repository</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The repository name.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">tag</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'The tag name.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
                    <span class="hljs-attr">digest</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The sha256-based digest of the image manifest.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    }
                  }
                },
                <span class="hljs-attr">provisioningState</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The provisioning state of a run.'</span>,
                  <span class="hljs-attr">enum</span>: [
                    <span class="hljs-string">'Creating'</span>,
                    <span class="hljs-string">'Updating'</span>,
                    <span class="hljs-string">'Deleting'</span>,
                    <span class="hljs-string">'Succeeded'</span>,
                    <span class="hljs-string">'Failed'</span>,
                    <span class="hljs-string">'Canceled'</span>
                  ],
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ProvisioningState'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                },
                <span class="hljs-attr">isArchiveEnabled</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The value that indicates whether archiving is enabled or not.'</span>,
                  <span class="hljs-attr">default</span>: <span class="hljs-literal">false</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
                }
              }
            }
          }
        },
        <span class="hljs-attr">forceUpdateTag</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'How the run should be forced to rerun even if the run request configuration has not changed'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
        }
      }
    },
    <span class="hljs-attr">location</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'The location of the resource'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2019-06-01-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/preview/2019-06-01-preview/containerregistry_build.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
