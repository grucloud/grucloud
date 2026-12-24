// docs/Providers/Azure/resources/Compute/AvailabilitySet.md
var frontmatter = {
	"id": "AvailabilitySet",
	"title": "AvailabilitySet"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create an availability set.",
			"id": "create-an-availability-set",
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
var contentHtml = `<h1 id="availability-set">AvailabilitySet</h1>
<p>Provides a <strong>AvailabilitySet</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-an-availability-set">Create an availability set.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AvailabilitySet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myAvailabilitySet&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        platformFaultDomainCount: 2,
        platformUpdateDomainCount: 20,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualMachines: [&quot;myVirtualMachine&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AvailabilitySet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">platformFaultDomainCount</span>: <span class="hljs-number">2</span>,
        <span class="hljs-attr">platformUpdateDomainCount</span>: <span class="hljs-number">20</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualMachines</span>: [<span class="hljs-string">"myVirtualMachine"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Compute/VirtualMachine.md">VirtualMachine</a></li>
<li><a href="../Compute/ProximityPlacementGroup.md">ProximityPlacementGroup</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        platformUpdateDomainCount: {
          type: 'integer',
          format: 'int32',
          description: 'Update Domain count.'
        },
        platformFaultDomainCount: {
          type: 'integer',
          format: 'int32',
          description: 'Fault Domain count.'
        },
        virtualMachines: {
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource Id' } },
            'x-ms-azure-resource': true
          },
          description: 'A list of references to all virtual machines in the availability set.'
        },
        proximityPlacementGroup: {
          description: 'Specifies information about the proximity placement group that the availability set should be assigned to. <br><br>Minimum api-version: 2018-04-01.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        statuses: {
          readOnly: true,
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
      },
      description: 'The instance view of a resource.'
    },
    sku: {
      description: &quot;Sku of the availability set, only name is required to be set. See AvailabilitySetSkuTypes for possible set of values. Use 'Aligned' for virtual machines with managed disks and 'Classic' for virtual machines with unmanaged disks. Default value is 'Classic'.&quot;,
      properties: {
        name: { type: 'string', description: 'The sku name.' },
        tier: {
          type: 'string',
          description: 'Specifies the tier of virtual machines in a scale set.<br /><br /> Possible Values:<br /><br /> **Standard**<br /><br /> **Basic**'
        },
        capacity: {
          type: 'integer',
          format: 'int64',
          description: 'Specifies the number of virtual machines in the scale set.'
        }
      }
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
  description: 'Specifies information about the availability set that the virtual machine should be assigned to. Virtual machines specified in the same availability set are allocated to different nodes to maximize availability. For more information about availability sets, see [Availability sets overview](https://docs.microsoft.com/azure/virtual-machines/availability-set-overview). <br><br> For more information on Azure planned maintenance, see [Maintenance and updates for Virtual Machines in Azure](https://docs.microsoft.com/azure/virtual-machines/maintenance-and-updates) <br><br> Currently, a VM can only be added to availability set at creation time. An existing VM cannot be added to an availability set.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        platformUpdateDomainCount: {
          type: 'integer',
          format: 'int32',
          description: 'Update Domain count.'
        },
        platformFaultDomainCount: {
          type: 'integer',
          format: 'int32',
          description: 'Fault Domain count.'
        },
        virtualMachines: {
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource Id' } },
            'x-ms-azure-resource': true
          },
          description: 'A list of references to all virtual machines in the availability set.'
        },
        proximityPlacementGroup: {
          description: 'Specifies information about the proximity placement group that the availability set should be assigned to. &lt;br&gt;&lt;br&gt;Minimum api-version: 2018-04-01.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        statuses: {
          readOnly: true,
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
      },
      description: 'The instance view of a resource.'
    },
    sku: {
      description: "Sku of the availability set, only name is required to be set. See AvailabilitySetSkuTypes for possible set of values. Use 'Aligned' for virtual machines with managed disks and 'Classic' for virtual machines with unmanaged disks. Default value is 'Classic'.",
      properties: {
        name: { type: 'string', description: 'The sku name.' },
        tier: {
          type: 'string',
          description: 'Specifies the tier of virtual machines in a scale set.&lt;br /&gt;&lt;br /&gt; Possible Values:&lt;br /&gt;&lt;br /&gt; **Standard**&lt;br /&gt;&lt;br /&gt; **Basic**'
        },
        capacity: {
          type: 'integer',
          format: 'int64',
          description: 'Specifies the number of virtual machines in the scale set.'
        }
      }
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
  description: 'Specifies information about the availability set that the virtual machine should be assigned to. Virtual machines specified in the same availability set are allocated to different nodes to maximize availability. For more information about availability sets, see [Availability sets overview](https://docs.microsoft.com/azure/virtual-machines/availability-set-overview). &lt;br&gt;&lt;br&gt; For more information on Azure planned maintenance, see [Maintenance and updates for Virtual Machines in Azure](https://docs.microsoft.com/azure/virtual-machines/maintenance-and-updates) &lt;br&gt;&lt;br&gt; Currently, a VM can only be added to availability set at creation time. An existing VM cannot be added to an availability set.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/2022-03-01/availabilitySet.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
