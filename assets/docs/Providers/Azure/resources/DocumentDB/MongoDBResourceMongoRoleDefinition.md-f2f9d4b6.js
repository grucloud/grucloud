// docs/Providers/Azure/resources/DocumentDB/MongoDBResourceMongoRoleDefinition.md
var frontmatter = {
	"id": "MongoDBResourceMongoRoleDefinition",
	"title": "MongoDBResourceMongoRoleDefinition"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "CosmosDBMongoDBRoleDefinitionCreateUpdate",
			"id": "cosmos-db-mongo-db-role-definition-create-update",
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
var contentHtml = `<h1 id="mongo-db-resource-mongo-role-definition">MongoDBResourceMongoRoleDefinition</h1>
<p>Provides a <strong>MongoDBResourceMongoRoleDefinition</strong> from the <strong>DocumentDB</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="cosmos-db-mongo-db-role-definition-create-update">CosmosDBMongoDBRoleDefinitionCreateUpdate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;MongoDBResourceMongoRoleDefinition&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;myMongoDBResourceMongoRoleDefinition&quot;,
    properties: () => ({
      properties: {
        roleName: &quot;myRoleName&quot;,
        databaseName: &quot;sales&quot;,
        privileges: [
          {
            resource: { db: &quot;sales&quot;, collection: &quot;sales&quot; },
            actions: [&quot;insert&quot;, &quot;find&quot;],
          },
        ],
        roles: [{ role: &quot;myInheritedRole&quot;, db: &quot;sales&quot; }],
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"MongoDBResourceMongoRoleDefinition"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myMongoDBResourceMongoRoleDefinition"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">roleName</span>: <span class="hljs-string">"myRoleName"</span>,
        <span class="hljs-attr">databaseName</span>: <span class="hljs-string">"sales"</span>,
        <span class="hljs-attr">privileges</span>: [
          {
            <span class="hljs-attr">resource</span>: { <span class="hljs-attr">db</span>: <span class="hljs-string">"sales"</span>, <span class="hljs-attr">collection</span>: <span class="hljs-string">"sales"</span> },
            <span class="hljs-attr">actions</span>: [<span class="hljs-string">"insert"</span>, <span class="hljs-string">"find"</span>],
          },
        ],
        <span class="hljs-attr">roles</span>: [{ <span class="hljs-attr">role</span>: <span class="hljs-string">"myInheritedRole"</span>, <span class="hljs-attr">db</span>: <span class="hljs-string">"sales"</span> }],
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
<pre><code class="language-js hljs" data-code="{
  description: 'Parameters to create and update an Azure Cosmos DB Mongo Role Definition.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to create and update an Azure Cosmos DB Mongo Role Definition.',
      type: 'object',
      properties: {
        roleName: {
          type: 'string',
          description: 'A user-friendly name for the Role Definition. Must be unique for the database account.'
        },
        type: {
          type: 'string',
          enum: [ 'BuiltInRole', 'CustomRole' ],
          description: 'Indicates whether the Role Definition was built-in or user created.',
          'x-ms-enum': { name: 'MongoRoleDefinitionType', modelAsString: false }
        },
        databaseName: {
          type: 'string',
          description: 'The database name for which access is being granted for this Role Definition.'
        },
        privileges: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              resource: {
                type: 'object',
                properties: {
                  db: {
                    type: 'string',
                    description: 'The database name the role is applied.'
                  },
                  collection: {
                    type: 'string',
                    description: 'The collection name the role is applied.'
                  }
                },
                description: 'An Azure Cosmos DB Mongo DB Resource.'
              },
              actions: {
                type: 'array',
                items: { type: 'string' },
                description: 'An array of actions that are allowed.'
              }
            },
            description: 'The set of data plane operations permitted through this Role Definition.'
          },
          description: 'A set of privileges contained by the Role Definition. This will allow application of this Role Definition on the entire database account or any underlying Database / Collection. Scopes higher than Database are not enforceable as privilege.'
        },
        roles: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              db: {
                type: 'string',
                description: 'The database name the role is applied.'
              },
              role: { type: 'string', description: 'The role name.' }
            },
            description: 'The set of roles permitted through this Role Definition.'
          },
          description: 'The set of roles inherited by this Role Definition.'
        }
      }
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Parameters to create and update an Azure Cosmos DB Mongo Role Definition.'</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Properties to create and update an Azure Cosmos DB Mongo Role Definition.'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">roleName</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'A user-friendly name for the Role Definition. Must be unique for the database account.'</span>
        },
        <span class="hljs-attr">type</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'BuiltInRole'</span>, <span class="hljs-string">'CustomRole'</span> ],
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Indicates whether the Role Definition was built-in or user created.'</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'MongoRoleDefinitionType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span> }
        },
        <span class="hljs-attr">databaseName</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The database name for which access is being granted for this Role Definition.'</span>
        },
        <span class="hljs-attr">privileges</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
          <span class="hljs-attr">items</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">resource</span>: {
                <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">db</span>: {
                    <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                    <span class="hljs-attr">description</span>: <span class="hljs-string">'The database name the role is applied.'</span>
                  },
                  <span class="hljs-attr">collection</span>: {
                    <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                    <span class="hljs-attr">description</span>: <span class="hljs-string">'The collection name the role is applied.'</span>
                  }
                },
                <span class="hljs-attr">description</span>: <span class="hljs-string">'An Azure Cosmos DB Mongo DB Resource.'</span>
              },
              <span class="hljs-attr">actions</span>: {
                <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
                <span class="hljs-attr">description</span>: <span class="hljs-string">'An array of actions that are allowed.'</span>
              }
            },
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The set of data plane operations permitted through this Role Definition.'</span>
          },
          <span class="hljs-attr">description</span>: <span class="hljs-string">'A set of privileges contained by the Role Definition. This will allow application of this Role Definition on the entire database account or any underlying Database / Collection. Scopes higher than Database are not enforceable as privilege.'</span>
        },
        <span class="hljs-attr">roles</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
          <span class="hljs-attr">items</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">db</span>: {
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-attr">description</span>: <span class="hljs-string">'The database name the role is applied.'</span>
              },
              <span class="hljs-attr">role</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>, <span class="hljs-attr">description</span>: <span class="hljs-string">'The role name.'</span> }
            },
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The set of roles permitted through this Role Definition.'</span>
          },
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The set of roles inherited by this Role Definition.'</span>
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-15-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/preview/2022-05-15-preview/mongorbac.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
