// docs/Providers/Azure/resources/Network/ConfigurationPolicyGroup.md
var frontmatter = {
	"id": "ConfigurationPolicyGroup",
	"title": "ConfigurationPolicyGroup"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "ConfigurationPolicyGroupPut",
			"id": "configuration-policy-group-put",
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
var contentHtml = `<h1 id="configuration-policy-group">ConfigurationPolicyGroup</h1>
<p>Provides a <strong>ConfigurationPolicyGroup</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="configuration-policy-group-put">ConfigurationPolicyGroupPut</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ConfigurationPolicyGroup&quot;,
    group: &quot;Network&quot;,
    name: &quot;myConfigurationPolicyGroup&quot;,
    properties: () => ({
      properties: {
        isDefault: true,
        priority: 0,
        policyMembers: [
          {
            name: &quot;policy1&quot;,
            attributeType: &quot;RadiusAzureGroupId&quot;,
            attributeValue: &quot;6ad1bd08&quot;,
          },
          {
            name: &quot;policy2&quot;,
            attributeType: &quot;CertificateGroupId&quot;,
            attributeValue: &quot;red.com&quot;,
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      vpnServerConfiguration: &quot;myVpnServerConfiguration&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ConfigurationPolicyGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myConfigurationPolicyGroup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">isDefault</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">priority</span>: <span class="hljs-number">0</span>,
        <span class="hljs-attr">policyMembers</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"policy1"</span>,
            <span class="hljs-attr">attributeType</span>: <span class="hljs-string">"RadiusAzureGroupId"</span>,
            <span class="hljs-attr">attributeValue</span>: <span class="hljs-string">"6ad1bd08"</span>,
          },
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"policy2"</span>,
            <span class="hljs-attr">attributeType</span>: <span class="hljs-string">"CertificateGroupId"</span>,
            <span class="hljs-attr">attributeValue</span>: <span class="hljs-string">"red.com"</span>,
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">vpnServerConfiguration</span>: <span class="hljs-string">"myVpnServerConfiguration"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/VpnServerConfiguration.md">VpnServerConfiguration</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the VpnServerConfigurationPolicyGroup.',
      type: 'object',
      properties: {
        isDefault: {
          type: 'boolean',
          description: 'Shows if this is a Default VpnServerConfigurationPolicyGroup or not.'
        },
        priority: {
          type: 'integer',
          format: 'int32',
          description: 'Priority for VpnServerConfigurationPolicyGroup.'
        },
        policyMembers: {
          type: 'array',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'Name of the VpnServerConfigurationPolicyGroupMember.'
              },
              attributeType: {
                type: 'string',
                description: 'The Vpn Policy member attribute type.',
                enum: [
                  'CertificateGroupId',
                  'AADGroupId',
                  'RadiusAzureGroupId'
                ],
                'x-ms-enum': {
                  name: 'VpnPolicyMemberAttributeType',
                  modelAsString: true
                }
              },
              attributeValue: {
                type: 'string',
                description: 'The value of Attribute used for this VpnServerConfigurationPolicyGroupMember.'
              }
            },
            description: 'VpnServerConfiguration PolicyGroup member',
            type: 'object'
          },
          description: 'Multiple PolicyMembers for VpnServerConfigurationPolicyGroup.',
          'x-ms-identifiers': []
        },
        p2SConnectionConfigurations: {
          type: 'array',
          readOnly: true,
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'List of references to P2SConnectionConfigurations.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the VpnServerConfigurationPolicyGroup resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    name: {
      type: 'string',
      description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    type: { readOnly: true, type: 'string', description: 'Resource type.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'VpnServerConfigurationPolicyGroup Resource.'
}
" style="position: relative;">{
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the VpnServerConfigurationPolicyGroup.',
      type: 'object',
      properties: {
        isDefault: {
          type: 'boolean',
          description: 'Shows if this is a Default VpnServerConfigurationPolicyGroup or not.'
        },
        priority: {
          type: 'integer',
          format: 'int32',
          description: 'Priority for VpnServerConfigurationPolicyGroup.'
        },
        policyMembers: {
          type: 'array',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'Name of the VpnServerConfigurationPolicyGroupMember.'
              },
              attributeType: {
                type: 'string',
                description: 'The Vpn Policy member attribute type.',
                enum: [
                  'CertificateGroupId',
                  'AADGroupId',
                  'RadiusAzureGroupId'
                ],
                'x-ms-enum': {
                  name: 'VpnPolicyMemberAttributeType',
                  modelAsString: true
                }
              },
              attributeValue: {
                type: 'string',
                description: 'The value of Attribute used for this VpnServerConfigurationPolicyGroupMember.'
              }
            },
            description: 'VpnServerConfiguration PolicyGroup member',
            type: 'object'
          },
          description: 'Multiple PolicyMembers for VpnServerConfigurationPolicyGroup.',
          'x-ms-identifiers': []
        },
        p2SConnectionConfigurations: {
          type: 'array',
          readOnly: true,
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'List of references to P2SConnectionConfigurations.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the VpnServerConfigurationPolicyGroup resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    name: {
      type: 'string',
      description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    type: { readOnly: true, type: 'string', description: 'Resource type.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'VpnServerConfigurationPolicyGroup Resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualWan.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
