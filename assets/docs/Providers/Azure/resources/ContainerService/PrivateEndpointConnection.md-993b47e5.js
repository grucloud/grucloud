// docs/Providers/Azure/resources/ContainerService/PrivateEndpointConnection.md
var frontmatter = {
	"id": "PrivateEndpointConnection",
	"title": "PrivateEndpointConnection"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Update Private Endpoint Connection",
			"id": "update-private-endpoint-connection",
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
var contentHtml = `<h1 id="private-endpoint-connection">PrivateEndpointConnection</h1>
<p>Provides a <strong>PrivateEndpointConnection</strong> from the <strong>ContainerService</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="update-private-endpoint-connection">Update Private Endpoint Connection</h3>
<pre><code class="language-js hljs" data-code="provider.ContainerService.makePrivateEndpointConnection({
  name: &quot;myPrivateEndpointConnection&quot;,
  properties: () => ({
    properties: { privateLinkServiceConnectionState: { status: &quot;Approved&quot; } },
  }),
  dependencies: ({ resources }) => ({
    resourceGroup: resources.Resources.ResourceGroup[&quot;myResourceGroup&quot;],
    privateEndpoint: resources.Network.PrivateEndpoint[&quot;myPrivateEndpoint&quot;],
    resource: resources.ContainerService.ManagedCluster[&quot;myManagedCluster&quot;],
  }),
});

" style="position: relative;">provider.<span class="hljs-property">ContainerService</span>.<span class="hljs-title function_">makePrivateEndpointConnection</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myPrivateEndpointConnection"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">properties</span>: { <span class="hljs-attr">privateLinkServiceConnectionState</span>: { <span class="hljs-attr">status</span>: <span class="hljs-string">"Approved"</span> } },
  }),
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ resources }</span>) =&gt;</span> ({
    <span class="hljs-attr">resourceGroup</span>: resources.<span class="hljs-property">Resources</span>.<span class="hljs-property">ResourceGroup</span>[<span class="hljs-string">"myResourceGroup"</span>],
    <span class="hljs-attr">privateEndpoint</span>: resources.<span class="hljs-property">Network</span>.<span class="hljs-property">PrivateEndpoint</span>[<span class="hljs-string">"myPrivateEndpoint"</span>],
    <span class="hljs-attr">resource</span>: resources.<span class="hljs-property">ContainerService</span>.<span class="hljs-property">ManagedCluster</span>[<span class="hljs-string">"myManagedCluster"</span>],
  }),
});

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/PrivateEndpoint.md">PrivateEndpoint</a></li>
<li><a href="../ContainerService/ManagedCluster.md">ManagedCluster</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  description: 'A private endpoint connection',
  type: 'object',
  properties: {
    id: {
      readOnly: true,
      type: 'string',
      description: 'The ID of the private endpoint connection.'
    },
    name: {
      readOnly: true,
      type: 'string',
      description: 'The name of the private endpoint connection.',
      externalDocs: { url: 'https://aka.ms/search-naming-rules' }
    },
    type: {
      readOnly: true,
      type: 'string',
      description: 'The resource type.'
    },
    properties: {
      description: 'The properties of a private endpoint connection.',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        provisioningState: {
          type: 'string',
          readOnly: true,
          description: 'The current provisioning state.',
          enum: [ 'Succeeded', 'Creating', 'Deleting', 'Failed' ],
          'x-ms-enum': {
            name: 'PrivateEndpointConnectionProvisioningState',
            modelAsString: true
          }
        },
        privateEndpoint: {
          description: 'The resource of private endpoint.',
          type: 'object',
          properties: {
            id: {
              description: 'The resource ID of the private endpoint',
              type: 'string'
            }
          }
        },
        privateLinkServiceConnectionState: {
          description: 'A collection of information about the state of the connection between service consumer and provider.',
          type: 'object',
          properties: {
            status: {
              enum: [ 'Pending', 'Approved', 'Rejected', 'Disconnected' ],
              type: 'string',
              description: 'The private link service connection status.',
              'x-ms-enum': { name: 'ConnectionStatus', modelAsString: true }
            },
            description: {
              type: 'string',
              description: 'The private link service connection description.'
            }
          }
        }
      },
      required: [ 'privateLinkServiceConnectionState' ]
    }
  },
  'x-ms-azure-resource': true
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'A private endpoint connection'</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">id</span>: {
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The ID of the private endpoint connection.'</span>
    },
    <span class="hljs-attr">name</span>: {
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the private endpoint connection.'</span>,
      <span class="hljs-attr">externalDocs</span>: { <span class="hljs-attr">url</span>: <span class="hljs-string">'https://aka.ms/search-naming-rules'</span> }
    },
    <span class="hljs-attr">type</span>: {
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource type.'</span>
    },
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The properties of a private endpoint connection.'</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">provisioningState</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The current provisioning state.'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Succeeded'</span>, <span class="hljs-string">'Creating'</span>, <span class="hljs-string">'Deleting'</span>, <span class="hljs-string">'Failed'</span> ],
          <span class="hljs-string">'x-ms-enum'</span>: {
            <span class="hljs-attr">name</span>: <span class="hljs-string">'PrivateEndpointConnectionProvisioningState'</span>,
            <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
          }
        },
        <span class="hljs-attr">privateEndpoint</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource of private endpoint.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">id</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource ID of the private endpoint'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            }
          }
        },
        <span class="hljs-attr">privateLinkServiceConnectionState</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'A collection of information about the state of the connection between service consumer and provider.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">status</span>: {
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Pending'</span>, <span class="hljs-string">'Approved'</span>, <span class="hljs-string">'Rejected'</span>, <span class="hljs-string">'Disconnected'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The private link service connection status.'</span>,
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ConnectionStatus'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
            },
            <span class="hljs-attr">description</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The private link service connection description.'</span>
            }
          }
        }
      },
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'privateLinkServiceConnectionState'</span> ]
    }
  },
  <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-11-01-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerservice/resource-manager/Microsoft.ContainerService/preview/2021-11-01-preview/managedClusters.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
