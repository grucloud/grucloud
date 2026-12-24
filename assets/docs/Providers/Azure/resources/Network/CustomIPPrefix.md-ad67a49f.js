// docs/Providers/Azure/resources/Network/CustomIPPrefix.md
var frontmatter = {
	"id": "CustomIPPrefix",
	"title": "CustomIPPrefix"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create custom IP prefix allocation method",
			"id": "create-custom-ip-prefix-allocation-method",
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
var contentHtml = `<h1 id="custom-ip-prefix">CustomIPPrefix</h1>
<p>Provides a <strong>CustomIPPrefix</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-custom-ip-prefix-allocation-method">Create custom IP prefix allocation method</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;CustomIPPrefix&quot;,
    group: &quot;Network&quot;,
    name: &quot;myCustomIPPrefix&quot;,
    properties: () => [&quot;1&quot;],
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"CustomIPPrefix"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myCustomIPPrefix"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> [<span class="hljs-string">"1"</span>],
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    extendedLocation: {
      description: 'The extended location of the custom IP prefix.',
      properties: {
        name: {
          type: 'string',
          description: 'The name of the extended location.'
        },
        type: {
          description: 'The type of the extended location.',
          type: 'string',
          enum: [ 'EdgeZone' ],
          'x-ms-enum': { name: 'ExtendedLocationTypes', modelAsString: true }
        }
      }
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Custom IP prefix properties.',
      properties: {
        cidr: {
          type: 'string',
          description: 'The prefix range in CIDR notation. Should include the start address and the prefix length.'
        },
        signedMessage: {
          type: 'string',
          description: 'Signed message for WAN validation.'
        },
        authorizationMessage: {
          type: 'string',
          description: 'Authorization message for WAN validation.'
        },
        customIpPrefixParent: {
          description: 'The Parent CustomIpPrefix for IPv6 /64 CustomIpPrefix.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        childCustomIpPrefixes: {
          readOnly: true,
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'The list of all Children for IPv6 /48 CustomIpPrefix.'
        },
        commissionedState: {
          type: 'string',
          description: 'The commissioned state of the Custom IP Prefix.',
          enum: [
            'Provisioning',
            'Provisioned',
            'Commissioning',
            'Commissioned',
            'Decommissioning',
            'Deprovisioning',
            'CommissionedNoInternetAdvertise'
          ],
          'x-ms-enum': { name: 'CommissionedState', modelAsString: true }
        },
        noInternetAdvertise: {
          type: 'boolean',
          description: 'Whether to Advertise the range to Internet.'
        },
        publicIpPrefixes: {
          readOnly: true,
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'The list of all referenced PublicIpPrefixes.'
        },
        resourceGuid: {
          readOnly: true,
          type: 'string',
          description: 'The resource GUID property of the custom IP prefix resource.'
        },
        failedReason: {
          readOnly: true,
          type: 'string',
          description: 'The reason why resource is in failed state.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the custom IP prefix resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'A list of availability zones denoting the IP allocated for the resource needs to come from.'
    }
  },
  allOf: [
    {
      properties: {
        id: { type: 'string', description: 'Resource ID.' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type.'
        },
        location: { type: 'string', description: 'Resource location.' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags.'
        }
      },
      description: 'Common resource representation.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Custom IP prefix resource.'
}
" style="position: relative;">{
  properties: {
    extendedLocation: {
      description: 'The extended location of the custom IP prefix.',
      properties: {
        name: {
          type: 'string',
          description: 'The name of the extended location.'
        },
        type: {
          description: 'The type of the extended location.',
          type: 'string',
          enum: [ 'EdgeZone' ],
          'x-ms-enum': { name: 'ExtendedLocationTypes', modelAsString: true }
        }
      }
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Custom IP prefix properties.',
      properties: {
        cidr: {
          type: 'string',
          description: 'The prefix range in CIDR notation. Should include the start address and the prefix length.'
        },
        signedMessage: {
          type: 'string',
          description: 'Signed message for WAN validation.'
        },
        authorizationMessage: {
          type: 'string',
          description: 'Authorization message for WAN validation.'
        },
        customIpPrefixParent: {
          description: 'The Parent CustomIpPrefix for IPv6 /64 CustomIpPrefix.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        childCustomIpPrefixes: {
          readOnly: true,
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'The list of all Children for IPv6 /48 CustomIpPrefix.'
        },
        commissionedState: {
          type: 'string',
          description: 'The commissioned state of the Custom IP Prefix.',
          enum: [
            'Provisioning',
            'Provisioned',
            'Commissioning',
            'Commissioned',
            'Decommissioning',
            'Deprovisioning',
            'CommissionedNoInternetAdvertise'
          ],
          'x-ms-enum': { name: 'CommissionedState', modelAsString: true }
        },
        noInternetAdvertise: {
          type: 'boolean',
          description: 'Whether to Advertise the range to Internet.'
        },
        publicIpPrefixes: {
          readOnly: true,
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'The list of all referenced PublicIpPrefixes.'
        },
        resourceGuid: {
          readOnly: true,
          type: 'string',
          description: 'The resource GUID property of the custom IP prefix resource.'
        },
        failedReason: {
          readOnly: true,
          type: 'string',
          description: 'The reason why resource is in failed state.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the custom IP prefix resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'A list of availability zones denoting the IP allocated for the resource needs to come from.'
    }
  },
  allOf: [
    {
      properties: {
        id: { type: 'string', description: 'Resource ID.' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type.'
        },
        location: { type: 'string', description: 'Resource location.' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags.'
        }
      },
      description: 'Common resource representation.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Custom IP prefix resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/customIpPrefix.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
