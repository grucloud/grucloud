// docs/Providers/Azure/resources/ContainerRegistry/RegistryProperties.md
var frontmatter = {
	"id": "RegistryProperties",
	"title": "RegistryProperties"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": []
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
var contentHtml = `<h1 id="registry-properties">RegistryProperties</h1>
<p>Provides a <strong>RegistryProperties</strong> from the <strong>ContainerRegistry</strong> group</p>
<h2 id="examples">Examples</h2>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  description: 'An object that represents a container registry.',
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
          type: 'string'
        },
        tags: {
          description: 'The tags of the resource.',
          type: 'object',
          additionalProperties: { type: 'string' }
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'The properties of the container registry.',
      'x-ms-client-flatten': true,
      required: [ 'storageAccount' ],
      properties: {
        loginServer: {
          description: 'The URL that can be used to log into the container registry.',
          type: 'string',
          readOnly: true
        },
        creationDate: {
          format: 'date-time',
          description: 'The creation date of the container registry in ISO8601 format.',
          type: 'string',
          readOnly: true
        },
        adminUserEnabled: {
          description: 'The value that indicates whether the admin user is enabled. This value is false by default.',
          default: false,
          type: 'boolean'
        },
        storageAccount: {
          description: 'The properties of the storage account for the container registry. If specified, the storage account must be in the same physical location as the container registry.',
          required: [ 'name', 'accessKey' ],
          properties: {
            name: {
              description: 'The name of the storage account.',
              type: 'string'
            },
            accessKey: {
              description: 'The access key to the storage account.',
              type: 'string'
            }
          }
        }
      }
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'An object that represents a container registry.'</span>,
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
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
        },
        <span class="hljs-attr">tags</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The tags of the resource.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">additionalProperties</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
        }
      },
      <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
    }
  ],
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The properties of the container registry.'</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'storageAccount'</span> ],
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">loginServer</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The URL that can be used to log into the container registry.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">creationDate</span>: {
          <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The creation date of the container registry in ISO8601 format.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">adminUserEnabled</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The value that indicates whether the admin user is enabled. This value is false by default.'</span>,
          <span class="hljs-attr">default</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
        },
        <span class="hljs-attr">storageAccount</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The properties of the storage account for the container registry. If specified, the storage account must be in the same physical location as the container registry.'</span>,
          <span class="hljs-attr">required</span>: [ <span class="hljs-string">'name'</span>, <span class="hljs-string">'accessKey'</span> ],
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">name</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the storage account.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">accessKey</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The access key to the storage account.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            }
          }
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2016-06-27-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/preview/2016-06-27-preview/containerregistry.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
