// docs/Providers/Azure/resources/Compute/VirtualMachineScaleSetExtension.md
var frontmatter = {
	"id": "VirtualMachineScaleSetExtension",
	"title": "VirtualMachineScaleSetExtension"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "VirtualMachineScaleSetExtensions_CreateOrUpdate_MaximumSet_Gen",
			"id": "virtual-machine-scale-set-extensions-create-or-update-maximum-set-gen",
			"level": 3,
			"children": []
		}, {
			"value": "VirtualMachineScaleSetExtensions_CreateOrUpdate_MinimumSet_Gen",
			"id": "virtual-machine-scale-set-extensions-create-or-update-minimum-set-gen",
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
var contentHtml = `<h1 id="virtual-machine-scale-set-extension">VirtualMachineScaleSetExtension</h1>
<p>Provides a <strong>VirtualMachineScaleSetExtension</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="virtual-machine-scale-set-extensions-create-or-update-maximum-set-gen">VirtualMachineScaleSetExtensions_CreateOrUpdate_MaximumSet_Gen</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSetExtension&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSetExtension&quot;,
    properties: () => ({
      name: &quot;{extension-name}&quot;,
      properties: {
        autoUpgradeMinorVersion: true,
        publisher: &quot;{extension-Publisher}&quot;,
        type: &quot;{extension-Type}&quot;,
        typeHandlerVersion: &quot;{handler-version}&quot;,
        settings: {},
        forceUpdateTag: &quot;aaaaaaaaa&quot;,
        enableAutomaticUpgrade: true,
        protectedSettings: {},
        provisionAfterExtensions: [&quot;aa&quot;],
        suppressFailures: true,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      vmScaleSet: &quot;myVirtualMachineScaleSet&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSetExtension"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSetExtension"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">name</span>: <span class="hljs-string">"{extension-name}"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">autoUpgradeMinorVersion</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">publisher</span>: <span class="hljs-string">"{extension-Publisher}"</span>,
        <span class="hljs-attr">type</span>: <span class="hljs-string">"{extension-Type}"</span>,
        <span class="hljs-attr">typeHandlerVersion</span>: <span class="hljs-string">"{handler-version}"</span>,
        <span class="hljs-attr">settings</span>: {},
        <span class="hljs-attr">forceUpdateTag</span>: <span class="hljs-string">"aaaaaaaaa"</span>,
        <span class="hljs-attr">enableAutomaticUpgrade</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">protectedSettings</span>: {},
        <span class="hljs-attr">provisionAfterExtensions</span>: [<span class="hljs-string">"aa"</span>],
        <span class="hljs-attr">suppressFailures</span>: <span class="hljs-literal">true</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">vmScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    }),
  },
];

</code></pre>
<h3 id="virtual-machine-scale-set-extensions-create-or-update-minimum-set-gen">VirtualMachineScaleSetExtensions_CreateOrUpdate_MinimumSet_Gen</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSetExtension&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSetExtension&quot;,
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      vmScaleSet: &quot;myVirtualMachineScaleSet&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSetExtension"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSetExtension"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">vmScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Compute/VirtualMachineScaleSet.md">VirtualMachineScaleSet</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    name: { type: 'string', description: 'The name of the extension.' },
    type: { readOnly: true, type: 'string', description: 'Resource type' },
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        forceUpdateTag: {
          type: 'string',
          description: 'If a value is provided and is different from the previous value, the extension handler will be forced to update even if the extension configuration has not changed.'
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
        provisionAfterExtensions: {
          type: 'array',
          items: { type: 'string' },
          description: 'Collection of extension names after which this extension needs to be provisioned.'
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
      description: 'Describes the properties of a Virtual Machine Scale Set Extension.'
    }
  },
  allOf: [
    {
      properties: {
        id: { readOnly: true, type: 'string', description: 'Resource Id' }
      },
      'x-ms-azure-resource': true
    }
  ],
  description: 'Describes a Virtual Machine Scale Set Extension.'
}
" style="position: relative;">{
  properties: {
    name: { type: 'string', description: 'The name of the extension.' },
    type: { readOnly: true, type: 'string', description: 'Resource type' },
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        forceUpdateTag: {
          type: 'string',
          description: 'If a value is provided and is different from the previous value, the extension handler will be forced to update even if the extension configuration has not changed.'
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
        provisionAfterExtensions: {
          type: 'array',
          items: { type: 'string' },
          description: 'Collection of extension names after which this extension needs to be provisioned.'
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
      description: 'Describes the properties of a Virtual Machine Scale Set Extension.'
    }
  },
  allOf: [
    {
      properties: {
        id: { readOnly: true, type: 'string', description: 'Resource Id' }
      },
      'x-ms-azure-resource': true
    }
  ],
  description: 'Describes a Virtual Machine Scale Set Extension.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/2022-03-01/virtualMachineScaleSet.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
