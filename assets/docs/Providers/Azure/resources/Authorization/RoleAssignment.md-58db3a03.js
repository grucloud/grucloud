// docs/Providers/Azure/resources/Authorization/RoleAssignment.md
var frontmatter = {
	"id": "RoleAssignment",
	"title": "RoleAssignment"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Create role assignment for subscription",
				"id": "create-role-assignment-for-subscription",
				"level": 3,
				"children": []
			},
			{
				"value": "Create role assignment for resource group",
				"id": "create-role-assignment-for-resource-group",
				"level": 3,
				"children": []
			},
			{
				"value": "Create role assignment for resource",
				"id": "create-role-assignment-for-resource",
				"level": 3,
				"children": []
			}
		]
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
var contentHtml = `<h1 id="role-assignment">RoleAssignment</h1>
<p>Provides a <strong>RoleAssignment</strong> from the <strong>Authorization</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-role-assignment-for-subscription">Create role assignment for subscription</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;RoleAssignment&quot;,
    group: &quot;Authorization&quot;,
    name: &quot;myRoleAssignment&quot;,
    properties: () => ({
      properties: {
        roleDefinitionId:
          &quot;/subscriptions/a925f2f7-5c63-4b7b-8799-25a5f97bc3b2/providers/Microsoft.Authorization/roleDefinitions/0b5fe924-9a61-425c-96af-cfe6e287ca2d&quot;,
        principalId: &quot;ce2ce14e-85d7-4629-bdbc-454d0519d987&quot;,
        principalType: &quot;User&quot;,
      },
    }),
    dependencies: ({}) => ({
      scopeResourceGroup: &quot;myResourceGroup&quot;,
      scopeVirtualMachine: &quot;myVirtualMachine&quot;,
      roleDefinition: &quot;myRoleDefinition&quot;,
      principalManagedCluster: &quot;myManagedCluster&quot;,
      principalDiskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      principalVirtualMachine: &quot;myVirtualMachine&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"RoleAssignment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Authorization"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myRoleAssignment"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">roleDefinitionId</span>:
          <span class="hljs-string">"/subscriptions/a925f2f7-5c63-4b7b-8799-25a5f97bc3b2/providers/Microsoft.Authorization/roleDefinitions/0b5fe924-9a61-425c-96af-cfe6e287ca2d"</span>,
        <span class="hljs-attr">principalId</span>: <span class="hljs-string">"ce2ce14e-85d7-4629-bdbc-454d0519d987"</span>,
        <span class="hljs-attr">principalType</span>: <span class="hljs-string">"User"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">scopeResourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">scopeVirtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
      <span class="hljs-attr">roleDefinition</span>: <span class="hljs-string">"myRoleDefinition"</span>,
      <span class="hljs-attr">principalManagedCluster</span>: <span class="hljs-string">"myManagedCluster"</span>,
      <span class="hljs-attr">principalDiskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">principalVirtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-role-assignment-for-resource-group">Create role assignment for resource group</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;RoleAssignment&quot;,
    group: &quot;Authorization&quot;,
    name: &quot;myRoleAssignment&quot;,
    properties: () => ({
      properties: {
        roleDefinitionId:
          &quot;/subscriptions/a925f2f7-5c63-4b7b-8799-25a5f97bc3b2/providers/Microsoft.Authorization/roleDefinitions/0b5fe924-9a61-425c-96af-cfe6e287ca2d&quot;,
        principalId: &quot;ce2ce14e-85d7-4629-bdbc-454d0519d987&quot;,
        principalType: &quot;User&quot;,
      },
    }),
    dependencies: ({}) => ({
      scopeResourceGroup: &quot;myResourceGroup&quot;,
      scopeVirtualMachine: &quot;myVirtualMachine&quot;,
      roleDefinition: &quot;myRoleDefinition&quot;,
      principalManagedCluster: &quot;myManagedCluster&quot;,
      principalDiskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      principalVirtualMachine: &quot;myVirtualMachine&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"RoleAssignment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Authorization"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myRoleAssignment"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">roleDefinitionId</span>:
          <span class="hljs-string">"/subscriptions/a925f2f7-5c63-4b7b-8799-25a5f97bc3b2/providers/Microsoft.Authorization/roleDefinitions/0b5fe924-9a61-425c-96af-cfe6e287ca2d"</span>,
        <span class="hljs-attr">principalId</span>: <span class="hljs-string">"ce2ce14e-85d7-4629-bdbc-454d0519d987"</span>,
        <span class="hljs-attr">principalType</span>: <span class="hljs-string">"User"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">scopeResourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">scopeVirtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
      <span class="hljs-attr">roleDefinition</span>: <span class="hljs-string">"myRoleDefinition"</span>,
      <span class="hljs-attr">principalManagedCluster</span>: <span class="hljs-string">"myManagedCluster"</span>,
      <span class="hljs-attr">principalDiskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">principalVirtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-role-assignment-for-resource">Create role assignment for resource</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;RoleAssignment&quot;,
    group: &quot;Authorization&quot;,
    name: &quot;myRoleAssignment&quot;,
    properties: () => ({
      properties: {
        roleDefinitionId:
          &quot;/subscriptions/a925f2f7-5c63-4b7b-8799-25a5f97bc3b2/providers/Microsoft.Authorization/roleDefinitions/0b5fe924-9a61-425c-96af-cfe6e287ca2d&quot;,
        principalId: &quot;ce2ce14e-85d7-4629-bdbc-454d0519d987&quot;,
        principalType: &quot;User&quot;,
      },
    }),
    dependencies: ({}) => ({
      scopeResourceGroup: &quot;myResourceGroup&quot;,
      scopeVirtualMachine: &quot;myVirtualMachine&quot;,
      roleDefinition: &quot;myRoleDefinition&quot;,
      principalManagedCluster: &quot;myManagedCluster&quot;,
      principalDiskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      principalVirtualMachine: &quot;myVirtualMachine&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"RoleAssignment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Authorization"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myRoleAssignment"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">roleDefinitionId</span>:
          <span class="hljs-string">"/subscriptions/a925f2f7-5c63-4b7b-8799-25a5f97bc3b2/providers/Microsoft.Authorization/roleDefinitions/0b5fe924-9a61-425c-96af-cfe6e287ca2d"</span>,
        <span class="hljs-attr">principalId</span>: <span class="hljs-string">"ce2ce14e-85d7-4629-bdbc-454d0519d987"</span>,
        <span class="hljs-attr">principalType</span>: <span class="hljs-string">"User"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">scopeResourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">scopeVirtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
      <span class="hljs-attr">roleDefinition</span>: <span class="hljs-string">"myRoleDefinition"</span>,
      <span class="hljs-attr">principalManagedCluster</span>: <span class="hljs-string">"myManagedCluster"</span>,
      <span class="hljs-attr">principalDiskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">principalVirtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Compute/VirtualMachine.md">VirtualMachine</a></li>
<li><a href="../Authorization/RoleDefinition.md">RoleDefinition</a></li>
<li><a href="../ContainerService/ManagedCluster.md">ManagedCluster</a></li>
<li><a href="../Compute/DiskEncryptionSet.md">DiskEncryptionSet</a></li>
<li><a href="../Compute/VirtualMachine.md">VirtualMachine</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Role assignment properties.',
      properties: {
        scope: {
          readOnly: true,
          type: 'string',
          description: 'The role assignment scope.'
        },
        roleDefinitionId: { type: 'string', description: 'The role definition ID.' },
        principalId: { type: 'string', description: 'The principal ID.' },
        principalType: {
          type: 'string',
          description: 'The principal type of the assigned principal ID.',
          enum: [
            'User',
            'Group',
            'ServicePrincipal',
            'ForeignGroup',
            'Device'
          ],
          default: 'User',
          'x-ms-enum': { name: 'PrincipalType', modelAsString: true }
        },
        description: {
          type: 'string',
          description: 'Description of role assignment'
        },
        condition: {
          type: 'string',
          description: &quot;The conditions on the role assignment. This limits the resources it can be assigned to. e.g.: @Resource[Microsoft.Storage/storageAccounts/blobServices/containers:ContainerName] StringEqualsIgnoreCase 'foo_storage_container'&quot;
        },
        conditionVersion: {
          type: 'string',
          description: &quot;Version of the condition. Currently the only accepted value is '2.0'&quot;
        },
        createdOn: {
          readOnly: true,
          type: 'string',
          description: 'Time it was created',
          format: 'date-time'
        },
        updatedOn: {
          readOnly: true,
          type: 'string',
          description: 'Time it was updated',
          format: 'date-time'
        },
        createdBy: {
          readOnly: true,
          type: 'string',
          description: 'Id of the user who created the assignment'
        },
        updatedBy: {
          readOnly: true,
          type: 'string',
          description: 'Id of the user who updated the assignment'
        },
        delegatedManagedIdentityResourceId: {
          type: 'string',
          description: 'Id of the delegated managed identity resource'
        }
      },
      required: [ 'roleDefinitionId', 'principalId' ],
      type: 'object'
    }
  },
  required: [ 'properties' ],
  type: 'object',
  description: 'Role assignment create parameters.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Role assignment properties.',
      properties: {
        scope: {
          readOnly: true,
          type: 'string',
          description: 'The role assignment scope.'
        },
        roleDefinitionId: { type: 'string', description: 'The role definition ID.' },
        principalId: { type: 'string', description: 'The principal ID.' },
        principalType: {
          type: 'string',
          description: 'The principal type of the assigned principal ID.',
          enum: [
            'User',
            'Group',
            'ServicePrincipal',
            'ForeignGroup',
            'Device'
          ],
          default: 'User',
          'x-ms-enum': { name: 'PrincipalType', modelAsString: true }
        },
        description: {
          type: 'string',
          description: 'Description of role assignment'
        },
        condition: {
          type: 'string',
          description: "The conditions on the role assignment. This limits the resources it can be assigned to. e.g.: @Resource[Microsoft.Storage/storageAccounts/blobServices/containers:ContainerName] StringEqualsIgnoreCase 'foo_storage_container'"
        },
        conditionVersion: {
          type: 'string',
          description: "Version of the condition. Currently the only accepted value is '2.0'"
        },
        createdOn: {
          readOnly: true,
          type: 'string',
          description: 'Time it was created',
          format: 'date-time'
        },
        updatedOn: {
          readOnly: true,
          type: 'string',
          description: 'Time it was updated',
          format: 'date-time'
        },
        createdBy: {
          readOnly: true,
          type: 'string',
          description: 'Id of the user who created the assignment'
        },
        updatedBy: {
          readOnly: true,
          type: 'string',
          description: 'Id of the user who updated the assignment'
        },
        delegatedManagedIdentityResourceId: {
          type: 'string',
          description: 'Id of the delegated managed identity resource'
        }
      },
      required: [ 'roleDefinitionId', 'principalId' ],
      type: 'object'
    }
  },
  required: [ 'properties' ],
  type: 'object',
  description: 'Role assignment create parameters.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-04-01-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/authorization/resource-manager/Microsoft.Authorization/stable/2022-04-01/authorization-RoleAssignmentsCalls.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
