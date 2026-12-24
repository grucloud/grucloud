// docs/Providers/Azure/resources/Network/FirewallPolicyRuleCollectionGroup.md
var frontmatter = {
	"id": "FirewallPolicyRuleCollectionGroup",
	"title": "FirewallPolicyRuleCollectionGroup"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Create FirewallPolicyRuleCollectionGroup",
				"id": "create-firewall-policy-rule-collection-group",
				"level": 3,
				"children": []
			},
			{
				"value": "Create FirewallPolicyRuleCollectionGroup With IpGroups",
				"id": "create-firewall-policy-rule-collection-group-with-ip-groups",
				"level": 3,
				"children": []
			},
			{
				"value": "Create FirewallPolicyNatRuleCollectionGroup",
				"id": "create-firewall-policy-nat-rule-collection-group",
				"level": 3,
				"children": []
			},
			{
				"value": "Create FirewallPolicyRuleCollectionGroup With Web Categories",
				"id": "create-firewall-policy-rule-collection-group-with-web-categories",
				"level": 3,
				"children": []
			}
		]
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
var contentHtml = `<h1 id="firewall-policy-rule-collection-group">FirewallPolicyRuleCollectionGroup</h1>
<p>Provides a <strong>FirewallPolicyRuleCollectionGroup</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-firewall-policy-rule-collection-group">Create FirewallPolicyRuleCollectionGroup</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FirewallPolicyRuleCollectionGroup&quot;,
    group: &quot;Network&quot;,
    name: &quot;myFirewallPolicyRuleCollectionGroup&quot;,
    properties: () => ({
      properties: {
        priority: 100,
        ruleCollections: [
          {
            ruleCollectionType: &quot;FirewallPolicyFilterRuleCollection&quot;,
            name: &quot;Example-Filter-Rule-Collection&quot;,
            priority: 100,
            action: { type: &quot;Deny&quot; },
            rules: [
              {
                ruleType: &quot;NetworkRule&quot;,
                name: &quot;network-rule1&quot;,
                sourceAddresses: [&quot;10.1.25.0/24&quot;],
                destinationAddresses: [&quot;*&quot;],
                ipProtocols: [&quot;TCP&quot;],
                destinationPorts: [&quot;*&quot;],
              },
            ],
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      firewallPolicy: &quot;myFirewallPolicy&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FirewallPolicyRuleCollectionGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFirewallPolicyRuleCollectionGroup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">priority</span>: <span class="hljs-number">100</span>,
        <span class="hljs-attr">ruleCollections</span>: [
          {
            <span class="hljs-attr">ruleCollectionType</span>: <span class="hljs-string">"FirewallPolicyFilterRuleCollection"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"Example-Filter-Rule-Collection"</span>,
            <span class="hljs-attr">priority</span>: <span class="hljs-number">100</span>,
            <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
            <span class="hljs-attr">rules</span>: [
              {
                <span class="hljs-attr">ruleType</span>: <span class="hljs-string">"NetworkRule"</span>,
                <span class="hljs-attr">name</span>: <span class="hljs-string">"network-rule1"</span>,
                <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"10.1.25.0/24"</span>],
                <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"*"</span>],
                <span class="hljs-attr">ipProtocols</span>: [<span class="hljs-string">"TCP"</span>],
                <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"*"</span>],
              },
            ],
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">firewallPolicy</span>: <span class="hljs-string">"myFirewallPolicy"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-firewall-policy-rule-collection-group-with-ip-groups">Create FirewallPolicyRuleCollectionGroup With IpGroups</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FirewallPolicyRuleCollectionGroup&quot;,
    group: &quot;Network&quot;,
    name: &quot;myFirewallPolicyRuleCollectionGroup&quot;,
    properties: () => ({
      properties: {
        priority: 110,
        ruleCollections: [
          {
            ruleCollectionType: &quot;FirewallPolicyFilterRuleCollection&quot;,
            name: &quot;Example-Filter-Rule-Collection&quot;,
            action: { type: &quot;Deny&quot; },
            rules: [
              {
                ruleType: &quot;NetworkRule&quot;,
                name: &quot;network-1&quot;,
                ipProtocols: [&quot;TCP&quot;],
                destinationPorts: [&quot;*&quot;],
                sourceIpGroups: [
                  &quot;/subscriptions/subid/providers/Microsoft.Network/resourceGroup/rg1/ipGroups/ipGroups1&quot;,
                ],
                destinationIpGroups: [
                  &quot;/subscriptions/subid/providers/Microsoft.Network/resourceGroup/rg1/ipGroups/ipGroups2&quot;,
                ],
              },
            ],
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      firewallPolicy: &quot;myFirewallPolicy&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FirewallPolicyRuleCollectionGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFirewallPolicyRuleCollectionGroup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">priority</span>: <span class="hljs-number">110</span>,
        <span class="hljs-attr">ruleCollections</span>: [
          {
            <span class="hljs-attr">ruleCollectionType</span>: <span class="hljs-string">"FirewallPolicyFilterRuleCollection"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"Example-Filter-Rule-Collection"</span>,
            <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
            <span class="hljs-attr">rules</span>: [
              {
                <span class="hljs-attr">ruleType</span>: <span class="hljs-string">"NetworkRule"</span>,
                <span class="hljs-attr">name</span>: <span class="hljs-string">"network-1"</span>,
                <span class="hljs-attr">ipProtocols</span>: [<span class="hljs-string">"TCP"</span>],
                <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"*"</span>],
                <span class="hljs-attr">sourceIpGroups</span>: [
                  <span class="hljs-string">"/subscriptions/subid/providers/Microsoft.Network/resourceGroup/rg1/ipGroups/ipGroups1"</span>,
                ],
                <span class="hljs-attr">destinationIpGroups</span>: [
                  <span class="hljs-string">"/subscriptions/subid/providers/Microsoft.Network/resourceGroup/rg1/ipGroups/ipGroups2"</span>,
                ],
              },
            ],
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">firewallPolicy</span>: <span class="hljs-string">"myFirewallPolicy"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-firewall-policy-nat-rule-collection-group">Create FirewallPolicyNatRuleCollectionGroup</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FirewallPolicyRuleCollectionGroup&quot;,
    group: &quot;Network&quot;,
    name: &quot;myFirewallPolicyRuleCollectionGroup&quot;,
    properties: () => ({
      properties: {
        priority: 100,
        ruleCollections: [
          {
            ruleCollectionType: &quot;FirewallPolicyNatRuleCollection&quot;,
            priority: 100,
            name: &quot;Example-Nat-Rule-Collection&quot;,
            action: { type: &quot;DNAT&quot; },
            rules: [
              {
                ruleType: &quot;NatRule&quot;,
                name: &quot;nat-rule1&quot;,
                translatedFqdn: &quot;internalhttp.server.net&quot;,
                translatedPort: &quot;8080&quot;,
                ipProtocols: [&quot;TCP&quot;, &quot;UDP&quot;],
                sourceAddresses: [&quot;2.2.2.2&quot;],
                sourceIpGroups: [],
                destinationAddresses: [&quot;152.23.32.23&quot;],
                destinationPorts: [&quot;8080&quot;],
              },
            ],
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      firewallPolicy: &quot;myFirewallPolicy&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FirewallPolicyRuleCollectionGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFirewallPolicyRuleCollectionGroup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">priority</span>: <span class="hljs-number">100</span>,
        <span class="hljs-attr">ruleCollections</span>: [
          {
            <span class="hljs-attr">ruleCollectionType</span>: <span class="hljs-string">"FirewallPolicyNatRuleCollection"</span>,
            <span class="hljs-attr">priority</span>: <span class="hljs-number">100</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"Example-Nat-Rule-Collection"</span>,
            <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"DNAT"</span> },
            <span class="hljs-attr">rules</span>: [
              {
                <span class="hljs-attr">ruleType</span>: <span class="hljs-string">"NatRule"</span>,
                <span class="hljs-attr">name</span>: <span class="hljs-string">"nat-rule1"</span>,
                <span class="hljs-attr">translatedFqdn</span>: <span class="hljs-string">"internalhttp.server.net"</span>,
                <span class="hljs-attr">translatedPort</span>: <span class="hljs-string">"8080"</span>,
                <span class="hljs-attr">ipProtocols</span>: [<span class="hljs-string">"TCP"</span>, <span class="hljs-string">"UDP"</span>],
                <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"2.2.2.2"</span>],
                <span class="hljs-attr">sourceIpGroups</span>: [],
                <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"152.23.32.23"</span>],
                <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"8080"</span>],
              },
            ],
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">firewallPolicy</span>: <span class="hljs-string">"myFirewallPolicy"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-firewall-policy-rule-collection-group-with-web-categories">Create FirewallPolicyRuleCollectionGroup With Web Categories</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FirewallPolicyRuleCollectionGroup&quot;,
    group: &quot;Network&quot;,
    name: &quot;myFirewallPolicyRuleCollectionGroup&quot;,
    properties: () => ({
      properties: {
        priority: 110,
        ruleCollections: [
          {
            ruleCollectionType: &quot;FirewallPolicyFilterRuleCollection&quot;,
            name: &quot;Example-Filter-Rule-Collection&quot;,
            action: { type: &quot;Deny&quot; },
            rules: [
              {
                ruleType: &quot;ApplicationRule&quot;,
                name: &quot;rule1&quot;,
                description: &quot;Deny inbound rule&quot;,
                protocols: [{ protocolType: &quot;Https&quot;, port: 443 }],
                sourceAddresses: [&quot;216.58.216.164&quot;, &quot;10.0.0.0/24&quot;],
                webCategories: [&quot;Hacking&quot;],
              },
            ],
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      firewallPolicy: &quot;myFirewallPolicy&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FirewallPolicyRuleCollectionGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFirewallPolicyRuleCollectionGroup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">priority</span>: <span class="hljs-number">110</span>,
        <span class="hljs-attr">ruleCollections</span>: [
          {
            <span class="hljs-attr">ruleCollectionType</span>: <span class="hljs-string">"FirewallPolicyFilterRuleCollection"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"Example-Filter-Rule-Collection"</span>,
            <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
            <span class="hljs-attr">rules</span>: [
              {
                <span class="hljs-attr">ruleType</span>: <span class="hljs-string">"ApplicationRule"</span>,
                <span class="hljs-attr">name</span>: <span class="hljs-string">"rule1"</span>,
                <span class="hljs-attr">description</span>: <span class="hljs-string">"Deny inbound rule"</span>,
                <span class="hljs-attr">protocols</span>: [{ <span class="hljs-attr">protocolType</span>: <span class="hljs-string">"Https"</span>, <span class="hljs-attr">port</span>: <span class="hljs-number">443</span> }],
                <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"216.58.216.164"</span>, <span class="hljs-string">"10.0.0.0/24"</span>],
                <span class="hljs-attr">webCategories</span>: [<span class="hljs-string">"Hacking"</span>],
              },
            ],
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">firewallPolicy</span>: <span class="hljs-string">"myFirewallPolicy"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/FirewallPolicy.md">FirewallPolicy</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'The properties of the firewall policy rule collection group.',
      type: 'object',
      properties: {
        priority: {
          type: 'integer',
          format: 'int32',
          maximum: 65000,
          exclusiveMaximum: false,
          minimum: 100,
          exclusiveMinimum: false,
          description: 'Priority of the Firewall Policy Rule Collection Group resource.'
        },
        ruleCollections: {
          type: 'array',
          items: {
            type: 'object',
            description: 'Properties of the rule collection.',
            discriminator: 'ruleCollectionType',
            required: [ 'ruleCollectionType' ],
            properties: {
              ruleCollectionType: {
                type: 'string',
                description: 'The type of the rule collection.',
                enum: [
                  'FirewallPolicyNatRuleCollection',
                  'FirewallPolicyFilterRuleCollection'
                ],
                'x-ms-enum': {
                  name: 'FirewallPolicyRuleCollectionType',
                  modelAsString: true
                }
              },
              name: {
                type: 'string',
                description: 'The name of the rule collection.'
              },
              priority: {
                type: 'integer',
                format: 'int32',
                maximum: 65000,
                exclusiveMaximum: false,
                minimum: 100,
                exclusiveMinimum: false,
                description: 'Priority of the Firewall Policy Rule Collection resource.'
              }
            }
          },
          description: 'Group of Firewall Policy rule collections.',
          'x-ms-identifiers': []
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the firewall policy rule collection group resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    name: {
      type: 'string',
      description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    type: { type: 'string', readOnly: true, description: 'Rule Group type.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Rule Collection Group resource.'
}
" style="position: relative;">{
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'The properties of the firewall policy rule collection group.',
      type: 'object',
      properties: {
        priority: {
          type: 'integer',
          format: 'int32',
          maximum: 65000,
          exclusiveMaximum: false,
          minimum: 100,
          exclusiveMinimum: false,
          description: 'Priority of the Firewall Policy Rule Collection Group resource.'
        },
        ruleCollections: {
          type: 'array',
          items: {
            type: 'object',
            description: 'Properties of the rule collection.',
            discriminator: 'ruleCollectionType',
            required: [ 'ruleCollectionType' ],
            properties: {
              ruleCollectionType: {
                type: 'string',
                description: 'The type of the rule collection.',
                enum: [
                  'FirewallPolicyNatRuleCollection',
                  'FirewallPolicyFilterRuleCollection'
                ],
                'x-ms-enum': {
                  name: 'FirewallPolicyRuleCollectionType',
                  modelAsString: true
                }
              },
              name: {
                type: 'string',
                description: 'The name of the rule collection.'
              },
              priority: {
                type: 'integer',
                format: 'int32',
                maximum: 65000,
                exclusiveMaximum: false,
                minimum: 100,
                exclusiveMinimum: false,
                description: 'Priority of the Firewall Policy Rule Collection resource.'
              }
            }
          },
          description: 'Group of Firewall Policy rule collections.',
          'x-ms-identifiers': []
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the firewall policy rule collection group resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    name: {
      type: 'string',
      description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    type: { type: 'string', readOnly: true, description: 'Rule Group type.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Rule Collection Group resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/firewallPolicy.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
