// docs/Providers/Azure/resources/ManagedIdentity/FederatedIdentityCredential.md
var frontmatter = {
	"id": "FederatedIdentityCredential",
	"title": "FederatedIdentityCredential"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "FederatedIdentityCredentialCreate",
			"id": "federated-identity-credential-create",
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
var contentHtml = `<h1 id="federated-identity-credential">FederatedIdentityCredential</h1>
<p>Provides a <strong>FederatedIdentityCredential</strong> from the <strong>ManagedIdentity</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="federated-identity-credential-create">FederatedIdentityCredentialCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FederatedIdentityCredential&quot;,
    group: &quot;ManagedIdentity&quot;,
    name: &quot;myFederatedIdentityCredential&quot;,
    properties: () => ({
      properties: {
        issuer: &quot;https://oidc.prod-aks.azure.com/IssuerGUID&quot;,
        subject: &quot;system:serviceaccount:ns:svcaccount&quot;,
        audiences: [&quot;api://AzureADTokenExchange&quot;],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      resource: &quot;myUserAssignedIdentity&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FederatedIdentityCredential"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ManagedIdentity"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFederatedIdentityCredential"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">issuer</span>: <span class="hljs-string">"https://oidc.prod-aks.azure.com/IssuerGUID"</span>,
        <span class="hljs-attr">subject</span>: <span class="hljs-string">"system:serviceaccount:ns:svcaccount"</span>,
        <span class="hljs-attr">audiences</span>: [<span class="hljs-string">"api://AzureADTokenExchange"</span>],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">resource</span>: <span class="hljs-string">"myUserAssignedIdentity"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../ManagedIdentity/UserAssignedIdentity.md">UserAssignedIdentity</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'The properties associated with the federated identity credential.',
      type: 'object',
      title: 'Federated identity credential properties.',
      required: [ 'issuer', 'subject', 'audiences' ],
      properties: {
        issuer: {
          type: 'string',
          format: 'uri',
          description: 'The URL of the issuer to be trusted.'
        },
        subject: {
          type: 'string',
          description: 'The identifier of the external identity.'
        },
        audiences: {
          type: 'array',
          items: { type: 'string' },
          description: 'The list of audiences that can appear in the issued token.'
        }
      }
    }
  },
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
  description: 'Describes a federated identity credential.'
}
" style="position: relative;">{
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The properties associated with the federated identity credential.'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">title</span>: <span class="hljs-string">'Federated identity credential properties.'</span>,
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'issuer'</span>, <span class="hljs-string">'subject'</span>, <span class="hljs-string">'audiences'</span> ],
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">issuer</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">format</span>: <span class="hljs-string">'uri'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The URL of the issuer to be trusted.'</span>
        },
        <span class="hljs-attr">subject</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The identifier of the external identity.'</span>
        },
        <span class="hljs-attr">audiences</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
          <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The list of audiences that can appear in the issued token.'</span>
        }
      }
    }
  },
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
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Describes a federated identity credential.'</span>
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-31-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/msi/resource-manager/Microsoft.ManagedIdentity/preview/2022-01-31-preview/ManagedIdentity.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
