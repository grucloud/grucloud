// docs/Providers/Azure/resources/ContainerService/TrustedAccessRoleBinding.md
var frontmatter = {
	"id": "TrustedAccessRoleBinding",
	"title": "TrustedAccessRoleBinding"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or update a trusted access role binding",
			"id": "create-or-update-a-trusted-access-role-binding",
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
var contentHtml = `<h1 id="trusted-access-role-binding">TrustedAccessRoleBinding</h1>
<p>Provides a <strong>TrustedAccessRoleBinding</strong> from the <strong>ContainerService</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-a-trusted-access-role-binding">Create or update a trusted access role binding</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;TrustedAccessRoleBinding&quot;,
    group: &quot;ContainerService&quot;,
    name: &quot;myTrustedAccessRoleBinding&quot;,
    properties: () => ({
      properties: {
        sourceResourceId:
          &quot;/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/b/providers/Microsoft.MachineLearningServices/workspaces/c&quot;,
        roles: [
          &quot;Microsoft.MachineLearningServices/workspaces/reader&quot;,
          &quot;Microsoft.MachineLearningServices/workspaces/writer&quot;,
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      resource: &quot;myManagedCluster&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"TrustedAccessRoleBinding"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerService"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myTrustedAccessRoleBinding"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">sourceResourceId</span>:
          <span class="hljs-string">"/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/b/providers/Microsoft.MachineLearningServices/workspaces/c"</span>,
        <span class="hljs-attr">roles</span>: [
          <span class="hljs-string">"Microsoft.MachineLearningServices/workspaces/reader"</span>,
          <span class="hljs-string">"Microsoft.MachineLearningServices/workspaces/writer"</span>,
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">resource</span>: <span class="hljs-string">"myManagedCluster"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../ContainerService/ManagedCluster.md">ManagedCluster</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  type: 'object',
  description: 'Defines binding between a resource and role',
  required: [ 'properties' ],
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
  ],
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      type: 'object',
      description: 'Properties for trusted access role binding',
      required: [ 'sourceResourceId', 'roles' ],
      properties: {
        provisioningState: {
          type: 'string',
          readOnly: true,
          description: 'The current provisioning state of trusted access role binding.',
          enum: [ 'Succeeded', 'Failed', 'Updating', 'Deleting' ],
          'x-ms-enum': {
            name: 'TrustedAccessRoleBindingProvisioningState',
            modelAsString: true
          }
        },
        sourceResourceId: {
          type: 'string',
          description: 'The ARM resource ID of source resource that trusted access is configured for.'
        },
        roles: {
          type: 'array',
          items: { type: 'string' },
          description: &quot;A list of roles to bind, each item is a resource type qualified role name. For example: 'Microsoft.MachineLearningServices/workspaces/reader'.&quot;
        }
      }
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Defines binding between a resource and role'</span>,
  <span class="hljs-attr">required</span>: [ <span class="hljs-string">'properties'</span> ],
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
  ],
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Properties for trusted access role binding'</span>,
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'sourceResourceId'</span>, <span class="hljs-string">'roles'</span> ],
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">provisioningState</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The current provisioning state of trusted access role binding.'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Succeeded'</span>, <span class="hljs-string">'Failed'</span>, <span class="hljs-string">'Updating'</span>, <span class="hljs-string">'Deleting'</span> ],
          <span class="hljs-string">'x-ms-enum'</span>: {
            <span class="hljs-attr">name</span>: <span class="hljs-string">'TrustedAccessRoleBindingProvisioningState'</span>,
            <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
          }
        },
        <span class="hljs-attr">sourceResourceId</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The ARM resource ID of source resource that trusted access is configured for.'</span>
        },
        <span class="hljs-attr">roles</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
          <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
          <span class="hljs-attr">description</span>: <span class="hljs-string">"A list of roles to bind, each item is a resource type qualified role name. For example: 'Microsoft.MachineLearningServices/workspaces/reader'."</span>
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-06-02-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerservice/resource-manager/Microsoft.ContainerService/preview/2022-06-02-preview/managedClusters.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
