// docs/Providers/Azure/resources/KeyVault/PrivateEndpointConnection.md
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
			"value": "KeyVaultPutPrivateEndpointConnection",
			"id": "key-vault-put-private-endpoint-connection",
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
<p>Provides a <strong>PrivateEndpointConnection</strong> from the <strong>KeyVault</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="key-vault-put-private-endpoint-connection">KeyVaultPutPrivateEndpointConnection</h3>
<pre><code class="language-js hljs" data-code="provider.KeyVault.makePrivateEndpointConnection({
  name: &quot;myPrivateEndpointConnection&quot;,
  properties: () => ({
    etag: &quot;&quot;,
    properties: {
      privateLinkServiceConnectionState: {
        status: &quot;Approved&quot;,
        description: &quot;My name is Joe and I'm approving this.&quot;,
      },
    },
  }),
  dependencies: ({ resources }) => ({
    resourceGroup: resources.Resources.ResourceGroup[&quot;myResourceGroup&quot;],
    mhsmPrivateEndpointConnection:
      resources.KeyVault.MHSMPrivateEndpointConnection[
        &quot;myMHSMPrivateEndpointConnection&quot;
      ],
    vault: resources.KeyVault.Vault[&quot;myVault&quot;],
  }),
});

" style="position: relative;">provider.<span class="hljs-property">KeyVault</span>.<span class="hljs-title function_">makePrivateEndpointConnection</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myPrivateEndpointConnection"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">etag</span>: <span class="hljs-string">""</span>,
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">privateLinkServiceConnectionState</span>: {
        <span class="hljs-attr">status</span>: <span class="hljs-string">"Approved"</span>,
        <span class="hljs-attr">description</span>: <span class="hljs-string">"My name is Joe and I'm approving this."</span>,
      },
    },
  }),
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ resources }</span>) =&gt;</span> ({
    <span class="hljs-attr">resourceGroup</span>: resources.<span class="hljs-property">Resources</span>.<span class="hljs-property">ResourceGroup</span>[<span class="hljs-string">"myResourceGroup"</span>],
    <span class="hljs-attr">mhsmPrivateEndpointConnection</span>:
      resources.<span class="hljs-property">KeyVault</span>.<span class="hljs-property">MHSMPrivateEndpointConnection</span>[
        <span class="hljs-string">"myMHSMPrivateEndpointConnection"</span>
      ],
    <span class="hljs-attr">vault</span>: resources.<span class="hljs-property">KeyVault</span>.<span class="hljs-property">Vault</span>[<span class="hljs-string">"myVault"</span>],
  }),
});

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../KeyVault/MHSMPrivateEndpointConnection.md">MHSMPrivateEndpointConnection</a></li>
<li><a href="../KeyVault/Vault.md">Vault</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Resource properties.',
      properties: {
        privateEndpoint: {
          description: 'Properties of the private endpoint object.',
          properties: {
            id: {
              readOnly: true,
              type: 'string',
              description: 'Full identifier of the private endpoint resource.'
            }
          }
        },
        privateLinkServiceConnectionState: {
          description: 'Approval state of the private link connection.',
          properties: {
            status: {
              description: 'Indicates whether the connection has been approved, rejected or removed by the key vault owner.',
              type: 'string',
              enum: [ 'Pending', 'Approved', 'Rejected', 'Disconnected' ],
              'x-ms-enum': {
                name: 'PrivateEndpointServiceConnectionStatus',
                modelAsString: true
              }
            },
            description: {
              type: 'string',
              description: 'The reason for approval or rejection.'
            },
            actionsRequired: {
              type: 'string',
              description: 'A message indicating if changes on the service provider require any updates on the consumer.',
              enum: [ 'None' ],
              'x-ms-enum': { name: 'ActionsRequired', modelAsString: true }
            }
          }
        },
        provisioningState: {
          description: 'Provisioning state of the private endpoint connection.',
          type: 'string',
          readOnly: true,
          enum: [
            'Succeeded',
            'Creating',
            'Updating',
            'Deleting',
            'Failed',
            'Disconnected'
          ],
          'x-ms-enum': {
            name: 'PrivateEndpointConnectionProvisioningState',
            modelAsString: true
          }
        }
      }
    },
    etag: {
      type: 'string',
      description: 'Modified whenever there is a change in the state of private endpoint connection.'
    }
  },
  allOf: [
    {
      properties: {
        id: {
          readOnly: true,
          type: 'string',
          description: 'Fully qualified identifier of the key vault resource.'
        },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Name of the key vault resource.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type of the key vault resource.'
        },
        location: {
          readOnly: true,
          type: 'string',
          description: 'Azure location of the key vault resource.'
        },
        tags: {
          readOnly: true,
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Tags assigned to the key vault resource.'
        }
      },
      description: 'Key Vault resource',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Private endpoint connection resource.',
  'x-ms-azure-resource': true
}
" style="position: relative;">{
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Resource properties.'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">privateEndpoint</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Properties of the private endpoint object.'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">id</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Full identifier of the private endpoint resource.'</span>
            }
          }
        },
        <span class="hljs-attr">privateLinkServiceConnectionState</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Approval state of the private link connection.'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">status</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Indicates whether the connection has been approved, rejected or removed by the key vault owner.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Pending'</span>, <span class="hljs-string">'Approved'</span>, <span class="hljs-string">'Rejected'</span>, <span class="hljs-string">'Disconnected'</span> ],
              <span class="hljs-string">'x-ms-enum'</span>: {
                <span class="hljs-attr">name</span>: <span class="hljs-string">'PrivateEndpointServiceConnectionStatus'</span>,
                <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
              }
            },
            <span class="hljs-attr">description</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The reason for approval or rejection.'</span>
            },
            <span class="hljs-attr">actionsRequired</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'A message indicating if changes on the service provider require any updates on the consumer.'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'None'</span> ],
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ActionsRequired'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
            }
          }
        },
        <span class="hljs-attr">provisioningState</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Provisioning state of the private endpoint connection.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">enum</span>: [
            <span class="hljs-string">'Succeeded'</span>,
            <span class="hljs-string">'Creating'</span>,
            <span class="hljs-string">'Updating'</span>,
            <span class="hljs-string">'Deleting'</span>,
            <span class="hljs-string">'Failed'</span>,
            <span class="hljs-string">'Disconnected'</span>
          ],
          <span class="hljs-string">'x-ms-enum'</span>: {
            <span class="hljs-attr">name</span>: <span class="hljs-string">'PrivateEndpointConnectionProvisioningState'</span>,
            <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
          }
        }
      }
    },
    <span class="hljs-attr">etag</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Modified whenever there is a change in the state of private endpoint connection.'</span>
    }
  },
  <span class="hljs-attr">allOf</span>: [
    {
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">id</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Fully qualified identifier of the key vault resource.'</span>
        },
        <span class="hljs-attr">name</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Name of the key vault resource.'</span>
        },
        <span class="hljs-attr">type</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Resource type of the key vault resource.'</span>
        },
        <span class="hljs-attr">location</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Azure location of the key vault resource.'</span>
        },
        <span class="hljs-attr">tags</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">additionalProperties</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Tags assigned to the key vault resource.'</span>
        }
      },
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Key Vault resource'</span>,
      <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
    }
  ],
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Private endpoint connection resource.'</span>,
  <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-06-01-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/keyvault/resource-manager/Microsoft.KeyVault/preview/2021-06-01-preview/keyvault.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
