// docs/Providers/Azure/resources/DBforPostgreSQL/ServerAdministrator.md
var frontmatter = {
	"id": "ServerAdministrator",
	"title": "ServerAdministrator"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "ServerAdministratorCreate",
			"id": "server-administrator-create",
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
var contentHtml = `<h1 id="server-administrator">ServerAdministrator</h1>
<p>Provides a <strong>ServerAdministrator</strong> from the <strong>DBforPostgreSQL</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="server-administrator-create">ServerAdministratorCreate</h3>
<pre><code class="language-js hljs" data-code="provider.DBforPostgreSQL.makeServerAdministrator({
  name: &quot;myServerAdministrator&quot;,
  properties: () => ({
    properties: {
      administratorType: &quot;ActiveDirectory&quot;,
      login: &quot;bob@contoso.com&quot;,
      sid: &quot;c6b82b90-a647-49cb-8a62-0d2d3cb7ac7c&quot;,
      tenantId: &quot;c6b82b90-a647-49cb-8a62-0d2d3cb7ac7c&quot;,
    },
  }),
  dependencies: ({ resources }) => ({
    resourceGroup: resources.Resources.ResourceGroup[&quot;myResourceGroup&quot;],
    server: resources.DBforPostgreSQL.Server[&quot;myServer&quot;],
  }),
});

" style="position: relative;">provider.<span class="hljs-property">DBforPostgreSQL</span>.<span class="hljs-title function_">makeServerAdministrator</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myServerAdministrator"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">administratorType</span>: <span class="hljs-string">"ActiveDirectory"</span>,
      <span class="hljs-attr">login</span>: <span class="hljs-string">"bob@contoso.com"</span>,
      <span class="hljs-attr">sid</span>: <span class="hljs-string">"c6b82b90-a647-49cb-8a62-0d2d3cb7ac7c"</span>,
      <span class="hljs-attr">tenantId</span>: <span class="hljs-string">"c6b82b90-a647-49cb-8a62-0d2d3cb7ac7c"</span>,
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
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the server AAD administrator.',
      properties: {
        administratorType: {
          type: 'string',
          description: 'The type of administrator.',
          enum: [ 'ActiveDirectory' ],
          'x-ms-enum': { name: 'AdministratorType' }
        },
        login: {
          type: 'string',
          description: 'The server administrator login account name.'
        },
        sid: {
          type: 'string',
          description: 'The server administrator Sid (Secure ID).',
          format: 'uuid'
        },
        tenantId: {
          type: 'string',
          description: 'The server Active Directory Administrator tenant id.',
          format: 'uuid'
        }
      },
      required: [ 'tenantId', 'administratorType', 'login', 'sid' ]
    }
  },
  description: 'Represents a and external administrator to be created.',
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
  ]
}
" style="position: relative;">{
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Properties of the server AAD administrator.'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">administratorType</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of administrator.'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'ActiveDirectory'</span> ],
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'AdministratorType'</span> }
        },
        <span class="hljs-attr">login</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The server administrator login account name.'</span>
        },
        <span class="hljs-attr">sid</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The server administrator Sid (Secure ID).'</span>,
          <span class="hljs-attr">format</span>: <span class="hljs-string">'uuid'</span>
        },
        <span class="hljs-attr">tenantId</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The server Active Directory Administrator tenant id.'</span>,
          <span class="hljs-attr">format</span>: <span class="hljs-string">'uuid'</span>
        }
      },
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'tenantId'</span>, <span class="hljs-string">'administratorType'</span>, <span class="hljs-string">'login'</span>, <span class="hljs-string">'sid'</span> ]
    }
  },
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Represents a and external administrator to be created.'</span>,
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
  ]
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2017-12-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/stable/2017-12-01/postgresql.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
