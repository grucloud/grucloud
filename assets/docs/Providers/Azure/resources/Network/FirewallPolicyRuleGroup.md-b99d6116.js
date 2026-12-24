// docs/Providers/Azure/resources/Network/FirewallPolicyRuleGroup.md
var frontmatter = {
	"id": "FirewallPolicyRuleGroup",
	"title": "FirewallPolicyRuleGroup"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create FirewallPolicyRuleGroup",
			"id": "create-firewall-policy-rule-group",
			"level": 3,
			"children": []
		}, {
			"value": "Create FirewallPolicyRuleGroup With IpGroups",
			"id": "create-firewall-policy-rule-group-with-ip-groups",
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
var contentHtml = `<h1 id="firewall-policy-rule-group">FirewallPolicyRuleGroup</h1>
<p>Provides a <strong>FirewallPolicyRuleGroup</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-firewall-policy-rule-group">Create FirewallPolicyRuleGroup</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FirewallPolicyRuleGroup&quot;,
    group: &quot;Network&quot;,
    name: &quot;myFirewallPolicyRuleGroup&quot;,
    properties: () => ({
      properties: {
        priority: 110,
        rules: [
          {
            ruleType: &quot;FirewallPolicyFilterRule&quot;,
            name: &quot;Example-Filter-Rule&quot;,
            action: { type: &quot;Deny&quot; },
            ruleConditions: [
              {
                ruleConditionType: &quot;NetworkRuleCondition&quot;,
                name: &quot;network-condition1&quot;,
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FirewallPolicyRuleGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFirewallPolicyRuleGroup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">priority</span>: <span class="hljs-number">110</span>,
        <span class="hljs-attr">rules</span>: [
          {
            <span class="hljs-attr">ruleType</span>: <span class="hljs-string">"FirewallPolicyFilterRule"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"Example-Filter-Rule"</span>,
            <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
            <span class="hljs-attr">ruleConditions</span>: [
              {
                <span class="hljs-attr">ruleConditionType</span>: <span class="hljs-string">"NetworkRuleCondition"</span>,
                <span class="hljs-attr">name</span>: <span class="hljs-string">"network-condition1"</span>,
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
<h3 id="create-firewall-policy-rule-group-with-ip-groups">Create FirewallPolicyRuleGroup With IpGroups</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FirewallPolicyRuleGroup&quot;,
    group: &quot;Network&quot;,
    name: &quot;myFirewallPolicyRuleGroup&quot;,
    properties: () => ({
      properties: {
        priority: 110,
        rules: [
          {
            ruleType: &quot;FirewallPolicyFilterRule&quot;,
            name: &quot;Example-Filter-Rule&quot;,
            action: { type: &quot;Deny&quot; },
            ruleConditions: [
              {
                ruleConditionType: &quot;NetworkRuleCondition&quot;,
                name: &quot;network-condition1&quot;,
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FirewallPolicyRuleGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFirewallPolicyRuleGroup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">priority</span>: <span class="hljs-number">110</span>,
        <span class="hljs-attr">rules</span>: [
          {
            <span class="hljs-attr">ruleType</span>: <span class="hljs-string">"FirewallPolicyFilterRule"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"Example-Filter-Rule"</span>,
            <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
            <span class="hljs-attr">ruleConditions</span>: [
              {
                <span class="hljs-attr">ruleConditionType</span>: <span class="hljs-string">"NetworkRuleCondition"</span>,
                <span class="hljs-attr">name</span>: <span class="hljs-string">"network-condition1"</span>,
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
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/FirewallPolicy.md">FirewallPolicy</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'The properties of the firewall policy rule group.',
      properties: {
        priority: {
          type: 'integer',
          format: 'int32',
          maximum: 65000,
          exclusiveMaximum: false,
          minimum: 100,
          exclusiveMinimum: false,
          description: 'Priority of the Firewall Policy Rule Group resource.'
        },
        rules: {
          type: 'array',
          items: {
            description: 'Properties of the rule.',
            discriminator: 'ruleType',
            required: [ 'ruleType' ],
            properties: {
              ruleType: {
                type: 'string',
                description: 'The type of the rule.',
                enum: [ 'FirewallPolicyNatRule', 'FirewallPolicyFilterRule' ],
                'x-ms-enum': { name: 'FirewallPolicyRuleType', modelAsString: true }
              },
              name: { type: 'string', description: 'The name of the rule.' },
              priority: {
                type: 'integer',
                format: 'int32',
                maximum: 65000,
                exclusiveMaximum: false,
                minimum: 100,
                exclusiveMinimum: false,
                description: 'Priority of the Firewall Policy Rule resource.'
              }
            }
          },
          description: 'Group of Firewall Policy rules.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the firewall policy rule group resource.',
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
  description: 'Rule Group resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'The properties of the firewall policy rule group.',
      properties: {
        priority: {
          type: 'integer',
          format: 'int32',
          maximum: 65000,
          exclusiveMaximum: false,
          minimum: 100,
          exclusiveMinimum: false,
          description: 'Priority of the Firewall Policy Rule Group resource.'
        },
        rules: {
          type: 'array',
          items: {
            description: 'Properties of the rule.',
            discriminator: 'ruleType',
            required: [ 'ruleType' ],
            properties: {
              ruleType: {
                type: 'string',
                description: 'The type of the rule.',
                enum: [ 'FirewallPolicyNatRule', 'FirewallPolicyFilterRule' ],
                'x-ms-enum': { name: 'FirewallPolicyRuleType', modelAsString: true }
              },
              name: { type: 'string', description: 'The name of the rule.' },
              priority: {
                type: 'integer',
                format: 'int32',
                maximum: 65000,
                exclusiveMaximum: false,
                minimum: 100,
                exclusiveMinimum: false,
                description: 'Priority of the Firewall Policy Rule resource.'
              }
            }
          },
          description: 'Group of Firewall Policy rules.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the firewall policy rule group resource.',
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
  description: 'Rule Group resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2020-04-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2020-04-01/firewallPolicy.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
