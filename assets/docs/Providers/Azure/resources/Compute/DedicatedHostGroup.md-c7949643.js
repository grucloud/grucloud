// docs/Providers/Azure/resources/Compute/DedicatedHostGroup.md
var frontmatter = {
	"id": "DedicatedHostGroup",
	"title": "DedicatedHostGroup"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or update a dedicated host group.",
			"id": "create-or-update-a-dedicated-host-group",
			"level": 3,
			"children": []
		}, {
			"value": "Create or update a dedicated host group with Ultra SSD support.",
			"id": "create-or-update-a-dedicated-host-group-with-ultra-ssd-support",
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
var contentHtml = `<h1 id="dedicated-host-group">DedicatedHostGroup</h1>
<p>Provides a <strong>DedicatedHostGroup</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-a-dedicated-host-group">Create or update a dedicated host group.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DedicatedHostGroup&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDedicatedHostGroup&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      tags: { department: &quot;finance&quot; },
      zones: [&quot;1&quot;],
      properties: {
        platformFaultDomainCount: 3,
        supportAutomaticPlacement: true,
      },
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DedicatedHostGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">department</span>: <span class="hljs-string">"finance"</span> },
      <span class="hljs-attr">zones</span>: [<span class="hljs-string">"1"</span>],
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">platformFaultDomainCount</span>: <span class="hljs-number">3</span>,
        <span class="hljs-attr">supportAutomaticPlacement</span>: <span class="hljs-literal">true</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h3 id="create-or-update-a-dedicated-host-group-with-ultra-ssd-support">Create or update a dedicated host group with Ultra SSD support.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DedicatedHostGroup&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDedicatedHostGroup&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      tags: { department: &quot;finance&quot; },
      zones: [&quot;1&quot;],
      properties: {
        platformFaultDomainCount: 3,
        supportAutomaticPlacement: true,
        additionalCapabilities: { ultraSSDEnabled: true },
      },
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DedicatedHostGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">department</span>: <span class="hljs-string">"finance"</span> },
      <span class="hljs-attr">zones</span>: [<span class="hljs-string">"1"</span>],
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">platformFaultDomainCount</span>: <span class="hljs-number">3</span>,
        <span class="hljs-attr">supportAutomaticPlacement</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">additionalCapabilities</span>: { <span class="hljs-attr">ultraSSDEnabled</span>: <span class="hljs-literal">true</span> },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        platformFaultDomainCount: {
          type: 'integer',
          format: 'int32',
          minimum: 1,
          description: 'Number of fault domains that the host group can span.'
        },
        hosts: {
          type: 'array',
          items: {
            properties: {
              id: {
                readOnly: true,
                type: 'string',
                description: 'Resource Id'
              }
            },
            'x-ms-azure-resource': true
          },
          readOnly: true,
          description: 'A list of references to all dedicated hosts in the dedicated host group.'
        },
        instanceView: {
          readOnly: true,
          description: 'The dedicated host group instance view, which has the list of instance view of the dedicated hosts under the dedicated host group.',
          properties: {
            hosts: {
              type: 'array',
              items: {
                properties: {
                  name: {
                    type: 'string',
                    readOnly: true,
                    description: 'The name of the dedicated host.'
                  }
                },
                allOf: [
                  {
                    properties: {
                      assetId: {
                        readOnly: true,
                        type: 'string',
                        description: 'Specifies the unique id of the dedicated physical machine on which the dedicated host resides.'
                      },
                      availableCapacity: {
                        description: 'Unutilized capacity of the dedicated host.',
                        properties: {
                          allocatableVMs: {
                            type: 'array',
                            items: {
                              properties: {
                                vmSize: {
                                  type: 'string',
                                  description: 'VM size in terms of which the unutilized capacity is represented.'
                                },
                                count: {
                                  type: 'number',
                                  format: 'double',
                                  description: &quot;Maximum number of VMs of size vmSize that can fit in the dedicated host's remaining capacity.&quot;
                                }
                              },
                              description: 'Represents the dedicated host unutilized capacity in terms of a specific VM size.'
                            },
                            'x-ms-identifiers': [],
                            description: 'The unutilized capacity of the dedicated host represented in terms of each VM size that is allowed to be deployed to the dedicated host.'
                          }
                        }
                      },
                      statuses: {
                        type: 'array',
                        items: {
                          properties: {
                            code: {
                              type: 'string',
                              description: 'The status code.'
                            },
                            level: {
                              type: 'string',
                              description: 'The level code.',
                              enum: [ 'Info', 'Warning', 'Error' ],
                              'x-ms-enum': {
                                name: 'StatusLevelTypes',
                                modelAsString: false
                              }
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
                    description: 'The instance view of a dedicated host.'
                  }
                ],
                description: 'The instance view of a dedicated host that includes the name of the dedicated host. It is used for the response to the instance view of a dedicated host group.'
              },
              'x-ms-identifiers': [ 'name' ],
              description: 'List of instance view of the dedicated hosts under the dedicated host group.'
            }
          }
        },
        supportAutomaticPlacement: {
          type: 'boolean',
          description: &quot;Specifies whether virtual machines or virtual machine scale sets can be placed automatically on the dedicated host group. Automatic placement means resources are allocated on dedicated hosts, that are chosen by Azure, under the dedicated host group. The value is defaulted to 'false' when not provided. <br><br>Minimum api-version: 2020-06-01.&quot;
        },
        additionalCapabilities: {
          type: 'object',
          properties: {
            ultraSSDEnabled: {
              type: 'boolean',
              description: &quot;The flag that enables or disables a capability to have UltraSSD Enabled Virtual Machines on Dedicated Hosts of the Dedicated Host Group. For the Virtual Machines to be UltraSSD Enabled, UltraSSDEnabled flag for the resource needs to be set true as well. The value is defaulted to 'false' when not provided. Please refer to https://docs.microsoft.com/en-us/azure/virtual-machines/disks-enable-ultra-ssd for more details on Ultra SSD feature. <br><br>NOTE: The ultraSSDEnabled setting can only be enabled for Host Groups that are created as zonal. <br><br>Minimum api-version: 2022-03-01.&quot;
            }
          },
          description: 'Enables or disables a capability on the dedicated host group.<br><br>Minimum api-version: 2022-03-01.'
        }
      },
      required: [ 'platformFaultDomainCount' ],
      description: 'Dedicated Host Group Properties.'
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'Availability Zone to use for this host group. Only single zone is supported. The zone can be assigned only during creation. If not provided, the group supports all zones in the region. If provided, enforces each host in the group to be in the same zone.'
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
  description: 'Specifies information about the dedicated host group that the dedicated hosts should be assigned to. <br><br> Currently, a dedicated host can only be added to a dedicated host group at creation time. An existing dedicated host cannot be added to another dedicated host group.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        platformFaultDomainCount: {
          type: 'integer',
          format: 'int32',
          minimum: 1,
          description: 'Number of fault domains that the host group can span.'
        },
        hosts: {
          type: 'array',
          items: {
            properties: {
              id: {
                readOnly: true,
                type: 'string',
                description: 'Resource Id'
              }
            },
            'x-ms-azure-resource': true
          },
          readOnly: true,
          description: 'A list of references to all dedicated hosts in the dedicated host group.'
        },
        instanceView: {
          readOnly: true,
          description: 'The dedicated host group instance view, which has the list of instance view of the dedicated hosts under the dedicated host group.',
          properties: {
            hosts: {
              type: 'array',
              items: {
                properties: {
                  name: {
                    type: 'string',
                    readOnly: true,
                    description: 'The name of the dedicated host.'
                  }
                },
                allOf: [
                  {
                    properties: {
                      assetId: {
                        readOnly: true,
                        type: 'string',
                        description: 'Specifies the unique id of the dedicated physical machine on which the dedicated host resides.'
                      },
                      availableCapacity: {
                        description: 'Unutilized capacity of the dedicated host.',
                        properties: {
                          allocatableVMs: {
                            type: 'array',
                            items: {
                              properties: {
                                vmSize: {
                                  type: 'string',
                                  description: 'VM size in terms of which the unutilized capacity is represented.'
                                },
                                count: {
                                  type: 'number',
                                  format: 'double',
                                  description: "Maximum number of VMs of size vmSize that can fit in the dedicated host's remaining capacity."
                                }
                              },
                              description: 'Represents the dedicated host unutilized capacity in terms of a specific VM size.'
                            },
                            'x-ms-identifiers': [],
                            description: 'The unutilized capacity of the dedicated host represented in terms of each VM size that is allowed to be deployed to the dedicated host.'
                          }
                        }
                      },
                      statuses: {
                        type: 'array',
                        items: {
                          properties: {
                            code: {
                              type: 'string',
                              description: 'The status code.'
                            },
                            level: {
                              type: 'string',
                              description: 'The level code.',
                              enum: [ 'Info', 'Warning', 'Error' ],
                              'x-ms-enum': {
                                name: 'StatusLevelTypes',
                                modelAsString: false
                              }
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
                    description: 'The instance view of a dedicated host.'
                  }
                ],
                description: 'The instance view of a dedicated host that includes the name of the dedicated host. It is used for the response to the instance view of a dedicated host group.'
              },
              'x-ms-identifiers': [ 'name' ],
              description: 'List of instance view of the dedicated hosts under the dedicated host group.'
            }
          }
        },
        supportAutomaticPlacement: {
          type: 'boolean',
          description: "Specifies whether virtual machines or virtual machine scale sets can be placed automatically on the dedicated host group. Automatic placement means resources are allocated on dedicated hosts, that are chosen by Azure, under the dedicated host group. The value is defaulted to 'false' when not provided. &lt;br&gt;&lt;br&gt;Minimum api-version: 2020-06-01."
        },
        additionalCapabilities: {
          type: 'object',
          properties: {
            ultraSSDEnabled: {
              type: 'boolean',
              description: "The flag that enables or disables a capability to have UltraSSD Enabled Virtual Machines on Dedicated Hosts of the Dedicated Host Group. For the Virtual Machines to be UltraSSD Enabled, UltraSSDEnabled flag for the resource needs to be set true as well. The value is defaulted to 'false' when not provided. Please refer to https://docs.microsoft.com/en-us/azure/virtual-machines/disks-enable-ultra-ssd for more details on Ultra SSD feature. &lt;br&gt;&lt;br&gt;NOTE: The ultraSSDEnabled setting can only be enabled for Host Groups that are created as zonal. &lt;br&gt;&lt;br&gt;Minimum api-version: 2022-03-01."
            }
          },
          description: 'Enables or disables a capability on the dedicated host group.&lt;br&gt;&lt;br&gt;Minimum api-version: 2022-03-01.'
        }
      },
      required: [ 'platformFaultDomainCount' ],
      description: 'Dedicated Host Group Properties.'
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'Availability Zone to use for this host group. Only single zone is supported. The zone can be assigned only during creation. If not provided, the group supports all zones in the region. If provided, enforces each host in the group to be in the same zone.'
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
  description: 'Specifies information about the dedicated host group that the dedicated hosts should be assigned to. &lt;br&gt;&lt;br&gt; Currently, a dedicated host can only be added to a dedicated host group at creation time. An existing dedicated host cannot be added to another dedicated host group.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/2022-03-01/dedicatedHost.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
