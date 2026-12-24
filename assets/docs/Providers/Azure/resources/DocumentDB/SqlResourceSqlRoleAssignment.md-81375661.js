// docs/Providers/Azure/resources/DocumentDB/SqlResourceSqlRoleAssignment.md
var frontmatter = {
	"id": "SqlResourceSqlRoleAssignment",
	"title": "SqlResourceSqlRoleAssignment"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "CosmosDBSqlRoleAssignmentCreateUpdate",
			"id": "cosmos-db-sql-role-assignment-create-update",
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
var contentHtml = `<h1 id="sql-resource-sql-role-assignment">SqlResourceSqlRoleAssignment</h1>
<p>Provides a <strong>SqlResourceSqlRoleAssignment</strong> from the <strong>DocumentDB</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="cosmos-db-sql-role-assignment-create-update">CosmosDBSqlRoleAssignmentCreateUpdate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;SqlResourceSqlRoleAssignment&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;mySqlResourceSqlRoleAssignment&quot;,
    properties: () => ({
      properties: {
        roleDefinitionId:
          &quot;/subscriptions/mySubscriptionId/resourceGroups/myResourceGroupName/providers/Microsoft.DocumentDB/databaseAccounts/myAccountName/sqlRoleDefinitions/myRoleDefinitionId&quot;,
        scope:
          &quot;/subscriptions/mySubscriptionId/resourceGroups/myResourceGroupName/providers/Microsoft.DocumentDB/databaseAccounts/myAccountName/dbs/purchases/colls/redmond-purchases&quot;,
        principalId: &quot;myPrincipalId&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      sqlResourceSqlRoleDefinition: &quot;mySqlResourceSqlRoleDefinition&quot;,
      account: &quot;myDatabaseAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"SqlResourceSqlRoleAssignment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"mySqlResourceSqlRoleAssignment"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">roleDefinitionId</span>:
          <span class="hljs-string">"/subscriptions/mySubscriptionId/resourceGroups/myResourceGroupName/providers/Microsoft.DocumentDB/databaseAccounts/myAccountName/sqlRoleDefinitions/myRoleDefinitionId"</span>,
        <span class="hljs-attr">scope</span>:
          <span class="hljs-string">"/subscriptions/mySubscriptionId/resourceGroups/myResourceGroupName/providers/Microsoft.DocumentDB/databaseAccounts/myAccountName/dbs/purchases/colls/redmond-purchases"</span>,
        <span class="hljs-attr">principalId</span>: <span class="hljs-string">"myPrincipalId"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">sqlResourceSqlRoleDefinition</span>: <span class="hljs-string">"mySqlResourceSqlRoleDefinition"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myDatabaseAccount"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../DocumentDB/SqlResourceSqlRoleDefinition.md">SqlResourceSqlRoleDefinition</a></li>
<li><a href="../DocumentDB/DatabaseAccount.md">DatabaseAccount</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Parameters to create and update an Azure Cosmos DB SQL Role Assignment.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to create and update an Azure Cosmos DB SQL Role Assignment.',
      type: 'object',
      properties: {
        roleDefinitionId: {
          type: 'string',
          description: 'The unique identifier for the associated Role Definition.'
        },
        scope: {
          type: 'string',
          description: 'The data plane resource path for which access is being granted through this Role Assignment.'
        },
        principalId: {
          type: 'string',
          description: 'The unique identifier for the associated AAD principal in the AAD graph to which access is being granted through this Role Assignment. Tenant ID for the principal is inferred using the tenant associated with the subscription.'
        }
      }
    }
  }
}
" style="position: relative;">{
  description: 'Parameters to create and update an Azure Cosmos DB SQL Role Assignment.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to create and update an Azure Cosmos DB SQL Role Assignment.',
      type: 'object',
      properties: {
        roleDefinitionId: {
          type: 'string',
          description: 'The unique identifier for the associated Role Definition.'
        },
        scope: {
          type: 'string',
          description: 'The data plane resource path for which access is being granted through this Role Assignment.'
        },
        principalId: {
          type: 'string',
          description: 'The unique identifier for the associated AAD principal in the AAD graph to which access is being granted through this Role Assignment. Tenant ID for the principal is inferred using the tenant associated with the subscription.'
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-15</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/stable/2022-05-15/rbac.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
