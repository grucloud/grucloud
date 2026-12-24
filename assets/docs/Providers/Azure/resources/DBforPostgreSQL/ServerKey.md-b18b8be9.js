// docs/Providers/Azure/resources/DBforPostgreSQL/ServerKey.md
var frontmatter = {
	"id": "ServerKey",
	"title": "ServerKey"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Creates or updates a PostgreSQL Server key",
			"id": "creates-or-updates-a-postgre-sql-server-key",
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
var contentHtml = `<h1 id="server-key">ServerKey</h1>
<p>Provides a <strong>ServerKey</strong> from the <strong>DBforPostgreSQL</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="creates-or-updates-a-postgre-sql-server-key">Creates or updates a PostgreSQL Server key</h3>
<pre><code class="language-js hljs" data-code="provider.DBforPostgreSQL.makeServerKey({
  name: &quot;myServerKey&quot;,
  properties: () => ({
    properties: {
      serverKeyType: &quot;AzureKeyVault&quot;,
      uri: &quot;https://someVault.vault.azure.net/keys/someKey/01234567890123456789012345678901&quot;,
    },
  }),
  dependencies: ({ resources }) => ({
    resourceGroup: resources.Resources.ResourceGroup[&quot;myResourceGroup&quot;],
    server: resources.DBforPostgreSQL.Server[&quot;myServer&quot;],
  }),
});

" style="position: relative;">provider.<span class="hljs-property">DBforPostgreSQL</span>.<span class="hljs-title function_">makeServerKey</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myServerKey"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">serverKeyType</span>: <span class="hljs-string">"AzureKeyVault"</span>,
      <span class="hljs-attr">uri</span>: <span class="hljs-string">"https://someVault.vault.azure.net/keys/someKey/01234567890123456789012345678901"</span>,
    },
  }),
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ resources }</span>) =&gt;</span> ({
    <span class="hljs-attr">resourceGroup</span>: resources.<span class="hljs-property">Resources</span>.<span class="hljs-property">ResourceGroup</span>[<span class="hljs-string">"myResourceGroup"</span>],
    <span class="hljs-attr">server</span>: resources.<span class="hljs-property">DBforPostgreSQL</span>.<span class="hljs-property">Server</span>[<span class="hljs-string">"myServer"</span>],
  }),
});

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../DBforPostgreSQL/Server.md">Server</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  description: 'A PostgreSQL Server key.',
  type: 'object',
  allOf: [
    {
      title: 'Proxy Resource',
      description: 'The resource model definition for a Azure Resource Manager proxy resource. It will not have tags and a location',
      type: 'object',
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
            }
          },
          'x-ms-azure-resource': true
        }
      ]
    }
  ],
  properties: {
    kind: {
      description: 'Kind of encryption protector used to protect the key.',
      type: 'string',
      readOnly: true
    },
    properties: {
      description: 'Properties of the ServerKey Resource.',
      'x-ms-client-flatten': true,
      required: [ 'serverKeyType' ],
      type: 'object',
      properties: {
        serverKeyType: {
          description: &quot;The key type like 'AzureKeyVault'.&quot;,
          enum: [ 'AzureKeyVault' ],
          type: 'string',
          'x-ms-enum': { name: 'ServerKeyType', modelAsString: true }
        },
        uri: { description: 'The URI of the key.', type: 'string' },
        creationDate: {
          format: 'date-time',
          description: 'The key creation date.',
          type: 'string',
          readOnly: true
        }
      }
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'A PostgreSQL Server key.'</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">allOf</span>: [
    {
      <span class="hljs-attr">title</span>: <span class="hljs-string">'Proxy Resource'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource model definition for a Azure Resource Manager proxy resource. It will not have tags and a location'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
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
            }
          },
          <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
        }
      ]
    }
  ],
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">kind</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Kind of encryption protector used to protect the key.'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
    },
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Properties of the ServerKey Resource.'</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'serverKeyType'</span> ],
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">serverKeyType</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">"The key type like 'AzureKeyVault'."</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'AzureKeyVault'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ServerKeyType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        },
        <span class="hljs-attr">uri</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'The URI of the key.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
        <span class="hljs-attr">creationDate</span>: {
          <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The key creation date.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2020-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/stable/2020-01-01/DataEncryptionKeys.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
