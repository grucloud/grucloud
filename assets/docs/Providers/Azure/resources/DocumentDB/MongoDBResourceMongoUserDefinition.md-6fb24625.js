// docs/Providers/Azure/resources/DocumentDB/MongoDBResourceMongoUserDefinition.md
var frontmatter = {
	"id": "MongoDBResourceMongoUserDefinition",
	"title": "MongoDBResourceMongoUserDefinition"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "CosmosDBMongoDBUserDefinitionCreateUpdate",
			"id": "cosmos-db-mongo-dbuser-definition-create-update",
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
var contentHtml = `<h1 id="mongo-db-resource-mongo-user-definition">MongoDBResourceMongoUserDefinition</h1>
<p>Provides a <strong>MongoDBResourceMongoUserDefinition</strong> from the <strong>DocumentDB</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="cosmos-db-mongo-dbuser-definition-create-update">CosmosDBMongoDBUserDefinitionCreateUpdate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;MongoDBResourceMongoUserDefinition&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;myMongoDBResourceMongoUserDefinition&quot;,
    properties: () => ({
      properties: {
        userName: &quot;myUserName&quot;,
        password: &quot;myPassword&quot;,
        databaseName: &quot;sales&quot;,
        customData: &quot;My custom data&quot;,
        roles: [{ role: &quot;myReadRole&quot;, db: &quot;sales&quot; }],
        mechanisms: &quot;SCRAM-SHA-256&quot;,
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"MongoDBResourceMongoUserDefinition"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myMongoDBResourceMongoUserDefinition"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">userName</span>: <span class="hljs-string">"myUserName"</span>,
        <span class="hljs-attr">password</span>: <span class="hljs-string">"myPassword"</span>,
        <span class="hljs-attr">databaseName</span>: <span class="hljs-string">"sales"</span>,
        <span class="hljs-attr">customData</span>: <span class="hljs-string">"My custom data"</span>,
        <span class="hljs-attr">roles</span>: [{ <span class="hljs-attr">role</span>: <span class="hljs-string">"myReadRole"</span>, <span class="hljs-attr">db</span>: <span class="hljs-string">"sales"</span> }],
        <span class="hljs-attr">mechanisms</span>: <span class="hljs-string">"SCRAM-SHA-256"</span>,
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
  description: 'Parameters to create and update an Azure Cosmos DB Mongo User Definition.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to create and update an Azure Cosmos DB Mongo User Definition.',
      type: 'object',
      properties: {
        userName: {
          type: 'string',
          description: 'The user name for User Definition.'
        },
        password: {
          type: 'string',
          description: 'The password for User Definition. Response does not contain user password.'
        },
        databaseName: {
          type: 'string',
          description: 'The database name for which access is being granted for this User Definition.'
        },
        customData: {
          type: 'string',
          description: 'A custom definition for the USer Definition.'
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
          description: 'The set of roles inherited by the User Definition.'
        },
        mechanisms: {
          type: 'string',
          description: 'The Mongo Auth mechanism. For now, we only support auth mechanism SCRAM-SHA-256.'
        }
      }
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Parameters to create and update an Azure Cosmos DB Mongo User Definition.'</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Properties to create and update an Azure Cosmos DB Mongo User Definition.'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">userName</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The user name for User Definition.'</span>
        },
        <span class="hljs-attr">password</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The password for User Definition. Response does not contain user password.'</span>
        },
        <span class="hljs-attr">databaseName</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The database name for which access is being granted for this User Definition.'</span>
        },
        <span class="hljs-attr">customData</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'A custom definition for the USer Definition.'</span>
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
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The set of roles inherited by the User Definition.'</span>
        },
        <span class="hljs-attr">mechanisms</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The Mongo Auth mechanism. For now, we only support auth mechanism SCRAM-SHA-256.'</span>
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
