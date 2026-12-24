// docs/Providers/Azure/resources/ContainerRegistry/AgentPool.md
var frontmatter = {
	"id": "AgentPool",
	"title": "AgentPool"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "AgentPools_Create",
			"id": "agent-pools-create",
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
var contentHtml = `<h1 id="agent-pool">AgentPool</h1>
<p>Provides a <strong>AgentPool</strong> from the <strong>ContainerRegistry</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="agent-pools-create">AgentPools_Create</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AgentPool&quot;,
    group: &quot;ContainerRegistry&quot;,
    name: &quot;myAgentPool&quot;,
    properties: () => ({
      location: &quot;WESTUS&quot;,
      tags: { key: &quot;value&quot; },
      properties: { count: 1, tier: &quot;S1&quot;, os: &quot;Linux&quot; },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      subnet: &quot;mySubnet&quot;,
      registry: &quot;myRegistry&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AgentPool"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerRegistry"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myAgentPool"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"WESTUS"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key</span>: <span class="hljs-string">"value"</span> },
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">count</span>: <span class="hljs-number">1</span>, <span class="hljs-attr">tier</span>: <span class="hljs-string">"S1"</span>, <span class="hljs-attr">os</span>: <span class="hljs-string">"Linux"</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">subnet</span>: <span class="hljs-string">"mySubnet"</span>,
      <span class="hljs-attr">registry</span>: <span class="hljs-string">"myRegistry"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/Subnet.md">Subnet</a></li>
<li><a href="../ContainerRegistry/Registry.md">Registry</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  description: 'The agentpool that has the ARM resource and properties. \\r\\n' +
    'The agentpool will have all information to create an agent pool.',
  type: 'object',
  allOf: [
    {
      description: 'An Azure resource.',
      required: [ 'location' ],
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
        location: {
          description: 'The location of the resource. This cannot be changed after the resource is created.',
          type: 'string',
          'x-ms-mutability': [ 'read', 'create' ]
        },
        tags: {
          description: 'The tags of the resource.',
          type: 'object',
          additionalProperties: { type: 'string' }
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
      description: 'The properties associated with the agent pool',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        count: {
          format: 'int32',
          description: 'The count of agent machine',
          type: 'integer'
        },
        tier: { description: 'The Tier of agent machine', type: 'string' },
        os: {
          description: 'The OS of agent machine',
          enum: [ 'Windows', 'Linux' ],
          type: 'string',
          'x-ms-enum': { name: 'OS', modelAsString: true }
        },
        virtualNetworkSubnetResourceId: {
          description: 'The Virtual Network Subnet Resource Id of the agent machine',
          type: 'string'
        },
        provisioningState: {
          description: 'The provisioning state of this agent pool',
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
        }
      }
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'The agentpool that has the ARM resource and properties. \\r\\n'</span> +
    <span class="hljs-string">'The agentpool will have all information to create an agent pool.'</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">allOf</span>: [
    {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'An Azure resource.'</span>,
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'location'</span> ],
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
        <span class="hljs-attr">location</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The location of the resource. This cannot be changed after the resource is created.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'read'</span>, <span class="hljs-string">'create'</span> ]
        },
        <span class="hljs-attr">tags</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The tags of the resource.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">additionalProperties</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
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
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The properties associated with the agent pool'</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">count</span>: {
          <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The count of agent machine'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>
        },
        <span class="hljs-attr">tier</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'The Tier of agent machine'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
        <span class="hljs-attr">os</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The OS of agent machine'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Windows'</span>, <span class="hljs-string">'Linux'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'OS'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        },
        <span class="hljs-attr">virtualNetworkSubnetResourceId</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The Virtual Network Subnet Resource Id of the agent machine'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
        },
        <span class="hljs-attr">provisioningState</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The provisioning state of this agent pool'</span>,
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
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2019-06-01-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/preview/2019-06-01-preview/containerregistry_build.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
