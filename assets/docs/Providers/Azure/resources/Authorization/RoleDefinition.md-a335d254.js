// docs/Providers/Azure/resources/Authorization/RoleDefinition.md
var frontmatter = {
	"id": "RoleDefinition",
	"title": "RoleDefinition"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create role definition",
			"id": "create-role-definition",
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
var contentHtml = `<h1 id="role-definition">RoleDefinition</h1>
<p>Provides a <strong>RoleDefinition</strong> from the <strong>Authorization</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-role-definition">Create role definition</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  { type: &quot;RoleDefinition&quot;, group: &quot;Authorization&quot;, name: &quot;myRoleDefinition&quot; },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  { <span class="hljs-attr">type</span>: <span class="hljs-string">"RoleDefinition"</span>, <span class="hljs-attr">group</span>: <span class="hljs-string">"Authorization"</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"myRoleDefinition"</span> },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    id: {
      type: 'string',
      readOnly: true,
      description: 'The role definition ID.'
    },
    name: {
      type: 'string',
      readOnly: true,
      description: 'The role definition name.'
    },
    type: {
      type: 'string',
      readOnly: true,
      description: 'The role definition type.'
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Role definition properties.',
      properties: {
        roleName: { type: 'string', description: 'The role name.' },
        description: {
          type: 'string',
          description: 'The role definition description.'
        },
        type: {
          type: 'string',
          description: 'The role type.',
          'x-ms-client-name': 'roleType'
        },
        permissions: {
          type: 'array',
          items: {
            properties: {
              actions: {
                type: 'array',
                items: { type: 'string' },
                description: 'Allowed actions.'
              },
              notActions: {
                type: 'array',
                items: { type: 'string' },
                description: 'Denied actions.'
              },
              dataActions: {
                type: 'array',
                items: { type: 'string' },
                description: 'Allowed Data actions.'
              },
              notDataActions: {
                type: 'array',
                items: { type: 'string' },
                description: 'Denied Data actions.'
              }
            },
            type: 'object',
            description: 'Role definition permissions.'
          },
          'x-ms-identifiers': [],
          description: 'Role definition permissions.'
        },
        assignableScopes: {
          type: 'array',
          items: { type: 'string' },
          description: 'Role definition assignable scopes.'
        }
      },
      type: 'object'
    }
  },
  type: 'object',
  description: 'Role definition.'
}
" style="position: relative;">{
  properties: {
    id: {
      type: 'string',
      readOnly: true,
      description: 'The role definition ID.'
    },
    name: {
      type: 'string',
      readOnly: true,
      description: 'The role definition name.'
    },
    type: {
      type: 'string',
      readOnly: true,
      description: 'The role definition type.'
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Role definition properties.',
      properties: {
        roleName: { type: 'string', description: 'The role name.' },
        description: {
          type: 'string',
          description: 'The role definition description.'
        },
        type: {
          type: 'string',
          description: 'The role type.',
          'x-ms-client-name': 'roleType'
        },
        permissions: {
          type: 'array',
          items: {
            properties: {
              actions: {
                type: 'array',
                items: { type: 'string' },
                description: 'Allowed actions.'
              },
              notActions: {
                type: 'array',
                items: { type: 'string' },
                description: 'Denied actions.'
              },
              dataActions: {
                type: 'array',
                items: { type: 'string' },
                description: 'Allowed Data actions.'
              },
              notDataActions: {
                type: 'array',
                items: { type: 'string' },
                description: 'Denied Data actions.'
              }
            },
            type: 'object',
            description: 'Role definition permissions.'
          },
          'x-ms-identifiers': [],
          description: 'Role definition permissions.'
        },
        assignableScopes: {
          type: 'array',
          items: { type: 'string' },
          description: 'Role definition assignable scopes.'
        }
      },
      type: 'object'
    }
  },
  type: 'object',
  description: 'Role definition.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-04-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/authorization/resource-manager/Microsoft.Authorization/stable/2022-04-01/authorization-RoleDefinitionsCalls.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
