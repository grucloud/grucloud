// docs/Providers/Azure/resources/Compute/VirtualMachineRunCommandByVirtualMachine.md
var frontmatter = {
	"id": "VirtualMachineRunCommandByVirtualMachine",
	"title": "VirtualMachineRunCommandByVirtualMachine"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or update a run command.",
			"id": "create-or-update-a-run-command",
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
var contentHtml = `<h1 id="virtual-machine-run-command-by-virtual-machine">VirtualMachineRunCommandByVirtualMachine</h1>
<p>Provides a <strong>VirtualMachineRunCommandByVirtualMachine</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-a-run-command">Create or update a run command.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineRunCommandByVirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineRunCommandByVirtualMachine&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        source: { script: &quot;Write-Host Hello World!&quot; },
        parameters: [
          { name: &quot;param1&quot;, value: &quot;value1&quot; },
          { name: &quot;param2&quot;, value: &quot;value2&quot; },
        ],
        asyncExecution: false,
        runAsUser: &quot;user1&quot;,
        runAsPassword: &quot;<runAsPassword>&quot;,
        timeoutInSeconds: 3600,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      vm: &quot;myVirtualMachine&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineRunCommandByVirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineRunCommandByVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">source</span>: { <span class="hljs-attr">script</span>: <span class="hljs-string">"Write-Host Hello World!"</span> },
        <span class="hljs-attr">parameters</span>: [
          { <span class="hljs-attr">name</span>: <span class="hljs-string">"param1"</span>, <span class="hljs-attr">value</span>: <span class="hljs-string">"value1"</span> },
          { <span class="hljs-attr">name</span>: <span class="hljs-string">"param2"</span>, <span class="hljs-attr">value</span>: <span class="hljs-string">"value2"</span> },
        ],
        <span class="hljs-attr">asyncExecution</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">runAsUser</span>: <span class="hljs-string">"user1"</span>,
        <span class="hljs-attr">runAsPassword</span>: <span class="hljs-string">"&lt;runAsPassword&gt;"</span>,
        <span class="hljs-attr">timeoutInSeconds</span>: <span class="hljs-number">3600</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">vm</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Compute/VirtualMachine.md">VirtualMachine</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        source: {
          description: 'The source of the run command script.',
          properties: {
            script: {
              type: 'string',
              description: 'Specifies the script content to be executed on the VM.'
            },
            scriptUri: {
              type: 'string',
              description: 'Specifies the script download location.'
            },
            commandId: {
              type: 'string',
              description: 'Specifies a commandId of predefined built-in script.'
            }
          }
        },
        parameters: {
          type: 'array',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'The run command parameter name.'
              },
              value: {
                type: 'string',
                description: 'The run command parameter value.'
              }
            },
            required: [ 'name', 'value' ],
            description: 'Describes the properties of a run command parameter.'
          },
          'x-ms-identifiers': [ 'name' ],
          description: 'The parameters used by the script.'
        },
        protectedParameters: {
          type: 'array',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'The run command parameter name.'
              },
              value: {
                type: 'string',
                description: 'The run command parameter value.'
              }
            },
            required: [ 'name', 'value' ],
            description: 'Describes the properties of a run command parameter.'
          },
          'x-ms-identifiers': [ 'name' ],
          description: 'The parameters used by the script.'
        },
        asyncExecution: {
          type: 'boolean',
          description: 'Optional. If set to true, provisioning will complete as soon as the script starts and will not wait for script to complete.',
          default: false
        },
        runAsUser: {
          type: 'string',
          description: 'Specifies the user account on the VM when executing the run command.'
        },
        runAsPassword: {
          type: 'string',
          description: 'Specifies the user account password on the VM when executing the run command.'
        },
        timeoutInSeconds: {
          type: 'integer',
          format: 'int32',
          description: 'The timeout in seconds to execute the run command.'
        },
        outputBlobUri: {
          type: 'string',
          description: 'Specifies the Azure storage blob where script output stream will be uploaded.'
        },
        errorBlobUri: {
          type: 'string',
          description: 'Specifies the Azure storage blob where script error stream will be uploaded.'
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The provisioning state, which only appears in the response.'
        },
        instanceView: {
          readOnly: true,
          description: 'The virtual machine run command instance view.',
          properties: {
            executionState: {
              type: 'string',
              description: 'Script execution status.',
              enum: [
                'Unknown',
                'Pending',
                'Running',
                'Failed',
                'Succeeded',
                'TimedOut',
                'Canceled'
              ],
              'x-ms-enum': { name: 'ExecutionState', modelAsString: true }
            },
            executionMessage: {
              type: 'string',
              description: 'Communicate script configuration errors or execution messages.'
            },
            exitCode: {
              type: 'integer',
              format: 'int32',
              description: 'Exit code returned from script execution.'
            },
            output: { type: 'string', description: 'Script output stream.' },
            error: { type: 'string', description: 'Script error stream.' },
            startTime: {
              type: 'string',
              format: 'date-time',
              description: 'Script start time.'
            },
            endTime: {
              type: 'string',
              format: 'date-time',
              description: 'Script end time.'
            },
            statuses: {
              type: 'array',
              items: {
                properties: {
                  code: { type: 'string', description: 'The status code.' },
                  level: {
                    type: 'string',
                    description: 'The level code.',
                    enum: [ 'Info', 'Warning', 'Error' ],
                    'x-ms-enum': { name: 'StatusLevelTypes', modelAsString: false }
                  },
                  displayStatus: {
                    type: 'string',
                    description: 'The short localizable label for the status.'
                  },
                  message: {
                    type: 'string',
                    description: 'The detailed status message, including for alerts and error messages.'
                  },
                  time: {
                    type: 'string',
                    format: 'date-time',
                    description: 'The time of the status.'
                  }
                },
                description: 'Instance view status.'
              },
              'x-ms-identifiers': [],
              description: 'The resource status information.'
            }
          }
        }
      },
      description: 'Describes the properties of a Virtual Machine run command.'
    }
  },
  allOf: [
    {
      description: 'The Resource model definition.',
      properties: {
        id: { readOnly: true, type: 'string', description: 'Resource Id' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type'
        },
        location: { type: 'string', description: 'Resource location' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags'
        }
      },
      required: [ 'location' ],
      'x-ms-azure-resource': true
    }
  ],
  description: 'Describes a Virtual Machine run command.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        source: {
          description: 'The source of the run command script.',
          properties: {
            script: {
              type: 'string',
              description: 'Specifies the script content to be executed on the VM.'
            },
            scriptUri: {
              type: 'string',
              description: 'Specifies the script download location.'
            },
            commandId: {
              type: 'string',
              description: 'Specifies a commandId of predefined built-in script.'
            }
          }
        },
        parameters: {
          type: 'array',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'The run command parameter name.'
              },
              value: {
                type: 'string',
                description: 'The run command parameter value.'
              }
            },
            required: [ 'name', 'value' ],
            description: 'Describes the properties of a run command parameter.'
          },
          'x-ms-identifiers': [ 'name' ],
          description: 'The parameters used by the script.'
        },
        protectedParameters: {
          type: 'array',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'The run command parameter name.'
              },
              value: {
                type: 'string',
                description: 'The run command parameter value.'
              }
            },
            required: [ 'name', 'value' ],
            description: 'Describes the properties of a run command parameter.'
          },
          'x-ms-identifiers': [ 'name' ],
          description: 'The parameters used by the script.'
        },
        asyncExecution: {
          type: 'boolean',
          description: 'Optional. If set to true, provisioning will complete as soon as the script starts and will not wait for script to complete.',
          default: false
        },
        runAsUser: {
          type: 'string',
          description: 'Specifies the user account on the VM when executing the run command.'
        },
        runAsPassword: {
          type: 'string',
          description: 'Specifies the user account password on the VM when executing the run command.'
        },
        timeoutInSeconds: {
          type: 'integer',
          format: 'int32',
          description: 'The timeout in seconds to execute the run command.'
        },
        outputBlobUri: {
          type: 'string',
          description: 'Specifies the Azure storage blob where script output stream will be uploaded.'
        },
        errorBlobUri: {
          type: 'string',
          description: 'Specifies the Azure storage blob where script error stream will be uploaded.'
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The provisioning state, which only appears in the response.'
        },
        instanceView: {
          readOnly: true,
          description: 'The virtual machine run command instance view.',
          properties: {
            executionState: {
              type: 'string',
              description: 'Script execution status.',
              enum: [
                'Unknown',
                'Pending',
                'Running',
                'Failed',
                'Succeeded',
                'TimedOut',
                'Canceled'
              ],
              'x-ms-enum': { name: 'ExecutionState', modelAsString: true }
            },
            executionMessage: {
              type: 'string',
              description: 'Communicate script configuration errors or execution messages.'
            },
            exitCode: {
              type: 'integer',
              format: 'int32',
              description: 'Exit code returned from script execution.'
            },
            output: { type: 'string', description: 'Script output stream.' },
            error: { type: 'string', description: 'Script error stream.' },
            startTime: {
              type: 'string',
              format: 'date-time',
              description: 'Script start time.'
            },
            endTime: {
              type: 'string',
              format: 'date-time',
              description: 'Script end time.'
            },
            statuses: {
              type: 'array',
              items: {
                properties: {
                  code: { type: 'string', description: 'The status code.' },
                  level: {
                    type: 'string',
                    description: 'The level code.',
                    enum: [ 'Info', 'Warning', 'Error' ],
                    'x-ms-enum': { name: 'StatusLevelTypes', modelAsString: false }
                  },
                  displayStatus: {
                    type: 'string',
                    description: 'The short localizable label for the status.'
                  },
                  message: {
                    type: 'string',
                    description: 'The detailed status message, including for alerts and error messages.'
                  },
                  time: {
                    type: 'string',
                    format: 'date-time',
                    description: 'The time of the status.'
                  }
                },
                description: 'Instance view status.'
              },
              'x-ms-identifiers': [],
              description: 'The resource status information.'
            }
          }
        }
      },
      description: 'Describes the properties of a Virtual Machine run command.'
    }
  },
  allOf: [
    {
      description: 'The Resource model definition.',
      properties: {
        id: { readOnly: true, type: 'string', description: 'Resource Id' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type'
        },
        location: { type: 'string', description: 'Resource location' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags'
        }
      },
      required: [ 'location' ],
      'x-ms-azure-resource': true
    }
  ],
  description: 'Describes a Virtual Machine run command.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/2022-03-01/runCommand.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
