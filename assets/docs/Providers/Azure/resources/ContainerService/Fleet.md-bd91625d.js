// docs/Providers/Azure/resources/ContainerService/Fleet.md
var frontmatter = {
	"id": "Fleet",
	"title": "Fleet"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Creates or update a fleet resource",
			"id": "creates-or-update-a-fleet-resource",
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
var contentHtml = `<h1 id="fleet">Fleet</h1>
<p>Provides a <strong>Fleet</strong> from the <strong>ContainerService</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="creates-or-update-a-fleet-resource">Creates or update a fleet resource</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Fleet&quot;,
    group: &quot;ContainerService&quot;,
    name: &quot;myFleet&quot;,
    properties: () => ({
      tags: { tier: &quot;production&quot;, archv2: &quot;&quot; },
      location: &quot;East US&quot;,
      properties: { hubProfile: { dnsPrefix: &quot;dnsprefix1&quot; } },
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Fleet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerService"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFleet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"production"</span>, <span class="hljs-attr">archv2</span>: <span class="hljs-string">""</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"East US"</span>,
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">hubProfile</span>: { <span class="hljs-attr">dnsPrefix</span>: <span class="hljs-string">"dnsprefix1"</span> } },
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
    etag: { type: 'string', readOnly: true, description: 'Resource Etag.' },
    properties: {
      description: 'Properties of a Fleet.',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        hubProfile: {
          description: &quot;The FleetHubProfile configures the Fleet's hub.&quot;,
          type: 'object',
          properties: {
            dnsPrefix: {
              type: 'string',
              'x-ms-mutability': [ 'read', 'create' ],
              description: 'DNS prefix used to create the FQDN for the Fleet hub.'
            },
            fqdn: {
              readOnly: true,
              type: 'string',
              description: 'The FQDN of the Fleet hub.'
            },
            kubernetesVersion: {
              readOnly: true,
              type: 'string',
              description: 'The Kubernetes version of the Fleet hub.'
            }
          }
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          'x-ms-enum': { name: 'FleetProvisioningState', modelAsString: true },
          enum: [
            'Succeeded',
            'Failed',
            'Canceled',
            'Creating',
            'Deleting',
            'Updating'
          ],
          description: 'The provisioning state of the last accepted operation.'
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
  description: 'The Fleet resource which contains multiple Kubernetes clusters as its members.'
}
" style="position: relative;">{
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">etag</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>, <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">description</span>: <span class="hljs-string">'Resource Etag.'</span> },
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Properties of a Fleet.'</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hubProfile</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">"The FleetHubProfile configures the Fleet's hub."</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">dnsPrefix</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'read'</span>, <span class="hljs-string">'create'</span> ],
              <span class="hljs-attr">description</span>: <span class="hljs-string">'DNS prefix used to create the FQDN for the Fleet hub.'</span>
            },
            <span class="hljs-attr">fqdn</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The FQDN of the Fleet hub.'</span>
            },
            <span class="hljs-attr">kubernetesVersion</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The Kubernetes version of the Fleet hub.'</span>
            }
          }
        },
        <span class="hljs-attr">provisioningState</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'FleetProvisioningState'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> },
          <span class="hljs-attr">enum</span>: [
            <span class="hljs-string">'Succeeded'</span>,
            <span class="hljs-string">'Failed'</span>,
            <span class="hljs-string">'Canceled'</span>,
            <span class="hljs-string">'Creating'</span>,
            <span class="hljs-string">'Deleting'</span>,
            <span class="hljs-string">'Updating'</span>
          ],
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The provisioning state of the last accepted operation.'</span>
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
  <span class="hljs-attr">description</span>: <span class="hljs-string">'The Fleet resource which contains multiple Kubernetes clusters as its members.'</span>
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-06-02-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerservice/resource-manager/Microsoft.ContainerService/preview/2022-06-02-preview/fleets.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
