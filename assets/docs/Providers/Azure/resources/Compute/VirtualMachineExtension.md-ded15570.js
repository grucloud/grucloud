// docs/Providers/Azure/resources/Compute/VirtualMachineExtension.md
var frontmatter = {
	"id": "VirtualMachineExtension",
	"title": "VirtualMachineExtension"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "VirtualMachineExtensions_CreateOrUpdate_MaximumSet_Gen",
			"id": "virtual-machine-extensions-create-or-update-maximum-set-gen",
			"level": 3,
			"children": []
		}, {
			"value": "VirtualMachineExtensions_CreateOrUpdate_MinimumSet_Gen",
			"id": "virtual-machine-extensions-create-or-update-minimum-set-gen",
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
var contentHtml = `<h1 id="virtual-machine-extension">VirtualMachineExtension</h1>
<p>Provides a <strong>VirtualMachineExtension</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="virtual-machine-extensions-create-or-update-maximum-set-gen">VirtualMachineExtensions_CreateOrUpdate_MaximumSet_Gen</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineExtension&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineExtension&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        autoUpgradeMinorVersion: true,
        publisher: &quot;extPublisher&quot;,
        type: &quot;extType&quot;,
        typeHandlerVersion: &quot;1.2&quot;,
        suppressFailures: true,
        settings: {},
        forceUpdateTag: &quot;a&quot;,
        enableAutomaticUpgrade: true,
        protectedSettings: {},
        instanceView: {
          name: &quot;aaaaaaaaaaaaaaaaa&quot;,
          type: &quot;aaaaaaaaa&quot;,
          typeHandlerVersion: &quot;aaaaaaaaaaaaaaaaaaaaaaaaaa&quot;,
          substatuses: [
            {
              code: &quot;aaaaaaaaaaaaaaaaaaaaaaa&quot;,
              level: &quot;Info&quot;,
              displayStatus: &quot;aaaaaa&quot;,
              message: &quot;a&quot;,
              time: &quot;2021-11-30T12:58:26.522Z&quot;,
            },
          ],
          statuses: [
            {
              code: &quot;aaaaaaaaaaaaaaaaaaaaaaa&quot;,
              level: &quot;Info&quot;,
              displayStatus: &quot;aaaaaa&quot;,
              message: &quot;a&quot;,
              time: &quot;2021-11-30T12:58:26.522Z&quot;,
            },
          ],
        },
      },
      tags: { key9183: &quot;aa&quot; },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      vm: &quot;myVirtualMachine&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineExtension"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineExtension"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">autoUpgradeMinorVersion</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">publisher</span>: <span class="hljs-string">"extPublisher"</span>,
        <span class="hljs-attr">type</span>: <span class="hljs-string">"extType"</span>,
        <span class="hljs-attr">typeHandlerVersion</span>: <span class="hljs-string">"1.2"</span>,
        <span class="hljs-attr">suppressFailures</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">settings</span>: {},
        <span class="hljs-attr">forceUpdateTag</span>: <span class="hljs-string">"a"</span>,
        <span class="hljs-attr">enableAutomaticUpgrade</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">protectedSettings</span>: {},
        <span class="hljs-attr">instanceView</span>: {
          <span class="hljs-attr">name</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaa"</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">"aaaaaaaaa"</span>,
          <span class="hljs-attr">typeHandlerVersion</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaaaaa"</span>,
          <span class="hljs-attr">substatuses</span>: [
            {
              <span class="hljs-attr">code</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaa"</span>,
              <span class="hljs-attr">level</span>: <span class="hljs-string">"Info"</span>,
              <span class="hljs-attr">displayStatus</span>: <span class="hljs-string">"aaaaaa"</span>,
              <span class="hljs-attr">message</span>: <span class="hljs-string">"a"</span>,
              <span class="hljs-attr">time</span>: <span class="hljs-string">"2021-11-30T12:58:26.522Z"</span>,
            },
          ],
          <span class="hljs-attr">statuses</span>: [
            {
              <span class="hljs-attr">code</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaa"</span>,
              <span class="hljs-attr">level</span>: <span class="hljs-string">"Info"</span>,
              <span class="hljs-attr">displayStatus</span>: <span class="hljs-string">"aaaaaa"</span>,
              <span class="hljs-attr">message</span>: <span class="hljs-string">"a"</span>,
              <span class="hljs-attr">time</span>: <span class="hljs-string">"2021-11-30T12:58:26.522Z"</span>,
            },
          ],
        },
      },
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key9183</span>: <span class="hljs-string">"aa"</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">vm</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    }),
  },
];

</code></pre>
<h3 id="virtual-machine-extensions-create-or-update-minimum-set-gen">VirtualMachineExtensions_CreateOrUpdate_MinimumSet_Gen</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineExtension&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineExtension&quot;,
    properties: () => ({ location: &quot;westus&quot; }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      vm: &quot;myVirtualMachine&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineExtension"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineExtension"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span> }),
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
        forceUpdateTag: {
          type: 'string',
          description: 'How the extension handler should be forced to update even if the extension configuration has not changed.'
        },
        publisher: {
          type: 'string',
          description: 'The name of the extension handler publisher.'
        },
        type: {
          type: 'string',
          description: 'Specifies the type of the extension; an example is &quot;CustomScriptExtension&quot;.'
        },
        typeHandlerVersion: {
          type: 'string',
          description: 'Specifies the version of the script handler.'
        },
        autoUpgradeMinorVersion: {
          type: 'boolean',
          description: 'Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.'
        },
        enableAutomaticUpgrade: {
          type: 'boolean',
          description: 'Indicates whether the extension should be automatically upgraded by the platform if there is a newer version of the extension available.'
        },
        settings: {
          type: 'object',
          description: 'Json formatted public settings for the extension.'
        },
        protectedSettings: {
          type: 'object',
          description: 'The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.'
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The provisioning state, which only appears in the response.'
        },
        instanceView: {
          description: 'The virtual machine extension instance view.',
          properties: {
            name: {
              type: 'string',
              description: 'The virtual machine extension name.'
            },
            type: {
              type: 'string',
              description: 'Specifies the type of the extension; an example is &quot;CustomScriptExtension&quot;.'
            },
            typeHandlerVersion: {
              type: 'string',
              description: 'Specifies the version of the script handler.'
            },
            substatuses: {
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
        },
        suppressFailures: {
          type: 'boolean',
          description: 'Indicates whether failures stemming from the extension will be suppressed (Operational failures such as not connecting to the VM will not be suppressed regardless of this value). The default is false.'
        },
        protectedSettingsFromKeyVault: {
          type: 'object',
          description: 'The extensions protected settings that are passed by reference, and consumed from key vault'
        }
      },
      description: 'Describes the properties of a Virtual Machine Extension.'
    }
  },
  allOf: [
    {
      type: 'object',
      description: 'The Resource model definition with location property as optional.',
      properties: {
        location: { type: 'string', description: 'Resource location' },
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
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags'
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  description: 'Describes a Virtual Machine Extension.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        forceUpdateTag: {
          type: 'string',
          description: 'How the extension handler should be forced to update even if the extension configuration has not changed.'
        },
        publisher: {
          type: 'string',
          description: 'The name of the extension handler publisher.'
        },
        type: {
          type: 'string',
          description: 'Specifies the type of the extension; an example is "CustomScriptExtension".'
        },
        typeHandlerVersion: {
          type: 'string',
          description: 'Specifies the version of the script handler.'
        },
        autoUpgradeMinorVersion: {
          type: 'boolean',
          description: 'Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.'
        },
        enableAutomaticUpgrade: {
          type: 'boolean',
          description: 'Indicates whether the extension should be automatically upgraded by the platform if there is a newer version of the extension available.'
        },
        settings: {
          type: 'object',
          description: 'Json formatted public settings for the extension.'
        },
        protectedSettings: {
          type: 'object',
          description: 'The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.'
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The provisioning state, which only appears in the response.'
        },
        instanceView: {
          description: 'The virtual machine extension instance view.',
          properties: {
            name: {
              type: 'string',
              description: 'The virtual machine extension name.'
            },
            type: {
              type: 'string',
              description: 'Specifies the type of the extension; an example is "CustomScriptExtension".'
            },
            typeHandlerVersion: {
              type: 'string',
              description: 'Specifies the version of the script handler.'
            },
            substatuses: {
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
        },
        suppressFailures: {
          type: 'boolean',
          description: 'Indicates whether failures stemming from the extension will be suppressed (Operational failures such as not connecting to the VM will not be suppressed regardless of this value). The default is false.'
        },
        protectedSettingsFromKeyVault: {
          type: 'object',
          description: 'The extensions protected settings that are passed by reference, and consumed from key vault'
        }
      },
      description: 'Describes the properties of a Virtual Machine Extension.'
    }
  },
  allOf: [
    {
      type: 'object',
      description: 'The Resource model definition with location property as optional.',
      properties: {
        location: { type: 'string', description: 'Resource location' },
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
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags'
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  description: 'Describes a Virtual Machine Extension.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/2022-03-01/virtualMachine.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
