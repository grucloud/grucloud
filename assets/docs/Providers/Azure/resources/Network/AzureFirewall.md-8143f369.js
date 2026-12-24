// docs/Providers/Azure/resources/Network/AzureFirewall.md
var frontmatter = {
	"id": "AzureFirewall",
	"title": "AzureFirewall"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Create Azure Firewall",
				"id": "create-azure-firewall",
				"level": 3,
				"children": []
			},
			{
				"value": "Create Azure Firewall With Zones",
				"id": "create-azure-firewall-with-zones",
				"level": 3,
				"children": []
			},
			{
				"value": "Create Azure Firewall With management subnet",
				"id": "create-azure-firewall-with-management-subnet",
				"level": 3,
				"children": []
			},
			{
				"value": "Create Azure Firewall in virtual Hub",
				"id": "create-azure-firewall-in-virtual-hub",
				"level": 3,
				"children": []
			},
			{
				"value": "Create Azure Firewall With Additional Properties",
				"id": "create-azure-firewall-with-additional-properties",
				"level": 3,
				"children": []
			},
			{
				"value": "Create Azure Firewall With IpGroups",
				"id": "create-azure-firewall-with-ip-groups",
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
var contentHtml = `<h1 id="azure-firewall">AzureFirewall</h1>
<p>Provides a <strong>AzureFirewall</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-azure-firewall">Create Azure Firewall</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AzureFirewall&quot;,
    group: &quot;Network&quot;,
    name: &quot;myAzureFirewall&quot;,
    properties: () => ({
      tags: { key1: &quot;value1&quot; },
      location: &quot;West US&quot;,
      zones: [],
      properties: {
        sku: { name: &quot;AZFW_VNet&quot;, tier: &quot;Standard&quot; },
        threatIntelMode: &quot;Alert&quot;,
        ipConfigurations: [
          {
            name: &quot;azureFirewallIpConfiguration&quot;,
            properties: {
              subnet: {
                id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/vnet2/subnets/AzureFirewallSubnet&quot;,
              },
              publicIPAddress: {
                id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPAddresses/pipName&quot;,
              },
            },
          },
        ],
        applicationRuleCollections: [
          {
            name: &quot;apprulecoll&quot;,
            properties: {
              priority: 110,
              action: { type: &quot;Deny&quot; },
              rules: [
                {
                  name: &quot;rule1&quot;,
                  description: &quot;Deny inbound rule&quot;,
                  protocols: [{ protocolType: &quot;Https&quot;, port: 443 }],
                  targetFqdns: [&quot;www.test.com&quot;],
                  sourceAddresses: [&quot;216.58.216.164&quot;, &quot;10.0.0.0/24&quot;],
                },
              ],
            },
          },
        ],
        natRuleCollections: [
          {
            name: &quot;natrulecoll&quot;,
            properties: {
              priority: 112,
              action: { type: &quot;Dnat&quot; },
              rules: [
                {
                  name: &quot;DNAT-HTTPS-traffic&quot;,
                  description: &quot;D-NAT all outbound web traffic for inspection&quot;,
                  sourceAddresses: [&quot;*&quot;],
                  destinationAddresses: [&quot;1.2.3.4&quot;],
                  destinationPorts: [&quot;443&quot;],
                  protocols: [&quot;TCP&quot;],
                  translatedAddress: &quot;1.2.3.5&quot;,
                  translatedPort: &quot;8443&quot;,
                },
                {
                  name: &quot;DNAT-HTTP-traffic-With-FQDN&quot;,
                  description: &quot;D-NAT all inbound web traffic for inspection&quot;,
                  sourceAddresses: [&quot;*&quot;],
                  destinationAddresses: [&quot;1.2.3.4&quot;],
                  destinationPorts: [&quot;80&quot;],
                  protocols: [&quot;TCP&quot;],
                  translatedFqdn: &quot;internalhttpserver&quot;,
                  translatedPort: &quot;880&quot;,
                },
              ],
            },
          },
        ],
        networkRuleCollections: [
          {
            name: &quot;netrulecoll&quot;,
            properties: {
              priority: 112,
              action: { type: &quot;Deny&quot; },
              rules: [
                {
                  name: &quot;L4-traffic&quot;,
                  description: &quot;Block traffic based on source IPs and ports&quot;,
                  sourceAddresses: [
                    &quot;192.168.1.1-192.168.1.12&quot;,
                    &quot;10.1.4.12-10.1.4.255&quot;,
                  ],
                  destinationPorts: [&quot;443-444&quot;, &quot;8443&quot;],
                  destinationAddresses: [&quot;*&quot;],
                  protocols: [&quot;TCP&quot;],
                },
                {
                  name: &quot;L4-traffic-with-FQDN&quot;,
                  description:
                    &quot;Block traffic based on source IPs and ports to amazon&quot;,
                  sourceAddresses: [&quot;10.2.4.12-10.2.4.255&quot;],
                  destinationPorts: [&quot;443-444&quot;, &quot;8443&quot;],
                  destinationFqdns: [&quot;www.amazon.com&quot;],
                  protocols: [&quot;TCP&quot;],
                },
              ],
            },
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      natRules: [&quot;myNatRule&quot;],
      virtualHubIpConfigurations: [&quot;myVirtualHubIpConfiguration&quot;],
      subnets: [&quot;mySubnet&quot;],
      publicIpAddresses: [&quot;myPublicIPAddress&quot;],
      virtualHub: &quot;myVirtualHub&quot;,
      firewallPolicy: &quot;myFirewallPolicy&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AzureFirewall"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myAzureFirewall"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">zones</span>: [],
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"AZFW_VNet"</span>, <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span> },
        <span class="hljs-attr">threatIntelMode</span>: <span class="hljs-string">"Alert"</span>,
        <span class="hljs-attr">ipConfigurations</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"azureFirewallIpConfiguration"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">subnet</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/vnet2/subnets/AzureFirewallSubnet"</span>,
              },
              <span class="hljs-attr">publicIPAddress</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPAddresses/pipName"</span>,
              },
            },
          },
        ],
        <span class="hljs-attr">applicationRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"apprulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">110</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"rule1"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"Deny inbound rule"</span>,
                  <span class="hljs-attr">protocols</span>: [{ <span class="hljs-attr">protocolType</span>: <span class="hljs-string">"Https"</span>, <span class="hljs-attr">port</span>: <span class="hljs-number">443</span> }],
                  <span class="hljs-attr">targetFqdns</span>: [<span class="hljs-string">"www.test.com"</span>],
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"216.58.216.164"</span>, <span class="hljs-string">"10.0.0.0/24"</span>],
                },
              ],
            },
          },
        ],
        <span class="hljs-attr">natRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"natrulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">112</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Dnat"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"DNAT-HTTPS-traffic"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"D-NAT all outbound web traffic for inspection"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"1.2.3.4"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                  <span class="hljs-attr">translatedAddress</span>: <span class="hljs-string">"1.2.3.5"</span>,
                  <span class="hljs-attr">translatedPort</span>: <span class="hljs-string">"8443"</span>,
                },
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"DNAT-HTTP-traffic-With-FQDN"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"D-NAT all inbound web traffic for inspection"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"1.2.3.4"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"80"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                  <span class="hljs-attr">translatedFqdn</span>: <span class="hljs-string">"internalhttpserver"</span>,
                  <span class="hljs-attr">translatedPort</span>: <span class="hljs-string">"880"</span>,
                },
              ],
            },
          },
        ],
        <span class="hljs-attr">networkRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"netrulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">112</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"L4-traffic"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"Block traffic based on source IPs and ports"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [
                    <span class="hljs-string">"192.168.1.1-192.168.1.12"</span>,
                    <span class="hljs-string">"10.1.4.12-10.1.4.255"</span>,
                  ],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443-444"</span>, <span class="hljs-string">"8443"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                },
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"L4-traffic-with-FQDN"</span>,
                  <span class="hljs-attr">description</span>:
                    <span class="hljs-string">"Block traffic based on source IPs and ports to amazon"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"10.2.4.12-10.2.4.255"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443-444"</span>, <span class="hljs-string">"8443"</span>],
                  <span class="hljs-attr">destinationFqdns</span>: [<span class="hljs-string">"www.amazon.com"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                },
              ],
            },
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">natRules</span>: [<span class="hljs-string">"myNatRule"</span>],
      <span class="hljs-attr">virtualHubIpConfigurations</span>: [<span class="hljs-string">"myVirtualHubIpConfiguration"</span>],
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">publicIpAddresses</span>: [<span class="hljs-string">"myPublicIPAddress"</span>],
      <span class="hljs-attr">virtualHub</span>: <span class="hljs-string">"myVirtualHub"</span>,
      <span class="hljs-attr">firewallPolicy</span>: <span class="hljs-string">"myFirewallPolicy"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-azure-firewall-with-zones">Create Azure Firewall With Zones</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AzureFirewall&quot;,
    group: &quot;Network&quot;,
    name: &quot;myAzureFirewall&quot;,
    properties: () => ({
      location: &quot;West US 2&quot;,
      tags: { key1: &quot;value1&quot; },
      zones: [&quot;1&quot;, &quot;2&quot;, &quot;3&quot;],
      properties: {
        threatIntelMode: &quot;Alert&quot;,
        sku: { name: &quot;AZFW_VNet&quot;, tier: &quot;Standard&quot; },
        ipConfigurations: [
          {
            name: &quot;azureFirewallIpConfiguration&quot;,
            properties: {
              subnet: {
                id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/vnet2/subnets/AzureFirewallSubnet&quot;,
              },
              publicIPAddress: {
                id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPAddresses/pipName&quot;,
              },
            },
          },
        ],
        applicationRuleCollections: [
          {
            name: &quot;apprulecoll&quot;,
            properties: {
              priority: 110,
              action: { type: &quot;Deny&quot; },
              rules: [
                {
                  name: &quot;rule1&quot;,
                  description: &quot;Deny inbound rule&quot;,
                  protocols: [{ protocolType: &quot;Https&quot;, port: 443 }],
                  targetFqdns: [&quot;www.test.com&quot;],
                  sourceAddresses: [&quot;216.58.216.164&quot;, &quot;10.0.0.0/24&quot;],
                },
              ],
            },
          },
        ],
        natRuleCollections: [
          {
            name: &quot;natrulecoll&quot;,
            properties: {
              priority: 112,
              action: { type: &quot;Dnat&quot; },
              rules: [
                {
                  name: &quot;DNAT-HTTPS-traffic&quot;,
                  description: &quot;D-NAT all outbound web traffic for inspection&quot;,
                  sourceAddresses: [&quot;*&quot;],
                  destinationAddresses: [&quot;1.2.3.4&quot;],
                  destinationPorts: [&quot;443&quot;],
                  protocols: [&quot;TCP&quot;],
                  translatedAddress: &quot;1.2.3.5&quot;,
                  translatedPort: &quot;8443&quot;,
                },
                {
                  name: &quot;DNAT-HTTP-traffic-With-FQDN&quot;,
                  description: &quot;D-NAT all inbound web traffic for inspection&quot;,
                  sourceAddresses: [&quot;*&quot;],
                  destinationAddresses: [&quot;1.2.3.4&quot;],
                  destinationPorts: [&quot;80&quot;],
                  protocols: [&quot;TCP&quot;],
                  translatedFqdn: &quot;internalhttpserver&quot;,
                  translatedPort: &quot;880&quot;,
                },
              ],
            },
          },
        ],
        networkRuleCollections: [
          {
            name: &quot;netrulecoll&quot;,
            properties: {
              priority: 112,
              action: { type: &quot;Deny&quot; },
              rules: [
                {
                  name: &quot;L4-traffic&quot;,
                  description: &quot;Block traffic based on source IPs and ports&quot;,
                  sourceAddresses: [
                    &quot;192.168.1.1-192.168.1.12&quot;,
                    &quot;10.1.4.12-10.1.4.255&quot;,
                  ],
                  destinationPorts: [&quot;443-444&quot;, &quot;8443&quot;],
                  destinationAddresses: [&quot;*&quot;],
                  protocols: [&quot;TCP&quot;],
                },
                {
                  name: &quot;L4-traffic-with-FQDN&quot;,
                  description:
                    &quot;Block traffic based on source IPs and ports to amazon&quot;,
                  sourceAddresses: [&quot;10.2.4.12-10.2.4.255&quot;],
                  destinationPorts: [&quot;443-444&quot;, &quot;8443&quot;],
                  destinationFqdns: [&quot;www.amazon.com&quot;],
                  protocols: [&quot;TCP&quot;],
                },
              ],
            },
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      natRules: [&quot;myNatRule&quot;],
      virtualHubIpConfigurations: [&quot;myVirtualHubIpConfiguration&quot;],
      subnets: [&quot;mySubnet&quot;],
      publicIpAddresses: [&quot;myPublicIPAddress&quot;],
      virtualHub: &quot;myVirtualHub&quot;,
      firewallPolicy: &quot;myFirewallPolicy&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AzureFirewall"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myAzureFirewall"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US 2"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span> },
      <span class="hljs-attr">zones</span>: [<span class="hljs-string">"1"</span>, <span class="hljs-string">"2"</span>, <span class="hljs-string">"3"</span>],
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">threatIntelMode</span>: <span class="hljs-string">"Alert"</span>,
        <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"AZFW_VNet"</span>, <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span> },
        <span class="hljs-attr">ipConfigurations</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"azureFirewallIpConfiguration"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">subnet</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/vnet2/subnets/AzureFirewallSubnet"</span>,
              },
              <span class="hljs-attr">publicIPAddress</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPAddresses/pipName"</span>,
              },
            },
          },
        ],
        <span class="hljs-attr">applicationRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"apprulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">110</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"rule1"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"Deny inbound rule"</span>,
                  <span class="hljs-attr">protocols</span>: [{ <span class="hljs-attr">protocolType</span>: <span class="hljs-string">"Https"</span>, <span class="hljs-attr">port</span>: <span class="hljs-number">443</span> }],
                  <span class="hljs-attr">targetFqdns</span>: [<span class="hljs-string">"www.test.com"</span>],
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"216.58.216.164"</span>, <span class="hljs-string">"10.0.0.0/24"</span>],
                },
              ],
            },
          },
        ],
        <span class="hljs-attr">natRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"natrulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">112</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Dnat"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"DNAT-HTTPS-traffic"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"D-NAT all outbound web traffic for inspection"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"1.2.3.4"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                  <span class="hljs-attr">translatedAddress</span>: <span class="hljs-string">"1.2.3.5"</span>,
                  <span class="hljs-attr">translatedPort</span>: <span class="hljs-string">"8443"</span>,
                },
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"DNAT-HTTP-traffic-With-FQDN"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"D-NAT all inbound web traffic for inspection"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"1.2.3.4"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"80"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                  <span class="hljs-attr">translatedFqdn</span>: <span class="hljs-string">"internalhttpserver"</span>,
                  <span class="hljs-attr">translatedPort</span>: <span class="hljs-string">"880"</span>,
                },
              ],
            },
          },
        ],
        <span class="hljs-attr">networkRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"netrulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">112</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"L4-traffic"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"Block traffic based on source IPs and ports"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [
                    <span class="hljs-string">"192.168.1.1-192.168.1.12"</span>,
                    <span class="hljs-string">"10.1.4.12-10.1.4.255"</span>,
                  ],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443-444"</span>, <span class="hljs-string">"8443"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                },
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"L4-traffic-with-FQDN"</span>,
                  <span class="hljs-attr">description</span>:
                    <span class="hljs-string">"Block traffic based on source IPs and ports to amazon"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"10.2.4.12-10.2.4.255"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443-444"</span>, <span class="hljs-string">"8443"</span>],
                  <span class="hljs-attr">destinationFqdns</span>: [<span class="hljs-string">"www.amazon.com"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                },
              ],
            },
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">natRules</span>: [<span class="hljs-string">"myNatRule"</span>],
      <span class="hljs-attr">virtualHubIpConfigurations</span>: [<span class="hljs-string">"myVirtualHubIpConfiguration"</span>],
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">publicIpAddresses</span>: [<span class="hljs-string">"myPublicIPAddress"</span>],
      <span class="hljs-attr">virtualHub</span>: <span class="hljs-string">"myVirtualHub"</span>,
      <span class="hljs-attr">firewallPolicy</span>: <span class="hljs-string">"myFirewallPolicy"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-azure-firewall-with-management-subnet">Create Azure Firewall With management subnet</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AzureFirewall&quot;,
    group: &quot;Network&quot;,
    name: &quot;myAzureFirewall&quot;,
    properties: () => ({
      tags: { key1: &quot;value1&quot; },
      location: &quot;West US&quot;,
      zones: [],
      properties: {
        sku: { name: &quot;AZFW_VNet&quot;, tier: &quot;Standard&quot; },
        threatIntelMode: &quot;Alert&quot;,
        ipConfigurations: [
          {
            name: &quot;azureFirewallIpConfiguration&quot;,
            properties: {
              subnet: {
                id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/vnet2/subnets/AzureFirewallSubnet&quot;,
              },
              publicIPAddress: {
                id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPAddresses/pipName&quot;,
              },
            },
          },
        ],
        managementIpConfiguration: {
          name: &quot;azureFirewallMgmtIpConfiguration&quot;,
          properties: {
            subnet: {
              id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/vnet2/subnets/AzureFirewallManagementSubnet&quot;,
            },
            publicIPAddress: {
              id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPAddresses/managementPipName&quot;,
            },
          },
        },
        applicationRuleCollections: [
          {
            name: &quot;apprulecoll&quot;,
            properties: {
              priority: 110,
              action: { type: &quot;Deny&quot; },
              rules: [
                {
                  name: &quot;rule1&quot;,
                  description: &quot;Deny inbound rule&quot;,
                  protocols: [{ protocolType: &quot;Https&quot;, port: 443 }],
                  targetFqdns: [&quot;www.test.com&quot;],
                  sourceAddresses: [&quot;216.58.216.164&quot;, &quot;10.0.0.0/24&quot;],
                },
              ],
            },
          },
        ],
        natRuleCollections: [
          {
            name: &quot;natrulecoll&quot;,
            properties: {
              priority: 112,
              action: { type: &quot;Dnat&quot; },
              rules: [
                {
                  name: &quot;DNAT-HTTPS-traffic&quot;,
                  description: &quot;D-NAT all outbound web traffic for inspection&quot;,
                  sourceAddresses: [&quot;*&quot;],
                  destinationAddresses: [&quot;1.2.3.4&quot;],
                  destinationPorts: [&quot;443&quot;],
                  protocols: [&quot;TCP&quot;],
                  translatedAddress: &quot;1.2.3.5&quot;,
                  translatedPort: &quot;8443&quot;,
                },
                {
                  name: &quot;DNAT-HTTP-traffic-With-FQDN&quot;,
                  description: &quot;D-NAT all inbound web traffic for inspection&quot;,
                  sourceAddresses: [&quot;*&quot;],
                  destinationAddresses: [&quot;1.2.3.4&quot;],
                  destinationPorts: [&quot;80&quot;],
                  protocols: [&quot;TCP&quot;],
                  translatedFqdn: &quot;internalhttpserver&quot;,
                  translatedPort: &quot;880&quot;,
                },
              ],
            },
          },
        ],
        networkRuleCollections: [
          {
            name: &quot;netrulecoll&quot;,
            properties: {
              priority: 112,
              action: { type: &quot;Deny&quot; },
              rules: [
                {
                  name: &quot;L4-traffic&quot;,
                  description: &quot;Block traffic based on source IPs and ports&quot;,
                  sourceAddresses: [
                    &quot;192.168.1.1-192.168.1.12&quot;,
                    &quot;10.1.4.12-10.1.4.255&quot;,
                  ],
                  destinationPorts: [&quot;443-444&quot;, &quot;8443&quot;],
                  destinationAddresses: [&quot;*&quot;],
                  protocols: [&quot;TCP&quot;],
                },
                {
                  name: &quot;L4-traffic-with-FQDN&quot;,
                  description:
                    &quot;Block traffic based on source IPs and ports to amazon&quot;,
                  sourceAddresses: [&quot;10.2.4.12-10.2.4.255&quot;],
                  destinationPorts: [&quot;443-444&quot;, &quot;8443&quot;],
                  destinationFqdns: [&quot;www.amazon.com&quot;],
                  protocols: [&quot;TCP&quot;],
                },
              ],
            },
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      natRules: [&quot;myNatRule&quot;],
      virtualHubIpConfigurations: [&quot;myVirtualHubIpConfiguration&quot;],
      subnets: [&quot;mySubnet&quot;],
      publicIpAddresses: [&quot;myPublicIPAddress&quot;],
      virtualHub: &quot;myVirtualHub&quot;,
      firewallPolicy: &quot;myFirewallPolicy&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AzureFirewall"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myAzureFirewall"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">zones</span>: [],
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"AZFW_VNet"</span>, <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span> },
        <span class="hljs-attr">threatIntelMode</span>: <span class="hljs-string">"Alert"</span>,
        <span class="hljs-attr">ipConfigurations</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"azureFirewallIpConfiguration"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">subnet</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/vnet2/subnets/AzureFirewallSubnet"</span>,
              },
              <span class="hljs-attr">publicIPAddress</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPAddresses/pipName"</span>,
              },
            },
          },
        ],
        <span class="hljs-attr">managementIpConfiguration</span>: {
          <span class="hljs-attr">name</span>: <span class="hljs-string">"azureFirewallMgmtIpConfiguration"</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">subnet</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/vnet2/subnets/AzureFirewallManagementSubnet"</span>,
            },
            <span class="hljs-attr">publicIPAddress</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPAddresses/managementPipName"</span>,
            },
          },
        },
        <span class="hljs-attr">applicationRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"apprulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">110</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"rule1"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"Deny inbound rule"</span>,
                  <span class="hljs-attr">protocols</span>: [{ <span class="hljs-attr">protocolType</span>: <span class="hljs-string">"Https"</span>, <span class="hljs-attr">port</span>: <span class="hljs-number">443</span> }],
                  <span class="hljs-attr">targetFqdns</span>: [<span class="hljs-string">"www.test.com"</span>],
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"216.58.216.164"</span>, <span class="hljs-string">"10.0.0.0/24"</span>],
                },
              ],
            },
          },
        ],
        <span class="hljs-attr">natRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"natrulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">112</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Dnat"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"DNAT-HTTPS-traffic"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"D-NAT all outbound web traffic for inspection"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"1.2.3.4"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                  <span class="hljs-attr">translatedAddress</span>: <span class="hljs-string">"1.2.3.5"</span>,
                  <span class="hljs-attr">translatedPort</span>: <span class="hljs-string">"8443"</span>,
                },
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"DNAT-HTTP-traffic-With-FQDN"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"D-NAT all inbound web traffic for inspection"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"1.2.3.4"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"80"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                  <span class="hljs-attr">translatedFqdn</span>: <span class="hljs-string">"internalhttpserver"</span>,
                  <span class="hljs-attr">translatedPort</span>: <span class="hljs-string">"880"</span>,
                },
              ],
            },
          },
        ],
        <span class="hljs-attr">networkRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"netrulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">112</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"L4-traffic"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"Block traffic based on source IPs and ports"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [
                    <span class="hljs-string">"192.168.1.1-192.168.1.12"</span>,
                    <span class="hljs-string">"10.1.4.12-10.1.4.255"</span>,
                  ],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443-444"</span>, <span class="hljs-string">"8443"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                },
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"L4-traffic-with-FQDN"</span>,
                  <span class="hljs-attr">description</span>:
                    <span class="hljs-string">"Block traffic based on source IPs and ports to amazon"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"10.2.4.12-10.2.4.255"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443-444"</span>, <span class="hljs-string">"8443"</span>],
                  <span class="hljs-attr">destinationFqdns</span>: [<span class="hljs-string">"www.amazon.com"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                },
              ],
            },
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">natRules</span>: [<span class="hljs-string">"myNatRule"</span>],
      <span class="hljs-attr">virtualHubIpConfigurations</span>: [<span class="hljs-string">"myVirtualHubIpConfiguration"</span>],
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">publicIpAddresses</span>: [<span class="hljs-string">"myPublicIPAddress"</span>],
      <span class="hljs-attr">virtualHub</span>: <span class="hljs-string">"myVirtualHub"</span>,
      <span class="hljs-attr">firewallPolicy</span>: <span class="hljs-string">"myFirewallPolicy"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-azure-firewall-in-virtual-hub">Create Azure Firewall in virtual Hub</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AzureFirewall&quot;,
    group: &quot;Network&quot;,
    name: &quot;myAzureFirewall&quot;,
    properties: () => ({
      tags: { key1: &quot;value1&quot; },
      location: &quot;West US&quot;,
      zones: [],
      properties: {
        sku: { name: &quot;AZFW_Hub&quot;, tier: &quot;Standard&quot; },
        threatIntelMode: &quot;Alert&quot;,
        virtualHub: {
          id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/hub1&quot;,
        },
        firewallPolicy: {
          id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/firewallPolicies/policy1&quot;,
        },
        hubIPAddresses: { publicIPs: { addresses: [], count: 1 } },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      natRules: [&quot;myNatRule&quot;],
      virtualHubIpConfigurations: [&quot;myVirtualHubIpConfiguration&quot;],
      subnets: [&quot;mySubnet&quot;],
      publicIpAddresses: [&quot;myPublicIPAddress&quot;],
      virtualHub: &quot;myVirtualHub&quot;,
      firewallPolicy: &quot;myFirewallPolicy&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AzureFirewall"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myAzureFirewall"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">zones</span>: [],
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"AZFW_Hub"</span>, <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span> },
        <span class="hljs-attr">threatIntelMode</span>: <span class="hljs-string">"Alert"</span>,
        <span class="hljs-attr">virtualHub</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/hub1"</span>,
        },
        <span class="hljs-attr">firewallPolicy</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/firewallPolicies/policy1"</span>,
        },
        <span class="hljs-attr">hubIPAddresses</span>: { <span class="hljs-attr">publicIPs</span>: { <span class="hljs-attr">addresses</span>: [], <span class="hljs-attr">count</span>: <span class="hljs-number">1</span> } },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">natRules</span>: [<span class="hljs-string">"myNatRule"</span>],
      <span class="hljs-attr">virtualHubIpConfigurations</span>: [<span class="hljs-string">"myVirtualHubIpConfiguration"</span>],
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">publicIpAddresses</span>: [<span class="hljs-string">"myPublicIPAddress"</span>],
      <span class="hljs-attr">virtualHub</span>: <span class="hljs-string">"myVirtualHub"</span>,
      <span class="hljs-attr">firewallPolicy</span>: <span class="hljs-string">"myFirewallPolicy"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-azure-firewall-with-additional-properties">Create Azure Firewall With Additional Properties</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AzureFirewall&quot;,
    group: &quot;Network&quot;,
    name: &quot;myAzureFirewall&quot;,
    properties: () => ({
      tags: { key1: &quot;value1&quot; },
      location: &quot;West US&quot;,
      zones: [],
      properties: {
        sku: { name: &quot;AZFW_VNet&quot;, tier: &quot;Standard&quot; },
        threatIntelMode: &quot;Alert&quot;,
        ipConfigurations: [
          {
            name: &quot;azureFirewallIpConfiguration&quot;,
            properties: {
              subnet: {
                id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/vnet2/subnets/AzureFirewallSubnet&quot;,
              },
              publicIPAddress: {
                id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPAddresses/pipName&quot;,
              },
            },
          },
        ],
        applicationRuleCollections: [
          {
            name: &quot;apprulecoll&quot;,
            properties: {
              priority: 110,
              action: { type: &quot;Deny&quot; },
              rules: [
                {
                  name: &quot;rule1&quot;,
                  description: &quot;Deny inbound rule&quot;,
                  protocols: [{ protocolType: &quot;Https&quot;, port: 443 }],
                  targetFqdns: [&quot;www.test.com&quot;],
                  sourceAddresses: [&quot;216.58.216.164&quot;, &quot;10.0.0.0/24&quot;],
                },
              ],
            },
          },
        ],
        natRuleCollections: [
          {
            name: &quot;natrulecoll&quot;,
            properties: {
              priority: 112,
              action: { type: &quot;Dnat&quot; },
              rules: [
                {
                  name: &quot;DNAT-HTTPS-traffic&quot;,
                  description: &quot;D-NAT all outbound web traffic for inspection&quot;,
                  sourceAddresses: [&quot;*&quot;],
                  destinationAddresses: [&quot;1.2.3.4&quot;],
                  destinationPorts: [&quot;443&quot;],
                  protocols: [&quot;TCP&quot;],
                  translatedAddress: &quot;1.2.3.5&quot;,
                  translatedPort: &quot;8443&quot;,
                },
                {
                  name: &quot;DNAT-HTTP-traffic-With-FQDN&quot;,
                  description: &quot;D-NAT all inbound web traffic for inspection&quot;,
                  sourceAddresses: [&quot;*&quot;],
                  destinationAddresses: [&quot;1.2.3.4&quot;],
                  destinationPorts: [&quot;80&quot;],
                  protocols: [&quot;TCP&quot;],
                  translatedFqdn: &quot;internalhttpserver&quot;,
                  translatedPort: &quot;880&quot;,
                },
              ],
            },
          },
        ],
        networkRuleCollections: [
          {
            name: &quot;netrulecoll&quot;,
            properties: {
              priority: 112,
              action: { type: &quot;Deny&quot; },
              rules: [
                {
                  name: &quot;L4-traffic&quot;,
                  description: &quot;Block traffic based on source IPs and ports&quot;,
                  sourceAddresses: [
                    &quot;192.168.1.1-192.168.1.12&quot;,
                    &quot;10.1.4.12-10.1.4.255&quot;,
                  ],
                  destinationPorts: [&quot;443-444&quot;, &quot;8443&quot;],
                  destinationAddresses: [&quot;*&quot;],
                  protocols: [&quot;TCP&quot;],
                },
                {
                  name: &quot;L4-traffic-with-FQDN&quot;,
                  description:
                    &quot;Block traffic based on source IPs and ports to amazon&quot;,
                  sourceAddresses: [&quot;10.2.4.12-10.2.4.255&quot;],
                  destinationPorts: [&quot;443-444&quot;, &quot;8443&quot;],
                  destinationFqdns: [&quot;www.amazon.com&quot;],
                  protocols: [&quot;TCP&quot;],
                },
              ],
            },
          },
        ],
        ipGroups: [],
        additionalProperties: { key1: &quot;value1&quot;, key2: &quot;value2&quot; },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      natRules: [&quot;myNatRule&quot;],
      virtualHubIpConfigurations: [&quot;myVirtualHubIpConfiguration&quot;],
      subnets: [&quot;mySubnet&quot;],
      publicIpAddresses: [&quot;myPublicIPAddress&quot;],
      virtualHub: &quot;myVirtualHub&quot;,
      firewallPolicy: &quot;myFirewallPolicy&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AzureFirewall"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myAzureFirewall"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">zones</span>: [],
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"AZFW_VNet"</span>, <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span> },
        <span class="hljs-attr">threatIntelMode</span>: <span class="hljs-string">"Alert"</span>,
        <span class="hljs-attr">ipConfigurations</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"azureFirewallIpConfiguration"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">subnet</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/vnet2/subnets/AzureFirewallSubnet"</span>,
              },
              <span class="hljs-attr">publicIPAddress</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPAddresses/pipName"</span>,
              },
            },
          },
        ],
        <span class="hljs-attr">applicationRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"apprulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">110</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"rule1"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"Deny inbound rule"</span>,
                  <span class="hljs-attr">protocols</span>: [{ <span class="hljs-attr">protocolType</span>: <span class="hljs-string">"Https"</span>, <span class="hljs-attr">port</span>: <span class="hljs-number">443</span> }],
                  <span class="hljs-attr">targetFqdns</span>: [<span class="hljs-string">"www.test.com"</span>],
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"216.58.216.164"</span>, <span class="hljs-string">"10.0.0.0/24"</span>],
                },
              ],
            },
          },
        ],
        <span class="hljs-attr">natRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"natrulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">112</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Dnat"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"DNAT-HTTPS-traffic"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"D-NAT all outbound web traffic for inspection"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"1.2.3.4"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                  <span class="hljs-attr">translatedAddress</span>: <span class="hljs-string">"1.2.3.5"</span>,
                  <span class="hljs-attr">translatedPort</span>: <span class="hljs-string">"8443"</span>,
                },
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"DNAT-HTTP-traffic-With-FQDN"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"D-NAT all inbound web traffic for inspection"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"1.2.3.4"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"80"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                  <span class="hljs-attr">translatedFqdn</span>: <span class="hljs-string">"internalhttpserver"</span>,
                  <span class="hljs-attr">translatedPort</span>: <span class="hljs-string">"880"</span>,
                },
              ],
            },
          },
        ],
        <span class="hljs-attr">networkRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"netrulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">112</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"L4-traffic"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"Block traffic based on source IPs and ports"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [
                    <span class="hljs-string">"192.168.1.1-192.168.1.12"</span>,
                    <span class="hljs-string">"10.1.4.12-10.1.4.255"</span>,
                  ],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443-444"</span>, <span class="hljs-string">"8443"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                },
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"L4-traffic-with-FQDN"</span>,
                  <span class="hljs-attr">description</span>:
                    <span class="hljs-string">"Block traffic based on source IPs and ports to amazon"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"10.2.4.12-10.2.4.255"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443-444"</span>, <span class="hljs-string">"8443"</span>],
                  <span class="hljs-attr">destinationFqdns</span>: [<span class="hljs-string">"www.amazon.com"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                },
              ],
            },
          },
        ],
        <span class="hljs-attr">ipGroups</span>: [],
        <span class="hljs-attr">additionalProperties</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span>, <span class="hljs-attr">key2</span>: <span class="hljs-string">"value2"</span> },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">natRules</span>: [<span class="hljs-string">"myNatRule"</span>],
      <span class="hljs-attr">virtualHubIpConfigurations</span>: [<span class="hljs-string">"myVirtualHubIpConfiguration"</span>],
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">publicIpAddresses</span>: [<span class="hljs-string">"myPublicIPAddress"</span>],
      <span class="hljs-attr">virtualHub</span>: <span class="hljs-string">"myVirtualHub"</span>,
      <span class="hljs-attr">firewallPolicy</span>: <span class="hljs-string">"myFirewallPolicy"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-azure-firewall-with-ip-groups">Create Azure Firewall With IpGroups</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AzureFirewall&quot;,
    group: &quot;Network&quot;,
    name: &quot;myAzureFirewall&quot;,
    properties: () => ({
      tags: { key1: &quot;value1&quot; },
      location: &quot;West US&quot;,
      zones: [],
      properties: {
        sku: { name: &quot;AZFW_VNet&quot;, tier: &quot;Standard&quot; },
        threatIntelMode: &quot;Alert&quot;,
        ipConfigurations: [
          {
            name: &quot;azureFirewallIpConfiguration&quot;,
            properties: {
              subnet: {
                id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/vnet2/subnets/AzureFirewallSubnet&quot;,
              },
              publicIPAddress: {
                id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPAddresses/pipName&quot;,
              },
            },
          },
        ],
        applicationRuleCollections: [
          {
            name: &quot;apprulecoll&quot;,
            properties: {
              priority: 110,
              action: { type: &quot;Deny&quot; },
              rules: [
                {
                  name: &quot;rule1&quot;,
                  description: &quot;Deny inbound rule&quot;,
                  protocols: [{ protocolType: &quot;Https&quot;, port: 443 }],
                  targetFqdns: [&quot;www.test.com&quot;],
                  sourceAddresses: [&quot;216.58.216.164&quot;, &quot;10.0.0.0/24&quot;],
                },
              ],
            },
          },
        ],
        natRuleCollections: [
          {
            name: &quot;natrulecoll&quot;,
            properties: {
              priority: 112,
              action: { type: &quot;Dnat&quot; },
              rules: [
                {
                  name: &quot;DNAT-HTTPS-traffic&quot;,
                  description: &quot;D-NAT all outbound web traffic for inspection&quot;,
                  sourceAddresses: [&quot;*&quot;],
                  destinationAddresses: [&quot;1.2.3.4&quot;],
                  destinationPorts: [&quot;443&quot;],
                  protocols: [&quot;TCP&quot;],
                  translatedAddress: &quot;1.2.3.5&quot;,
                  translatedPort: &quot;8443&quot;,
                },
                {
                  name: &quot;DNAT-HTTP-traffic-With-FQDN&quot;,
                  description: &quot;D-NAT all inbound web traffic for inspection&quot;,
                  sourceAddresses: [&quot;*&quot;],
                  destinationAddresses: [&quot;1.2.3.4&quot;],
                  destinationPorts: [&quot;80&quot;],
                  protocols: [&quot;TCP&quot;],
                  translatedFqdn: &quot;internalhttpserver&quot;,
                  translatedPort: &quot;880&quot;,
                },
              ],
            },
          },
        ],
        networkRuleCollections: [
          {
            name: &quot;netrulecoll&quot;,
            properties: {
              priority: 112,
              action: { type: &quot;Deny&quot; },
              rules: [
                {
                  name: &quot;L4-traffic&quot;,
                  description: &quot;Block traffic based on source IPs and ports&quot;,
                  sourceAddresses: [
                    &quot;192.168.1.1-192.168.1.12&quot;,
                    &quot;10.1.4.12-10.1.4.255&quot;,
                  ],
                  destinationPorts: [&quot;443-444&quot;, &quot;8443&quot;],
                  destinationAddresses: [&quot;*&quot;],
                  protocols: [&quot;TCP&quot;],
                },
                {
                  name: &quot;L4-traffic-with-FQDN&quot;,
                  description:
                    &quot;Block traffic based on source IPs and ports to amazon&quot;,
                  sourceAddresses: [&quot;10.2.4.12-10.2.4.255&quot;],
                  destinationPorts: [&quot;443-444&quot;, &quot;8443&quot;],
                  destinationFqdns: [&quot;www.amazon.com&quot;],
                  protocols: [&quot;TCP&quot;],
                },
              ],
            },
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      natRules: [&quot;myNatRule&quot;],
      virtualHubIpConfigurations: [&quot;myVirtualHubIpConfiguration&quot;],
      subnets: [&quot;mySubnet&quot;],
      publicIpAddresses: [&quot;myPublicIPAddress&quot;],
      virtualHub: &quot;myVirtualHub&quot;,
      firewallPolicy: &quot;myFirewallPolicy&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AzureFirewall"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myAzureFirewall"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">zones</span>: [],
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"AZFW_VNet"</span>, <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span> },
        <span class="hljs-attr">threatIntelMode</span>: <span class="hljs-string">"Alert"</span>,
        <span class="hljs-attr">ipConfigurations</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"azureFirewallIpConfiguration"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">subnet</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/vnet2/subnets/AzureFirewallSubnet"</span>,
              },
              <span class="hljs-attr">publicIPAddress</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/publicIPAddresses/pipName"</span>,
              },
            },
          },
        ],
        <span class="hljs-attr">applicationRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"apprulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">110</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"rule1"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"Deny inbound rule"</span>,
                  <span class="hljs-attr">protocols</span>: [{ <span class="hljs-attr">protocolType</span>: <span class="hljs-string">"Https"</span>, <span class="hljs-attr">port</span>: <span class="hljs-number">443</span> }],
                  <span class="hljs-attr">targetFqdns</span>: [<span class="hljs-string">"www.test.com"</span>],
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"216.58.216.164"</span>, <span class="hljs-string">"10.0.0.0/24"</span>],
                },
              ],
            },
          },
        ],
        <span class="hljs-attr">natRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"natrulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">112</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Dnat"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"DNAT-HTTPS-traffic"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"D-NAT all outbound web traffic for inspection"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"1.2.3.4"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                  <span class="hljs-attr">translatedAddress</span>: <span class="hljs-string">"1.2.3.5"</span>,
                  <span class="hljs-attr">translatedPort</span>: <span class="hljs-string">"8443"</span>,
                },
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"DNAT-HTTP-traffic-With-FQDN"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"D-NAT all inbound web traffic for inspection"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"1.2.3.4"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"80"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                  <span class="hljs-attr">translatedFqdn</span>: <span class="hljs-string">"internalhttpserver"</span>,
                  <span class="hljs-attr">translatedPort</span>: <span class="hljs-string">"880"</span>,
                },
              ],
            },
          },
        ],
        <span class="hljs-attr">networkRuleCollections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"netrulecoll"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">priority</span>: <span class="hljs-number">112</span>,
              <span class="hljs-attr">action</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"Deny"</span> },
              <span class="hljs-attr">rules</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"L4-traffic"</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"Block traffic based on source IPs and ports"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [
                    <span class="hljs-string">"192.168.1.1-192.168.1.12"</span>,
                    <span class="hljs-string">"10.1.4.12-10.1.4.255"</span>,
                  ],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443-444"</span>, <span class="hljs-string">"8443"</span>],
                  <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"*"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                },
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"L4-traffic-with-FQDN"</span>,
                  <span class="hljs-attr">description</span>:
                    <span class="hljs-string">"Block traffic based on source IPs and ports to amazon"</span>,
                  <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"10.2.4.12-10.2.4.255"</span>],
                  <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"443-444"</span>, <span class="hljs-string">"8443"</span>],
                  <span class="hljs-attr">destinationFqdns</span>: [<span class="hljs-string">"www.amazon.com"</span>],
                  <span class="hljs-attr">protocols</span>: [<span class="hljs-string">"TCP"</span>],
                },
              ],
            },
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">natRules</span>: [<span class="hljs-string">"myNatRule"</span>],
      <span class="hljs-attr">virtualHubIpConfigurations</span>: [<span class="hljs-string">"myVirtualHubIpConfiguration"</span>],
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">publicIpAddresses</span>: [<span class="hljs-string">"myPublicIPAddress"</span>],
      <span class="hljs-attr">virtualHub</span>: <span class="hljs-string">"myVirtualHub"</span>,
      <span class="hljs-attr">firewallPolicy</span>: <span class="hljs-string">"myFirewallPolicy"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/NatRule.md">NatRule</a></li>
<li><a href="../Network/VirtualHubIpConfiguration.md">VirtualHubIpConfiguration</a></li>
<li><a href="../Network/Subnet.md">Subnet</a></li>
<li><a href="../Network/PublicIPAddress.md">PublicIPAddress</a></li>
<li><a href="../Network/VirtualHub.md">VirtualHub</a></li>
<li><a href="../Network/FirewallPolicy.md">FirewallPolicy</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the azure firewall.',
      properties: {
        applicationRuleCollections: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the azure firewall application rule collection.',
                properties: {
                  priority: {
                    type: 'integer',
                    format: 'int32',
                    maximum: 65000,
                    exclusiveMaximum: false,
                    minimum: 100,
                    exclusiveMinimum: false,
                    description: 'Priority of the application rule collection resource.'
                  },
                  action: {
                    description: 'The action type of a rule collection.',
                    properties: {
                      type: {
                        description: 'The type of action.',
                        type: 'string',
                        enum: [ 'Allow', 'Deny' ],
                        'x-ms-enum': {
                          name: 'AzureFirewallRCActionType',
                          modelAsString: true
                        }
                      }
                    }
                  },
                  rules: {
                    type: 'array',
                    items: {
                      properties: {
                        name: {
                          type: 'string',
                          description: 'Name of the application rule.'
                        },
                        description: {
                          type: 'string',
                          description: 'Description of the rule.'
                        },
                        sourceAddresses: {
                          type: 'array',
                          description: 'List of source IP addresses for this rule.',
                          items: { type: 'string' }
                        },
                        protocols: {
                          type: 'array',
                          items: {
                            properties: {
                              protocolType: {
                                description: 'Protocol type.',
                                type: 'string',
                                enum: [ 'Http', 'Https', 'Mssql' ],
                                'x-ms-enum': {
                                  name: 'AzureFirewallApplicationRuleProtocolType',
                                  modelAsString: true
                                }
                              },
                              port: {
                                type: 'integer',
                                format: 'int32',
                                maximum: 64000,
                                exclusiveMaximum: false,
                                minimum: 0,
                                exclusiveMinimum: false,
                                description: 'Port number for the protocol, cannot be greater than 64000. This field is optional.'
                              }
                            },
                            description: 'Properties of the application rule protocol.'
                          },
                          description: 'Array of ApplicationRuleProtocols.'
                        },
                        targetFqdns: {
                          type: 'array',
                          description: 'List of FQDNs for this rule.',
                          items: { type: 'string' }
                        },
                        fqdnTags: {
                          type: 'array',
                          description: 'List of FQDN Tags for this rule.',
                          items: { type: 'string' }
                        },
                        sourceIpGroups: {
                          type: 'array',
                          description: 'List of source IpGroups for this rule.',
                          items: { type: 'string' }
                        }
                      },
                      description: 'Properties of an application rule.'
                    },
                    description: 'Collection of rules used by a application rule collection.'
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the application rule collection resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  }
                }
              },
              name: {
                type: 'string',
                description: 'The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.'
              },
              etag: {
                type: 'string',
                readOnly: true,
                description: 'A unique read-only string that changes whenever the resource is updated.'
              }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'Application rule collection resource.'
          },
          description: 'Collection of application rule collections used by Azure Firewall.'
        },
        natRuleCollections: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the azure firewall NAT rule collection.',
                properties: {
                  priority: {
                    type: 'integer',
                    format: 'int32',
                    maximum: 65000,
                    exclusiveMaximum: false,
                    minimum: 100,
                    exclusiveMinimum: false,
                    description: 'Priority of the NAT rule collection resource.'
                  },
                  action: {
                    description: 'The action type of a NAT rule collection.',
                    properties: {
                      type: {
                        description: 'The type of action.',
                        type: 'string',
                        enum: [ 'Snat', 'Dnat' ],
                        'x-ms-enum': {
                          name: 'AzureFirewallNatRCActionType',
                          modelAsString: true
                        }
                      }
                    }
                  },
                  rules: {
                    type: 'array',
                    items: {
                      properties: {
                        name: {
                          type: 'string',
                          description: 'Name of the NAT rule.'
                        },
                        description: {
                          type: 'string',
                          description: 'Description of the rule.'
                        },
                        sourceAddresses: {
                          type: 'array',
                          description: 'List of source IP addresses for this rule.',
                          items: { type: 'string' }
                        },
                        destinationAddresses: {
                          type: 'array',
                          description: 'List of destination IP addresses for this rule. Supports IP ranges, prefixes, and service tags.',
                          items: { type: 'string' }
                        },
                        destinationPorts: {
                          type: 'array',
                          description: 'List of destination ports.',
                          items: { type: 'string' }
                        },
                        protocols: {
                          type: 'array',
                          items: {
                            type: 'string',
                            description: 'The protocol of a Network Rule resource.',
                            enum: [ 'TCP', 'UDP', 'Any', 'ICMP' ],
                            'x-ms-enum': {
                              name: 'AzureFirewallNetworkRuleProtocol',
                              modelAsString: true
                            }
                          },
                          description: 'Array of AzureFirewallNetworkRuleProtocols applicable to this NAT rule.'
                        },
                        translatedAddress: {
                          type: 'string',
                          description: 'The translated address for this NAT rule.'
                        },
                        translatedPort: {
                          type: 'string',
                          description: 'The translated port for this NAT rule.'
                        },
                        translatedFqdn: {
                          type: 'string',
                          description: 'The translated FQDN for this NAT rule.'
                        },
                        sourceIpGroups: {
                          type: 'array',
                          description: 'List of source IpGroups for this rule.',
                          items: { type: 'string' }
                        }
                      },
                      description: 'Properties of a NAT rule.'
                    },
                    description: 'Collection of rules used by a NAT rule collection.'
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the NAT rule collection resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  }
                }
              },
              name: {
                type: 'string',
                description: 'The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.'
              },
              etag: {
                type: 'string',
                readOnly: true,
                description: 'A unique read-only string that changes whenever the resource is updated.'
              }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'NAT rule collection resource.'
          },
          description: 'Collection of NAT rule collections used by Azure Firewall.'
        },
        networkRuleCollections: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the azure firewall network rule collection.',
                properties: {
                  priority: {
                    type: 'integer',
                    format: 'int32',
                    maximum: 65000,
                    exclusiveMaximum: false,
                    minimum: 100,
                    exclusiveMinimum: false,
                    description: 'Priority of the network rule collection resource.'
                  },
                  action: {
                    description: 'The action type of a rule collection.',
                    properties: {
                      type: {
                        description: 'The type of action.',
                        type: 'string',
                        enum: [ 'Allow', 'Deny' ],
                        'x-ms-enum': {
                          name: 'AzureFirewallRCActionType',
                          modelAsString: true
                        }
                      }
                    }
                  },
                  rules: {
                    type: 'array',
                    items: {
                      properties: {
                        name: {
                          type: 'string',
                          description: 'Name of the network rule.'
                        },
                        description: {
                          type: 'string',
                          description: 'Description of the rule.'
                        },
                        protocols: {
                          type: 'array',
                          items: {
                            type: 'string',
                            description: 'The protocol of a Network Rule resource.',
                            enum: [ 'TCP', 'UDP', 'Any', 'ICMP' ],
                            'x-ms-enum': {
                              name: 'AzureFirewallNetworkRuleProtocol',
                              modelAsString: true
                            }
                          },
                          description: 'Array of AzureFirewallNetworkRuleProtocols.'
                        },
                        sourceAddresses: {
                          type: 'array',
                          description: 'List of source IP addresses for this rule.',
                          items: { type: 'string' }
                        },
                        destinationAddresses: {
                          type: 'array',
                          description: 'List of destination IP addresses.',
                          items: { type: 'string' }
                        },
                        destinationPorts: {
                          type: 'array',
                          description: 'List of destination ports.',
                          items: { type: 'string' }
                        },
                        destinationFqdns: {
                          type: 'array',
                          description: 'List of destination FQDNs.',
                          items: { type: 'string' }
                        },
                        sourceIpGroups: {
                          type: 'array',
                          description: 'List of source IpGroups for this rule.',
                          items: { type: 'string' }
                        },
                        destinationIpGroups: {
                          type: 'array',
                          description: 'List of destination IpGroups for this rule.',
                          items: { type: 'string' }
                        }
                      },
                      description: 'Properties of the network rule.'
                    },
                    description: 'Collection of rules used by a network rule collection.'
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the network rule collection resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  }
                }
              },
              name: {
                type: 'string',
                description: 'The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.'
              },
              etag: {
                type: 'string',
                readOnly: true,
                description: 'A unique read-only string that changes whenever the resource is updated.'
              }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'Network rule collection resource.'
          },
          description: 'Collection of network rule collections used by Azure Firewall.'
        },
        ipConfigurations: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the azure firewall IP configuration.',
                properties: {
                  privateIPAddress: {
                    type: 'string',
                    readOnly: true,
                    description: 'The Firewall Internal Load Balancer IP to be used as the next hop in User Defined Routes.'
                  },
                  subnet: {
                    description: &quot;Reference to the subnet resource. This resource must be named 'AzureFirewallSubnet' or 'AzureFirewallManagementSubnet'.&quot;,
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  publicIPAddress: {
                    description: 'Reference to the PublicIP resource. This field is a mandatory input if subnet is not null.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the Azure firewall IP configuration resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  }
                }
              },
              name: {
                type: 'string',
                description: 'Name of the resource that is unique within a resource group. This name can be used to access the resource.'
              },
              etag: {
                type: 'string',
                readOnly: true,
                description: 'A unique read-only string that changes whenever the resource is updated.'
              },
              type: {
                readOnly: true,
                type: 'string',
                description: 'Type of the resource.'
              }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'IP configuration of an Azure Firewall.'
          },
          description: 'IP configuration of the Azure Firewall resource.'
        },
        managementIpConfiguration: {
          description: 'IP configuration of the Azure Firewall used for management traffic.',
          properties: {
            properties: {
              'x-ms-client-flatten': true,
              description: 'Properties of the azure firewall IP configuration.',
              properties: {
                privateIPAddress: {
                  type: 'string',
                  readOnly: true,
                  description: 'The Firewall Internal Load Balancer IP to be used as the next hop in User Defined Routes.'
                },
                subnet: {
                  description: &quot;Reference to the subnet resource. This resource must be named 'AzureFirewallSubnet' or 'AzureFirewallManagementSubnet'.&quot;,
                  properties: {
                    id: { type: 'string', description: 'Resource ID.' }
                  },
                  'x-ms-azure-resource': true
                },
                publicIPAddress: {
                  description: 'Reference to the PublicIP resource. This field is a mandatory input if subnet is not null.',
                  properties: {
                    id: { type: 'string', description: 'Resource ID.' }
                  },
                  'x-ms-azure-resource': true
                },
                provisioningState: {
                  readOnly: true,
                  description: 'The provisioning state of the Azure firewall IP configuration resource.',
                  type: 'string',
                  enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                  'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                }
              }
            },
            name: {
              type: 'string',
              description: 'Name of the resource that is unique within a resource group. This name can be used to access the resource.'
            },
            etag: {
              type: 'string',
              readOnly: true,
              description: 'A unique read-only string that changes whenever the resource is updated.'
            },
            type: {
              readOnly: true,
              type: 'string',
              description: 'Type of the resource.'
            }
          },
          allOf: [
            {
              properties: { id: { type: 'string', description: 'Resource ID.' } },
              description: 'Reference to another subresource.',
              'x-ms-azure-resource': true
            }
          ]
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the Azure firewall resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        threatIntelMode: {
          description: 'The operation mode for Threat Intelligence.',
          type: 'string',
          enum: [ 'Alert', 'Deny', 'Off' ],
          'x-ms-enum': { name: 'AzureFirewallThreatIntelMode', modelAsString: true }
        },
        virtualHub: {
          description: 'The virtualHub to which the firewall belongs.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        firewallPolicy: {
          description: 'The firewallPolicy associated with this azure firewall.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        hubIPAddresses: {
          description: 'IP addresses associated with AzureFirewall.',
          properties: {
            publicIPs: {
              description: 'Public IP addresses associated with azure firewall.',
              properties: {
                addresses: {
                  type: 'array',
                  description: 'The list of Public IP addresses associated with azure firewall or IP addresses to be retained.',
                  items: {
                    properties: {
                      address: {
                        type: 'string',
                        description: 'Public IP Address value.'
                      }
                    },
                    description: 'Public IP Address associated with azure firewall.'
                  }
                },
                count: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The number of Public IP addresses associated with azure firewall.'
                }
              }
            },
            privateIPAddress: {
              type: 'string',
              description: 'Private IP Address associated with azure firewall.'
            }
          }
        },
        ipGroups: {
          readOnly: true,
          description: 'IpGroups associated with AzureFirewall.',
          type: 'array',
          items: {
            properties: {
              id: {
                type: 'string',
                readOnly: true,
                description: 'Resource ID.'
              },
              changeNumber: {
                type: 'string',
                readOnly: true,
                description: 'The iteration number.'
              }
            },
            description: 'IpGroups associated with azure firewall.'
          }
        },
        sku: {
          description: 'The Azure Firewall Resource SKU.',
          properties: {
            name: {
              type: 'string',
              description: 'Name of an Azure Firewall SKU.',
              enum: [ 'AZFW_VNet', 'AZFW_Hub' ],
              'x-ms-enum': { name: 'AzureFirewallSkuName', modelAsString: true }
            },
            tier: {
              type: 'string',
              description: 'Tier of an Azure Firewall.',
              enum: [ 'Standard', 'Premium', 'Basic' ],
              'x-ms-enum': { name: 'AzureFirewallSkuTier', modelAsString: true }
            }
          }
        },
        additionalProperties: {
          description: 'The additional properties used to further config this azure firewall.',
          type: 'object',
          additionalProperties: { type: 'string' }
        }
      }
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'A list of availability zones denoting where the resource needs to come from.'
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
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
  description: 'Azure Firewall resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the azure firewall.',
      properties: {
        applicationRuleCollections: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the azure firewall application rule collection.',
                properties: {
                  priority: {
                    type: 'integer',
                    format: 'int32',
                    maximum: 65000,
                    exclusiveMaximum: false,
                    minimum: 100,
                    exclusiveMinimum: false,
                    description: 'Priority of the application rule collection resource.'
                  },
                  action: {
                    description: 'The action type of a rule collection.',
                    properties: {
                      type: {
                        description: 'The type of action.',
                        type: 'string',
                        enum: [ 'Allow', 'Deny' ],
                        'x-ms-enum': {
                          name: 'AzureFirewallRCActionType',
                          modelAsString: true
                        }
                      }
                    }
                  },
                  rules: {
                    type: 'array',
                    items: {
                      properties: {
                        name: {
                          type: 'string',
                          description: 'Name of the application rule.'
                        },
                        description: {
                          type: 'string',
                          description: 'Description of the rule.'
                        },
                        sourceAddresses: {
                          type: 'array',
                          description: 'List of source IP addresses for this rule.',
                          items: { type: 'string' }
                        },
                        protocols: {
                          type: 'array',
                          items: {
                            properties: {
                              protocolType: {
                                description: 'Protocol type.',
                                type: 'string',
                                enum: [ 'Http', 'Https', 'Mssql' ],
                                'x-ms-enum': {
                                  name: 'AzureFirewallApplicationRuleProtocolType',
                                  modelAsString: true
                                }
                              },
                              port: {
                                type: 'integer',
                                format: 'int32',
                                maximum: 64000,
                                exclusiveMaximum: false,
                                minimum: 0,
                                exclusiveMinimum: false,
                                description: 'Port number for the protocol, cannot be greater than 64000. This field is optional.'
                              }
                            },
                            description: 'Properties of the application rule protocol.'
                          },
                          description: 'Array of ApplicationRuleProtocols.'
                        },
                        targetFqdns: {
                          type: 'array',
                          description: 'List of FQDNs for this rule.',
                          items: { type: 'string' }
                        },
                        fqdnTags: {
                          type: 'array',
                          description: 'List of FQDN Tags for this rule.',
                          items: { type: 'string' }
                        },
                        sourceIpGroups: {
                          type: 'array',
                          description: 'List of source IpGroups for this rule.',
                          items: { type: 'string' }
                        }
                      },
                      description: 'Properties of an application rule.'
                    },
                    description: 'Collection of rules used by a application rule collection.'
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the application rule collection resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  }
                }
              },
              name: {
                type: 'string',
                description: 'The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.'
              },
              etag: {
                type: 'string',
                readOnly: true,
                description: 'A unique read-only string that changes whenever the resource is updated.'
              }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'Application rule collection resource.'
          },
          description: 'Collection of application rule collections used by Azure Firewall.'
        },
        natRuleCollections: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the azure firewall NAT rule collection.',
                properties: {
                  priority: {
                    type: 'integer',
                    format: 'int32',
                    maximum: 65000,
                    exclusiveMaximum: false,
                    minimum: 100,
                    exclusiveMinimum: false,
                    description: 'Priority of the NAT rule collection resource.'
                  },
                  action: {
                    description: 'The action type of a NAT rule collection.',
                    properties: {
                      type: {
                        description: 'The type of action.',
                        type: 'string',
                        enum: [ 'Snat', 'Dnat' ],
                        'x-ms-enum': {
                          name: 'AzureFirewallNatRCActionType',
                          modelAsString: true
                        }
                      }
                    }
                  },
                  rules: {
                    type: 'array',
                    items: {
                      properties: {
                        name: {
                          type: 'string',
                          description: 'Name of the NAT rule.'
                        },
                        description: {
                          type: 'string',
                          description: 'Description of the rule.'
                        },
                        sourceAddresses: {
                          type: 'array',
                          description: 'List of source IP addresses for this rule.',
                          items: { type: 'string' }
                        },
                        destinationAddresses: {
                          type: 'array',
                          description: 'List of destination IP addresses for this rule. Supports IP ranges, prefixes, and service tags.',
                          items: { type: 'string' }
                        },
                        destinationPorts: {
                          type: 'array',
                          description: 'List of destination ports.',
                          items: { type: 'string' }
                        },
                        protocols: {
                          type: 'array',
                          items: {
                            type: 'string',
                            description: 'The protocol of a Network Rule resource.',
                            enum: [ 'TCP', 'UDP', 'Any', 'ICMP' ],
                            'x-ms-enum': {
                              name: 'AzureFirewallNetworkRuleProtocol',
                              modelAsString: true
                            }
                          },
                          description: 'Array of AzureFirewallNetworkRuleProtocols applicable to this NAT rule.'
                        },
                        translatedAddress: {
                          type: 'string',
                          description: 'The translated address for this NAT rule.'
                        },
                        translatedPort: {
                          type: 'string',
                          description: 'The translated port for this NAT rule.'
                        },
                        translatedFqdn: {
                          type: 'string',
                          description: 'The translated FQDN for this NAT rule.'
                        },
                        sourceIpGroups: {
                          type: 'array',
                          description: 'List of source IpGroups for this rule.',
                          items: { type: 'string' }
                        }
                      },
                      description: 'Properties of a NAT rule.'
                    },
                    description: 'Collection of rules used by a NAT rule collection.'
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the NAT rule collection resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  }
                }
              },
              name: {
                type: 'string',
                description: 'The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.'
              },
              etag: {
                type: 'string',
                readOnly: true,
                description: 'A unique read-only string that changes whenever the resource is updated.'
              }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'NAT rule collection resource.'
          },
          description: 'Collection of NAT rule collections used by Azure Firewall.'
        },
        networkRuleCollections: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the azure firewall network rule collection.',
                properties: {
                  priority: {
                    type: 'integer',
                    format: 'int32',
                    maximum: 65000,
                    exclusiveMaximum: false,
                    minimum: 100,
                    exclusiveMinimum: false,
                    description: 'Priority of the network rule collection resource.'
                  },
                  action: {
                    description: 'The action type of a rule collection.',
                    properties: {
                      type: {
                        description: 'The type of action.',
                        type: 'string',
                        enum: [ 'Allow', 'Deny' ],
                        'x-ms-enum': {
                          name: 'AzureFirewallRCActionType',
                          modelAsString: true
                        }
                      }
                    }
                  },
                  rules: {
                    type: 'array',
                    items: {
                      properties: {
                        name: {
                          type: 'string',
                          description: 'Name of the network rule.'
                        },
                        description: {
                          type: 'string',
                          description: 'Description of the rule.'
                        },
                        protocols: {
                          type: 'array',
                          items: {
                            type: 'string',
                            description: 'The protocol of a Network Rule resource.',
                            enum: [ 'TCP', 'UDP', 'Any', 'ICMP' ],
                            'x-ms-enum': {
                              name: 'AzureFirewallNetworkRuleProtocol',
                              modelAsString: true
                            }
                          },
                          description: 'Array of AzureFirewallNetworkRuleProtocols.'
                        },
                        sourceAddresses: {
                          type: 'array',
                          description: 'List of source IP addresses for this rule.',
                          items: { type: 'string' }
                        },
                        destinationAddresses: {
                          type: 'array',
                          description: 'List of destination IP addresses.',
                          items: { type: 'string' }
                        },
                        destinationPorts: {
                          type: 'array',
                          description: 'List of destination ports.',
                          items: { type: 'string' }
                        },
                        destinationFqdns: {
                          type: 'array',
                          description: 'List of destination FQDNs.',
                          items: { type: 'string' }
                        },
                        sourceIpGroups: {
                          type: 'array',
                          description: 'List of source IpGroups for this rule.',
                          items: { type: 'string' }
                        },
                        destinationIpGroups: {
                          type: 'array',
                          description: 'List of destination IpGroups for this rule.',
                          items: { type: 'string' }
                        }
                      },
                      description: 'Properties of the network rule.'
                    },
                    description: 'Collection of rules used by a network rule collection.'
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the network rule collection resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  }
                }
              },
              name: {
                type: 'string',
                description: 'The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.'
              },
              etag: {
                type: 'string',
                readOnly: true,
                description: 'A unique read-only string that changes whenever the resource is updated.'
              }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'Network rule collection resource.'
          },
          description: 'Collection of network rule collections used by Azure Firewall.'
        },
        ipConfigurations: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the azure firewall IP configuration.',
                properties: {
                  privateIPAddress: {
                    type: 'string',
                    readOnly: true,
                    description: 'The Firewall Internal Load Balancer IP to be used as the next hop in User Defined Routes.'
                  },
                  subnet: {
                    description: "Reference to the subnet resource. This resource must be named 'AzureFirewallSubnet' or 'AzureFirewallManagementSubnet'.",
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  publicIPAddress: {
                    description: 'Reference to the PublicIP resource. This field is a mandatory input if subnet is not null.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the Azure firewall IP configuration resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  }
                }
              },
              name: {
                type: 'string',
                description: 'Name of the resource that is unique within a resource group. This name can be used to access the resource.'
              },
              etag: {
                type: 'string',
                readOnly: true,
                description: 'A unique read-only string that changes whenever the resource is updated.'
              },
              type: {
                readOnly: true,
                type: 'string',
                description: 'Type of the resource.'
              }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'IP configuration of an Azure Firewall.'
          },
          description: 'IP configuration of the Azure Firewall resource.'
        },
        managementIpConfiguration: {
          description: 'IP configuration of the Azure Firewall used for management traffic.',
          properties: {
            properties: {
              'x-ms-client-flatten': true,
              description: 'Properties of the azure firewall IP configuration.',
              properties: {
                privateIPAddress: {
                  type: 'string',
                  readOnly: true,
                  description: 'The Firewall Internal Load Balancer IP to be used as the next hop in User Defined Routes.'
                },
                subnet: {
                  description: "Reference to the subnet resource. This resource must be named 'AzureFirewallSubnet' or 'AzureFirewallManagementSubnet'.",
                  properties: {
                    id: { type: 'string', description: 'Resource ID.' }
                  },
                  'x-ms-azure-resource': true
                },
                publicIPAddress: {
                  description: 'Reference to the PublicIP resource. This field is a mandatory input if subnet is not null.',
                  properties: {
                    id: { type: 'string', description: 'Resource ID.' }
                  },
                  'x-ms-azure-resource': true
                },
                provisioningState: {
                  readOnly: true,
                  description: 'The provisioning state of the Azure firewall IP configuration resource.',
                  type: 'string',
                  enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                  'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                }
              }
            },
            name: {
              type: 'string',
              description: 'Name of the resource that is unique within a resource group. This name can be used to access the resource.'
            },
            etag: {
              type: 'string',
              readOnly: true,
              description: 'A unique read-only string that changes whenever the resource is updated.'
            },
            type: {
              readOnly: true,
              type: 'string',
              description: 'Type of the resource.'
            }
          },
          allOf: [
            {
              properties: { id: { type: 'string', description: 'Resource ID.' } },
              description: 'Reference to another subresource.',
              'x-ms-azure-resource': true
            }
          ]
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the Azure firewall resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        threatIntelMode: {
          description: 'The operation mode for Threat Intelligence.',
          type: 'string',
          enum: [ 'Alert', 'Deny', 'Off' ],
          'x-ms-enum': { name: 'AzureFirewallThreatIntelMode', modelAsString: true }
        },
        virtualHub: {
          description: 'The virtualHub to which the firewall belongs.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        firewallPolicy: {
          description: 'The firewallPolicy associated with this azure firewall.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        hubIPAddresses: {
          description: 'IP addresses associated with AzureFirewall.',
          properties: {
            publicIPs: {
              description: 'Public IP addresses associated with azure firewall.',
              properties: {
                addresses: {
                  type: 'array',
                  description: 'The list of Public IP addresses associated with azure firewall or IP addresses to be retained.',
                  items: {
                    properties: {
                      address: {
                        type: 'string',
                        description: 'Public IP Address value.'
                      }
                    },
                    description: 'Public IP Address associated with azure firewall.'
                  }
                },
                count: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The number of Public IP addresses associated with azure firewall.'
                }
              }
            },
            privateIPAddress: {
              type: 'string',
              description: 'Private IP Address associated with azure firewall.'
            }
          }
        },
        ipGroups: {
          readOnly: true,
          description: 'IpGroups associated with AzureFirewall.',
          type: 'array',
          items: {
            properties: {
              id: {
                type: 'string',
                readOnly: true,
                description: 'Resource ID.'
              },
              changeNumber: {
                type: 'string',
                readOnly: true,
                description: 'The iteration number.'
              }
            },
            description: 'IpGroups associated with azure firewall.'
          }
        },
        sku: {
          description: 'The Azure Firewall Resource SKU.',
          properties: {
            name: {
              type: 'string',
              description: 'Name of an Azure Firewall SKU.',
              enum: [ 'AZFW_VNet', 'AZFW_Hub' ],
              'x-ms-enum': { name: 'AzureFirewallSkuName', modelAsString: true }
            },
            tier: {
              type: 'string',
              description: 'Tier of an Azure Firewall.',
              enum: [ 'Standard', 'Premium', 'Basic' ],
              'x-ms-enum': { name: 'AzureFirewallSkuTier', modelAsString: true }
            }
          }
        },
        additionalProperties: {
          description: 'The additional properties used to further config this azure firewall.',
          type: 'object',
          additionalProperties: { type: 'string' }
        }
      }
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'A list of availability zones denoting where the resource needs to come from.'
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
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
  description: 'Azure Firewall resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-05-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/azureFirewall.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
