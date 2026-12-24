// docs/Providers/Azure/resources/Web/AppServicePlan.md
var frontmatter = {
	"id": "AppServicePlan",
	"title": "AppServicePlan"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create Or Update App Service plan",
			"id": "create-or-update-app-service-plan",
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
var contentHtml = `<h1 id="app-service-plan">AppServicePlan</h1>
<p>Provides a <strong>AppServicePlan</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-app-service-plan">Create Or Update App Service plan</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AppServicePlan&quot;,
    group: &quot;Web&quot;,
    name: &quot;myAppServicePlan&quot;,
    properties: () => ({
      kind: &quot;app&quot;,
      location: &quot;East US&quot;,
      properties: {},
      sku: {
        name: &quot;P1&quot;,
        tier: &quot;Premium&quot;,
        size: &quot;P1&quot;,
        family: &quot;P&quot;,
        capacity: 1,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      hostingEnvironment: &quot;myHostingEnvironment&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AppServicePlan"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Web"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myAppServicePlan"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">kind</span>: <span class="hljs-string">"app"</span>,
      <span class="hljs-attr">location</span>: <span class="hljs-string">"East US"</span>,
      <span class="hljs-attr">properties</span>: {},
      <span class="hljs-attr">sku</span>: {
        <span class="hljs-attr">name</span>: <span class="hljs-string">"P1"</span>,
        <span class="hljs-attr">tier</span>: <span class="hljs-string">"Premium"</span>,
        <span class="hljs-attr">size</span>: <span class="hljs-string">"P1"</span>,
        <span class="hljs-attr">family</span>: <span class="hljs-string">"P"</span>,
        <span class="hljs-attr">capacity</span>: <span class="hljs-number">1</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">hostingEnvironment</span>: <span class="hljs-string">"myHostingEnvironment"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Web/HostingEnvironment.md">HostingEnvironment</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'App Service plan.',
  type: 'object',
  allOf: [
    {
      description: 'Azure resource. This resource is tracked in Azure Resource Manager',
      required: [ 'location' ],
      type: 'object',
      properties: {
        id: { description: 'Resource Id.', type: 'string', readOnly: true },
        name: {
          description: 'Resource Name.',
          type: 'string',
          readOnly: true
        },
        kind: { description: 'Kind of resource.', type: 'string' },
        location: { description: 'Resource Location.', type: 'string' },
        type: {
          description: 'Resource type.',
          type: 'string',
          readOnly: true
        },
        tags: {
          description: 'Resource tags.',
          type: 'object',
          additionalProperties: { type: 'string' }
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'AppServicePlan resource specific properties',
      type: 'object',
      properties: {
        workerTierName: {
          description: 'Target worker tier assigned to the App Service plan.',
          type: 'string'
        },
        status: {
          description: 'App Service plan status.',
          enum: [ 'Ready', 'Pending', 'Creating' ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'StatusOptions', modelAsString: false }
        },
        subscription: {
          description: 'App Service plan subscription.',
          type: 'string',
          readOnly: true
        },
        hostingEnvironmentProfile: {
          description: 'Specification for the App Service Environment to use for the App Service plan.',
          'x-ms-mutability': [ 'create', 'read' ],
          type: 'object',
          properties: {
            id: {
              description: 'Resource ID of the App Service Environment.',
              type: 'string'
            },
            name: {
              description: 'Name of the App Service Environment.',
              type: 'string',
              readOnly: true
            },
            type: {
              description: 'Resource type of the App Service Environment.',
              type: 'string',
              readOnly: true
            }
          }
        },
        maximumNumberOfWorkers: {
          format: 'int32',
          description: 'Maximum number of instances that can be assigned to this App Service plan.',
          type: 'integer',
          readOnly: true
        },
        numberOfWorkers: {
          format: 'int32',
          description: 'The number of instances that are assigned to this App Service plan.',
          type: 'integer',
          readOnly: true
        },
        geoRegion: {
          description: 'Geographical location for the App Service plan.',
          type: 'string',
          readOnly: true
        },
        perSiteScaling: {
          description: 'If <code>true</code>, apps assigned to this App Service plan can be scaled independently.\\n' +
            'If <code>false</code>, apps assigned to this App Service plan will scale to all instances of the plan.',
          default: false,
          type: 'boolean'
        },
        elasticScaleEnabled: {
          description: 'ServerFarm supports ElasticScale. Apps in this plan will scale as if the ServerFarm was ElasticPremium sku',
          type: 'boolean'
        },
        maximumElasticWorkerCount: {
          format: 'int32',
          description: 'Maximum number of total workers allowed for this ElasticScaleEnabled App Service Plan',
          type: 'integer'
        },
        numberOfSites: {
          format: 'int32',
          description: 'Number of apps assigned to this App Service plan.',
          type: 'integer',
          readOnly: true
        },
        isSpot: {
          description: 'If <code>true</code>, this App Service Plan owns spot instances.',
          type: 'boolean'
        },
        spotExpirationTime: {
          format: 'date-time',
          description: 'The time when the server farm expires. Valid only if it is a spot server farm.',
          type: 'string'
        },
        freeOfferExpirationTime: {
          format: 'date-time',
          description: 'The time when the server farm free offer expires.',
          type: 'string'
        },
        resourceGroup: {
          description: 'Resource group of the App Service plan.',
          type: 'string',
          readOnly: true
        },
        reserved: {
          description: 'If Linux app service plan <code>true</code>, <code>false</code> otherwise.',
          default: false,
          type: 'boolean',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        isXenon: {
          description: 'Obsolete: If Hyper-V container app service plan <code>true</code>, <code>false</code> otherwise.',
          default: false,
          type: 'boolean',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        hyperV: {
          description: 'If Hyper-V container app service plan <code>true</code>, <code>false</code> otherwise.',
          default: false,
          type: 'boolean',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        targetWorkerCount: {
          format: 'int32',
          description: 'Scaling worker count.',
          type: 'integer'
        },
        targetWorkerSizeId: {
          format: 'int32',
          description: 'Scaling worker size ID.',
          type: 'integer'
        },
        provisioningState: {
          description: 'Provisioning state of the App Service Plan.',
          enum: [
            'Succeeded',
            'Failed',
            'Canceled',
            'InProgress',
            'Deleting'
          ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: false }
        },
        kubeEnvironmentProfile: {
          description: 'Specification for the Kubernetes Environment to use for the App Service plan.',
          type: 'object',
          properties: {
            id: {
              description: 'Resource ID of the Kubernetes Environment.',
              type: 'string'
            },
            name: {
              description: 'Name of the Kubernetes Environment.',
              type: 'string',
              readOnly: true
            },
            type: {
              description: 'Resource type of the Kubernetes Environment.',
              type: 'string',
              readOnly: true
            }
          }
        },
        zoneRedundant: {
          description: 'If <code>true</code>, this App Service Plan will perform availability zone balancing.\\n' +
            'If <code>false</code>, this App Service Plan will not perform availability zone balancing.',
          default: false,
          type: 'boolean'
        }
      },
      'x-ms-client-flatten': true
    },
    sku: {
      description: 'Description of a SKU for a scalable resource.',
      type: 'object',
      properties: {
        name: { description: 'Name of the resource SKU.', type: 'string' },
        tier: {
          description: 'Service tier of the resource SKU.',
          type: 'string'
        },
        size: {
          description: 'Size specifier of the resource SKU.',
          type: 'string'
        },
        family: {
          description: 'Family code of the resource SKU.',
          type: 'string'
        },
        capacity: {
          format: 'int32',
          description: 'Current number of instances assigned to the resource.',
          type: 'integer'
        },
        skuCapacity: {
          description: 'Min, max, and default scale values of the SKU.',
          type: 'object',
          properties: {
            minimum: {
              format: 'int32',
              description: 'Minimum number of workers for this App Service plan SKU.',
              type: 'integer'
            },
            maximum: {
              format: 'int32',
              description: 'Maximum number of workers for this App Service plan SKU.',
              type: 'integer'
            },
            elasticMaximum: {
              format: 'int32',
              description: 'Maximum number of Elastic workers for this App Service plan SKU.',
              type: 'integer'
            },
            default: {
              format: 'int32',
              description: 'Default number of workers for this App Service plan SKU.',
              type: 'integer'
            },
            scaleType: {
              description: 'Available scale configurations for an App Service plan.',
              type: 'string'
            }
          }
        },
        locations: {
          description: 'Locations of the SKU.',
          type: 'array',
          items: { type: 'string' }
        },
        capabilities: {
          description: 'Capabilities of the SKU, e.g., is traffic manager enabled?',
          type: 'array',
          items: {
            description: 'Describes the capabilities/features allowed for a specific SKU.',
            type: 'object',
            properties: {
              name: {
                description: 'Name of the SKU capability.',
                type: 'string'
              },
              value: {
                description: 'Value of the SKU capability.',
                type: 'string'
              },
              reason: {
                description: 'Reason of the SKU capability.',
                type: 'string'
              }
            }
          },
          'x-ms-identifiers': [ 'name' ]
        }
      }
    },
    extendedLocation: {
      description: 'Extended Location.',
      type: 'object',
      properties: {
        name: { description: 'Name of extended location.', type: 'string' },
        type: {
          description: 'Type of extended location.',
          type: 'string',
          readOnly: true
        }
      }
    }
  }
}
" style="position: relative;">{
  description: 'App Service plan.',
  type: 'object',
  allOf: [
    {
      description: 'Azure resource. This resource is tracked in Azure Resource Manager',
      required: [ 'location' ],
      type: 'object',
      properties: {
        id: { description: 'Resource Id.', type: 'string', readOnly: true },
        name: {
          description: 'Resource Name.',
          type: 'string',
          readOnly: true
        },
        kind: { description: 'Kind of resource.', type: 'string' },
        location: { description: 'Resource Location.', type: 'string' },
        type: {
          description: 'Resource type.',
          type: 'string',
          readOnly: true
        },
        tags: {
          description: 'Resource tags.',
          type: 'object',
          additionalProperties: { type: 'string' }
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'AppServicePlan resource specific properties',
      type: 'object',
      properties: {
        workerTierName: {
          description: 'Target worker tier assigned to the App Service plan.',
          type: 'string'
        },
        status: {
          description: 'App Service plan status.',
          enum: [ 'Ready', 'Pending', 'Creating' ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'StatusOptions', modelAsString: false }
        },
        subscription: {
          description: 'App Service plan subscription.',
          type: 'string',
          readOnly: true
        },
        hostingEnvironmentProfile: {
          description: 'Specification for the App Service Environment to use for the App Service plan.',
          'x-ms-mutability': [ 'create', 'read' ],
          type: 'object',
          properties: {
            id: {
              description: 'Resource ID of the App Service Environment.',
              type: 'string'
            },
            name: {
              description: 'Name of the App Service Environment.',
              type: 'string',
              readOnly: true
            },
            type: {
              description: 'Resource type of the App Service Environment.',
              type: 'string',
              readOnly: true
            }
          }
        },
        maximumNumberOfWorkers: {
          format: 'int32',
          description: 'Maximum number of instances that can be assigned to this App Service plan.',
          type: 'integer',
          readOnly: true
        },
        numberOfWorkers: {
          format: 'int32',
          description: 'The number of instances that are assigned to this App Service plan.',
          type: 'integer',
          readOnly: true
        },
        geoRegion: {
          description: 'Geographical location for the App Service plan.',
          type: 'string',
          readOnly: true
        },
        perSiteScaling: {
          description: 'If &lt;code&gt;true&lt;/code&gt;, apps assigned to this App Service plan can be scaled independently.\\n' +
            'If &lt;code&gt;false&lt;/code&gt;, apps assigned to this App Service plan will scale to all instances of the plan.',
          default: false,
          type: 'boolean'
        },
        elasticScaleEnabled: {
          description: 'ServerFarm supports ElasticScale. Apps in this plan will scale as if the ServerFarm was ElasticPremium sku',
          type: 'boolean'
        },
        maximumElasticWorkerCount: {
          format: 'int32',
          description: 'Maximum number of total workers allowed for this ElasticScaleEnabled App Service Plan',
          type: 'integer'
        },
        numberOfSites: {
          format: 'int32',
          description: 'Number of apps assigned to this App Service plan.',
          type: 'integer',
          readOnly: true
        },
        isSpot: {
          description: 'If &lt;code&gt;true&lt;/code&gt;, this App Service Plan owns spot instances.',
          type: 'boolean'
        },
        spotExpirationTime: {
          format: 'date-time',
          description: 'The time when the server farm expires. Valid only if it is a spot server farm.',
          type: 'string'
        },
        freeOfferExpirationTime: {
          format: 'date-time',
          description: 'The time when the server farm free offer expires.',
          type: 'string'
        },
        resourceGroup: {
          description: 'Resource group of the App Service plan.',
          type: 'string',
          readOnly: true
        },
        reserved: {
          description: 'If Linux app service plan &lt;code&gt;true&lt;/code&gt;, &lt;code&gt;false&lt;/code&gt; otherwise.',
          default: false,
          type: 'boolean',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        isXenon: {
          description: 'Obsolete: If Hyper-V container app service plan &lt;code&gt;true&lt;/code&gt;, &lt;code&gt;false&lt;/code&gt; otherwise.',
          default: false,
          type: 'boolean',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        hyperV: {
          description: 'If Hyper-V container app service plan &lt;code&gt;true&lt;/code&gt;, &lt;code&gt;false&lt;/code&gt; otherwise.',
          default: false,
          type: 'boolean',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        targetWorkerCount: {
          format: 'int32',
          description: 'Scaling worker count.',
          type: 'integer'
        },
        targetWorkerSizeId: {
          format: 'int32',
          description: 'Scaling worker size ID.',
          type: 'integer'
        },
        provisioningState: {
          description: 'Provisioning state of the App Service Plan.',
          enum: [
            'Succeeded',
            'Failed',
            'Canceled',
            'InProgress',
            'Deleting'
          ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: false }
        },
        kubeEnvironmentProfile: {
          description: 'Specification for the Kubernetes Environment to use for the App Service plan.',
          type: 'object',
          properties: {
            id: {
              description: 'Resource ID of the Kubernetes Environment.',
              type: 'string'
            },
            name: {
              description: 'Name of the Kubernetes Environment.',
              type: 'string',
              readOnly: true
            },
            type: {
              description: 'Resource type of the Kubernetes Environment.',
              type: 'string',
              readOnly: true
            }
          }
        },
        zoneRedundant: {
          description: 'If &lt;code&gt;true&lt;/code&gt;, this App Service Plan will perform availability zone balancing.\\n' +
            'If &lt;code&gt;false&lt;/code&gt;, this App Service Plan will not perform availability zone balancing.',
          default: false,
          type: 'boolean'
        }
      },
      'x-ms-client-flatten': true
    },
    sku: {
      description: 'Description of a SKU for a scalable resource.',
      type: 'object',
      properties: {
        name: { description: 'Name of the resource SKU.', type: 'string' },
        tier: {
          description: 'Service tier of the resource SKU.',
          type: 'string'
        },
        size: {
          description: 'Size specifier of the resource SKU.',
          type: 'string'
        },
        family: {
          description: 'Family code of the resource SKU.',
          type: 'string'
        },
        capacity: {
          format: 'int32',
          description: 'Current number of instances assigned to the resource.',
          type: 'integer'
        },
        skuCapacity: {
          description: 'Min, max, and default scale values of the SKU.',
          type: 'object',
          properties: {
            minimum: {
              format: 'int32',
              description: 'Minimum number of workers for this App Service plan SKU.',
              type: 'integer'
            },
            maximum: {
              format: 'int32',
              description: 'Maximum number of workers for this App Service plan SKU.',
              type: 'integer'
            },
            elasticMaximum: {
              format: 'int32',
              description: 'Maximum number of Elastic workers for this App Service plan SKU.',
              type: 'integer'
            },
            default: {
              format: 'int32',
              description: 'Default number of workers for this App Service plan SKU.',
              type: 'integer'
            },
            scaleType: {
              description: 'Available scale configurations for an App Service plan.',
              type: 'string'
            }
          }
        },
        locations: {
          description: 'Locations of the SKU.',
          type: 'array',
          items: { type: 'string' }
        },
        capabilities: {
          description: 'Capabilities of the SKU, e.g., is traffic manager enabled?',
          type: 'array',
          items: {
            description: 'Describes the capabilities/features allowed for a specific SKU.',
            type: 'object',
            properties: {
              name: {
                description: 'Name of the SKU capability.',
                type: 'string'
              },
              value: {
                description: 'Value of the SKU capability.',
                type: 'string'
              },
              reason: {
                description: 'Reason of the SKU capability.',
                type: 'string'
              }
            }
          },
          'x-ms-identifiers': [ 'name' ]
        }
      }
    },
    extendedLocation: {
      description: 'Extended Location.',
      type: 'object',
      properties: {
        name: { description: 'Name of extended location.', type: 'string' },
        type: {
          description: 'Type of extended location.',
          type: 'string',
          readOnly: true
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/web/resource-manager/Microsoft.Web/stable/2022-03-01/AppServicePlans.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
