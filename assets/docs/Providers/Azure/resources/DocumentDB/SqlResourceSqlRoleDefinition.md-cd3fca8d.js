// docs/Providers/Azure/resources/DocumentDB/SqlResourceSqlRoleDefinition.md
var frontmatter = {
	"id": "SqlResourceSqlRoleDefinition",
	"title": "SqlResourceSqlRoleDefinition"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "CosmosDBSqlRoleDefinitionCreateUpdate",
			"id": "cosmos-db-sql-role-definition-create-update",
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
var contentHtml = `<h1 id="sql-resource-sql-role-definition">SqlResourceSqlRoleDefinition</h1>
<p>Provides a <strong>SqlResourceSqlRoleDefinition</strong> from the <strong>DocumentDB</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="cosmos-db-sql-role-definition-create-update">CosmosDBSqlRoleDefinitionCreateUpdate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;SqlResourceSqlRoleDefinition&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;mySqlResourceSqlRoleDefinition&quot;,
    properties: () => ({
      properties: {
        roleName: &quot;myRoleName&quot;,
        type: &quot;CustomRole&quot;,
        assignableScopes: [
          &quot;/subscriptions/mySubscriptionId/resourceGroups/myResourceGroupName/providers/Microsoft.DocumentDB/databaseAccounts/myAccountName/dbs/sales&quot;,
          &quot;/subscriptions/mySubscriptionId/resourceGroups/myResourceGroupName/providers/Microsoft.DocumentDB/databaseAccounts/myAccountName/dbs/purchases&quot;,
        ],
        permissions: [
          {
            dataActions: [
              &quot;Microsoft.DocumentDB/databaseAccounts/sqlDatabases/containers/items/create&quot;,
              &quot;Microsoft.DocumentDB/databaseAccounts/sqlDatabases/containers/items/read&quot;,
            ],
            notDataActions: [],
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myDatabaseAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"SqlResourceSqlRoleDefinition"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"mySqlResourceSqlRoleDefinition"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">roleName</span>: <span class="hljs-string">"myRoleName"</span>,
        <span class="hljs-attr">type</span>: <span class="hljs-string">"CustomRole"</span>,
        <span class="hljs-attr">assignableScopes</span>: [
          <span class="hljs-string">"/subscriptions/mySubscriptionId/resourceGroups/myResourceGroupName/providers/Microsoft.DocumentDB/databaseAccounts/myAccountName/dbs/sales"</span>,
          <span class="hljs-string">"/subscriptions/mySubscriptionId/resourceGroups/myResourceGroupName/providers/Microsoft.DocumentDB/databaseAccounts/myAccountName/dbs/purchases"</span>,
        ],
        <span class="hljs-attr">permissions</span>: [
          {
            <span class="hljs-attr">dataActions</span>: [
              <span class="hljs-string">"Microsoft.DocumentDB/databaseAccounts/sqlDatabases/containers/items/create"</span>,
              <span class="hljs-string">"Microsoft.DocumentDB/databaseAccounts/sqlDatabases/containers/items/read"</span>,
            ],
            <span class="hljs-attr">notDataActions</span>: [],
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myDatabaseAccount"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../DocumentDB/DatabaseAccount.md">DatabaseAccount</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Parameters to create and update an Azure Cosmos DB SQL Role Definition.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to create and update an Azure Cosmos DB SQL Role Definition.',
      properties: {
        roleName: {
          type: 'string',
          description: 'A user-friendly name for the Role Definition. Must be unique for the database account.'
        },
        type: {
          type: 'string',
          enum: [ 'BuiltInRole', 'CustomRole' ],
          description: 'Indicates whether the Role Definition was built-in or user created.',
          'x-ms-enum': { name: 'RoleDefinitionType', modelAsString: false }
        },
        assignableScopes: {
          type: 'array',
          items: { type: 'string' },
          description: 'A set of fully qualified Scopes at or below which Role Assignments may be created using this Role Definition. This will allow application of this Role Definition on the entire database account or any underlying Database / Collection. Must have at least one element. Scopes higher than Database account are not enforceable as assignable Scopes. Note that resources referenced in assignable Scopes need not exist.'
        },
        permissions: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              dataActions: {
                type: 'array',
                items: { type: 'string' },
                description: 'An array of data actions that are allowed.'
              },
              notDataActions: {
                type: 'array',
                items: { type: 'string' },
                description: 'An array of data actions that are denied.'
              }
            },
            description: 'The set of data plane operations permitted through this Role Definition.'
          },
          description: 'The set of operations allowed through this Role Definition.'
        }
      }
    }
  }
}
" style="position: relative;">{
  description: 'Parameters to create and update an Azure Cosmos DB SQL Role Definition.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to create and update an Azure Cosmos DB SQL Role Definition.',
      properties: {
        roleName: {
          type: 'string',
          description: 'A user-friendly name for the Role Definition. Must be unique for the database account.'
        },
        type: {
          type: 'string',
          enum: [ 'BuiltInRole', 'CustomRole' ],
          description: 'Indicates whether the Role Definition was built-in or user created.',
          'x-ms-enum': { name: 'RoleDefinitionType', modelAsString: false }
        },
        assignableScopes: {
          type: 'array',
          items: { type: 'string' },
          description: 'A set of fully qualified Scopes at or below which Role Assignments may be created using this Role Definition. This will allow application of this Role Definition on the entire database account or any underlying Database / Collection. Must have at least one element. Scopes higher than Database account are not enforceable as assignable Scopes. Note that resources referenced in assignable Scopes need not exist.'
        },
        permissions: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              dataActions: {
                type: 'array',
                items: { type: 'string' },
                description: 'An array of data actions that are allowed.'
              },
              notDataActions: {
                type: 'array',
                items: { type: 'string' },
                description: 'An array of data actions that are denied.'
              }
            },
            description: 'The set of data plane operations permitted through this Role Definition.'
          },
          description: 'The set of operations allowed through this Role Definition.'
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
