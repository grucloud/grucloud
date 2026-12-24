// docs/Providers/Azure/resources/ContainerService/ManagedClusterSnapshot.md
var frontmatter = {
	"id": "ManagedClusterSnapshot",
	"title": "ManagedClusterSnapshot"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create/Update Managed Cluster Snapshot",
			"id": "create-update-managed-cluster-snapshot",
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
var contentHtml = `<h1 id="managed-cluster-snapshot">ManagedClusterSnapshot</h1>
<p>Provides a <strong>ManagedClusterSnapshot</strong> from the <strong>ContainerService</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-update-managed-cluster-snapshot">Create/Update Managed Cluster Snapshot</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ManagedClusterSnapshot&quot;,
    group: &quot;ContainerService&quot;,
    name: &quot;myManagedClusterSnapshot&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      tags: { key1: &quot;val1&quot;, key2: &quot;val2&quot; },
      properties: {
        creationData: {
          sourceResourceId:
            &quot;/subscriptions/subid1/resourcegroups/rg1/providers/Microsoft.ContainerService/managedClusters/cluster1&quot;,
        },
      },
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ManagedClusterSnapshot"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerService"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myManagedClusterSnapshot"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"val1"</span>, <span class="hljs-attr">key2</span>: <span class="hljs-string">"val2"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">sourceResourceId</span>:
            <span class="hljs-string">"/subscriptions/subid1/resourcegroups/rg1/providers/Microsoft.ContainerService/managedClusters/cluster1"</span>,
        },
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
<pre><code class="language-js hljs" data-code="{
  type: 'object',
  properties: {
    properties: {
      description: 'Properties of a managed cluster snapshot.',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        creationData: {
          description: 'CreationData to be used to specify the source resource ID to create this snapshot.',
          type: 'object',
          properties: {
            sourceResourceId: {
              type: 'string',
              description: 'This is the ARM ID of the source object to be used to create the target object.'
            }
          }
        },
        snapshotType: {
          type: 'string',
          default: 'NodePool',
          enum: [ 'NodePool', 'ManagedCluster' ],
          'x-ms-enum': {
            name: 'SnapshotType',
            modelAsString: true,
            values: [
              {
                value: 'NodePool',
                description: 'The snapshot is a snapshot of a node pool.'
              },
              {
                value: 'ManagedCluster',
                description: 'The snapshot is a snapshot of a managed cluster.'
              }
            ]
          },
          description: 'The type of a snapshot. The default is NodePool.'
        },
        managedClusterPropertiesReadOnly: {
          description: 'What the properties will be showed when getting managed cluster snapshot. Those properties are read-only.',
          type: 'object',
          readOnly: true,
          properties: {
            kubernetesVersion: {
              type: 'string',
              description: 'The current kubernetes version.'
            },
            sku: {
              type: 'object',
              description: 'The current managed cluster sku.',
              properties: {
                name: {
                  type: 'string',
                  description: 'The name of a managed cluster SKU.',
                  enum: [ 'Basic' ],
                  'x-ms-enum': {
                    name: 'ManagedClusterSKUName',
                    modelAsString: true
                  }
                },
                tier: {
                  type: 'string',
                  title: 'The tier of a managed cluster SKU.',
                  description: &quot;If not specified, the default is 'Free'. See [uptime SLA](https://docs.microsoft.com/azure/aks/uptime-sla) for more details.&quot;,
                  enum: [ 'Paid', 'Free' ],
                  'x-ms-enum': {
                    name: 'ManagedClusterSKUTier',
                    modelAsString: true,
                    values: [
                      {
                        value: 'Paid',
                        description: &quot;Guarantees 99.95% availability of the Kubernetes API server endpoint for clusters that use Availability Zones and 99.9% of availability for clusters that don't use Availability Zones.&quot;
                      },
                      {
                        value: 'Free',
                        description: 'No guaranteed SLA, no additional charges. Free tier clusters have an SLO of 99.5%.'
                      }
                    ]
                  }
                }
              }
            },
            enableRbac: {
              type: 'boolean',
              description: 'Whether the cluster has enabled Kubernetes Role-Based Access Control or not.'
            },
            networkProfile: {
              type: 'object',
              description: 'The current network profile.',
              readOnly: true,
              properties: {
                networkPlugin: {
                  description: 'networkPlugin for managed cluster snapshot.',
                  type: 'string',
                  enum: [ 'azure', 'kubenet', 'none' ],
                  default: 'kubenet',
                  'x-ms-enum': {
                    name: 'NetworkPlugin',
                    modelAsString: true,
                    values: [
                      {
                        value: 'azure',
                        description: 'Use the Azure CNI network plugin. See [Azure CNI (advanced) networking](https://docs.microsoft.com/azure/aks/concepts-network#azure-cni-advanced-networking) for more information.'
                      },
                      {
                        value: 'kubenet',
                        description: 'Use the Kubenet network plugin. See [Kubenet (basic) networking](https://docs.microsoft.com/azure/aks/concepts-network#kubenet-basic-networking) for more information.'
                      },
                      {
                        value: 'none',
                        description: 'Do not use a network plugin. A custom CNI will need to be installed after cluster creation for networking functionality.'
                      }
                    ]
                  }
                },
                networkPluginMode: {
                  description: 'NetworkPluginMode for managed cluster snapshot.',
                  type: 'string',
                  enum: [ 'Overlay' ],
                  'x-ms-enum': {
                    name: 'NetworkPluginMode',
                    modelAsString: true,
                    values: [
                      {
                        value: 'Overlay',
                        description: 'Pods are given IPs from the PodCIDR address space but use Azure Routing Domains rather than Kubenet reference plugins host-local and bridge.'
                      }
                    ]
                  }
                },
                networkPolicy: {
                  description: 'networkPolicy for managed cluster snapshot.',
                  type: 'string',
                  enum: [ 'calico', 'azure' ],
                  'x-ms-enum': {
                    name: 'NetworkPolicy',
                    modelAsString: true,
                    values: [
                      {
                        value: 'calico',
                        description: 'Use Calico network policies. See [differences between Azure and Calico policies](https://docs.microsoft.com/azure/aks/use-network-policies#differences-between-azure-and-calico-policies-and-their-capabilities) for more information.'
                      },
                      {
                        value: 'azure',
                        description: 'Use Azure network policies. See [differences between Azure and Calico policies](https://docs.microsoft.com/azure/aks/use-network-policies#differences-between-azure-and-calico-policies-and-their-capabilities) for more information.'
                      }
                    ]
                  }
                },
                networkMode: {
                  description: 'networkMode for managed cluster snapshot.',
                  type: 'string',
                  enum: [ 'transparent', 'bridge' ],
                  'x-ms-enum': {
                    name: 'networkMode',
                    modelAsString: true,
                    values: [
                      {
                        value: 'transparent',
                        description: 'No bridge is created. Intra-VM Pod to Pod communication is through IP routes created by Azure CNI. See [Transparent Mode](https://docs.microsoft.com/azure/aks/faq#transparent-mode) for more information.'
                      },
                      {
                        value: 'bridge',
                        description: 'This is no longer supported'
                      }
                    ]
                  },
                  title: 'The network mode Azure CNI is configured with.'
                },
                loadBalancerSku: {
                  description: 'loadBalancerSku for managed cluster snapshot.',
                  type: 'string',
                  enum: [ 'standard', 'basic' ],
                  'x-ms-enum': {
                    name: 'loadBalancerSku',
                    modelAsString: true,
                    values: [
                      {
                        value: 'standard',
                        description: 'Use a a standard Load Balancer. This is the recommended Load Balancer SKU. For more information about on working with the load balancer in the managed cluster, see the [standard Load Balancer](https://docs.microsoft.com/azure/aks/load-balancer-standard) article.'
                      },
                      {
                        value: 'basic',
                        description: 'Use a basic Load Balancer with limited functionality.'
                      }
                    ]
                  },
                  title: 'The load balancer sku for the managed cluster.'
                }
              }
            }
          }
        }
      }
    }
  },
  allOf: [
    {
      title: 'Tracked Resource',
      description: &quot;The resource model definition for an Azure Resource Manager tracked top level resource which has 'tags' and a 'location'&quot;,
      type: 'object',
      properties: {
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          'x-ms-mutability': [ 'read', 'create', 'update' ],
          description: 'Resource tags.'
        },
        location: {
          type: 'string',
          'x-ms-mutability': [ 'read', 'create' ],
          description: 'The geo-location where the resource lives'
        }
      },
      required: [ 'location' ],
      allOf: [
        {
          title: 'Resource',
          description: 'Common fields that are returned in the response for all Azure Resource Manager resources',
          type: 'object',
          properties: {
            id: {
              readOnly: true,
              type: 'string',
              description: 'Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}'
            },
            name: {
              readOnly: true,
              type: 'string',
              description: 'The name of the resource'
            },
            type: {
              readOnly: true,
              type: 'string',
              description: 'The type of the resource. E.g. &quot;Microsoft.Compute/virtualMachines&quot; or &quot;Microsoft.Storage/storageAccounts&quot;'
            },
            systemData: {
              readOnly: true,
              type: 'object',
              description: 'Azure Resource Manager metadata containing createdBy and modifiedBy information.',
              properties: {
                createdBy: {
                  type: 'string',
                  description: 'The identity that created the resource.'
                },
                createdByType: {
                  type: 'string',
                  description: 'The type of identity that created the resource.',
                  enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
                  'x-ms-enum': { name: 'createdByType', modelAsString: true }
                },
                createdAt: {
                  type: 'string',
                  format: 'date-time',
                  description: 'The timestamp of resource creation (UTC).'
                },
                lastModifiedBy: {
                  type: 'string',
                  description: 'The identity that last modified the resource.'
                },
                lastModifiedByType: {
                  type: 'string',
                  description: 'The type of identity that last modified the resource.',
                  enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
                  'x-ms-enum': { name: 'createdByType', modelAsString: true }
                },
                lastModifiedAt: {
                  type: 'string',
                  format: 'date-time',
                  description: 'The timestamp of resource last modification (UTC)'
                }
              }
            }
          },
          'x-ms-azure-resource': true
        }
      ]
    }
  ],
  description: 'A managed cluster snapshot resource.'
}
" style="position: relative;">{
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Properties of a managed cluster snapshot.'</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'CreationData to be used to specify the source resource ID to create this snapshot.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">sourceResourceId</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'This is the ARM ID of the source object to be used to create the target object.'</span>
            }
          }
        },
        <span class="hljs-attr">snapshotType</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">default</span>: <span class="hljs-string">'NodePool'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'NodePool'</span>, <span class="hljs-string">'ManagedCluster'</span> ],
          <span class="hljs-string">'x-ms-enum'</span>: {
            <span class="hljs-attr">name</span>: <span class="hljs-string">'SnapshotType'</span>,
            <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">values</span>: [
              {
                <span class="hljs-attr">value</span>: <span class="hljs-string">'NodePool'</span>,
                <span class="hljs-attr">description</span>: <span class="hljs-string">'The snapshot is a snapshot of a node pool.'</span>
              },
              {
                <span class="hljs-attr">value</span>: <span class="hljs-string">'ManagedCluster'</span>,
                <span class="hljs-attr">description</span>: <span class="hljs-string">'The snapshot is a snapshot of a managed cluster.'</span>
              }
            ]
          },
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of a snapshot. The default is NodePool.'</span>
        },
        <span class="hljs-attr">managedClusterPropertiesReadOnly</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'What the properties will be showed when getting managed cluster snapshot. Those properties are read-only.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">kubernetesVersion</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The current kubernetes version.'</span>
            },
            <span class="hljs-attr">sku</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The current managed cluster sku.'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">name</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of a managed cluster SKU.'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Basic'</span> ],
                  <span class="hljs-string">'x-ms-enum'</span>: {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">'ManagedClusterSKUName'</span>,
                    <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
                  }
                },
                <span class="hljs-attr">tier</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">title</span>: <span class="hljs-string">'The tier of a managed cluster SKU.'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"If not specified, the default is 'Free'. See [uptime SLA](https://docs.microsoft.com/azure/aks/uptime-sla) for more details."</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Paid'</span>, <span class="hljs-string">'Free'</span> ],
                  <span class="hljs-string">'x-ms-enum'</span>: {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">'ManagedClusterSKUTier'</span>,
                    <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>,
                    <span class="hljs-attr">values</span>: [
                      {
                        <span class="hljs-attr">value</span>: <span class="hljs-string">'Paid'</span>,
                        <span class="hljs-attr">description</span>: <span class="hljs-string">"Guarantees 99.95% availability of the Kubernetes API server endpoint for clusters that use Availability Zones and 99.9% of availability for clusters that don't use Availability Zones."</span>
                      },
                      {
                        <span class="hljs-attr">value</span>: <span class="hljs-string">'Free'</span>,
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'No guaranteed SLA, no additional charges. Free tier clusters have an SLO of 99.5%.'</span>
                      }
                    ]
                  }
                }
              }
            },
            <span class="hljs-attr">enableRbac</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Whether the cluster has enabled Kubernetes Role-Based Access Control or not.'</span>
            },
            <span class="hljs-attr">networkProfile</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The current network profile.'</span>,
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">networkPlugin</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'networkPlugin for managed cluster snapshot.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'azure'</span>, <span class="hljs-string">'kubenet'</span>, <span class="hljs-string">'none'</span> ],
                  <span class="hljs-attr">default</span>: <span class="hljs-string">'kubenet'</span>,
                  <span class="hljs-string">'x-ms-enum'</span>: {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">'NetworkPlugin'</span>,
                    <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>,
                    <span class="hljs-attr">values</span>: [
                      {
                        <span class="hljs-attr">value</span>: <span class="hljs-string">'azure'</span>,
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'Use the Azure CNI network plugin. See [Azure CNI (advanced) networking](https://docs.microsoft.com/azure/aks/concepts-network#azure-cni-advanced-networking) for more information.'</span>
                      },
                      {
                        <span class="hljs-attr">value</span>: <span class="hljs-string">'kubenet'</span>,
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'Use the Kubenet network plugin. See [Kubenet (basic) networking](https://docs.microsoft.com/azure/aks/concepts-network#kubenet-basic-networking) for more information.'</span>
                      },
                      {
                        <span class="hljs-attr">value</span>: <span class="hljs-string">'none'</span>,
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'Do not use a network plugin. A custom CNI will need to be installed after cluster creation for networking functionality.'</span>
                      }
                    ]
                  }
                },
                <span class="hljs-attr">networkPluginMode</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'NetworkPluginMode for managed cluster snapshot.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Overlay'</span> ],
                  <span class="hljs-string">'x-ms-enum'</span>: {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">'NetworkPluginMode'</span>,
                    <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>,
                    <span class="hljs-attr">values</span>: [
                      {
                        <span class="hljs-attr">value</span>: <span class="hljs-string">'Overlay'</span>,
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'Pods are given IPs from the PodCIDR address space but use Azure Routing Domains rather than Kubenet reference plugins host-local and bridge.'</span>
                      }
                    ]
                  }
                },
                <span class="hljs-attr">networkPolicy</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'networkPolicy for managed cluster snapshot.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'calico'</span>, <span class="hljs-string">'azure'</span> ],
                  <span class="hljs-string">'x-ms-enum'</span>: {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">'NetworkPolicy'</span>,
                    <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>,
                    <span class="hljs-attr">values</span>: [
                      {
                        <span class="hljs-attr">value</span>: <span class="hljs-string">'calico'</span>,
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'Use Calico network policies. See [differences between Azure and Calico policies](https://docs.microsoft.com/azure/aks/use-network-policies#differences-between-azure-and-calico-policies-and-their-capabilities) for more information.'</span>
                      },
                      {
                        <span class="hljs-attr">value</span>: <span class="hljs-string">'azure'</span>,
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'Use Azure network policies. See [differences between Azure and Calico policies](https://docs.microsoft.com/azure/aks/use-network-policies#differences-between-azure-and-calico-policies-and-their-capabilities) for more information.'</span>
                      }
                    ]
                  }
                },
                <span class="hljs-attr">networkMode</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'networkMode for managed cluster snapshot.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'transparent'</span>, <span class="hljs-string">'bridge'</span> ],
                  <span class="hljs-string">'x-ms-enum'</span>: {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">'networkMode'</span>,
                    <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>,
                    <span class="hljs-attr">values</span>: [
                      {
                        <span class="hljs-attr">value</span>: <span class="hljs-string">'transparent'</span>,
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'No bridge is created. Intra-VM Pod to Pod communication is through IP routes created by Azure CNI. See [Transparent Mode](https://docs.microsoft.com/azure/aks/faq#transparent-mode) for more information.'</span>
                      },
                      {
                        <span class="hljs-attr">value</span>: <span class="hljs-string">'bridge'</span>,
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'This is no longer supported'</span>
                      }
                    ]
                  },
                  <span class="hljs-attr">title</span>: <span class="hljs-string">'The network mode Azure CNI is configured with.'</span>
                },
                <span class="hljs-attr">loadBalancerSku</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'loadBalancerSku for managed cluster snapshot.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'standard'</span>, <span class="hljs-string">'basic'</span> ],
                  <span class="hljs-string">'x-ms-enum'</span>: {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">'loadBalancerSku'</span>,
                    <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>,
                    <span class="hljs-attr">values</span>: [
                      {
                        <span class="hljs-attr">value</span>: <span class="hljs-string">'standard'</span>,
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'Use a a standard Load Balancer. This is the recommended Load Balancer SKU. For more information about on working with the load balancer in the managed cluster, see the [standard Load Balancer](https://docs.microsoft.com/azure/aks/load-balancer-standard) article.'</span>
                      },
                      {
                        <span class="hljs-attr">value</span>: <span class="hljs-string">'basic'</span>,
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'Use a basic Load Balancer with limited functionality.'</span>
                      }
                    ]
                  },
                  <span class="hljs-attr">title</span>: <span class="hljs-string">'The load balancer sku for the managed cluster.'</span>
                }
              }
            }
          }
        }
      }
    }
  },
  <span class="hljs-attr">allOf</span>: [
    {
      <span class="hljs-attr">title</span>: <span class="hljs-string">'Tracked Resource'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">"The resource model definition for an Azure Resource Manager tracked top level resource which has 'tags' and a 'location'"</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">tags</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">additionalProperties</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'read'</span>, <span class="hljs-string">'create'</span>, <span class="hljs-string">'update'</span> ],
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Resource tags.'</span>
        },
        <span class="hljs-attr">location</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'read'</span>, <span class="hljs-string">'create'</span> ],
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The geo-location where the resource lives'</span>
        }
      },
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'location'</span> ],
      <span class="hljs-attr">allOf</span>: [
        {
          <span class="hljs-attr">title</span>: <span class="hljs-string">'Resource'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Common fields that are returned in the response for all Azure Resource Manager resources'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">id</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}'</span>
            },
            <span class="hljs-attr">name</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the resource'</span>
            },
            <span class="hljs-attr">type</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"'</span>
            },
            <span class="hljs-attr">systemData</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Azure Resource Manager metadata containing createdBy and modifiedBy information.'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">createdBy</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity that created the resource.'</span>
                },
                <span class="hljs-attr">createdByType</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of identity that created the resource.'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'User'</span>, <span class="hljs-string">'Application'</span>, <span class="hljs-string">'ManagedIdentity'</span>, <span class="hljs-string">'Key'</span> ],
                  <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'createdByType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                },
                <span class="hljs-attr">createdAt</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The timestamp of resource creation (UTC).'</span>
                },
                <span class="hljs-attr">lastModifiedBy</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity that last modified the resource.'</span>
                },
                <span class="hljs-attr">lastModifiedByType</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of identity that last modified the resource.'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'User'</span>, <span class="hljs-string">'Application'</span>, <span class="hljs-string">'ManagedIdentity'</span>, <span class="hljs-string">'Key'</span> ],
                  <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'createdByType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                },
                <span class="hljs-attr">lastModifiedAt</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The timestamp of resource last modification (UTC)'</span>
                }
              }
            }
          },
          <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
        }
      ]
    }
  ],
  <span class="hljs-attr">description</span>: <span class="hljs-string">'A managed cluster snapshot resource.'</span>
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-06-02-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerservice/resource-manager/Microsoft.ContainerService/preview/2022-06-02-preview/managedClusters.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
