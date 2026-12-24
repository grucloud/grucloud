// docs/Providers/Azure/resources/Network/VirtualNetwork.md
var frontmatter = {
	"id": "VirtualNetwork",
	"title": "VirtualNetwork"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Create virtual network",
				"id": "create-virtual-network",
				"level": 3,
				"children": []
			},
			{
				"value": "Create virtual network with subnet",
				"id": "create-virtual-network-with-subnet",
				"level": 3,
				"children": []
			},
			{
				"value": "Create virtual network with subnet containing address prefixes",
				"id": "create-virtual-network-with-subnet-containing-address-prefixes",
				"level": 3,
				"children": []
			},
			{
				"value": "Create virtual network with Bgp Communities",
				"id": "create-virtual-network-with-bgp-communities",
				"level": 3,
				"children": []
			},
			{
				"value": "Create virtual network with service endpoints",
				"id": "create-virtual-network-with-service-endpoints",
				"level": 3,
				"children": []
			},
			{
				"value": "Create virtual network with service endpoints and service endpoint policy",
				"id": "create-virtual-network-with-service-endpoints-and-service-endpoint-policy",
				"level": 3,
				"children": []
			},
			{
				"value": "Create virtual network with delegated subnets",
				"id": "create-virtual-network-with-delegated-subnets",
				"level": 3,
				"children": []
			},
			{
				"value": "Create virtual network with encryption",
				"id": "create-virtual-network-with-encryption",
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
var contentHtml = `<h1 id="virtual-network">VirtualNetwork</h1>
<p>Provides a <strong>VirtualNetwork</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-virtual-network">Create virtual network</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualNetwork&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualNetwork&quot;,
    properties: () => ({
      properties: {
        addressSpace: { addressPrefixes: [&quot;10.0.0.0/16&quot;] },
        flowTimeoutInMinutes: 10,
      },
      location: &quot;eastus&quot;,
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualNetwork"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualNetwork"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">addressSpace</span>: { <span class="hljs-attr">addressPrefixes</span>: [<span class="hljs-string">"10.0.0.0/16"</span>] },
        <span class="hljs-attr">flowTimeoutInMinutes</span>: <span class="hljs-number">10</span>,
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h3 id="create-virtual-network-with-subnet">Create virtual network with subnet</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualNetwork&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualNetwork&quot;,
    properties: () => ({
      properties: {
        addressSpace: { addressPrefixes: [&quot;10.0.0.0/16&quot;] },
        subnets: [
          { name: &quot;test-1&quot;, properties: { addressPrefix: &quot;10.0.0.0/24&quot; } },
        ],
      },
      location: &quot;eastus&quot;,
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualNetwork"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualNetwork"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">addressSpace</span>: { <span class="hljs-attr">addressPrefixes</span>: [<span class="hljs-string">"10.0.0.0/16"</span>] },
        <span class="hljs-attr">subnets</span>: [
          { <span class="hljs-attr">name</span>: <span class="hljs-string">"test-1"</span>, <span class="hljs-attr">properties</span>: { <span class="hljs-attr">addressPrefix</span>: <span class="hljs-string">"10.0.0.0/24"</span> } },
        ],
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h3 id="create-virtual-network-with-subnet-containing-address-prefixes">Create virtual network with subnet containing address prefixes</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualNetwork&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualNetwork&quot;,
    properties: () => ({
      properties: {
        addressSpace: { addressPrefixes: [&quot;10.0.0.0/16&quot;] },
        subnets: [
          {
            name: &quot;test-2&quot;,
            properties: { addressPrefixes: [&quot;10.0.0.0/28&quot;, &quot;10.0.1.0/28&quot;] },
          },
        ],
      },
      location: &quot;eastus&quot;,
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualNetwork"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualNetwork"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">addressSpace</span>: { <span class="hljs-attr">addressPrefixes</span>: [<span class="hljs-string">"10.0.0.0/16"</span>] },
        <span class="hljs-attr">subnets</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"test-2"</span>,
            <span class="hljs-attr">properties</span>: { <span class="hljs-attr">addressPrefixes</span>: [<span class="hljs-string">"10.0.0.0/28"</span>, <span class="hljs-string">"10.0.1.0/28"</span>] },
          },
        ],
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h3 id="create-virtual-network-with-bgp-communities">Create virtual network with Bgp Communities</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualNetwork&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualNetwork&quot;,
    properties: () => ({
      properties: {
        addressSpace: { addressPrefixes: [&quot;10.0.0.0/16&quot;] },
        subnets: [
          { name: &quot;test-1&quot;, properties: { addressPrefix: &quot;10.0.0.0/24&quot; } },
        ],
        bgpCommunities: { virtualNetworkCommunity: &quot;12076:20000&quot; },
      },
      location: &quot;eastus&quot;,
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualNetwork"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualNetwork"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">addressSpace</span>: { <span class="hljs-attr">addressPrefixes</span>: [<span class="hljs-string">"10.0.0.0/16"</span>] },
        <span class="hljs-attr">subnets</span>: [
          { <span class="hljs-attr">name</span>: <span class="hljs-string">"test-1"</span>, <span class="hljs-attr">properties</span>: { <span class="hljs-attr">addressPrefix</span>: <span class="hljs-string">"10.0.0.0/24"</span> } },
        ],
        <span class="hljs-attr">bgpCommunities</span>: { <span class="hljs-attr">virtualNetworkCommunity</span>: <span class="hljs-string">"12076:20000"</span> },
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h3 id="create-virtual-network-with-service-endpoints">Create virtual network with service endpoints</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualNetwork&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualNetwork&quot;,
    properties: () => ({
      properties: {
        addressSpace: { addressPrefixes: [&quot;10.0.0.0/16&quot;] },
        subnets: [
          {
            name: &quot;test-1&quot;,
            properties: {
              addressPrefix: &quot;10.0.0.0/16&quot;,
              serviceEndpoints: [{ service: &quot;Microsoft.Storage&quot; }],
            },
          },
        ],
      },
      location: &quot;eastus&quot;,
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualNetwork"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualNetwork"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">addressSpace</span>: { <span class="hljs-attr">addressPrefixes</span>: [<span class="hljs-string">"10.0.0.0/16"</span>] },
        <span class="hljs-attr">subnets</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"test-1"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">addressPrefix</span>: <span class="hljs-string">"10.0.0.0/16"</span>,
              <span class="hljs-attr">serviceEndpoints</span>: [{ <span class="hljs-attr">service</span>: <span class="hljs-string">"Microsoft.Storage"</span> }],
            },
          },
        ],
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h3 id="create-virtual-network-with-service-endpoints-and-service-endpoint-policy">Create virtual network with service endpoints and service endpoint policy</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualNetwork&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualNetwork&quot;,
    properties: () => ({
      properties: {
        addressSpace: { addressPrefixes: [&quot;10.0.0.0/16&quot;] },
        subnets: [
          {
            name: &quot;test-1&quot;,
            properties: {
              addressPrefix: &quot;10.0.0.0/16&quot;,
              serviceEndpoints: [{ service: &quot;Microsoft.Storage&quot; }],
              serviceEndpointPolicies: [
                {
                  id: &quot;/subscriptions/subid/resourceGroups/vnetTest/providers/Microsoft.Network/serviceEndpointPolicies/ServiceEndpointPolicy1&quot;,
                },
              ],
            },
          },
        ],
      },
      location: &quot;eastus2euap&quot;,
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualNetwork"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualNetwork"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">addressSpace</span>: { <span class="hljs-attr">addressPrefixes</span>: [<span class="hljs-string">"10.0.0.0/16"</span>] },
        <span class="hljs-attr">subnets</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"test-1"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">addressPrefix</span>: <span class="hljs-string">"10.0.0.0/16"</span>,
              <span class="hljs-attr">serviceEndpoints</span>: [{ <span class="hljs-attr">service</span>: <span class="hljs-string">"Microsoft.Storage"</span> }],
              <span class="hljs-attr">serviceEndpointPolicies</span>: [
                {
                  <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/vnetTest/providers/Microsoft.Network/serviceEndpointPolicies/ServiceEndpointPolicy1"</span>,
                },
              ],
            },
          },
        ],
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus2euap"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h3 id="create-virtual-network-with-delegated-subnets">Create virtual network with delegated subnets</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualNetwork&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualNetwork&quot;,
    properties: () => ({
      properties: {
        addressSpace: { addressPrefixes: [&quot;10.0.0.0/16&quot;] },
        subnets: [
          {
            name: &quot;test-1&quot;,
            properties: {
              addressPrefix: &quot;10.0.0.0/24&quot;,
              delegations: [
                {
                  name: &quot;myDelegation&quot;,
                  properties: { serviceName: &quot;Microsoft.Sql/managedInstances&quot; },
                },
              ],
            },
          },
        ],
      },
      location: &quot;westcentralus&quot;,
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualNetwork"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualNetwork"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">addressSpace</span>: { <span class="hljs-attr">addressPrefixes</span>: [<span class="hljs-string">"10.0.0.0/16"</span>] },
        <span class="hljs-attr">subnets</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"test-1"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">addressPrefix</span>: <span class="hljs-string">"10.0.0.0/24"</span>,
              <span class="hljs-attr">delegations</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"myDelegation"</span>,
                  <span class="hljs-attr">properties</span>: { <span class="hljs-attr">serviceName</span>: <span class="hljs-string">"Microsoft.Sql/managedInstances"</span> },
                },
              ],
            },
          },
        ],
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westcentralus"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h3 id="create-virtual-network-with-encryption">Create virtual network with encryption</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualNetwork&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualNetwork&quot;,
    properties: () => ({
      properties: {
        addressSpace: { addressPrefixes: [&quot;10.0.0.0/16&quot;] },
        subnets: [
          { name: &quot;test-1&quot;, properties: { addressPrefix: &quot;10.0.0.0/24&quot; } },
        ],
        encryption: { enabled: true, enforcement: &quot;AllowUnencrypted&quot; },
      },
      location: &quot;eastus&quot;,
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualNetwork"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualNetwork"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">addressSpace</span>: { <span class="hljs-attr">addressPrefixes</span>: [<span class="hljs-string">"10.0.0.0/16"</span>] },
        <span class="hljs-attr">subnets</span>: [
          { <span class="hljs-attr">name</span>: <span class="hljs-string">"test-1"</span>, <span class="hljs-attr">properties</span>: { <span class="hljs-attr">addressPrefix</span>: <span class="hljs-string">"10.0.0.0/24"</span> } },
        ],
        <span class="hljs-attr">encryption</span>: { <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">enforcement</span>: <span class="hljs-string">"AllowUnencrypted"</span> },
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>,
    }),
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
      description: 'The extended location of the virtual network.',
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
      description: 'Properties of the virtual network.',
      properties: {
        addressSpace: {
          description: 'The AddressSpace that contains an array of IP address ranges that can be used by subnets.',
          properties: {
            addressPrefixes: {
              type: 'array',
              items: { type: 'string' },
              description: 'A list of address blocks reserved for this virtual network in CIDR notation.'
            }
          }
        },
        dhcpOptions: {
          description: 'The dhcpOptions that contains an array of DNS servers available to VMs deployed in the virtual network.',
          properties: {
            dnsServers: {
              type: 'array',
              items: { type: 'string' },
              description: 'The list of DNS servers IP addresses.'
            }
          }
        },
        flowTimeoutInMinutes: {
          type: 'integer',
          format: 'int32',
          description: 'The FlowTimeout value (in minutes) for the Virtual Network'
        },
        subnets: {
          type: 'array',
          items: <ref *4> {
            properties: <ref *2> {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the subnet.',
                properties: {
                  addressPrefix: {
                    type: 'string',
                    description: 'The address prefix for the subnet.'
                  },
                  addressPrefixes: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'List of address prefixes for the subnet.'
                  },
                  networkSecurityGroup: {
                    description: 'The reference to the NetworkSecurityGroup resource.',
                    properties: <ref *1> {
                      properties: {
                        'x-ms-client-flatten': true,
                        description: 'Properties of the network security group.',
                        properties: {
                          flushConnection: {
                            type: 'boolean',
                            description: 'When enabled, flows created from Network Security Group connections will be re-evaluated when rules are updates. Initial enablement will trigger re-evaluation.'
                          },
                          securityRules: {
                            type: 'array',
                            items: {
                              properties: {
                                properties: {
                                  'x-ms-client-flatten': true,
                                  description: 'Properties of the security rule.',
                                  properties: {
                                    description: {
                                      type: 'string',
                                      description: 'A description for this rule. Restricted to 140 chars.'
                                    },
                                    protocol: {
                                      type: 'string',
                                      description: 'Network protocol this rule applies to.',
                                      enum: [
                                        'Tcp',
                                        'Udp',
                                        'Icmp',
                                        'Esp',
                                        '*',
                                        'Ah'
                                      ],
                                      'x-ms-enum': {
                                        name: 'SecurityRuleProtocol',
                                        modelAsString: true
                                      }
                                    },
                                    sourcePortRange: {
                                      type: 'string',
                                      description: &quot;The source port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.&quot;
                                    },
                                    destinationPortRange: {
                                      type: 'string',
                                      description: &quot;The destination port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.&quot;
                                    },
                                    sourceAddressPrefix: {
                                      type: 'string',
                                      description: &quot;The CIDR or source IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. If this is an ingress rule, specifies where network traffic originates from.&quot;
                                    },
                                    sourceAddressPrefixes: {
                                      type: 'array',
                                      items: { type: 'string' },
                                      description: 'The CIDR or source IP ranges.'
                                    },
                                    sourceApplicationSecurityGroups: {
                                      type: 'array',
                                      items: {
                                        properties: {
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Properties of the application security group.',
                                            properties: {
                                              resourceGuid: {
                                                readOnly: true,
                                                type: 'string',
                                                description: 'The resource GUID property of the application security group resource. It uniquely identifies a resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.'
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the application security group resource.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              }
                                            }
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              },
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
                                              location: {
                                                type: 'string',
                                                description: 'Resource location.'
                                              },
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
                                        description: 'An application security group in a resource group.'
                                      },
                                      description: 'The application security group specified as source.'
                                    },
                                    destinationAddressPrefix: {
                                      type: 'string',
                                      description: &quot;The destination address prefix. CIDR or destination IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used.&quot;
                                    },
                                    destinationAddressPrefixes: {
                                      type: 'array',
                                      items: { type: 'string' },
                                      description: 'The destination address prefixes. CIDR or destination IP ranges.'
                                    },
                                    destinationApplicationSecurityGroups: {
                                      type: 'array',
                                      items: {
                                        properties: {
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Properties of the application security group.',
                                            properties: {
                                              resourceGuid: {
                                                readOnly: true,
                                                type: 'string',
                                                description: 'The resource GUID property of the application security group resource. It uniquely identifies a resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.'
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the application security group resource.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              }
                                            }
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              },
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
                                              location: {
                                                type: 'string',
                                                description: 'Resource location.'
                                              },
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
                                        description: 'An application security group in a resource group.'
                                      },
                                      description: 'The application security group specified as destination.'
                                    },
                                    sourcePortRanges: {
                                      type: 'array',
                                      items: {
                                        type: 'string',
                                        description: 'The source port.'
                                      },
                                      description: 'The source port ranges.'
                                    },
                                    destinationPortRanges: {
                                      type: 'array',
                                      items: {
                                        type: 'string',
                                        description: 'The destination port.'
                                      },
                                      description: 'The destination port ranges.'
                                    },
                                    access: {
                                      description: 'The network traffic is allowed or denied.',
                                      type: 'string',
                                      enum: [ 'Allow', 'Deny' ],
                                      'x-ms-enum': {
                                        name: 'SecurityRuleAccess',
                                        modelAsString: true
                                      }
                                    },
                                    priority: {
                                      type: 'integer',
                                      format: 'int32',
                                      description: 'The priority of the rule. The value can be between 100 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.'
                                    },
                                    direction: {
                                      description: 'The direction of the rule. The direction specifies if rule will be evaluated on incoming or outgoing traffic.',
                                      type: 'string',
                                      enum: [ 'Inbound', 'Outbound' ],
                                      'x-ms-enum': {
                                        name: 'SecurityRuleDirection',
                                        modelAsString: true
                                      }
                                    },
                                    provisioningState: {
                                      readOnly: true,
                                      description: 'The provisioning state of the security rule resource.',
                                      type: 'string',
                                      enum: [
                                        'Succeeded',
                                        'Updating',
                                        'Deleting',
                                        'Failed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'ProvisioningState',
                                        modelAsString: true
                                      }
                                    }
                                  },
                                  required: [ 'protocol', 'access', 'direction' ]
                                },
                                name: {
                                  type: 'string',
                                  description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                },
                                etag: {
                                  readOnly: true,
                                  type: 'string',
                                  description: 'A unique read-only string that changes whenever the resource is updated.'
                                },
                                type: {
                                  type: 'string',
                                  description: 'The type of the resource.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    }
                                  },
                                  description: 'Reference to another subresource.',
                                  'x-ms-azure-resource': true
                                }
                              ],
                              description: 'Network security rule.'
                            },
                            description: 'A collection of security rules of the network security group.'
                          },
                          defaultSecurityRules: {
                            readOnly: true,
                            type: 'array',
                            items: {
                              properties: {
                                properties: {
                                  'x-ms-client-flatten': true,
                                  description: 'Properties of the security rule.',
                                  properties: {
                                    description: {
                                      type: 'string',
                                      description: 'A description for this rule. Restricted to 140 chars.'
                                    },
                                    protocol: {
                                      type: 'string',
                                      description: 'Network protocol this rule applies to.',
                                      enum: [
                                        'Tcp',
                                        'Udp',
                                        'Icmp',
                                        'Esp',
                                        '*',
                                        'Ah'
                                      ],
                                      'x-ms-enum': {
                                        name: 'SecurityRuleProtocol',
                                        modelAsString: true
                                      }
                                    },
                                    sourcePortRange: {
                                      type: 'string',
                                      description: &quot;The source port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.&quot;
                                    },
                                    destinationPortRange: {
                                      type: 'string',
                                      description: &quot;The destination port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.&quot;
                                    },
                                    sourceAddressPrefix: {
                                      type: 'string',
                                      description: &quot;The CIDR or source IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. If this is an ingress rule, specifies where network traffic originates from.&quot;
                                    },
                                    sourceAddressPrefixes: {
                                      type: 'array',
                                      items: { type: 'string' },
                                      description: 'The CIDR or source IP ranges.'
                                    },
                                    sourceApplicationSecurityGroups: {
                                      type: 'array',
                                      items: {
                                        properties: {
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Properties of the application security group.',
                                            properties: {
                                              resourceGuid: {
                                                readOnly: true,
                                                type: 'string',
                                                description: 'The resource GUID property of the application security group resource. It uniquely identifies a resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.'
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the application security group resource.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              }
                                            }
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              },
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
                                              location: {
                                                type: 'string',
                                                description: 'Resource location.'
                                              },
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
                                        description: 'An application security group in a resource group.'
                                      },
                                      description: 'The application security group specified as source.'
                                    },
                                    destinationAddressPrefix: {
                                      type: 'string',
                                      description: &quot;The destination address prefix. CIDR or destination IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used.&quot;
                                    },
                                    destinationAddressPrefixes: {
                                      type: 'array',
                                      items: { type: 'string' },
                                      description: 'The destination address prefixes. CIDR or destination IP ranges.'
                                    },
                                    destinationApplicationSecurityGroups: {
                                      type: 'array',
                                      items: {
                                        properties: {
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Properties of the application security group.',
                                            properties: {
                                              resourceGuid: {
                                                readOnly: true,
                                                type: 'string',
                                                description: 'The resource GUID property of the application security group resource. It uniquely identifies a resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.'
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the application security group resource.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              }
                                            }
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              },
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
                                              location: {
                                                type: 'string',
                                                description: 'Resource location.'
                                              },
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
                                        description: 'An application security group in a resource group.'
                                      },
                                      description: 'The application security group specified as destination.'
                                    },
                                    sourcePortRanges: {
                                      type: 'array',
                                      items: {
                                        type: 'string',
                                        description: 'The source port.'
                                      },
                                      description: 'The source port ranges.'
                                    },
                                    destinationPortRanges: {
                                      type: 'array',
                                      items: {
                                        type: 'string',
                                        description: 'The destination port.'
                                      },
                                      description: 'The destination port ranges.'
                                    },
                                    access: {
                                      description: 'The network traffic is allowed or denied.',
                                      type: 'string',
                                      enum: [ 'Allow', 'Deny' ],
                                      'x-ms-enum': {
                                        name: 'SecurityRuleAccess',
                                        modelAsString: true
                                      }
                                    },
                                    priority: {
                                      type: 'integer',
                                      format: 'int32',
                                      description: 'The priority of the rule. The value can be between 100 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.'
                                    },
                                    direction: {
                                      description: 'The direction of the rule. The direction specifies if rule will be evaluated on incoming or outgoing traffic.',
                                      type: 'string',
                                      enum: [ 'Inbound', 'Outbound' ],
                                      'x-ms-enum': {
                                        name: 'SecurityRuleDirection',
                                        modelAsString: true
                                      }
                                    },
                                    provisioningState: {
                                      readOnly: true,
                                      description: 'The provisioning state of the security rule resource.',
                                      type: 'string',
                                      enum: [
                                        'Succeeded',
                                        'Updating',
                                        'Deleting',
                                        'Failed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'ProvisioningState',
                                        modelAsString: true
                                      }
                                    }
                                  },
                                  required: [ 'protocol', 'access', 'direction' ]
                                },
                                name: {
                                  type: 'string',
                                  description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                },
                                etag: {
                                  readOnly: true,
                                  type: 'string',
                                  description: 'A unique read-only string that changes whenever the resource is updated.'
                                },
                                type: {
                                  type: 'string',
                                  description: 'The type of the resource.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    }
                                  },
                                  description: 'Reference to another subresource.',
                                  'x-ms-azure-resource': true
                                }
                              ],
                              description: 'Network security rule.'
                            },
                            description: 'The default security rules of network security group.'
                          },
                          networkInterfaces: {
                            readOnly: true,
                            type: 'array',
                            items: <ref *3> {
                              properties: {
                                extendedLocation: {
                                  description: 'The extended location of the network interface.',
                                  properties: {
                                    name: {
                                      type: 'string',
                                      description: 'The name of the extended location.'
                                    },
                                    type: {
                                      description: 'The type of the extended location.',
                                      type: 'string',
                                      enum: [ 'EdgeZone' ],
                                      'x-ms-enum': {
                                        name: 'ExtendedLocationTypes',
                                        modelAsString: true
                                      }
                                    }
                                  }
                                },
                                properties: {
                                  'x-ms-client-flatten': true,
                                  description: 'Properties of the network interface.',
                                  properties: {
                                    virtualMachine: {
                                      description: 'The reference to a virtual machine.',
                                      readOnly: true,
                                      properties: {
                                        id: {
                                          type: 'string',
                                          description: 'Resource ID.'
                                        }
                                      },
                                      'x-ms-azure-resource': true
                                    },
                                    networkSecurityGroup: {
                                      description: 'The reference to the NetworkSecurityGroup resource.',
                                      properties: [Circular *1],
                                      allOf: [
                                        {
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            },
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
                                            location: {
                                              type: 'string',
                                              description: 'Resource location.'
                                            },
                                            tags: {
                                              type: 'object',
                                              additionalProperties: { type: 'string' },
                                              description: 'Resource tags.'
                                            }
                                          },
                                          description: 'Common resource representation.',
                                          'x-ms-azure-resource': true
                                        }
                                      ]
                                    },
                                    privateEndpoint: {
                                      readOnly: true,
                                      description: 'A reference to the private endpoint to which the network interface is linked.',
                                      properties: {
                                        extendedLocation: {
                                          description: 'The extended location of the load balancer.',
                                          properties: {
                                            name: {
                                              type: 'string',
                                              description: 'The name of the extended location.'
                                            },
                                            type: {
                                              description: 'The type of the extended location.',
                                              type: 'string',
                                              enum: [ 'EdgeZone' ],
                                              'x-ms-enum': {
                                                name: 'ExtendedLocationTypes',
                                                modelAsString: true
                                              }
                                            }
                                          }
                                        },
                                        properties: {
                                          'x-ms-client-flatten': true,
                                          description: 'Properties of the private endpoint.',
                                          properties: {
                                            subnet: {
                                              description: 'The ID of the subnet from which the private IP will be allocated.',
                                              properties: [Circular *2],
                                              allOf: [
                                                {
                                                  properties: [Object],
                                                  description: 'Reference to another subresource.',
                                                  'x-ms-azure-resource': true
                                                }
                                              ]
                                            },
                                            networkInterfaces: {
                                              type: 'array',
                                              readOnly: true,
                                              items: [Circular *3],
                                              description: 'An array of references to the network interfaces created for this private endpoint.'
                                            },
                                            provisioningState: {
                                              readOnly: true,
                                              description: 'The provisioning state of the private endpoint resource.',
                                              type: 'string',
                                              enum: [
                                                'Succeeded',
                                                'Updating',
                                                'Deleting',
                                                'Failed'
                                              ],
                                              'x-ms-enum': {
                                                name: 'ProvisioningState',
                                                modelAsString: true
                                              }
                                            },
                                            privateLinkServiceConnections: {
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  properties: [Object],
                                                  name: [Object],
                                                  type: [Object],
                                                  etag: [Object]
                                                },
                                                allOf: [ [Object] ],
                                                description: 'PrivateLinkServiceConnection resource.'
                                              },
                                              description: 'A grouping of information about the connection to the remote resource.'
                                            },
                                            manualPrivateLinkServiceConnections: {
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  properties: [Object],
                                                  name: [Object],
                                                  type: [Object],
                                                  etag: [Object]
                                                },
                                                allOf: [ [Object] ],
                                                description: 'PrivateLinkServiceConnection resource.'
                                              },
                                              description: 'A grouping of information about the connection to the remote resource. Used when the network admin does not have access to approve connections to the remote resource.'
                                            },
                                            customDnsConfigs: {
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  fqdn: [Object],
                                                  ipAddresses: [Object]
                                                },
                                                description: 'Contains custom Dns resolution configuration from customer.'
                                              },
                                              description: 'An array of custom dns configurations.'
                                            },
                                            applicationSecurityGroups: {
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  properties: [Object],
                                                  etag: [Object]
                                                },
                                                allOf: [ [Object] ],
                                                description: 'An application security group in a resource group.'
                                              },
                                              description: 'Application security groups in which the private endpoint IP configuration is included.'
                                            },
                                            ipConfigurations: {
                                              type: 'array',
                                              items: {
                                                type: 'object',
                                                properties: {
                                                  properties: [Object],
                                                  name: [Object],
                                                  type: [Object],
                                                  etag: [Object]
                                                },
                                                description: 'An IP Configuration of the private endpoint.'
                                              },
                                              description: &quot;A list of IP configurations of the private endpoint. This will be used to map to the First Party Service's endpoints.&quot;
                                            },
                                            customNetworkInterfaceName: {
                                              type: 'string',
                                              description: 'The custom name of the network interface attached to the private endpoint.'
                                            }
                                          }
                                        },
                                        etag: {
                                          readOnly: true,
                                          type: 'string',
                                          description: 'A unique read-only string that changes whenever the resource is updated.'
                                        }
                                      },
                                      allOf: [
                                        {
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            },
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
                                            location: {
                                              type: 'string',
                                              description: 'Resource location.'
                                            },
                                            tags: {
                                              type: 'object',
                                              additionalProperties: { type: 'string' },
                                              description: 'Resource tags.'
                                            }
                                          },
                                          description: 'Common resource representation.',
                                          'x-ms-azure-resource': true
                                        }
                                      ]
                                    },
                                    ipConfigurations: {
                                      type: 'array',
                                      items: {
                                        properties: {
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Network interface IP configuration properties.',
                                            properties: {
                                              gatewayLoadBalancer: {
                                                description: 'The reference to gateway load balancer frontend IP.',
                                                properties: { id: [Object] },
                                                'x-ms-azure-resource': true
                                              },
                                              virtualNetworkTaps: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'Virtual Network Tap resource.'
                                                },
                                                description: 'The reference to Virtual Network Taps.'
                                              },
                                              applicationGatewayBackendAddressPools: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'Backend Address Pool of an application gateway.'
                                                },
                                                description: 'The reference to ApplicationGatewayBackendAddressPool resource.'
                                              },
                                              loadBalancerBackendAddressPools: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'Pool of backend IP addresses.'
                                                },
                                                description: 'The reference to LoadBalancerBackendAddressPool resource.'
                                              },
                                              loadBalancerInboundNatRules: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'Inbound NAT rule of the load balancer.'
                                                },
                                                description: 'A list of references of LoadBalancerInboundNatRules.'
                                              },
                                              privateIPAddress: {
                                                type: 'string',
                                                description: 'Private IP address of the IP configuration.'
                                              },
                                              privateIPAllocationMethod: {
                                                description: 'The private IP address allocation method.',
                                                type: 'string',
                                                enum: [ 'Static', 'Dynamic' ],
                                                'x-ms-enum': {
                                                  name: 'IPAllocationMethod',
                                                  modelAsString: true
                                                }
                                              },
                                              privateIPAddressVersion: {
                                                description: 'Whether the specific IP configuration is IPv4 or IPv6. Default is IPv4.',
                                                type: 'string',
                                                enum: [ 'IPv4', 'IPv6' ],
                                                'x-ms-enum': {
                                                  name: 'IPVersion',
                                                  modelAsString: true
                                                }
                                              },
                                              subnet: {
                                                description: 'Subnet bound to the IP configuration.',
                                                properties: [Circular *2],
                                                allOf: [ [Object] ]
                                              },
                                              primary: {
                                                type: 'boolean',
                                                description: 'Whether this is a primary customer address on the network interface.'
                                              },
                                              publicIPAddress: {
                                                description: 'Public IP address bound to the IP configuration.',
                                                properties: {
                                                  extendedLocation: [Object],
                                                  sku: [Object],
                                                  properties: [Object],
                                                  etag: [Object],
                                                  zones: [Object]
                                                },
                                                allOf: [ [Object] ]
                                              },
                                              applicationSecurityGroups: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'An application security group in a resource group.'
                                                },
                                                description: 'Application security groups in which the IP configuration is included.'
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the network interface IP configuration.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              },
                                              privateLinkConnectionProperties: {
                                                description: 'PrivateLinkConnection properties for the network interface.',
                                                readOnly: true,
                                                properties: {
                                                  groupId: [Object],
                                                  requiredMemberName: [Object],
                                                  fqdns: [Object]
                                                }
                                              }
                                            }
                                          },
                                          name: {
                                            type: 'string',
                                            description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          },
                                          type: {
                                            type: 'string',
                                            description: 'Resource type.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              }
                                            },
                                            description: 'Reference to another subresource.',
                                            'x-ms-azure-resource': true
                                          }
                                        ],
                                        description: 'IPConfiguration in a network interface.'
                                      },
                                      description: 'A list of IPConfigurations of the network interface.'
                                    },
                                    tapConfigurations: {
                                      readOnly: true,
                                      type: 'array',
                                      items: {
                                        properties: {
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Properties of the Virtual Network Tap configuration.',
                                            properties: {
                                              virtualNetworkTap: {
                                                description: 'The reference to the Virtual Network Tap resource.',
                                                properties: {
                                                  properties: [Object],
                                                  etag: [Object]
                                                },
                                                allOf: [ [Object] ]
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the network interface tap configuration resource.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              }
                                            }
                                          },
                                          name: {
                                            type: 'string',
                                            description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          },
                                          type: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'Sub Resource type.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              }
                                            },
                                            description: 'Reference to another subresource.',
                                            'x-ms-azure-resource': true
                                          }
                                        ],
                                        description: 'Tap configuration in a Network Interface.'
                                      },
                                      description: 'A list of TapConfigurations of the network interface.'
                                    },
                                    dnsSettings: {
                                      description: 'The DNS settings in network interface.',
                                      properties: {
                                        dnsServers: {
                                          type: 'array',
                                          items: { type: 'string' },
                                          description: &quot;List of DNS servers IP addresses. Use 'AzureProvidedDNS' to switch to azure provided DNS resolution. 'AzureProvidedDNS' value cannot be combined with other IPs, it must be the only value in dnsServers collection.&quot;
                                        },
                                        appliedDnsServers: {
                                          readOnly: true,
                                          type: 'array',
                                          items: { type: 'string' },
                                          description: 'If the VM that uses this NIC is part of an Availability Set, then this list will have the union of all DNS servers from all NICs that are part of the Availability Set. This property is what is configured on each of those VMs.'
                                        },
                                        internalDnsNameLabel: {
                                          type: 'string',
                                          description: 'Relative DNS name for this NIC used for internal communications between VMs in the same virtual network.'
                                        },
                                        internalFqdn: {
                                          readOnly: true,
                                          type: 'string',
                                          description: 'Fully qualified DNS name supporting internal communications between VMs in the same virtual network.'
                                        },
                                        internalDomainNameSuffix: {
                                          readOnly: true,
                                          type: 'string',
                                          description: 'Even if internalDnsNameLabel is not specified, a DNS entry is created for the primary NIC of the VM. This DNS name can be constructed by concatenating the VM name with the value of internalDomainNameSuffix.'
                                        }
                                      }
                                    },
                                    macAddress: {
                                      readOnly: true,
                                      type: 'string',
                                      description: 'The MAC address of the network interface.'
                                    },
                                    primary: {
                                      readOnly: true,
                                      type: 'boolean',
                                      description: 'Whether this is a primary network interface on a virtual machine.'
                                    },
                                    vnetEncryptionSupported: {
                                      readOnly: true,
                                      type: 'boolean',
                                      description: 'Whether the virtual machine this nic is attached to supports encryption.'
                                    },
                                    enableAcceleratedNetworking: {
                                      type: 'boolean',
                                      description: 'If the network interface is configured for accelerated networking. Not applicable to VM sizes which require accelerated networking.'
                                    },
                                    enableIPForwarding: {
                                      type: 'boolean',
                                      description: 'Indicates whether IP forwarding is enabled on this network interface.'
                                    },
                                    hostedWorkloads: {
                                      type: 'array',
                                      items: { type: 'string' },
                                      readOnly: true,
                                      description: 'A list of references to linked BareMetal resources.'
                                    },
                                    dscpConfiguration: {
                                      description: 'A reference to the dscp configuration to which the network interface is linked.',
                                      readOnly: true,
                                      properties: {
                                        id: {
                                          type: 'string',
                                          description: 'Resource ID.'
                                        }
                                      },
                                      'x-ms-azure-resource': true
                                    },
                                    resourceGuid: {
                                      readOnly: true,
                                      type: 'string',
                                      description: 'The resource GUID property of the network interface resource.'
                                    },
                                    provisioningState: {
                                      readOnly: true,
                                      description: 'The provisioning state of the network interface resource.',
                                      type: 'string',
                                      enum: [
                                        'Succeeded',
                                        'Updating',
                                        'Deleting',
                                        'Failed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'ProvisioningState',
                                        modelAsString: true
                                      }
                                    },
                                    workloadType: {
                                      type: 'string',
                                      description: 'WorkloadType of the NetworkInterface for BareMetal resources'
                                    },
                                    nicType: {
                                      type: 'string',
                                      description: 'Type of Network Interface resource.',
                                      enum: [ 'Standard', 'Elastic' ],
                                      'x-ms-enum': {
                                        name: 'NetworkInterfaceNicType',
                                        modelAsString: true
                                      }
                                    },
                                    privateLinkService: {
                                      description: 'Privatelinkservice of the network interface resource.',
                                      properties: {
                                        extendedLocation: {
                                          description: 'The extended location of the load balancer.',
                                          properties: {
                                            name: {
                                              type: 'string',
                                              description: 'The name of the extended location.'
                                            },
                                            type: {
                                              description: 'The type of the extended location.',
                                              type: 'string',
                                              enum: [ 'EdgeZone' ],
                                              'x-ms-enum': {
                                                name: 'ExtendedLocationTypes',
                                                modelAsString: true
                                              }
                                            }
                                          }
                                        },
                                        properties: {
                                          'x-ms-client-flatten': true,
                                          description: 'Properties of the private link service.',
                                          properties: {
                                            loadBalancerFrontendIpConfigurations: {
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  properties: [Object],
                                                  name: [Object],
                                                  etag: [Object],
                                                  type: [Object],
                                                  zones: [Object]
                                                },
                                                allOf: [ [Object] ],
                                                description: 'Frontend IP address of the load balancer.'
                                              },
                                              description: 'An array of references to the load balancer IP configurations.'
                                            },
                                            ipConfigurations: {
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  properties: [Object],
                                                  name: [Object],
                                                  etag: [Object],
                                                  type: [Object]
                                                },
                                                allOf: [ [Object] ],
                                                description: 'The private link service ip configuration.'
                                              },
                                              description: 'An array of private link service IP configurations.'
                                            },
                                            networkInterfaces: {
                                              type: 'array',
                                              readOnly: true,
                                              items: [Circular *3],
                                              description: 'An array of references to the network interfaces created for this private link service.'
                                            },
                                            provisioningState: {
                                              readOnly: true,
                                              description: 'The provisioning state of the private link service resource.',
                                              type: 'string',
                                              enum: [
                                                'Succeeded',
                                                'Updating',
                                                'Deleting',
                                                'Failed'
                                              ],
                                              'x-ms-enum': {
                                                name: 'ProvisioningState',
                                                modelAsString: true
                                              }
                                            },
                                            privateEndpointConnections: {
                                              readOnly: true,
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  properties: [Object],
                                                  name: [Object],
                                                  type: [Object],
                                                  etag: [Object]
                                                },
                                                allOf: [ [Object] ],
                                                description: 'PrivateEndpointConnection resource.'
                                              },
                                              description: 'An array of list about connections to the private endpoint.'
                                            },
                                            visibility: {
                                              allOf: [
                                                {
                                                  properties: [Object],
                                                  description: 'The base resource set for visibility and auto-approval.'
                                                }
                                              ],
                                              description: 'The visibility list of the private link service.'
                                            },
                                            autoApproval: {
                                              allOf: [
                                                {
                                                  properties: [Object],
                                                  description: 'The base resource set for visibility and auto-approval.'
                                                }
                                              ],
                                              description: 'The auto-approval list of the private link service.'
                                            },
                                            fqdns: {
                                              type: 'array',
                                              items: { type: 'string' },
                                              description: 'The list of Fqdn.'
                                            },
                                            alias: {
                                              readOnly: true,
                                              type: 'string',
                                              description: 'The alias of the private link service.'
                                            },
                                            enableProxyProtocol: {
                                              type: 'boolean',
                                              description: 'Whether the private link service is enabled for proxy protocol or not.'
                                            }
                                          }
                                        },
                                        etag: {
                                          readOnly: true,
                                          type: 'string',
                                          description: 'A unique read-only string that changes whenever the resource is updated.'
                                        }
                                      },
                                      allOf: [
                                        {
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            },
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
                                            location: {
                                              type: 'string',
                                              description: 'Resource location.'
                                            },
                                            tags: {
                                              type: 'object',
                                              additionalProperties: { type: 'string' },
                                              description: 'Resource tags.'
                                            }
                                          },
                                          description: 'Common resource representation.',
                                          'x-ms-azure-resource': true
                                        }
                                      ]
                                    },
                                    migrationPhase: {
                                      type: 'string',
                                      description: 'Migration phase of Network Interface resource.',
                                      enum: [
                                        'None',
                                        'Prepare',
                                        'Commit',
                                        'Abort',
                                        'Committed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'NetworkInterfaceMigrationPhase',
                                        modelAsString: true
                                      }
                                    },
                                    auxiliaryMode: {
                                      type: 'string',
                                      description: 'Auxiliary mode of Network Interface resource.',
                                      enum: [
                                        'None',
                                        'MaxConnections',
                                        'Floating'
                                      ],
                                      'x-ms-enum': {
                                        name: 'NetworkInterfaceAuxiliaryMode',
                                        modelAsString: true
                                      }
                                    }
                                  }
                                },
                                etag: {
                                  readOnly: true,
                                  type: 'string',
                                  description: 'A unique read-only string that changes whenever the resource is updated.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    },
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
                                    location: {
                                      type: 'string',
                                      description: 'Resource location.'
                                    },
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
                              description: 'A network interface in a resource group.'
                            },
                            description: 'A collection of references to network interfaces.'
                          },
                          subnets: {
                            readOnly: true,
                            type: 'array',
                            items: [Circular *4],
                            description: 'A collection of references to subnets.'
                          },
                          flowLogs: {
                            readOnly: true,
                            type: 'array',
                            items: {
                              properties: {
                                properties: {
                                  'x-ms-client-flatten': true,
                                  description: 'Properties of the flow log.',
                                  required: [ 'targetResourceId', 'storageId' ],
                                  properties: {
                                    targetResourceId: {
                                      description: 'ID of network security group to which flow log will be applied.',
                                      type: 'string'
                                    },
                                    targetResourceGuid: {
                                      readOnly: true,
                                      description: 'Guid of network security group to which flow log will be applied.',
                                      type: 'string'
                                    },
                                    storageId: {
                                      description: 'ID of the storage account which is used to store the flow log.',
                                      type: 'string'
                                    },
                                    enabled: {
                                      description: 'Flag to enable/disable flow logging.',
                                      type: 'boolean'
                                    },
                                    retentionPolicy: {
                                      description: 'Parameters that define the retention policy for flow log.',
                                      properties: {
                                        days: {
                                          description: 'Number of days to retain flow log records.',
                                          type: 'integer',
                                          format: 'int32',
                                          default: 0
                                        },
                                        enabled: {
                                          description: 'Flag to enable/disable retention.',
                                          type: 'boolean',
                                          default: false
                                        }
                                      }
                                    },
                                    format: {
                                      description: 'Parameters that define the flow log format.',
                                      properties: {
                                        type: {
                                          type: 'string',
                                          description: 'The file type of flow log.',
                                          enum: [ 'JSON' ],
                                          'x-ms-enum': {
                                            name: 'FlowLogFormatType',
                                            modelAsString: true
                                          }
                                        },
                                        version: {
                                          description: 'The version (revision) of the flow log.',
                                          type: 'integer',
                                          format: 'int32',
                                          default: 0
                                        }
                                      }
                                    },
                                    flowAnalyticsConfiguration: {
                                      description: 'Parameters that define the configuration of traffic analytics.',
                                      properties: {
                                        networkWatcherFlowAnalyticsConfiguration: {
                                          description: 'Parameters that define the configuration of traffic analytics.',
                                          properties: {
                                            enabled: {
                                              description: 'Flag to enable/disable traffic analytics.',
                                              type: 'boolean'
                                            },
                                            workspaceId: {
                                              description: 'The resource guid of the attached workspace.',
                                              type: 'string'
                                            },
                                            workspaceRegion: {
                                              description: 'The location of the attached workspace.',
                                              type: 'string'
                                            },
                                            workspaceResourceId: {
                                              description: 'Resource Id of the attached workspace.',
                                              type: 'string'
                                            },
                                            trafficAnalyticsInterval: {
                                              description: 'The interval in minutes which would decide how frequently TA service should do flow analytics.',
                                              type: 'integer',
                                              format: 'int32'
                                            }
                                          }
                                        }
                                      }
                                    },
                                    provisioningState: {
                                      readOnly: true,
                                      description: 'The provisioning state of the flow log.',
                                      type: 'string',
                                      enum: [
                                        'Succeeded',
                                        'Updating',
                                        'Deleting',
                                        'Failed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'ProvisioningState',
                                        modelAsString: true
                                      }
                                    }
                                  }
                                },
                                etag: {
                                  readOnly: true,
                                  type: 'string',
                                  description: 'A unique read-only string that changes whenever the resource is updated.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    },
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
                                    location: {
                                      type: 'string',
                                      description: 'Resource location.'
                                    },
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
                              description: 'A flow log resource.'
                            },
                            description: 'A collection of references to flow log resources.'
                          },
                          resourceGuid: {
                            readOnly: true,
                            type: 'string',
                            description: 'The resource GUID property of the network security group resource.'
                          },
                          provisioningState: {
                            readOnly: true,
                            description: 'The provisioning state of the network security group resource.',
                            type: 'string',
                            enum: [
                              'Succeeded',
                              'Updating',
                              'Deleting',
                              'Failed'
                            ],
                            'x-ms-enum': {
                              name: 'ProvisioningState',
                              modelAsString: true
                            }
                          }
                        }
                      },
                      etag: {
                        readOnly: true,
                        type: 'string',
                        description: 'A unique read-only string that changes whenever the resource is updated.'
                      }
                    },
                    allOf: [
                      {
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource ID.'
                          },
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
                          location: {
                            type: 'string',
                            description: 'Resource location.'
                          },
                          tags: {
                            type: 'object',
                            additionalProperties: { type: 'string' },
                            description: 'Resource tags.'
                          }
                        },
                        description: 'Common resource representation.',
                        'x-ms-azure-resource': true
                      }
                    ]
                  },
                  routeTable: {
                    description: 'The reference to the RouteTable resource.',
                    properties: {
                      properties: {
                        'x-ms-client-flatten': true,
                        description: 'Properties of the route table.',
                        properties: {
                          routes: {
                            type: 'array',
                            items: {
                              properties: {
                                properties: {
                                  'x-ms-client-flatten': true,
                                  description: 'Properties of the route.',
                                  properties: {
                                    addressPrefix: {
                                      type: 'string',
                                      description: 'The destination CIDR to which the route applies.'
                                    },
                                    nextHopType: {
                                      description: 'The type of Azure hop the packet should be sent to.',
                                      type: 'string',
                                      enum: [
                                        'VirtualNetworkGateway',
                                        'VnetLocal',
                                        'Internet',
                                        'VirtualAppliance',
                                        'None'
                                      ],
                                      'x-ms-enum': {
                                        name: 'RouteNextHopType',
                                        modelAsString: true
                                      }
                                    },
                                    nextHopIpAddress: {
                                      type: 'string',
                                      description: 'The IP address packets should be forwarded to. Next hop values are only allowed in routes where the next hop type is VirtualAppliance.'
                                    },
                                    provisioningState: {
                                      readOnly: true,
                                      description: 'The provisioning state of the route resource.',
                                      type: 'string',
                                      enum: [
                                        'Succeeded',
                                        'Updating',
                                        'Deleting',
                                        'Failed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'ProvisioningState',
                                        modelAsString: true
                                      }
                                    },
                                    hasBgpOverride: {
                                      type: 'boolean',
                                      description: 'A value indicating whether this route overrides overlapping BGP routes regardless of LPM.'
                                    }
                                  },
                                  required: [ 'nextHopType' ]
                                },
                                name: {
                                  type: 'string',
                                  description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                },
                                etag: {
                                  readOnly: true,
                                  type: 'string',
                                  description: 'A unique read-only string that changes whenever the resource is updated.'
                                },
                                type: {
                                  type: 'string',
                                  description: 'The type of the resource.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    }
                                  },
                                  description: 'Reference to another subresource.',
                                  'x-ms-azure-resource': true
                                }
                              ],
                              description: 'Route resource.'
                            },
                            description: 'Collection of routes contained within a route table.'
                          },
                          subnets: {
                            readOnly: true,
                            type: 'array',
                            items: [Circular *4],
                            description: 'A collection of references to subnets.'
                          },
                          disableBgpRoutePropagation: {
                            type: 'boolean',
                            description: 'Whether to disable the routes learned by BGP on that route table. True means disable.'
                          },
                          provisioningState: {
                            readOnly: true,
                            description: 'The provisioning state of the route table resource.',
                            type: 'string',
                            enum: [
                              'Succeeded',
                              'Updating',
                              'Deleting',
                              'Failed'
                            ],
                            'x-ms-enum': {
                              name: 'ProvisioningState',
                              modelAsString: true
                            }
                          },
                          resourceGuid: {
                            type: 'string',
                            readOnly: true,
                            description: 'The resource GUID property of the route table.'
                          }
                        }
                      },
                      etag: {
                        readOnly: true,
                        type: 'string',
                        description: 'A unique read-only string that changes whenever the resource is updated.'
                      }
                    },
                    allOf: [
                      {
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource ID.'
                          },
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
                          location: {
                            type: 'string',
                            description: 'Resource location.'
                          },
                          tags: {
                            type: 'object',
                            additionalProperties: { type: 'string' },
                            description: 'Resource tags.'
                          }
                        },
                        description: 'Common resource representation.',
                        'x-ms-azure-resource': true
                      }
                    ]
                  },
                  natGateway: {
                    description: 'Nat gateway associated with this subnet.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  serviceEndpoints: {
                    type: 'array',
                    items: {
                      properties: {
                        service: {
                          type: 'string',
                          description: 'The type of the endpoint service.'
                        },
                        locations: {
                          type: 'array',
                          items: { type: 'string' },
                          description: 'A list of locations.'
                        },
                        provisioningState: {
                          readOnly: true,
                          description: 'The provisioning state of the service endpoint resource.',
                          type: 'string',
                          enum: [
                            'Succeeded',
                            'Updating',
                            'Deleting',
                            'Failed'
                          ],
                          'x-ms-enum': {
                            name: 'ProvisioningState',
                            modelAsString: true
                          }
                        }
                      },
                      description: 'The service endpoint properties.'
                    },
                    description: 'An array of service endpoints.'
                  },
                  serviceEndpointPolicies: {
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the service end point policy.',
                          properties: {
                            serviceEndpointPolicyDefinitions: {
                              type: 'array',
                              items: {
                                properties: {
                                  properties: {
                                    'x-ms-client-flatten': true,
                                    description: 'Properties of the service endpoint policy definition.',
                                    properties: {
                                      description: {
                                        type: 'string',
                                        description: 'A description for this rule. Restricted to 140 chars.'
                                      },
                                      service: {
                                        type: 'string',
                                        description: 'Service endpoint name.'
                                      },
                                      serviceResources: {
                                        type: 'array',
                                        items: { type: 'string' },
                                        description: 'A list of service resources.'
                                      },
                                      provisioningState: {
                                        readOnly: true,
                                        description: 'The provisioning state of the service endpoint policy definition resource.',
                                        type: 'string',
                                        enum: [
                                          'Succeeded',
                                          'Updating',
                                          'Deleting',
                                          'Failed'
                                        ],
                                        'x-ms-enum': {
                                          name: 'ProvisioningState',
                                          modelAsString: true
                                        }
                                      }
                                    }
                                  },
                                  name: {
                                    type: 'string',
                                    description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                  },
                                  etag: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'A unique read-only string that changes whenever the resource is updated.'
                                  },
                                  type: {
                                    type: 'string',
                                    description: 'The type of the resource.'
                                  }
                                },
                                allOf: [
                                  {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource ID.'
                                      }
                                    },
                                    description: 'Reference to another subresource.',
                                    'x-ms-azure-resource': true
                                  }
                                ],
                                description: 'Service Endpoint policy definitions.'
                              },
                              description: 'A collection of service endpoint policy definitions of the service endpoint policy.'
                            },
                            subnets: {
                              readOnly: true,
                              type: 'array',
                              items: [Circular *4],
                              description: 'A collection of references to subnets.'
                            },
                            resourceGuid: {
                              type: 'string',
                              readOnly: true,
                              description: 'The resource GUID property of the service endpoint policy resource.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the service endpoint policy resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            },
                            serviceAlias: {
                              type: 'string',
                              description: 'The alias indicating if the policy belongs to a service'
                            },
                            contextualServiceEndpointPolicies: {
                              type: 'array',
                              items: { type: 'string' },
                              description: 'A collection of contextual service endpoint policy.'
                            }
                          }
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        },
                        kind: {
                          readOnly: true,
                          type: 'string',
                          description: 'Kind of service endpoint policy. This is metadata used for the Azure portal experience.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            },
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
                            location: {
                              type: 'string',
                              description: 'Resource location.'
                            },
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
                      description: 'Service End point policy resource.'
                    },
                    description: 'An array of service endpoint policies.'
                  },
                  privateEndpoints: {
                    readOnly: true,
                    type: 'array',
                    items: {
                      properties: <ref *5> {
                        extendedLocation: {
                          description: 'The extended location of the load balancer.',
                          properties: {
                            name: {
                              type: 'string',
                              description: 'The name of the extended location.'
                            },
                            type: {
                              description: 'The type of the extended location.',
                              type: 'string',
                              enum: [ 'EdgeZone' ],
                              'x-ms-enum': {
                                name: 'ExtendedLocationTypes',
                                modelAsString: true
                              }
                            }
                          }
                        },
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the private endpoint.',
                          properties: {
                            subnet: {
                              description: 'The ID of the subnet from which the private IP will be allocated.',
                              properties: [Circular *2],
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    }
                                  },
                                  description: 'Reference to another subresource.',
                                  'x-ms-azure-resource': true
                                }
                              ]
                            },
                            networkInterfaces: {
                              type: 'array',
                              readOnly: true,
                              items: <ref *3> {
                                properties: {
                                  extendedLocation: {
                                    description: 'The extended location of the network interface.',
                                    properties: {
                                      name: {
                                        type: 'string',
                                        description: 'The name of the extended location.'
                                      },
                                      type: {
                                        description: 'The type of the extended location.',
                                        type: 'string',
                                        enum: [ 'EdgeZone' ],
                                        'x-ms-enum': {
                                          name: 'ExtendedLocationTypes',
                                          modelAsString: true
                                        }
                                      }
                                    }
                                  },
                                  properties: {
                                    'x-ms-client-flatten': true,
                                    description: 'Properties of the network interface.',
                                    properties: {
                                      virtualMachine: {
                                        description: 'The reference to a virtual machine.',
                                        readOnly: true,
                                        properties: {
                                          id: {
                                            type: 'string',
                                            description: 'Resource ID.'
                                          }
                                        },
                                        'x-ms-azure-resource': true
                                      },
                                      networkSecurityGroup: {
                                        description: 'The reference to the NetworkSecurityGroup resource.',
                                        properties: <ref *1> {
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Properties of the network security group.',
                                            properties: {
                                              flushConnection: {
                                                type: 'boolean',
                                                description: 'When enabled, flows created from Network Security Group connections will be re-evaluated when rules are updates. Initial enablement will trigger re-evaluation.'
                                              },
                                              securityRules: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'Network security rule.'
                                                },
                                                description: 'A collection of security rules of the network security group.'
                                              },
                                              defaultSecurityRules: {
                                                readOnly: true,
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'Network security rule.'
                                                },
                                                description: 'The default security rules of network security group.'
                                              },
                                              networkInterfaces: {
                                                readOnly: true,
                                                type: 'array',
                                                items: [Circular *3],
                                                description: 'A collection of references to network interfaces.'
                                              },
                                              subnets: {
                                                readOnly: true,
                                                type: 'array',
                                                items: [Circular *4],
                                                description: 'A collection of references to subnets.'
                                              },
                                              flowLogs: {
                                                readOnly: true,
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'A flow log resource.'
                                                },
                                                description: 'A collection of references to flow log resources.'
                                              },
                                              resourceGuid: {
                                                readOnly: true,
                                                type: 'string',
                                                description: 'The resource GUID property of the network security group resource.'
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the network security group resource.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              }
                                            }
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              },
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
                                              location: {
                                                type: 'string',
                                                description: 'Resource location.'
                                              },
                                              tags: {
                                                type: 'object',
                                                additionalProperties: { type: 'string' },
                                                description: 'Resource tags.'
                                              }
                                            },
                                            description: 'Common resource representation.',
                                            'x-ms-azure-resource': true
                                          }
                                        ]
                                      },
                                      privateEndpoint: {
                                        readOnly: true,
                                        description: 'A reference to the private endpoint to which the network interface is linked.',
                                        properties: [Circular *5],
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              },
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
                                              location: {
                                                type: 'string',
                                                description: 'Resource location.'
                                              },
                                              tags: {
                                                type: 'object',
                                                additionalProperties: { type: 'string' },
                                                description: 'Resource tags.'
                                              }
                                            },
                                            description: 'Common resource representation.',
                                            'x-ms-azure-resource': true
                                          }
                                        ]
                                      },
                                      ipConfigurations: {
                                        type: 'array',
                                        items: {
                                          properties: {
                                            properties: {
                                              'x-ms-client-flatten': true,
                                              description: 'Network interface IP configuration properties.',
                                              properties: {
                                                gatewayLoadBalancer: {
                                                  description: 'The reference to gateway load balancer frontend IP.',
                                                  properties: [Object],
                                                  'x-ms-azure-resource': true
                                                },
                                                virtualNetworkTaps: {
                                                  type: 'array',
                                                  items: [Object],
                                                  description: 'The reference to Virtual Network Taps.'
                                                },
                                                applicationGatewayBackendAddressPools: {
                                                  type: 'array',
                                                  items: [Object],
                                                  description: 'The reference to ApplicationGatewayBackendAddressPool resource.'
                                                },
                                                loadBalancerBackendAddressPools: {
                                                  type: 'array',
                                                  items: [Object],
                                                  description: 'The reference to LoadBalancerBackendAddressPool resource.'
                                                },
                                                loadBalancerInboundNatRules: {
                                                  type: 'array',
                                                  items: [Object],
                                                  description: 'A list of references of LoadBalancerInboundNatRules.'
                                                },
                                                privateIPAddress: {
                                                  type: 'string',
                                                  description: 'Private IP address of the IP configuration.'
                                                },
                                                privateIPAllocationMethod: {
                                                  description: 'The private IP address allocation method.',
                                                  type: 'string',
                                                  enum: [Array],
                                                  'x-ms-enum': [Object]
                                                },
                                                privateIPAddressVersion: {
                                                  description: 'Whether the specific IP configuration is IPv4 or IPv6. Default is IPv4.',
                                                  type: 'string',
                                                  enum: [Array],
                                                  'x-ms-enum': [Object]
                                                },
                                                subnet: {
                                                  description: 'Subnet bound to the IP configuration.',
                                                  properties: [Circular *2],
                                                  allOf: [Array]
                                                },
                                                primary: {
                                                  type: 'boolean',
                                                  description: 'Whether this is a primary customer address on the network interface.'
                                                },
                                                publicIPAddress: {
                                                  description: 'Public IP address bound to the IP configuration.',
                                                  properties: [Object],
                                                  allOf: [Array]
                                                },
                                                applicationSecurityGroups: {
                                                  type: 'array',
                                                  items: [Object],
                                                  description: 'Application security groups in which the IP configuration is included.'
                                                },
                                                provisioningState: {
                                                  readOnly: true,
                                                  description: 'The provisioning state of the network interface IP configuration.',
                                                  type: 'string',
                                                  enum: [Array],
                                                  'x-ms-enum': [Object]
                                                },
                                                privateLinkConnectionProperties: {
                                                  description: 'PrivateLinkConnection properties for the network interface.',
                                                  readOnly: true,
                                                  properties: [Object]
                                                }
                                              }
                                            },
                                            name: {
                                              type: 'string',
                                              description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                            },
                                            etag: {
                                              readOnly: true,
                                              type: 'string',
                                              description: 'A unique read-only string that changes whenever the resource is updated.'
                                            },
                                            type: {
                                              type: 'string',
                                              description: 'Resource type.'
                                            }
                                          },
                                          allOf: [
                                            {
                                              properties: {
                                                id: {
                                                  type: 'string',
                                                  description: 'Resource ID.'
                                                }
                                              },
                                              description: 'Reference to another subresource.',
                                              'x-ms-azure-resource': true
                                            }
                                          ],
                                          description: 'IPConfiguration in a network interface.'
                                        },
                                        description: 'A list of IPConfigurations of the network interface.'
                                      },
                                      tapConfigurations: {
                                        readOnly: true,
                                        type: 'array',
                                        items: {
                                          properties: {
                                            properties: {
                                              'x-ms-client-flatten': true,
                                              description: 'Properties of the Virtual Network Tap configuration.',
                                              properties: {
                                                virtualNetworkTap: {
                                                  description: 'The reference to the Virtual Network Tap resource.',
                                                  properties: [Object],
                                                  allOf: [Array]
                                                },
                                                provisioningState: {
                                                  readOnly: true,
                                                  description: 'The provisioning state of the network interface tap configuration resource.',
                                                  type: 'string',
                                                  enum: [Array],
                                                  'x-ms-enum': [Object]
                                                }
                                              }
                                            },
                                            name: {
                                              type: 'string',
                                              description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                            },
                                            etag: {
                                              readOnly: true,
                                              type: 'string',
                                              description: 'A unique read-only string that changes whenever the resource is updated.'
                                            },
                                            type: {
                                              readOnly: true,
                                              type: 'string',
                                              description: 'Sub Resource type.'
                                            }
                                          },
                                          allOf: [
                                            {
                                              properties: {
                                                id: {
                                                  type: 'string',
                                                  description: 'Resource ID.'
                                                }
                                              },
                                              description: 'Reference to another subresource.',
                                              'x-ms-azure-resource': true
                                            }
                                          ],
                                          description: 'Tap configuration in a Network Interface.'
                                        },
                                        description: 'A list of TapConfigurations of the network interface.'
                                      },
                                      dnsSettings: {
                                        description: 'The DNS settings in network interface.',
                                        properties: {
                                          dnsServers: {
                                            type: 'array',
                                            items: { type: 'string' },
                                            description: &quot;List of DNS servers IP addresses. Use 'AzureProvidedDNS' to switch to azure provided DNS resolution. 'AzureProvidedDNS' value cannot be combined with other IPs, it must be the only value in dnsServers collection.&quot;
                                          },
                                          appliedDnsServers: {
                                            readOnly: true,
                                            type: 'array',
                                            items: { type: 'string' },
                                            description: 'If the VM that uses this NIC is part of an Availability Set, then this list will have the union of all DNS servers from all NICs that are part of the Availability Set. This property is what is configured on each of those VMs.'
                                          },
                                          internalDnsNameLabel: {
                                            type: 'string',
                                            description: 'Relative DNS name for this NIC used for internal communications between VMs in the same virtual network.'
                                          },
                                          internalFqdn: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'Fully qualified DNS name supporting internal communications between VMs in the same virtual network.'
                                          },
                                          internalDomainNameSuffix: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'Even if internalDnsNameLabel is not specified, a DNS entry is created for the primary NIC of the VM. This DNS name can be constructed by concatenating the VM name with the value of internalDomainNameSuffix.'
                                          }
                                        }
                                      },
                                      macAddress: {
                                        readOnly: true,
                                        type: 'string',
                                        description: 'The MAC address of the network interface.'
                                      },
                                      primary: {
                                        readOnly: true,
                                        type: 'boolean',
                                        description: 'Whether this is a primary network interface on a virtual machine.'
                                      },
                                      vnetEncryptionSupported: {
                                        readOnly: true,
                                        type: 'boolean',
                                        description: 'Whether the virtual machine this nic is attached to supports encryption.'
                                      },
                                      enableAcceleratedNetworking: {
                                        type: 'boolean',
                                        description: 'If the network interface is configured for accelerated networking. Not applicable to VM sizes which require accelerated networking.'
                                      },
                                      enableIPForwarding: {
                                        type: 'boolean',
                                        description: 'Indicates whether IP forwarding is enabled on this network interface.'
                                      },
                                      hostedWorkloads: {
                                        type: 'array',
                                        items: { type: 'string' },
                                        readOnly: true,
                                        description: 'A list of references to linked BareMetal resources.'
                                      },
                                      dscpConfiguration: {
                                        description: 'A reference to the dscp configuration to which the network interface is linked.',
                                        readOnly: true,
                                        properties: {
                                          id: {
                                            type: 'string',
                                            description: 'Resource ID.'
                                          }
                                        },
                                        'x-ms-azure-resource': true
                                      },
                                      resourceGuid: {
                                        readOnly: true,
                                        type: 'string',
                                        description: 'The resource GUID property of the network interface resource.'
                                      },
                                      provisioningState: {
                                        readOnly: true,
                                        description: 'The provisioning state of the network interface resource.',
                                        type: 'string',
                                        enum: [
                                          'Succeeded',
                                          'Updating',
                                          'Deleting',
                                          'Failed'
                                        ],
                                        'x-ms-enum': {
                                          name: 'ProvisioningState',
                                          modelAsString: true
                                        }
                                      },
                                      workloadType: {
                                        type: 'string',
                                        description: 'WorkloadType of the NetworkInterface for BareMetal resources'
                                      },
                                      nicType: {
                                        type: 'string',
                                        description: 'Type of Network Interface resource.',
                                        enum: [ 'Standard', 'Elastic' ],
                                        'x-ms-enum': {
                                          name: 'NetworkInterfaceNicType',
                                          modelAsString: true
                                        }
                                      },
                                      privateLinkService: {
                                        description: 'Privatelinkservice of the network interface resource.',
                                        properties: {
                                          extendedLocation: {
                                            description: 'The extended location of the load balancer.',
                                            properties: {
                                              name: {
                                                type: 'string',
                                                description: 'The name of the extended location.'
                                              },
                                              type: {
                                                description: 'The type of the extended location.',
                                                type: 'string',
                                                enum: [ 'EdgeZone' ],
                                                'x-ms-enum': {
                                                  name: 'ExtendedLocationTypes',
                                                  modelAsString: true
                                                }
                                              }
                                            }
                                          },
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Properties of the private link service.',
                                            properties: {
                                              loadBalancerFrontendIpConfigurations: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'Frontend IP address of the load balancer.'
                                                },
                                                description: 'An array of references to the load balancer IP configurations.'
                                              },
                                              ipConfigurations: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'The private link service ip configuration.'
                                                },
                                                description: 'An array of private link service IP configurations.'
                                              },
                                              networkInterfaces: {
                                                type: 'array',
                                                readOnly: true,
                                                items: [Circular *3],
                                                description: 'An array of references to the network interfaces created for this private link service.'
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the private link service resource.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              },
                                              privateEndpointConnections: {
                                                readOnly: true,
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'PrivateEndpointConnection resource.'
                                                },
                                                description: 'An array of list about connections to the private endpoint.'
                                              },
                                              visibility: {
                                                allOf: [ [Object] ],
                                                description: 'The visibility list of the private link service.'
                                              },
                                              autoApproval: {
                                                allOf: [ [Object] ],
                                                description: 'The auto-approval list of the private link service.'
                                              },
                                              fqdns: {
                                                type: 'array',
                                                items: { type: 'string' },
                                                description: 'The list of Fqdn.'
                                              },
                                              alias: {
                                                readOnly: true,
                                                type: 'string',
                                                description: 'The alias of the private link service.'
                                              },
                                              enableProxyProtocol: {
                                                type: 'boolean',
                                                description: 'Whether the private link service is enabled for proxy protocol or not.'
                                              }
                                            }
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              },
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
                                              location: {
                                                type: 'string',
                                                description: 'Resource location.'
                                              },
                                              tags: {
                                                type: 'object',
                                                additionalProperties: { type: 'string' },
                                                description: 'Resource tags.'
                                              }
                                            },
                                            description: 'Common resource representation.',
                                            'x-ms-azure-resource': true
                                          }
                                        ]
                                      },
                                      migrationPhase: {
                                        type: 'string',
                                        description: 'Migration phase of Network Interface resource.',
                                        enum: [
                                          'None',
                                          'Prepare',
                                          'Commit',
                                          'Abort',
                                          'Committed'
                                        ],
                                        'x-ms-enum': {
                                          name: 'NetworkInterfaceMigrationPhase',
                                          modelAsString: true
                                        }
                                      },
                                      auxiliaryMode: {
                                        type: 'string',
                                        description: 'Auxiliary mode of Network Interface resource.',
                                        enum: [
                                          'None',
                                          'MaxConnections',
                                          'Floating'
                                        ],
                                        'x-ms-enum': {
                                          name: 'NetworkInterfaceAuxiliaryMode',
                                          modelAsString: true
                                        }
                                      }
                                    }
                                  },
                                  etag: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'A unique read-only string that changes whenever the resource is updated.'
                                  }
                                },
                                allOf: [
                                  {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource ID.'
                                      },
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
                                      location: {
                                        type: 'string',
                                        description: 'Resource location.'
                                      },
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
                                description: 'A network interface in a resource group.'
                              },
                              description: 'An array of references to the network interfaces created for this private endpoint.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the private endpoint resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            },
                            privateLinkServiceConnections: {
                              type: 'array',
                              items: {
                                properties: {
                                  properties: {
                                    'x-ms-client-flatten': true,
                                    description: 'Properties of the private link service connection.',
                                    properties: {
                                      provisioningState: {
                                        readOnly: true,
                                        description: 'The provisioning state of the private link service connection resource.',
                                        type: 'string',
                                        enum: [
                                          'Succeeded',
                                          'Updating',
                                          'Deleting',
                                          'Failed'
                                        ],
                                        'x-ms-enum': {
                                          name: 'ProvisioningState',
                                          modelAsString: true
                                        }
                                      },
                                      privateLinkServiceId: {
                                        type: 'string',
                                        description: 'The resource id of private link service.'
                                      },
                                      groupIds: {
                                        type: 'array',
                                        items: { type: 'string' },
                                        description: 'The ID(s) of the group(s) obtained from the remote resource that this private endpoint should connect to.'
                                      },
                                      requestMessage: {
                                        type: 'string',
                                        description: 'A message passed to the owner of the remote resource with this connection request. Restricted to 140 chars.'
                                      },
                                      privateLinkServiceConnectionState: {
                                        description: 'A collection of read-only information about the state of the connection to the remote resource.',
                                        properties: {
                                          status: {
                                            type: 'string',
                                            description: 'Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.'
                                          },
                                          description: {
                                            type: 'string',
                                            description: 'The reason for approval/rejection of the connection.'
                                          },
                                          actionsRequired: {
                                            type: 'string',
                                            description: 'A message indicating if changes on the service provider require any updates on the consumer.'
                                          }
                                        }
                                      }
                                    }
                                  },
                                  name: {
                                    type: 'string',
                                    description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                  },
                                  type: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'The resource type.'
                                  },
                                  etag: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'A unique read-only string that changes whenever the resource is updated.'
                                  }
                                },
                                allOf: [
                                  {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource ID.'
                                      }
                                    },
                                    description: 'Reference to another subresource.',
                                    'x-ms-azure-resource': true
                                  }
                                ],
                                description: 'PrivateLinkServiceConnection resource.'
                              },
                              description: 'A grouping of information about the connection to the remote resource.'
                            },
                            manualPrivateLinkServiceConnections: {
                              type: 'array',
                              items: {
                                properties: {
                                  properties: {
                                    'x-ms-client-flatten': true,
                                    description: 'Properties of the private link service connection.',
                                    properties: {
                                      provisioningState: {
                                        readOnly: true,
                                        description: 'The provisioning state of the private link service connection resource.',
                                        type: 'string',
                                        enum: [
                                          'Succeeded',
                                          'Updating',
                                          'Deleting',
                                          'Failed'
                                        ],
                                        'x-ms-enum': {
                                          name: 'ProvisioningState',
                                          modelAsString: true
                                        }
                                      },
                                      privateLinkServiceId: {
                                        type: 'string',
                                        description: 'The resource id of private link service.'
                                      },
                                      groupIds: {
                                        type: 'array',
                                        items: { type: 'string' },
                                        description: 'The ID(s) of the group(s) obtained from the remote resource that this private endpoint should connect to.'
                                      },
                                      requestMessage: {
                                        type: 'string',
                                        description: 'A message passed to the owner of the remote resource with this connection request. Restricted to 140 chars.'
                                      },
                                      privateLinkServiceConnectionState: {
                                        description: 'A collection of read-only information about the state of the connection to the remote resource.',
                                        properties: {
                                          status: {
                                            type: 'string',
                                            description: 'Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.'
                                          },
                                          description: {
                                            type: 'string',
                                            description: 'The reason for approval/rejection of the connection.'
                                          },
                                          actionsRequired: {
                                            type: 'string',
                                            description: 'A message indicating if changes on the service provider require any updates on the consumer.'
                                          }
                                        }
                                      }
                                    }
                                  },
                                  name: {
                                    type: 'string',
                                    description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                  },
                                  type: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'The resource type.'
                                  },
                                  etag: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'A unique read-only string that changes whenever the resource is updated.'
                                  }
                                },
                                allOf: [
                                  {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource ID.'
                                      }
                                    },
                                    description: 'Reference to another subresource.',
                                    'x-ms-azure-resource': true
                                  }
                                ],
                                description: 'PrivateLinkServiceConnection resource.'
                              },
                              description: 'A grouping of information about the connection to the remote resource. Used when the network admin does not have access to approve connections to the remote resource.'
                            },
                            customDnsConfigs: {
                              type: 'array',
                              items: {
                                properties: {
                                  fqdn: {
                                    type: 'string',
                                    description: 'Fqdn that resolves to private endpoint ip address.'
                                  },
                                  ipAddresses: {
                                    type: 'array',
                                    items: { type: 'string' },
                                    description: 'A list of private ip addresses of the private endpoint.'
                                  }
                                },
                                description: 'Contains custom Dns resolution configuration from customer.'
                              },
                              description: 'An array of custom dns configurations.'
                            },
                            applicationSecurityGroups: {
                              type: 'array',
                              items: {
                                properties: {
                                  properties: {
                                    'x-ms-client-flatten': true,
                                    description: 'Properties of the application security group.',
                                    properties: {
                                      resourceGuid: {
                                        readOnly: true,
                                        type: 'string',
                                        description: 'The resource GUID property of the application security group resource. It uniquely identifies a resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.'
                                      },
                                      provisioningState: {
                                        readOnly: true,
                                        description: 'The provisioning state of the application security group resource.',
                                        type: 'string',
                                        enum: [
                                          'Succeeded',
                                          'Updating',
                                          'Deleting',
                                          'Failed'
                                        ],
                                        'x-ms-enum': {
                                          name: 'ProvisioningState',
                                          modelAsString: true
                                        }
                                      }
                                    }
                                  },
                                  etag: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'A unique read-only string that changes whenever the resource is updated.'
                                  }
                                },
                                allOf: [
                                  {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource ID.'
                                      },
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
                                      location: {
                                        type: 'string',
                                        description: 'Resource location.'
                                      },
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
                                description: 'An application security group in a resource group.'
                              },
                              description: 'Application security groups in which the private endpoint IP configuration is included.'
                            },
                            ipConfigurations: {
                              type: 'array',
                              items: {
                                type: 'object',
                                properties: {
                                  properties: {
                                    'x-ms-client-flatten': true,
                                    description: 'Properties of private endpoint IP configurations.',
                                    type: 'object',
                                    properties: {
                                      groupId: {
                                        type: 'string',
                                        description: 'The ID of a group obtained from the remote resource that this private endpoint should connect to.'
                                      },
                                      memberName: {
                                        type: 'string',
                                        description: 'The member name of a group obtained from the remote resource that this private endpoint should connect to.'
                                      },
                                      privateIPAddress: {
                                        type: 'string',
                                        description: &quot;A private ip address obtained from the private endpoint's subnet.&quot;
                                      }
                                    }
                                  },
                                  name: {
                                    type: 'string',
                                    description: 'The name of the resource that is unique within a resource group.'
                                  },
                                  type: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'The resource type.'
                                  },
                                  etag: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'A unique read-only string that changes whenever the resource is updated.'
                                  }
                                },
                                description: 'An IP Configuration of the private endpoint.'
                              },
                              description: &quot;A list of IP configurations of the private endpoint. This will be used to map to the First Party Service's endpoints.&quot;
                            },
                            customNetworkInterfaceName: {
                              type: 'string',
                              description: 'The custom name of the network interface attached to the private endpoint.'
                            }
                          }
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            },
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
                            location: {
                              type: 'string',
                              description: 'Resource location.'
                            },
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
                      description: 'Private endpoint resource.'
                    },
                    description: 'An array of references to private endpoints.'
                  },
                  ipConfigurations: {
                    readOnly: true,
                    type: 'array',
                    items: {
                      properties: <ref *6> {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the IP configuration.',
                          properties: {
                            privateIPAddress: {
                              type: 'string',
                              description: 'The private IP address of the IP configuration.'
                            },
                            privateIPAllocationMethod: {
                              description: 'The private IP address allocation method.',
                              default: 'Dynamic',
                              type: 'string',
                              enum: [ 'Static', 'Dynamic' ],
                              'x-ms-enum': {
                                name: 'IPAllocationMethod',
                                modelAsString: true
                              }
                            },
                            subnet: {
                              description: 'The reference to the subnet resource.',
                              properties: [Circular *2],
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    }
                                  },
                                  description: 'Reference to another subresource.',
                                  'x-ms-azure-resource': true
                                }
                              ]
                            },
                            publicIPAddress: {
                              description: 'The reference to the public IP resource.',
                              properties: <ref *7> {
                                extendedLocation: {
                                  description: 'The extended location of the public ip address.',
                                  properties: {
                                    name: {
                                      type: 'string',
                                      description: 'The name of the extended location.'
                                    },
                                    type: {
                                      description: 'The type of the extended location.',
                                      type: 'string',
                                      enum: [ 'EdgeZone' ],
                                      'x-ms-enum': {
                                        name: 'ExtendedLocationTypes',
                                        modelAsString: true
                                      }
                                    }
                                  }
                                },
                                sku: {
                                  description: 'The public IP address SKU.',
                                  properties: {
                                    name: {
                                      type: 'string',
                                      description: 'Name of a public IP address SKU.',
                                      enum: [ 'Basic', 'Standard' ],
                                      'x-ms-enum': {
                                        name: 'PublicIPAddressSkuName',
                                        modelAsString: true
                                      }
                                    },
                                    tier: {
                                      type: 'string',
                                      description: 'Tier of a public IP address SKU.',
                                      enum: [ 'Regional', 'Global' ],
                                      'x-ms-enum': {
                                        name: 'PublicIPAddressSkuTier',
                                        modelAsString: true
                                      }
                                    }
                                  }
                                },
                                properties: {
                                  'x-ms-client-flatten': true,
                                  description: 'Public IP address properties.',
                                  properties: {
                                    publicIPAllocationMethod: {
                                      description: 'The public IP address allocation method.',
                                      type: 'string',
                                      enum: [ 'Static', 'Dynamic' ],
                                      'x-ms-enum': {
                                        name: 'IPAllocationMethod',
                                        modelAsString: true
                                      }
                                    },
                                    publicIPAddressVersion: {
                                      description: 'The public IP address version.',
                                      type: 'string',
                                      enum: [ 'IPv4', 'IPv6' ],
                                      'x-ms-enum': {
                                        name: 'IPVersion',
                                        modelAsString: true
                                      }
                                    },
                                    ipConfiguration: {
                                      readOnly: true,
                                      description: 'The IP configuration associated with the public IP address.',
                                      properties: [Circular *6],
                                      allOf: [
                                        {
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            }
                                          },
                                          description: 'Reference to another subresource.',
                                          'x-ms-azure-resource': true
                                        }
                                      ]
                                    },
                                    dnsSettings: {
                                      description: 'The FQDN of the DNS record associated with the public IP address.',
                                      properties: {
                                        domainNameLabel: {
                                          type: 'string',
                                          description: 'The domain name label. The concatenation of the domain name label and the regionalized DNS zone make up the fully qualified domain name associated with the public IP address. If a domain name label is specified, an A DNS record is created for the public IP in the Microsoft Azure DNS system.'
                                        },
                                        fqdn: {
                                          type: 'string',
                                          description: 'The Fully Qualified Domain Name of the A DNS record associated with the public IP. This is the concatenation of the domainNameLabel and the regionalized DNS zone.'
                                        },
                                        reverseFqdn: {
                                          type: 'string',
                                          description: 'The reverse FQDN. A user-visible, fully qualified domain name that resolves to this public IP address. If the reverseFqdn is specified, then a PTR DNS record is created pointing from the IP address in the in-addr.arpa domain to the reverse FQDN.'
                                        }
                                      }
                                    },
                                    ddosSettings: {
                                      description: 'The DDoS protection custom policy associated with the public IP address.',
                                      properties: {
                                        ddosCustomPolicy: {
                                          readOnly: false,
                                          description: 'The DDoS custom policy associated with the public IP.',
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            }
                                          },
                                          'x-ms-azure-resource': true
                                        },
                                        protectionCoverage: {
                                          readOnly: false,
                                          type: 'string',
                                          enum: [ 'Basic', 'Standard' ],
                                          'x-ms-enum': {
                                            name: 'DdosSettingsProtectionCoverage',
                                            modelAsString: true
                                          },
                                          description: 'The DDoS protection policy customizability of the public IP. Only standard coverage will have the ability to be customized.'
                                        },
                                        protectedIP: {
                                          readOnly: false,
                                          type: 'boolean',
                                          description: 'Enables DDoS protection on the public IP.'
                                        }
                                      }
                                    },
                                    ipTags: {
                                      type: 'array',
                                      items: {
                                        properties: {
                                          ipTagType: {
                                            type: 'string',
                                            description: 'The IP tag type. Example: FirstPartyUsage.'
                                          },
                                          tag: {
                                            type: 'string',
                                            description: 'The value of the IP tag associated with the public IP. Example: SQL.'
                                          }
                                        },
                                        description: 'Contains the IpTag associated with the object.'
                                      },
                                      description: 'The list of tags associated with the public IP address.'
                                    },
                                    ipAddress: {
                                      type: 'string',
                                      description: 'The IP address associated with the public IP address resource.'
                                    },
                                    publicIPPrefix: {
                                      description: 'The Public IP Prefix this Public IP Address should be allocated from.',
                                      properties: {
                                        id: {
                                          type: 'string',
                                          description: 'Resource ID.'
                                        }
                                      },
                                      'x-ms-azure-resource': true
                                    },
                                    idleTimeoutInMinutes: {
                                      type: 'integer',
                                      format: 'int32',
                                      description: 'The idle timeout of the public IP address.'
                                    },
                                    resourceGuid: {
                                      readOnly: true,
                                      type: 'string',
                                      description: 'The resource GUID property of the public IP address resource.'
                                    },
                                    provisioningState: {
                                      readOnly: true,
                                      description: 'The provisioning state of the public IP address resource.',
                                      type: 'string',
                                      enum: [
                                        'Succeeded',
                                        'Updating',
                                        'Deleting',
                                        'Failed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'ProvisioningState',
                                        modelAsString: true
                                      }
                                    },
                                    servicePublicIPAddress: {
                                      description: 'The service public IP address of the public IP address resource.',
                                      properties: [Circular *7],
                                      allOf: [
                                        {
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            },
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
                                            location: {
                                              type: 'string',
                                              description: 'Resource location.'
                                            },
                                            tags: {
                                              type: 'object',
                                              additionalProperties: { type: 'string' },
                                              description: 'Resource tags.'
                                            }
                                          },
                                          description: 'Common resource representation.',
                                          'x-ms-azure-resource': true
                                        }
                                      ]
                                    },
                                    natGateway: {
                                      description: 'The NatGateway for the Public IP address.',
                                      properties: {
                                        sku: {
                                          description: 'The nat gateway SKU.',
                                          properties: {
                                            name: {
                                              type: 'string',
                                              description: 'Name of Nat Gateway SKU.',
                                              enum: [ 'Standard' ],
                                              'x-ms-enum': {
                                                name: 'NatGatewaySkuName',
                                                modelAsString: true
                                              }
                                            }
                                          }
                                        },
                                        properties: {
                                          'x-ms-client-flatten': true,
                                          description: 'Nat Gateway properties.',
                                          properties: {
                                            idleTimeoutInMinutes: {
                                              type: 'integer',
                                              format: 'int32',
                                              description: 'The idle timeout of the nat gateway.'
                                            },
                                            publicIpAddresses: {
                                              type: 'array',
                                              items: {
                                                properties: { id: [Object] },
                                                description: 'Reference to another subresource.',
                                                'x-ms-azure-resource': true
                                              },
                                              description: 'An array of public ip addresses associated with the nat gateway resource.'
                                            },
                                            publicIpPrefixes: {
                                              type: 'array',
                                              items: {
                                                properties: { id: [Object] },
                                                description: 'Reference to another subresource.',
                                                'x-ms-azure-resource': true
                                              },
                                              description: 'An array of public ip prefixes associated with the nat gateway resource.'
                                            },
                                            subnets: {
                                              readOnly: true,
                                              type: 'array',
                                              items: {
                                                properties: { id: [Object] },
                                                description: 'Reference to another subresource.',
                                                'x-ms-azure-resource': true
                                              },
                                              description: 'An array of references to the subnets using this nat gateway resource.'
                                            },
                                            resourceGuid: {
                                              readOnly: true,
                                              type: 'string',
                                              description: 'The resource GUID property of the NAT gateway resource.'
                                            },
                                            provisioningState: {
                                              readOnly: true,
                                              description: 'The provisioning state of the NAT gateway resource.',
                                              type: 'string',
                                              enum: [
                                                'Succeeded',
                                                'Updating',
                                                'Deleting',
                                                'Failed'
                                              ],
                                              'x-ms-enum': {
                                                name: 'ProvisioningState',
                                                modelAsString: true
                                              }
                                            }
                                          }
                                        },
                                        zones: {
                                          type: 'array',
                                          items: { type: 'string' },
                                          description: 'A list of availability zones denoting the zone in which Nat Gateway should be deployed.'
                                        },
                                        etag: {
                                          readOnly: true,
                                          type: 'string',
                                          description: 'A unique read-only string that changes whenever the resource is updated.'
                                        }
                                      },
                                      allOf: [
                                        {
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            },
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
                                            location: {
                                              type: 'string',
                                              description: 'Resource location.'
                                            },
                                            tags: {
                                              type: 'object',
                                              additionalProperties: { type: 'string' },
                                              description: 'Resource tags.'
                                            }
                                          },
                                          description: 'Common resource representation.',
                                          'x-ms-azure-resource': true
                                        }
                                      ]
                                    },
                                    migrationPhase: {
                                      type: 'string',
                                      description: 'Migration phase of Public IP Address.',
                                      enum: [
                                        'None',
                                        'Prepare',
                                        'Commit',
                                        'Abort',
                                        'Committed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'PublicIPAddressMigrationPhase',
                                        modelAsString: true
                                      }
                                    },
                                    linkedPublicIPAddress: {
                                      description: 'The linked public IP address of the public IP address resource.',
                                      properties: [Circular *7],
                                      allOf: [
                                        {
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            },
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
                                            location: {
                                              type: 'string',
                                              description: 'Resource location.'
                                            },
                                            tags: {
                                              type: 'object',
                                              additionalProperties: { type: 'string' },
                                              description: 'Resource tags.'
                                            }
                                          },
                                          description: 'Common resource representation.',
                                          'x-ms-azure-resource': true
                                        }
                                      ]
                                    },
                                    deleteOption: {
                                      type: 'string',
                                      description: 'Specify what happens to the public IP address when the VM using it is deleted',
                                      enum: [ 'Delete', 'Detach' ],
                                      'x-ms-enum': {
                                        name: 'DeleteOptions',
                                        modelAsString: true
                                      }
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
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    },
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
                                    location: {
                                      type: 'string',
                                      description: 'Resource location.'
                                    },
                                    tags: {
                                      type: 'object',
                                      additionalProperties: { type: 'string' },
                                      description: 'Resource tags.'
                                    }
                                  },
                                  description: 'Common resource representation.',
                                  'x-ms-azure-resource': true
                                }
                              ]
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the IP configuration resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            }
                          }
                        },
                        name: {
                          type: 'string',
                          description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'IP configuration.'
                    },
                    description: 'An array of references to the network interface IP configurations using subnet.'
                  },
                  ipConfigurationProfiles: {
                    readOnly: true,
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the IP configuration profile.',
                          properties: {
                            subnet: {
                              description: 'The reference to the subnet resource to create a container network interface ip configuration.',
                              properties: [Circular *2],
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    }
                                  },
                                  description: 'Reference to another subresource.',
                                  'x-ms-azure-resource': true
                                }
                              ]
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the IP configuration profile resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            }
                          }
                        },
                        name: {
                          type: 'string',
                          description: 'The name of the resource. This name can be used to access the resource.'
                        },
                        type: {
                          readOnly: true,
                          type: 'string',
                          description: 'Sub Resource type.'
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'IP configuration profile child resource.'
                    },
                    description: 'Array of IP configuration profiles which reference this subnet.'
                  },
                  ipAllocations: {
                    type: 'array',
                    items: {
                      properties: {
                        id: { type: 'string', description: 'Resource ID.' }
                      },
                      description: 'Reference to another subresource.',
                      'x-ms-azure-resource': true
                    },
                    description: 'Array of IpAllocation which reference this subnet.'
                  },
                  resourceNavigationLinks: {
                    readOnly: true,
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Resource navigation link properties format.',
                          properties: {
                            linkedResourceType: {
                              type: 'string',
                              description: 'Resource type of the linked resource.'
                            },
                            link: {
                              type: 'string',
                              description: 'Link to the external resource.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the resource navigation link resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            }
                          }
                        },
                        name: {
                          type: 'string',
                          description: 'Name of the resource that is unique within a resource group. This name can be used to access the resource.'
                        },
                        id: {
                          type: 'string',
                          readOnly: true,
                          description: 'Resource navigation link identifier.'
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        },
                        type: {
                          readOnly: true,
                          type: 'string',
                          description: 'Resource type.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'ResourceNavigationLink resource.'
                    },
                    description: 'An array of references to the external resources using subnet.'
                  },
                  serviceAssociationLinks: {
                    readOnly: true,
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Resource navigation link properties format.',
                          properties: {
                            linkedResourceType: {
                              type: 'string',
                              description: 'Resource type of the linked resource.'
                            },
                            link: {
                              type: 'string',
                              description: 'Link to the external resource.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the service association link resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            },
                            allowDelete: {
                              type: 'boolean',
                              description: 'If true, the resource can be deleted.'
                            },
                            locations: {
                              type: 'array',
                              items: { type: 'string' },
                              description: 'A list of locations.'
                            }
                          }
                        },
                        name: {
                          type: 'string',
                          description: 'Name of the resource that is unique within a resource group. This name can be used to access the resource.'
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        },
                        type: {
                          readOnly: true,
                          type: 'string',
                          description: 'Resource type.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'ServiceAssociationLink resource.'
                    },
                    description: 'An array of references to services injecting into this subnet.'
                  },
                  delegations: {
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the subnet.',
                          properties: {
                            serviceName: {
                              type: 'string',
                              description: 'The name of the service to whom the subnet should be delegated (e.g. Microsoft.Sql/servers).'
                            },
                            actions: {
                              readOnly: true,
                              type: 'array',
                              items: { type: 'string' },
                              description: 'The actions permitted to the service upon delegation.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the service delegation resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            }
                          }
                        },
                        name: {
                          type: 'string',
                          description: 'The name of the resource that is unique within a subnet. This name can be used to access the resource.'
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        },
                        type: {
                          type: 'string',
                          description: 'Resource type.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'Details the service to which the subnet is delegated.'
                    },
                    description: 'An array of references to the delegations on the subnet.'
                  },
                  purpose: {
                    type: 'string',
                    readOnly: true,
                    description: 'A read-only string identifying the intention of use for this subnet based on delegations and other user-defined properties.'
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the subnet resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  },
                  privateEndpointNetworkPolicies: {
                    type: 'string',
                    default: 'Disabled',
                    description: 'Enable or Disable apply network policies on private end point in the subnet.',
                    enum: [ 'Enabled', 'Disabled' ],
                    'x-ms-enum': {
                      name: 'VirtualNetworkPrivateEndpointNetworkPolicies',
                      modelAsString: true
                    }
                  },
                  privateLinkServiceNetworkPolicies: {
                    type: 'string',
                    default: 'Enabled',
                    description: 'Enable or Disable apply network policies on private link service in the subnet.',
                    enum: [ 'Enabled', 'Disabled' ],
                    'x-ms-enum': {
                      name: 'VirtualNetworkPrivateLinkServiceNetworkPolicies',
                      modelAsString: true
                    }
                  },
                  applicationGatewayIpConfigurations: {
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the application gateway IP configuration.',
                          properties: {
                            subnet: {
                              description: 'Reference to the subnet resource. A subnet from where application gateway gets its private address.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
                              },
                              'x-ms-azure-resource': true
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the application gateway IP configuration resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            }
                          }
                        },
                        name: {
                          type: 'string',
                          description: 'Name of the IP configuration that is unique within an Application Gateway.'
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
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
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'IP configuration of an application gateway. Currently 1 public and 1 private IP configuration is allowed.'
                    },
                    description: 'Application gateway IP configurations of virtual network resource.'
                  }
                }
              },
              name: {
                type: 'string',
                description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
              },
              etag: {
                readOnly: true,
                type: 'string',
                description: 'A unique read-only string that changes whenever the resource is updated.'
              },
              type: { type: 'string', description: 'Resource type.' }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'Subnet in a virtual network resource.'
          },
          description: 'A list of subnets in a Virtual Network.'
        },
        virtualNetworkPeerings: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the virtual network peering.',
                properties: {
                  allowVirtualNetworkAccess: {
                    type: 'boolean',
                    description: 'Whether the VMs in the local virtual network space would be able to access the VMs in remote virtual network space.'
                  },
                  allowForwardedTraffic: {
                    type: 'boolean',
                    description: 'Whether the forwarded traffic from the VMs in the local virtual network will be allowed/disallowed in remote virtual network.'
                  },
                  allowGatewayTransit: {
                    type: 'boolean',
                    description: 'If gateway links can be used in remote virtual networking to link to this virtual network.'
                  },
                  useRemoteGateways: {
                    type: 'boolean',
                    description: 'If remote gateways can be used on this virtual network. If the flag is set to true, and allowGatewayTransit on remote peering is also true, virtual network will use gateways of remote virtual network for transit. Only one peering can have this flag set to true. This flag cannot be set if virtual network already has a gateway.'
                  },
                  remoteVirtualNetwork: {
                    description: 'The reference to the remote virtual network. The remote virtual network can be in the same or different region (preview). See here to register for the preview and learn more (https://docs.microsoft.com/en-us/azure/virtual-network/virtual-network-create-peering).',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  remoteAddressSpace: {
                    description: 'The reference to the address space peered with the remote virtual network.',
                    properties: {
                      addressPrefixes: {
                        type: 'array',
                        items: { type: 'string' },
                        description: 'A list of address blocks reserved for this virtual network in CIDR notation.'
                      }
                    }
                  },
                  remoteVirtualNetworkAddressSpace: {
                    description: 'The reference to the current address space of the remote virtual network.',
                    properties: {
                      addressPrefixes: {
                        type: 'array',
                        items: { type: 'string' },
                        description: 'A list of address blocks reserved for this virtual network in CIDR notation.'
                      }
                    }
                  },
                  remoteBgpCommunities: {
                    default: null,
                    description: &quot;The reference to the remote virtual network's Bgp Communities.&quot;,
                    properties: {
                      virtualNetworkCommunity: {
                        type: 'string',
                        description: 'The BGP community associated with the virtual network.'
                      },
                      regionalCommunity: {
                        type: 'string',
                        readOnly: true,
                        description: 'The BGP community associated with the region of the virtual network.'
                      }
                    },
                    required: [ 'virtualNetworkCommunity' ]
                  },
                  remoteVirtualNetworkEncryption: {
                    readOnly: true,
                    default: null,
                    description: &quot;The reference to the remote virtual network's encryption&quot;,
                    type: 'object',
                    properties: {
                      enabled: {
                        type: 'boolean',
                        description: 'Indicates if encryption is enabled on the virtual network.'
                      },
                      enforcement: {
                        type: 'string',
                        description: 'If the encrypted VNet allows VM that does not support encryption',
                        enum: [ 'DropUnencrypted', 'AllowUnencrypted' ],
                        'x-ms-enum': {
                          name: 'VirtualNetworkEncryptionEnforcement',
                          modelAsString: true
                        }
                      }
                    },
                    required: [ 'enabled' ]
                  },
                  peeringState: {
                    type: 'string',
                    description: 'The status of the virtual network peering.',
                    enum: [ 'Initiated', 'Connected', 'Disconnected' ],
                    'x-ms-enum': {
                      name: 'VirtualNetworkPeeringState',
                      modelAsString: true
                    }
                  },
                  peeringSyncLevel: {
                    type: 'string',
                    description: 'The peering sync status of the virtual network peering.',
                    enum: [
                      'FullyInSync',
                      'RemoteNotInSync',
                      'LocalNotInSync',
                      'LocalAndRemoteNotInSync'
                    ],
                    'x-ms-enum': {
                      name: 'VirtualNetworkPeeringLevel',
                      modelAsString: true
                    }
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the virtual network peering resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  },
                  doNotVerifyRemoteGateways: {
                    type: 'boolean',
                    description: 'If we need to verify the provisioning state of the remote gateway.'
                  },
                  resourceGuid: {
                    readOnly: true,
                    type: 'string',
                    description: 'The resourceGuid property of the Virtual Network peering resource.'
                  }
                }
              },
              name: {
                type: 'string',
                description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
              },
              etag: {
                readOnly: true,
                type: 'string',
                description: 'A unique read-only string that changes whenever the resource is updated.'
              },
              type: { type: 'string', description: 'Resource type.' }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'Peerings in a virtual network resource.'
          },
          description: 'A list of peerings in a Virtual Network.'
        },
        resourceGuid: {
          readOnly: true,
          type: 'string',
          description: 'The resourceGuid property of the Virtual Network resource.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the virtual network resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        enableDdosProtection: {
          type: 'boolean',
          default: false,
          description: 'Indicates if DDoS protection is enabled for all the protected resources in the virtual network. It requires a DDoS protection plan associated with the resource.'
        },
        enableVmProtection: {
          type: 'boolean',
          default: false,
          description: 'Indicates if VM protection is enabled for all the subnets in the virtual network.'
        },
        ddosProtectionPlan: {
          default: null,
          description: 'The DDoS protection plan associated with the virtual network.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        bgpCommunities: {
          default: null,
          description: 'Bgp Communities sent over ExpressRoute with each route corresponding to a prefix in this VNET.',
          properties: {
            virtualNetworkCommunity: {
              type: 'string',
              description: 'The BGP community associated with the virtual network.'
            },
            regionalCommunity: {
              type: 'string',
              readOnly: true,
              description: 'The BGP community associated with the region of the virtual network.'
            }
          },
          required: [ 'virtualNetworkCommunity' ]
        },
        encryption: {
          default: null,
          description: 'Indicates if encryption is enabled on virtual network and if VM without encryption is allowed in encrypted VNet.',
          type: 'object',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Indicates if encryption is enabled on the virtual network.'
            },
            enforcement: {
              type: 'string',
              description: 'If the encrypted VNet allows VM that does not support encryption',
              enum: [ 'DropUnencrypted', 'AllowUnencrypted' ],
              'x-ms-enum': {
                name: 'VirtualNetworkEncryptionEnforcement',
                modelAsString: true
              }
            }
          },
          required: [ 'enabled' ]
        },
        ipAllocations: {
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'Array of IpAllocation which reference this VNET.'
        }
      }
    },
    etag: {
      readOnly: true,
      type: 'string',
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
  description: 'Virtual Network resource.'
}
" style="position: relative;">{
  properties: {
    extendedLocation: {
      description: 'The extended location of the virtual network.',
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
      description: 'Properties of the virtual network.',
      properties: {
        addressSpace: {
          description: 'The AddressSpace that contains an array of IP address ranges that can be used by subnets.',
          properties: {
            addressPrefixes: {
              type: 'array',
              items: { type: 'string' },
              description: 'A list of address blocks reserved for this virtual network in CIDR notation.'
            }
          }
        },
        dhcpOptions: {
          description: 'The dhcpOptions that contains an array of DNS servers available to VMs deployed in the virtual network.',
          properties: {
            dnsServers: {
              type: 'array',
              items: { type: 'string' },
              description: 'The list of DNS servers IP addresses.'
            }
          }
        },
        flowTimeoutInMinutes: {
          type: 'integer',
          format: 'int32',
          description: 'The FlowTimeout value (in minutes) for the Virtual Network'
        },
        subnets: {
          type: 'array',
          items: &lt;ref *4&gt; {
            properties: &lt;ref *2&gt; {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the subnet.',
                properties: {
                  addressPrefix: {
                    type: 'string',
                    description: 'The address prefix for the subnet.'
                  },
                  addressPrefixes: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'List of address prefixes for the subnet.'
                  },
                  networkSecurityGroup: {
                    description: 'The reference to the NetworkSecurityGroup resource.',
                    properties: &lt;ref *1&gt; {
                      properties: {
                        'x-ms-client-flatten': true,
                        description: 'Properties of the network security group.',
                        properties: {
                          flushConnection: {
                            type: 'boolean',
                            description: 'When enabled, flows created from Network Security Group connections will be re-evaluated when rules are updates. Initial enablement will trigger re-evaluation.'
                          },
                          securityRules: {
                            type: 'array',
                            items: {
                              properties: {
                                properties: {
                                  'x-ms-client-flatten': true,
                                  description: 'Properties of the security rule.',
                                  properties: {
                                    description: {
                                      type: 'string',
                                      description: 'A description for this rule. Restricted to 140 chars.'
                                    },
                                    protocol: {
                                      type: 'string',
                                      description: 'Network protocol this rule applies to.',
                                      enum: [
                                        'Tcp',
                                        'Udp',
                                        'Icmp',
                                        'Esp',
                                        '*',
                                        'Ah'
                                      ],
                                      'x-ms-enum': {
                                        name: 'SecurityRuleProtocol',
                                        modelAsString: true
                                      }
                                    },
                                    sourcePortRange: {
                                      type: 'string',
                                      description: "The source port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports."
                                    },
                                    destinationPortRange: {
                                      type: 'string',
                                      description: "The destination port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports."
                                    },
                                    sourceAddressPrefix: {
                                      type: 'string',
                                      description: "The CIDR or source IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. If this is an ingress rule, specifies where network traffic originates from."
                                    },
                                    sourceAddressPrefixes: {
                                      type: 'array',
                                      items: { type: 'string' },
                                      description: 'The CIDR or source IP ranges.'
                                    },
                                    sourceApplicationSecurityGroups: {
                                      type: 'array',
                                      items: {
                                        properties: {
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Properties of the application security group.',
                                            properties: {
                                              resourceGuid: {
                                                readOnly: true,
                                                type: 'string',
                                                description: 'The resource GUID property of the application security group resource. It uniquely identifies a resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.'
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the application security group resource.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              }
                                            }
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              },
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
                                              location: {
                                                type: 'string',
                                                description: 'Resource location.'
                                              },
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
                                        description: 'An application security group in a resource group.'
                                      },
                                      description: 'The application security group specified as source.'
                                    },
                                    destinationAddressPrefix: {
                                      type: 'string',
                                      description: "The destination address prefix. CIDR or destination IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used."
                                    },
                                    destinationAddressPrefixes: {
                                      type: 'array',
                                      items: { type: 'string' },
                                      description: 'The destination address prefixes. CIDR or destination IP ranges.'
                                    },
                                    destinationApplicationSecurityGroups: {
                                      type: 'array',
                                      items: {
                                        properties: {
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Properties of the application security group.',
                                            properties: {
                                              resourceGuid: {
                                                readOnly: true,
                                                type: 'string',
                                                description: 'The resource GUID property of the application security group resource. It uniquely identifies a resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.'
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the application security group resource.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              }
                                            }
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              },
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
                                              location: {
                                                type: 'string',
                                                description: 'Resource location.'
                                              },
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
                                        description: 'An application security group in a resource group.'
                                      },
                                      description: 'The application security group specified as destination.'
                                    },
                                    sourcePortRanges: {
                                      type: 'array',
                                      items: {
                                        type: 'string',
                                        description: 'The source port.'
                                      },
                                      description: 'The source port ranges.'
                                    },
                                    destinationPortRanges: {
                                      type: 'array',
                                      items: {
                                        type: 'string',
                                        description: 'The destination port.'
                                      },
                                      description: 'The destination port ranges.'
                                    },
                                    access: {
                                      description: 'The network traffic is allowed or denied.',
                                      type: 'string',
                                      enum: [ 'Allow', 'Deny' ],
                                      'x-ms-enum': {
                                        name: 'SecurityRuleAccess',
                                        modelAsString: true
                                      }
                                    },
                                    priority: {
                                      type: 'integer',
                                      format: 'int32',
                                      description: 'The priority of the rule. The value can be between 100 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.'
                                    },
                                    direction: {
                                      description: 'The direction of the rule. The direction specifies if rule will be evaluated on incoming or outgoing traffic.',
                                      type: 'string',
                                      enum: [ 'Inbound', 'Outbound' ],
                                      'x-ms-enum': {
                                        name: 'SecurityRuleDirection',
                                        modelAsString: true
                                      }
                                    },
                                    provisioningState: {
                                      readOnly: true,
                                      description: 'The provisioning state of the security rule resource.',
                                      type: 'string',
                                      enum: [
                                        'Succeeded',
                                        'Updating',
                                        'Deleting',
                                        'Failed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'ProvisioningState',
                                        modelAsString: true
                                      }
                                    }
                                  },
                                  required: [ 'protocol', 'access', 'direction' ]
                                },
                                name: {
                                  type: 'string',
                                  description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                },
                                etag: {
                                  readOnly: true,
                                  type: 'string',
                                  description: 'A unique read-only string that changes whenever the resource is updated.'
                                },
                                type: {
                                  type: 'string',
                                  description: 'The type of the resource.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    }
                                  },
                                  description: 'Reference to another subresource.',
                                  'x-ms-azure-resource': true
                                }
                              ],
                              description: 'Network security rule.'
                            },
                            description: 'A collection of security rules of the network security group.'
                          },
                          defaultSecurityRules: {
                            readOnly: true,
                            type: 'array',
                            items: {
                              properties: {
                                properties: {
                                  'x-ms-client-flatten': true,
                                  description: 'Properties of the security rule.',
                                  properties: {
                                    description: {
                                      type: 'string',
                                      description: 'A description for this rule. Restricted to 140 chars.'
                                    },
                                    protocol: {
                                      type: 'string',
                                      description: 'Network protocol this rule applies to.',
                                      enum: [
                                        'Tcp',
                                        'Udp',
                                        'Icmp',
                                        'Esp',
                                        '*',
                                        'Ah'
                                      ],
                                      'x-ms-enum': {
                                        name: 'SecurityRuleProtocol',
                                        modelAsString: true
                                      }
                                    },
                                    sourcePortRange: {
                                      type: 'string',
                                      description: "The source port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports."
                                    },
                                    destinationPortRange: {
                                      type: 'string',
                                      description: "The destination port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports."
                                    },
                                    sourceAddressPrefix: {
                                      type: 'string',
                                      description: "The CIDR or source IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. If this is an ingress rule, specifies where network traffic originates from."
                                    },
                                    sourceAddressPrefixes: {
                                      type: 'array',
                                      items: { type: 'string' },
                                      description: 'The CIDR or source IP ranges.'
                                    },
                                    sourceApplicationSecurityGroups: {
                                      type: 'array',
                                      items: {
                                        properties: {
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Properties of the application security group.',
                                            properties: {
                                              resourceGuid: {
                                                readOnly: true,
                                                type: 'string',
                                                description: 'The resource GUID property of the application security group resource. It uniquely identifies a resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.'
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the application security group resource.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              }
                                            }
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              },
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
                                              location: {
                                                type: 'string',
                                                description: 'Resource location.'
                                              },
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
                                        description: 'An application security group in a resource group.'
                                      },
                                      description: 'The application security group specified as source.'
                                    },
                                    destinationAddressPrefix: {
                                      type: 'string',
                                      description: "The destination address prefix. CIDR or destination IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used."
                                    },
                                    destinationAddressPrefixes: {
                                      type: 'array',
                                      items: { type: 'string' },
                                      description: 'The destination address prefixes. CIDR or destination IP ranges.'
                                    },
                                    destinationApplicationSecurityGroups: {
                                      type: 'array',
                                      items: {
                                        properties: {
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Properties of the application security group.',
                                            properties: {
                                              resourceGuid: {
                                                readOnly: true,
                                                type: 'string',
                                                description: 'The resource GUID property of the application security group resource. It uniquely identifies a resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.'
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the application security group resource.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              }
                                            }
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              },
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
                                              location: {
                                                type: 'string',
                                                description: 'Resource location.'
                                              },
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
                                        description: 'An application security group in a resource group.'
                                      },
                                      description: 'The application security group specified as destination.'
                                    },
                                    sourcePortRanges: {
                                      type: 'array',
                                      items: {
                                        type: 'string',
                                        description: 'The source port.'
                                      },
                                      description: 'The source port ranges.'
                                    },
                                    destinationPortRanges: {
                                      type: 'array',
                                      items: {
                                        type: 'string',
                                        description: 'The destination port.'
                                      },
                                      description: 'The destination port ranges.'
                                    },
                                    access: {
                                      description: 'The network traffic is allowed or denied.',
                                      type: 'string',
                                      enum: [ 'Allow', 'Deny' ],
                                      'x-ms-enum': {
                                        name: 'SecurityRuleAccess',
                                        modelAsString: true
                                      }
                                    },
                                    priority: {
                                      type: 'integer',
                                      format: 'int32',
                                      description: 'The priority of the rule. The value can be between 100 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.'
                                    },
                                    direction: {
                                      description: 'The direction of the rule. The direction specifies if rule will be evaluated on incoming or outgoing traffic.',
                                      type: 'string',
                                      enum: [ 'Inbound', 'Outbound' ],
                                      'x-ms-enum': {
                                        name: 'SecurityRuleDirection',
                                        modelAsString: true
                                      }
                                    },
                                    provisioningState: {
                                      readOnly: true,
                                      description: 'The provisioning state of the security rule resource.',
                                      type: 'string',
                                      enum: [
                                        'Succeeded',
                                        'Updating',
                                        'Deleting',
                                        'Failed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'ProvisioningState',
                                        modelAsString: true
                                      }
                                    }
                                  },
                                  required: [ 'protocol', 'access', 'direction' ]
                                },
                                name: {
                                  type: 'string',
                                  description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                },
                                etag: {
                                  readOnly: true,
                                  type: 'string',
                                  description: 'A unique read-only string that changes whenever the resource is updated.'
                                },
                                type: {
                                  type: 'string',
                                  description: 'The type of the resource.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    }
                                  },
                                  description: 'Reference to another subresource.',
                                  'x-ms-azure-resource': true
                                }
                              ],
                              description: 'Network security rule.'
                            },
                            description: 'The default security rules of network security group.'
                          },
                          networkInterfaces: {
                            readOnly: true,
                            type: 'array',
                            items: &lt;ref *3&gt; {
                              properties: {
                                extendedLocation: {
                                  description: 'The extended location of the network interface.',
                                  properties: {
                                    name: {
                                      type: 'string',
                                      description: 'The name of the extended location.'
                                    },
                                    type: {
                                      description: 'The type of the extended location.',
                                      type: 'string',
                                      enum: [ 'EdgeZone' ],
                                      'x-ms-enum': {
                                        name: 'ExtendedLocationTypes',
                                        modelAsString: true
                                      }
                                    }
                                  }
                                },
                                properties: {
                                  'x-ms-client-flatten': true,
                                  description: 'Properties of the network interface.',
                                  properties: {
                                    virtualMachine: {
                                      description: 'The reference to a virtual machine.',
                                      readOnly: true,
                                      properties: {
                                        id: {
                                          type: 'string',
                                          description: 'Resource ID.'
                                        }
                                      },
                                      'x-ms-azure-resource': true
                                    },
                                    networkSecurityGroup: {
                                      description: 'The reference to the NetworkSecurityGroup resource.',
                                      properties: [Circular *1],
                                      allOf: [
                                        {
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            },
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
                                            location: {
                                              type: 'string',
                                              description: 'Resource location.'
                                            },
                                            tags: {
                                              type: 'object',
                                              additionalProperties: { type: 'string' },
                                              description: 'Resource tags.'
                                            }
                                          },
                                          description: 'Common resource representation.',
                                          'x-ms-azure-resource': true
                                        }
                                      ]
                                    },
                                    privateEndpoint: {
                                      readOnly: true,
                                      description: 'A reference to the private endpoint to which the network interface is linked.',
                                      properties: {
                                        extendedLocation: {
                                          description: 'The extended location of the load balancer.',
                                          properties: {
                                            name: {
                                              type: 'string',
                                              description: 'The name of the extended location.'
                                            },
                                            type: {
                                              description: 'The type of the extended location.',
                                              type: 'string',
                                              enum: [ 'EdgeZone' ],
                                              'x-ms-enum': {
                                                name: 'ExtendedLocationTypes',
                                                modelAsString: true
                                              }
                                            }
                                          }
                                        },
                                        properties: {
                                          'x-ms-client-flatten': true,
                                          description: 'Properties of the private endpoint.',
                                          properties: {
                                            subnet: {
                                              description: 'The ID of the subnet from which the private IP will be allocated.',
                                              properties: [Circular *2],
                                              allOf: [
                                                {
                                                  properties: [Object],
                                                  description: 'Reference to another subresource.',
                                                  'x-ms-azure-resource': true
                                                }
                                              ]
                                            },
                                            networkInterfaces: {
                                              type: 'array',
                                              readOnly: true,
                                              items: [Circular *3],
                                              description: 'An array of references to the network interfaces created for this private endpoint.'
                                            },
                                            provisioningState: {
                                              readOnly: true,
                                              description: 'The provisioning state of the private endpoint resource.',
                                              type: 'string',
                                              enum: [
                                                'Succeeded',
                                                'Updating',
                                                'Deleting',
                                                'Failed'
                                              ],
                                              'x-ms-enum': {
                                                name: 'ProvisioningState',
                                                modelAsString: true
                                              }
                                            },
                                            privateLinkServiceConnections: {
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  properties: [Object],
                                                  name: [Object],
                                                  type: [Object],
                                                  etag: [Object]
                                                },
                                                allOf: [ [Object] ],
                                                description: 'PrivateLinkServiceConnection resource.'
                                              },
                                              description: 'A grouping of information about the connection to the remote resource.'
                                            },
                                            manualPrivateLinkServiceConnections: {
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  properties: [Object],
                                                  name: [Object],
                                                  type: [Object],
                                                  etag: [Object]
                                                },
                                                allOf: [ [Object] ],
                                                description: 'PrivateLinkServiceConnection resource.'
                                              },
                                              description: 'A grouping of information about the connection to the remote resource. Used when the network admin does not have access to approve connections to the remote resource.'
                                            },
                                            customDnsConfigs: {
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  fqdn: [Object],
                                                  ipAddresses: [Object]
                                                },
                                                description: 'Contains custom Dns resolution configuration from customer.'
                                              },
                                              description: 'An array of custom dns configurations.'
                                            },
                                            applicationSecurityGroups: {
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  properties: [Object],
                                                  etag: [Object]
                                                },
                                                allOf: [ [Object] ],
                                                description: 'An application security group in a resource group.'
                                              },
                                              description: 'Application security groups in which the private endpoint IP configuration is included.'
                                            },
                                            ipConfigurations: {
                                              type: 'array',
                                              items: {
                                                type: 'object',
                                                properties: {
                                                  properties: [Object],
                                                  name: [Object],
                                                  type: [Object],
                                                  etag: [Object]
                                                },
                                                description: 'An IP Configuration of the private endpoint.'
                                              },
                                              description: "A list of IP configurations of the private endpoint. This will be used to map to the First Party Service's endpoints."
                                            },
                                            customNetworkInterfaceName: {
                                              type: 'string',
                                              description: 'The custom name of the network interface attached to the private endpoint.'
                                            }
                                          }
                                        },
                                        etag: {
                                          readOnly: true,
                                          type: 'string',
                                          description: 'A unique read-only string that changes whenever the resource is updated.'
                                        }
                                      },
                                      allOf: [
                                        {
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            },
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
                                            location: {
                                              type: 'string',
                                              description: 'Resource location.'
                                            },
                                            tags: {
                                              type: 'object',
                                              additionalProperties: { type: 'string' },
                                              description: 'Resource tags.'
                                            }
                                          },
                                          description: 'Common resource representation.',
                                          'x-ms-azure-resource': true
                                        }
                                      ]
                                    },
                                    ipConfigurations: {
                                      type: 'array',
                                      items: {
                                        properties: {
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Network interface IP configuration properties.',
                                            properties: {
                                              gatewayLoadBalancer: {
                                                description: 'The reference to gateway load balancer frontend IP.',
                                                properties: { id: [Object] },
                                                'x-ms-azure-resource': true
                                              },
                                              virtualNetworkTaps: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'Virtual Network Tap resource.'
                                                },
                                                description: 'The reference to Virtual Network Taps.'
                                              },
                                              applicationGatewayBackendAddressPools: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'Backend Address Pool of an application gateway.'
                                                },
                                                description: 'The reference to ApplicationGatewayBackendAddressPool resource.'
                                              },
                                              loadBalancerBackendAddressPools: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'Pool of backend IP addresses.'
                                                },
                                                description: 'The reference to LoadBalancerBackendAddressPool resource.'
                                              },
                                              loadBalancerInboundNatRules: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'Inbound NAT rule of the load balancer.'
                                                },
                                                description: 'A list of references of LoadBalancerInboundNatRules.'
                                              },
                                              privateIPAddress: {
                                                type: 'string',
                                                description: 'Private IP address of the IP configuration.'
                                              },
                                              privateIPAllocationMethod: {
                                                description: 'The private IP address allocation method.',
                                                type: 'string',
                                                enum: [ 'Static', 'Dynamic' ],
                                                'x-ms-enum': {
                                                  name: 'IPAllocationMethod',
                                                  modelAsString: true
                                                }
                                              },
                                              privateIPAddressVersion: {
                                                description: 'Whether the specific IP configuration is IPv4 or IPv6. Default is IPv4.',
                                                type: 'string',
                                                enum: [ 'IPv4', 'IPv6' ],
                                                'x-ms-enum': {
                                                  name: 'IPVersion',
                                                  modelAsString: true
                                                }
                                              },
                                              subnet: {
                                                description: 'Subnet bound to the IP configuration.',
                                                properties: [Circular *2],
                                                allOf: [ [Object] ]
                                              },
                                              primary: {
                                                type: 'boolean',
                                                description: 'Whether this is a primary customer address on the network interface.'
                                              },
                                              publicIPAddress: {
                                                description: 'Public IP address bound to the IP configuration.',
                                                properties: {
                                                  extendedLocation: [Object],
                                                  sku: [Object],
                                                  properties: [Object],
                                                  etag: [Object],
                                                  zones: [Object]
                                                },
                                                allOf: [ [Object] ]
                                              },
                                              applicationSecurityGroups: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'An application security group in a resource group.'
                                                },
                                                description: 'Application security groups in which the IP configuration is included.'
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the network interface IP configuration.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              },
                                              privateLinkConnectionProperties: {
                                                description: 'PrivateLinkConnection properties for the network interface.',
                                                readOnly: true,
                                                properties: {
                                                  groupId: [Object],
                                                  requiredMemberName: [Object],
                                                  fqdns: [Object]
                                                }
                                              }
                                            }
                                          },
                                          name: {
                                            type: 'string',
                                            description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          },
                                          type: {
                                            type: 'string',
                                            description: 'Resource type.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              }
                                            },
                                            description: 'Reference to another subresource.',
                                            'x-ms-azure-resource': true
                                          }
                                        ],
                                        description: 'IPConfiguration in a network interface.'
                                      },
                                      description: 'A list of IPConfigurations of the network interface.'
                                    },
                                    tapConfigurations: {
                                      readOnly: true,
                                      type: 'array',
                                      items: {
                                        properties: {
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Properties of the Virtual Network Tap configuration.',
                                            properties: {
                                              virtualNetworkTap: {
                                                description: 'The reference to the Virtual Network Tap resource.',
                                                properties: {
                                                  properties: [Object],
                                                  etag: [Object]
                                                },
                                                allOf: [ [Object] ]
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the network interface tap configuration resource.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              }
                                            }
                                          },
                                          name: {
                                            type: 'string',
                                            description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          },
                                          type: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'Sub Resource type.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              }
                                            },
                                            description: 'Reference to another subresource.',
                                            'x-ms-azure-resource': true
                                          }
                                        ],
                                        description: 'Tap configuration in a Network Interface.'
                                      },
                                      description: 'A list of TapConfigurations of the network interface.'
                                    },
                                    dnsSettings: {
                                      description: 'The DNS settings in network interface.',
                                      properties: {
                                        dnsServers: {
                                          type: 'array',
                                          items: { type: 'string' },
                                          description: "List of DNS servers IP addresses. Use 'AzureProvidedDNS' to switch to azure provided DNS resolution. 'AzureProvidedDNS' value cannot be combined with other IPs, it must be the only value in dnsServers collection."
                                        },
                                        appliedDnsServers: {
                                          readOnly: true,
                                          type: 'array',
                                          items: { type: 'string' },
                                          description: 'If the VM that uses this NIC is part of an Availability Set, then this list will have the union of all DNS servers from all NICs that are part of the Availability Set. This property is what is configured on each of those VMs.'
                                        },
                                        internalDnsNameLabel: {
                                          type: 'string',
                                          description: 'Relative DNS name for this NIC used for internal communications between VMs in the same virtual network.'
                                        },
                                        internalFqdn: {
                                          readOnly: true,
                                          type: 'string',
                                          description: 'Fully qualified DNS name supporting internal communications between VMs in the same virtual network.'
                                        },
                                        internalDomainNameSuffix: {
                                          readOnly: true,
                                          type: 'string',
                                          description: 'Even if internalDnsNameLabel is not specified, a DNS entry is created for the primary NIC of the VM. This DNS name can be constructed by concatenating the VM name with the value of internalDomainNameSuffix.'
                                        }
                                      }
                                    },
                                    macAddress: {
                                      readOnly: true,
                                      type: 'string',
                                      description: 'The MAC address of the network interface.'
                                    },
                                    primary: {
                                      readOnly: true,
                                      type: 'boolean',
                                      description: 'Whether this is a primary network interface on a virtual machine.'
                                    },
                                    vnetEncryptionSupported: {
                                      readOnly: true,
                                      type: 'boolean',
                                      description: 'Whether the virtual machine this nic is attached to supports encryption.'
                                    },
                                    enableAcceleratedNetworking: {
                                      type: 'boolean',
                                      description: 'If the network interface is configured for accelerated networking. Not applicable to VM sizes which require accelerated networking.'
                                    },
                                    enableIPForwarding: {
                                      type: 'boolean',
                                      description: 'Indicates whether IP forwarding is enabled on this network interface.'
                                    },
                                    hostedWorkloads: {
                                      type: 'array',
                                      items: { type: 'string' },
                                      readOnly: true,
                                      description: 'A list of references to linked BareMetal resources.'
                                    },
                                    dscpConfiguration: {
                                      description: 'A reference to the dscp configuration to which the network interface is linked.',
                                      readOnly: true,
                                      properties: {
                                        id: {
                                          type: 'string',
                                          description: 'Resource ID.'
                                        }
                                      },
                                      'x-ms-azure-resource': true
                                    },
                                    resourceGuid: {
                                      readOnly: true,
                                      type: 'string',
                                      description: 'The resource GUID property of the network interface resource.'
                                    },
                                    provisioningState: {
                                      readOnly: true,
                                      description: 'The provisioning state of the network interface resource.',
                                      type: 'string',
                                      enum: [
                                        'Succeeded',
                                        'Updating',
                                        'Deleting',
                                        'Failed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'ProvisioningState',
                                        modelAsString: true
                                      }
                                    },
                                    workloadType: {
                                      type: 'string',
                                      description: 'WorkloadType of the NetworkInterface for BareMetal resources'
                                    },
                                    nicType: {
                                      type: 'string',
                                      description: 'Type of Network Interface resource.',
                                      enum: [ 'Standard', 'Elastic' ],
                                      'x-ms-enum': {
                                        name: 'NetworkInterfaceNicType',
                                        modelAsString: true
                                      }
                                    },
                                    privateLinkService: {
                                      description: 'Privatelinkservice of the network interface resource.',
                                      properties: {
                                        extendedLocation: {
                                          description: 'The extended location of the load balancer.',
                                          properties: {
                                            name: {
                                              type: 'string',
                                              description: 'The name of the extended location.'
                                            },
                                            type: {
                                              description: 'The type of the extended location.',
                                              type: 'string',
                                              enum: [ 'EdgeZone' ],
                                              'x-ms-enum': {
                                                name: 'ExtendedLocationTypes',
                                                modelAsString: true
                                              }
                                            }
                                          }
                                        },
                                        properties: {
                                          'x-ms-client-flatten': true,
                                          description: 'Properties of the private link service.',
                                          properties: {
                                            loadBalancerFrontendIpConfigurations: {
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  properties: [Object],
                                                  name: [Object],
                                                  etag: [Object],
                                                  type: [Object],
                                                  zones: [Object]
                                                },
                                                allOf: [ [Object] ],
                                                description: 'Frontend IP address of the load balancer.'
                                              },
                                              description: 'An array of references to the load balancer IP configurations.'
                                            },
                                            ipConfigurations: {
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  properties: [Object],
                                                  name: [Object],
                                                  etag: [Object],
                                                  type: [Object]
                                                },
                                                allOf: [ [Object] ],
                                                description: 'The private link service ip configuration.'
                                              },
                                              description: 'An array of private link service IP configurations.'
                                            },
                                            networkInterfaces: {
                                              type: 'array',
                                              readOnly: true,
                                              items: [Circular *3],
                                              description: 'An array of references to the network interfaces created for this private link service.'
                                            },
                                            provisioningState: {
                                              readOnly: true,
                                              description: 'The provisioning state of the private link service resource.',
                                              type: 'string',
                                              enum: [
                                                'Succeeded',
                                                'Updating',
                                                'Deleting',
                                                'Failed'
                                              ],
                                              'x-ms-enum': {
                                                name: 'ProvisioningState',
                                                modelAsString: true
                                              }
                                            },
                                            privateEndpointConnections: {
                                              readOnly: true,
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  properties: [Object],
                                                  name: [Object],
                                                  type: [Object],
                                                  etag: [Object]
                                                },
                                                allOf: [ [Object] ],
                                                description: 'PrivateEndpointConnection resource.'
                                              },
                                              description: 'An array of list about connections to the private endpoint.'
                                            },
                                            visibility: {
                                              allOf: [
                                                {
                                                  properties: [Object],
                                                  description: 'The base resource set for visibility and auto-approval.'
                                                }
                                              ],
                                              description: 'The visibility list of the private link service.'
                                            },
                                            autoApproval: {
                                              allOf: [
                                                {
                                                  properties: [Object],
                                                  description: 'The base resource set for visibility and auto-approval.'
                                                }
                                              ],
                                              description: 'The auto-approval list of the private link service.'
                                            },
                                            fqdns: {
                                              type: 'array',
                                              items: { type: 'string' },
                                              description: 'The list of Fqdn.'
                                            },
                                            alias: {
                                              readOnly: true,
                                              type: 'string',
                                              description: 'The alias of the private link service.'
                                            },
                                            enableProxyProtocol: {
                                              type: 'boolean',
                                              description: 'Whether the private link service is enabled for proxy protocol or not.'
                                            }
                                          }
                                        },
                                        etag: {
                                          readOnly: true,
                                          type: 'string',
                                          description: 'A unique read-only string that changes whenever the resource is updated.'
                                        }
                                      },
                                      allOf: [
                                        {
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            },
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
                                            location: {
                                              type: 'string',
                                              description: 'Resource location.'
                                            },
                                            tags: {
                                              type: 'object',
                                              additionalProperties: { type: 'string' },
                                              description: 'Resource tags.'
                                            }
                                          },
                                          description: 'Common resource representation.',
                                          'x-ms-azure-resource': true
                                        }
                                      ]
                                    },
                                    migrationPhase: {
                                      type: 'string',
                                      description: 'Migration phase of Network Interface resource.',
                                      enum: [
                                        'None',
                                        'Prepare',
                                        'Commit',
                                        'Abort',
                                        'Committed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'NetworkInterfaceMigrationPhase',
                                        modelAsString: true
                                      }
                                    },
                                    auxiliaryMode: {
                                      type: 'string',
                                      description: 'Auxiliary mode of Network Interface resource.',
                                      enum: [
                                        'None',
                                        'MaxConnections',
                                        'Floating'
                                      ],
                                      'x-ms-enum': {
                                        name: 'NetworkInterfaceAuxiliaryMode',
                                        modelAsString: true
                                      }
                                    }
                                  }
                                },
                                etag: {
                                  readOnly: true,
                                  type: 'string',
                                  description: 'A unique read-only string that changes whenever the resource is updated.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    },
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
                                    location: {
                                      type: 'string',
                                      description: 'Resource location.'
                                    },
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
                              description: 'A network interface in a resource group.'
                            },
                            description: 'A collection of references to network interfaces.'
                          },
                          subnets: {
                            readOnly: true,
                            type: 'array',
                            items: [Circular *4],
                            description: 'A collection of references to subnets.'
                          },
                          flowLogs: {
                            readOnly: true,
                            type: 'array',
                            items: {
                              properties: {
                                properties: {
                                  'x-ms-client-flatten': true,
                                  description: 'Properties of the flow log.',
                                  required: [ 'targetResourceId', 'storageId' ],
                                  properties: {
                                    targetResourceId: {
                                      description: 'ID of network security group to which flow log will be applied.',
                                      type: 'string'
                                    },
                                    targetResourceGuid: {
                                      readOnly: true,
                                      description: 'Guid of network security group to which flow log will be applied.',
                                      type: 'string'
                                    },
                                    storageId: {
                                      description: 'ID of the storage account which is used to store the flow log.',
                                      type: 'string'
                                    },
                                    enabled: {
                                      description: 'Flag to enable/disable flow logging.',
                                      type: 'boolean'
                                    },
                                    retentionPolicy: {
                                      description: 'Parameters that define the retention policy for flow log.',
                                      properties: {
                                        days: {
                                          description: 'Number of days to retain flow log records.',
                                          type: 'integer',
                                          format: 'int32',
                                          default: 0
                                        },
                                        enabled: {
                                          description: 'Flag to enable/disable retention.',
                                          type: 'boolean',
                                          default: false
                                        }
                                      }
                                    },
                                    format: {
                                      description: 'Parameters that define the flow log format.',
                                      properties: {
                                        type: {
                                          type: 'string',
                                          description: 'The file type of flow log.',
                                          enum: [ 'JSON' ],
                                          'x-ms-enum': {
                                            name: 'FlowLogFormatType',
                                            modelAsString: true
                                          }
                                        },
                                        version: {
                                          description: 'The version (revision) of the flow log.',
                                          type: 'integer',
                                          format: 'int32',
                                          default: 0
                                        }
                                      }
                                    },
                                    flowAnalyticsConfiguration: {
                                      description: 'Parameters that define the configuration of traffic analytics.',
                                      properties: {
                                        networkWatcherFlowAnalyticsConfiguration: {
                                          description: 'Parameters that define the configuration of traffic analytics.',
                                          properties: {
                                            enabled: {
                                              description: 'Flag to enable/disable traffic analytics.',
                                              type: 'boolean'
                                            },
                                            workspaceId: {
                                              description: 'The resource guid of the attached workspace.',
                                              type: 'string'
                                            },
                                            workspaceRegion: {
                                              description: 'The location of the attached workspace.',
                                              type: 'string'
                                            },
                                            workspaceResourceId: {
                                              description: 'Resource Id of the attached workspace.',
                                              type: 'string'
                                            },
                                            trafficAnalyticsInterval: {
                                              description: 'The interval in minutes which would decide how frequently TA service should do flow analytics.',
                                              type: 'integer',
                                              format: 'int32'
                                            }
                                          }
                                        }
                                      }
                                    },
                                    provisioningState: {
                                      readOnly: true,
                                      description: 'The provisioning state of the flow log.',
                                      type: 'string',
                                      enum: [
                                        'Succeeded',
                                        'Updating',
                                        'Deleting',
                                        'Failed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'ProvisioningState',
                                        modelAsString: true
                                      }
                                    }
                                  }
                                },
                                etag: {
                                  readOnly: true,
                                  type: 'string',
                                  description: 'A unique read-only string that changes whenever the resource is updated.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    },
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
                                    location: {
                                      type: 'string',
                                      description: 'Resource location.'
                                    },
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
                              description: 'A flow log resource.'
                            },
                            description: 'A collection of references to flow log resources.'
                          },
                          resourceGuid: {
                            readOnly: true,
                            type: 'string',
                            description: 'The resource GUID property of the network security group resource.'
                          },
                          provisioningState: {
                            readOnly: true,
                            description: 'The provisioning state of the network security group resource.',
                            type: 'string',
                            enum: [
                              'Succeeded',
                              'Updating',
                              'Deleting',
                              'Failed'
                            ],
                            'x-ms-enum': {
                              name: 'ProvisioningState',
                              modelAsString: true
                            }
                          }
                        }
                      },
                      etag: {
                        readOnly: true,
                        type: 'string',
                        description: 'A unique read-only string that changes whenever the resource is updated.'
                      }
                    },
                    allOf: [
                      {
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource ID.'
                          },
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
                          location: {
                            type: 'string',
                            description: 'Resource location.'
                          },
                          tags: {
                            type: 'object',
                            additionalProperties: { type: 'string' },
                            description: 'Resource tags.'
                          }
                        },
                        description: 'Common resource representation.',
                        'x-ms-azure-resource': true
                      }
                    ]
                  },
                  routeTable: {
                    description: 'The reference to the RouteTable resource.',
                    properties: {
                      properties: {
                        'x-ms-client-flatten': true,
                        description: 'Properties of the route table.',
                        properties: {
                          routes: {
                            type: 'array',
                            items: {
                              properties: {
                                properties: {
                                  'x-ms-client-flatten': true,
                                  description: 'Properties of the route.',
                                  properties: {
                                    addressPrefix: {
                                      type: 'string',
                                      description: 'The destination CIDR to which the route applies.'
                                    },
                                    nextHopType: {
                                      description: 'The type of Azure hop the packet should be sent to.',
                                      type: 'string',
                                      enum: [
                                        'VirtualNetworkGateway',
                                        'VnetLocal',
                                        'Internet',
                                        'VirtualAppliance',
                                        'None'
                                      ],
                                      'x-ms-enum': {
                                        name: 'RouteNextHopType',
                                        modelAsString: true
                                      }
                                    },
                                    nextHopIpAddress: {
                                      type: 'string',
                                      description: 'The IP address packets should be forwarded to. Next hop values are only allowed in routes where the next hop type is VirtualAppliance.'
                                    },
                                    provisioningState: {
                                      readOnly: true,
                                      description: 'The provisioning state of the route resource.',
                                      type: 'string',
                                      enum: [
                                        'Succeeded',
                                        'Updating',
                                        'Deleting',
                                        'Failed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'ProvisioningState',
                                        modelAsString: true
                                      }
                                    },
                                    hasBgpOverride: {
                                      type: 'boolean',
                                      description: 'A value indicating whether this route overrides overlapping BGP routes regardless of LPM.'
                                    }
                                  },
                                  required: [ 'nextHopType' ]
                                },
                                name: {
                                  type: 'string',
                                  description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                },
                                etag: {
                                  readOnly: true,
                                  type: 'string',
                                  description: 'A unique read-only string that changes whenever the resource is updated.'
                                },
                                type: {
                                  type: 'string',
                                  description: 'The type of the resource.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    }
                                  },
                                  description: 'Reference to another subresource.',
                                  'x-ms-azure-resource': true
                                }
                              ],
                              description: 'Route resource.'
                            },
                            description: 'Collection of routes contained within a route table.'
                          },
                          subnets: {
                            readOnly: true,
                            type: 'array',
                            items: [Circular *4],
                            description: 'A collection of references to subnets.'
                          },
                          disableBgpRoutePropagation: {
                            type: 'boolean',
                            description: 'Whether to disable the routes learned by BGP on that route table. True means disable.'
                          },
                          provisioningState: {
                            readOnly: true,
                            description: 'The provisioning state of the route table resource.',
                            type: 'string',
                            enum: [
                              'Succeeded',
                              'Updating',
                              'Deleting',
                              'Failed'
                            ],
                            'x-ms-enum': {
                              name: 'ProvisioningState',
                              modelAsString: true
                            }
                          },
                          resourceGuid: {
                            type: 'string',
                            readOnly: true,
                            description: 'The resource GUID property of the route table.'
                          }
                        }
                      },
                      etag: {
                        readOnly: true,
                        type: 'string',
                        description: 'A unique read-only string that changes whenever the resource is updated.'
                      }
                    },
                    allOf: [
                      {
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource ID.'
                          },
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
                          location: {
                            type: 'string',
                            description: 'Resource location.'
                          },
                          tags: {
                            type: 'object',
                            additionalProperties: { type: 'string' },
                            description: 'Resource tags.'
                          }
                        },
                        description: 'Common resource representation.',
                        'x-ms-azure-resource': true
                      }
                    ]
                  },
                  natGateway: {
                    description: 'Nat gateway associated with this subnet.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  serviceEndpoints: {
                    type: 'array',
                    items: {
                      properties: {
                        service: {
                          type: 'string',
                          description: 'The type of the endpoint service.'
                        },
                        locations: {
                          type: 'array',
                          items: { type: 'string' },
                          description: 'A list of locations.'
                        },
                        provisioningState: {
                          readOnly: true,
                          description: 'The provisioning state of the service endpoint resource.',
                          type: 'string',
                          enum: [
                            'Succeeded',
                            'Updating',
                            'Deleting',
                            'Failed'
                          ],
                          'x-ms-enum': {
                            name: 'ProvisioningState',
                            modelAsString: true
                          }
                        }
                      },
                      description: 'The service endpoint properties.'
                    },
                    description: 'An array of service endpoints.'
                  },
                  serviceEndpointPolicies: {
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the service end point policy.',
                          properties: {
                            serviceEndpointPolicyDefinitions: {
                              type: 'array',
                              items: {
                                properties: {
                                  properties: {
                                    'x-ms-client-flatten': true,
                                    description: 'Properties of the service endpoint policy definition.',
                                    properties: {
                                      description: {
                                        type: 'string',
                                        description: 'A description for this rule. Restricted to 140 chars.'
                                      },
                                      service: {
                                        type: 'string',
                                        description: 'Service endpoint name.'
                                      },
                                      serviceResources: {
                                        type: 'array',
                                        items: { type: 'string' },
                                        description: 'A list of service resources.'
                                      },
                                      provisioningState: {
                                        readOnly: true,
                                        description: 'The provisioning state of the service endpoint policy definition resource.',
                                        type: 'string',
                                        enum: [
                                          'Succeeded',
                                          'Updating',
                                          'Deleting',
                                          'Failed'
                                        ],
                                        'x-ms-enum': {
                                          name: 'ProvisioningState',
                                          modelAsString: true
                                        }
                                      }
                                    }
                                  },
                                  name: {
                                    type: 'string',
                                    description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                  },
                                  etag: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'A unique read-only string that changes whenever the resource is updated.'
                                  },
                                  type: {
                                    type: 'string',
                                    description: 'The type of the resource.'
                                  }
                                },
                                allOf: [
                                  {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource ID.'
                                      }
                                    },
                                    description: 'Reference to another subresource.',
                                    'x-ms-azure-resource': true
                                  }
                                ],
                                description: 'Service Endpoint policy definitions.'
                              },
                              description: 'A collection of service endpoint policy definitions of the service endpoint policy.'
                            },
                            subnets: {
                              readOnly: true,
                              type: 'array',
                              items: [Circular *4],
                              description: 'A collection of references to subnets.'
                            },
                            resourceGuid: {
                              type: 'string',
                              readOnly: true,
                              description: 'The resource GUID property of the service endpoint policy resource.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the service endpoint policy resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            },
                            serviceAlias: {
                              type: 'string',
                              description: 'The alias indicating if the policy belongs to a service'
                            },
                            contextualServiceEndpointPolicies: {
                              type: 'array',
                              items: { type: 'string' },
                              description: 'A collection of contextual service endpoint policy.'
                            }
                          }
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        },
                        kind: {
                          readOnly: true,
                          type: 'string',
                          description: 'Kind of service endpoint policy. This is metadata used for the Azure portal experience.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            },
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
                            location: {
                              type: 'string',
                              description: 'Resource location.'
                            },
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
                      description: 'Service End point policy resource.'
                    },
                    description: 'An array of service endpoint policies.'
                  },
                  privateEndpoints: {
                    readOnly: true,
                    type: 'array',
                    items: {
                      properties: &lt;ref *5&gt; {
                        extendedLocation: {
                          description: 'The extended location of the load balancer.',
                          properties: {
                            name: {
                              type: 'string',
                              description: 'The name of the extended location.'
                            },
                            type: {
                              description: 'The type of the extended location.',
                              type: 'string',
                              enum: [ 'EdgeZone' ],
                              'x-ms-enum': {
                                name: 'ExtendedLocationTypes',
                                modelAsString: true
                              }
                            }
                          }
                        },
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the private endpoint.',
                          properties: {
                            subnet: {
                              description: 'The ID of the subnet from which the private IP will be allocated.',
                              properties: [Circular *2],
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    }
                                  },
                                  description: 'Reference to another subresource.',
                                  'x-ms-azure-resource': true
                                }
                              ]
                            },
                            networkInterfaces: {
                              type: 'array',
                              readOnly: true,
                              items: &lt;ref *3&gt; {
                                properties: {
                                  extendedLocation: {
                                    description: 'The extended location of the network interface.',
                                    properties: {
                                      name: {
                                        type: 'string',
                                        description: 'The name of the extended location.'
                                      },
                                      type: {
                                        description: 'The type of the extended location.',
                                        type: 'string',
                                        enum: [ 'EdgeZone' ],
                                        'x-ms-enum': {
                                          name: 'ExtendedLocationTypes',
                                          modelAsString: true
                                        }
                                      }
                                    }
                                  },
                                  properties: {
                                    'x-ms-client-flatten': true,
                                    description: 'Properties of the network interface.',
                                    properties: {
                                      virtualMachine: {
                                        description: 'The reference to a virtual machine.',
                                        readOnly: true,
                                        properties: {
                                          id: {
                                            type: 'string',
                                            description: 'Resource ID.'
                                          }
                                        },
                                        'x-ms-azure-resource': true
                                      },
                                      networkSecurityGroup: {
                                        description: 'The reference to the NetworkSecurityGroup resource.',
                                        properties: &lt;ref *1&gt; {
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Properties of the network security group.',
                                            properties: {
                                              flushConnection: {
                                                type: 'boolean',
                                                description: 'When enabled, flows created from Network Security Group connections will be re-evaluated when rules are updates. Initial enablement will trigger re-evaluation.'
                                              },
                                              securityRules: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'Network security rule.'
                                                },
                                                description: 'A collection of security rules of the network security group.'
                                              },
                                              defaultSecurityRules: {
                                                readOnly: true,
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'Network security rule.'
                                                },
                                                description: 'The default security rules of network security group.'
                                              },
                                              networkInterfaces: {
                                                readOnly: true,
                                                type: 'array',
                                                items: [Circular *3],
                                                description: 'A collection of references to network interfaces.'
                                              },
                                              subnets: {
                                                readOnly: true,
                                                type: 'array',
                                                items: [Circular *4],
                                                description: 'A collection of references to subnets.'
                                              },
                                              flowLogs: {
                                                readOnly: true,
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'A flow log resource.'
                                                },
                                                description: 'A collection of references to flow log resources.'
                                              },
                                              resourceGuid: {
                                                readOnly: true,
                                                type: 'string',
                                                description: 'The resource GUID property of the network security group resource.'
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the network security group resource.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              }
                                            }
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              },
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
                                              location: {
                                                type: 'string',
                                                description: 'Resource location.'
                                              },
                                              tags: {
                                                type: 'object',
                                                additionalProperties: { type: 'string' },
                                                description: 'Resource tags.'
                                              }
                                            },
                                            description: 'Common resource representation.',
                                            'x-ms-azure-resource': true
                                          }
                                        ]
                                      },
                                      privateEndpoint: {
                                        readOnly: true,
                                        description: 'A reference to the private endpoint to which the network interface is linked.',
                                        properties: [Circular *5],
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              },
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
                                              location: {
                                                type: 'string',
                                                description: 'Resource location.'
                                              },
                                              tags: {
                                                type: 'object',
                                                additionalProperties: { type: 'string' },
                                                description: 'Resource tags.'
                                              }
                                            },
                                            description: 'Common resource representation.',
                                            'x-ms-azure-resource': true
                                          }
                                        ]
                                      },
                                      ipConfigurations: {
                                        type: 'array',
                                        items: {
                                          properties: {
                                            properties: {
                                              'x-ms-client-flatten': true,
                                              description: 'Network interface IP configuration properties.',
                                              properties: {
                                                gatewayLoadBalancer: {
                                                  description: 'The reference to gateway load balancer frontend IP.',
                                                  properties: [Object],
                                                  'x-ms-azure-resource': true
                                                },
                                                virtualNetworkTaps: {
                                                  type: 'array',
                                                  items: [Object],
                                                  description: 'The reference to Virtual Network Taps.'
                                                },
                                                applicationGatewayBackendAddressPools: {
                                                  type: 'array',
                                                  items: [Object],
                                                  description: 'The reference to ApplicationGatewayBackendAddressPool resource.'
                                                },
                                                loadBalancerBackendAddressPools: {
                                                  type: 'array',
                                                  items: [Object],
                                                  description: 'The reference to LoadBalancerBackendAddressPool resource.'
                                                },
                                                loadBalancerInboundNatRules: {
                                                  type: 'array',
                                                  items: [Object],
                                                  description: 'A list of references of LoadBalancerInboundNatRules.'
                                                },
                                                privateIPAddress: {
                                                  type: 'string',
                                                  description: 'Private IP address of the IP configuration.'
                                                },
                                                privateIPAllocationMethod: {
                                                  description: 'The private IP address allocation method.',
                                                  type: 'string',
                                                  enum: [Array],
                                                  'x-ms-enum': [Object]
                                                },
                                                privateIPAddressVersion: {
                                                  description: 'Whether the specific IP configuration is IPv4 or IPv6. Default is IPv4.',
                                                  type: 'string',
                                                  enum: [Array],
                                                  'x-ms-enum': [Object]
                                                },
                                                subnet: {
                                                  description: 'Subnet bound to the IP configuration.',
                                                  properties: [Circular *2],
                                                  allOf: [Array]
                                                },
                                                primary: {
                                                  type: 'boolean',
                                                  description: 'Whether this is a primary customer address on the network interface.'
                                                },
                                                publicIPAddress: {
                                                  description: 'Public IP address bound to the IP configuration.',
                                                  properties: [Object],
                                                  allOf: [Array]
                                                },
                                                applicationSecurityGroups: {
                                                  type: 'array',
                                                  items: [Object],
                                                  description: 'Application security groups in which the IP configuration is included.'
                                                },
                                                provisioningState: {
                                                  readOnly: true,
                                                  description: 'The provisioning state of the network interface IP configuration.',
                                                  type: 'string',
                                                  enum: [Array],
                                                  'x-ms-enum': [Object]
                                                },
                                                privateLinkConnectionProperties: {
                                                  description: 'PrivateLinkConnection properties for the network interface.',
                                                  readOnly: true,
                                                  properties: [Object]
                                                }
                                              }
                                            },
                                            name: {
                                              type: 'string',
                                              description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                            },
                                            etag: {
                                              readOnly: true,
                                              type: 'string',
                                              description: 'A unique read-only string that changes whenever the resource is updated.'
                                            },
                                            type: {
                                              type: 'string',
                                              description: 'Resource type.'
                                            }
                                          },
                                          allOf: [
                                            {
                                              properties: {
                                                id: {
                                                  type: 'string',
                                                  description: 'Resource ID.'
                                                }
                                              },
                                              description: 'Reference to another subresource.',
                                              'x-ms-azure-resource': true
                                            }
                                          ],
                                          description: 'IPConfiguration in a network interface.'
                                        },
                                        description: 'A list of IPConfigurations of the network interface.'
                                      },
                                      tapConfigurations: {
                                        readOnly: true,
                                        type: 'array',
                                        items: {
                                          properties: {
                                            properties: {
                                              'x-ms-client-flatten': true,
                                              description: 'Properties of the Virtual Network Tap configuration.',
                                              properties: {
                                                virtualNetworkTap: {
                                                  description: 'The reference to the Virtual Network Tap resource.',
                                                  properties: [Object],
                                                  allOf: [Array]
                                                },
                                                provisioningState: {
                                                  readOnly: true,
                                                  description: 'The provisioning state of the network interface tap configuration resource.',
                                                  type: 'string',
                                                  enum: [Array],
                                                  'x-ms-enum': [Object]
                                                }
                                              }
                                            },
                                            name: {
                                              type: 'string',
                                              description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                            },
                                            etag: {
                                              readOnly: true,
                                              type: 'string',
                                              description: 'A unique read-only string that changes whenever the resource is updated.'
                                            },
                                            type: {
                                              readOnly: true,
                                              type: 'string',
                                              description: 'Sub Resource type.'
                                            }
                                          },
                                          allOf: [
                                            {
                                              properties: {
                                                id: {
                                                  type: 'string',
                                                  description: 'Resource ID.'
                                                }
                                              },
                                              description: 'Reference to another subresource.',
                                              'x-ms-azure-resource': true
                                            }
                                          ],
                                          description: 'Tap configuration in a Network Interface.'
                                        },
                                        description: 'A list of TapConfigurations of the network interface.'
                                      },
                                      dnsSettings: {
                                        description: 'The DNS settings in network interface.',
                                        properties: {
                                          dnsServers: {
                                            type: 'array',
                                            items: { type: 'string' },
                                            description: "List of DNS servers IP addresses. Use 'AzureProvidedDNS' to switch to azure provided DNS resolution. 'AzureProvidedDNS' value cannot be combined with other IPs, it must be the only value in dnsServers collection."
                                          },
                                          appliedDnsServers: {
                                            readOnly: true,
                                            type: 'array',
                                            items: { type: 'string' },
                                            description: 'If the VM that uses this NIC is part of an Availability Set, then this list will have the union of all DNS servers from all NICs that are part of the Availability Set. This property is what is configured on each of those VMs.'
                                          },
                                          internalDnsNameLabel: {
                                            type: 'string',
                                            description: 'Relative DNS name for this NIC used for internal communications between VMs in the same virtual network.'
                                          },
                                          internalFqdn: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'Fully qualified DNS name supporting internal communications between VMs in the same virtual network.'
                                          },
                                          internalDomainNameSuffix: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'Even if internalDnsNameLabel is not specified, a DNS entry is created for the primary NIC of the VM. This DNS name can be constructed by concatenating the VM name with the value of internalDomainNameSuffix.'
                                          }
                                        }
                                      },
                                      macAddress: {
                                        readOnly: true,
                                        type: 'string',
                                        description: 'The MAC address of the network interface.'
                                      },
                                      primary: {
                                        readOnly: true,
                                        type: 'boolean',
                                        description: 'Whether this is a primary network interface on a virtual machine.'
                                      },
                                      vnetEncryptionSupported: {
                                        readOnly: true,
                                        type: 'boolean',
                                        description: 'Whether the virtual machine this nic is attached to supports encryption.'
                                      },
                                      enableAcceleratedNetworking: {
                                        type: 'boolean',
                                        description: 'If the network interface is configured for accelerated networking. Not applicable to VM sizes which require accelerated networking.'
                                      },
                                      enableIPForwarding: {
                                        type: 'boolean',
                                        description: 'Indicates whether IP forwarding is enabled on this network interface.'
                                      },
                                      hostedWorkloads: {
                                        type: 'array',
                                        items: { type: 'string' },
                                        readOnly: true,
                                        description: 'A list of references to linked BareMetal resources.'
                                      },
                                      dscpConfiguration: {
                                        description: 'A reference to the dscp configuration to which the network interface is linked.',
                                        readOnly: true,
                                        properties: {
                                          id: {
                                            type: 'string',
                                            description: 'Resource ID.'
                                          }
                                        },
                                        'x-ms-azure-resource': true
                                      },
                                      resourceGuid: {
                                        readOnly: true,
                                        type: 'string',
                                        description: 'The resource GUID property of the network interface resource.'
                                      },
                                      provisioningState: {
                                        readOnly: true,
                                        description: 'The provisioning state of the network interface resource.',
                                        type: 'string',
                                        enum: [
                                          'Succeeded',
                                          'Updating',
                                          'Deleting',
                                          'Failed'
                                        ],
                                        'x-ms-enum': {
                                          name: 'ProvisioningState',
                                          modelAsString: true
                                        }
                                      },
                                      workloadType: {
                                        type: 'string',
                                        description: 'WorkloadType of the NetworkInterface for BareMetal resources'
                                      },
                                      nicType: {
                                        type: 'string',
                                        description: 'Type of Network Interface resource.',
                                        enum: [ 'Standard', 'Elastic' ],
                                        'x-ms-enum': {
                                          name: 'NetworkInterfaceNicType',
                                          modelAsString: true
                                        }
                                      },
                                      privateLinkService: {
                                        description: 'Privatelinkservice of the network interface resource.',
                                        properties: {
                                          extendedLocation: {
                                            description: 'The extended location of the load balancer.',
                                            properties: {
                                              name: {
                                                type: 'string',
                                                description: 'The name of the extended location.'
                                              },
                                              type: {
                                                description: 'The type of the extended location.',
                                                type: 'string',
                                                enum: [ 'EdgeZone' ],
                                                'x-ms-enum': {
                                                  name: 'ExtendedLocationTypes',
                                                  modelAsString: true
                                                }
                                              }
                                            }
                                          },
                                          properties: {
                                            'x-ms-client-flatten': true,
                                            description: 'Properties of the private link service.',
                                            properties: {
                                              loadBalancerFrontendIpConfigurations: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'Frontend IP address of the load balancer.'
                                                },
                                                description: 'An array of references to the load balancer IP configurations.'
                                              },
                                              ipConfigurations: {
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'The private link service ip configuration.'
                                                },
                                                description: 'An array of private link service IP configurations.'
                                              },
                                              networkInterfaces: {
                                                type: 'array',
                                                readOnly: true,
                                                items: [Circular *3],
                                                description: 'An array of references to the network interfaces created for this private link service.'
                                              },
                                              provisioningState: {
                                                readOnly: true,
                                                description: 'The provisioning state of the private link service resource.',
                                                type: 'string',
                                                enum: [
                                                  'Succeeded',
                                                  'Updating',
                                                  'Deleting',
                                                  'Failed'
                                                ],
                                                'x-ms-enum': {
                                                  name: 'ProvisioningState',
                                                  modelAsString: true
                                                }
                                              },
                                              privateEndpointConnections: {
                                                readOnly: true,
                                                type: 'array',
                                                items: {
                                                  properties: [Object],
                                                  allOf: [Array],
                                                  description: 'PrivateEndpointConnection resource.'
                                                },
                                                description: 'An array of list about connections to the private endpoint.'
                                              },
                                              visibility: {
                                                allOf: [ [Object] ],
                                                description: 'The visibility list of the private link service.'
                                              },
                                              autoApproval: {
                                                allOf: [ [Object] ],
                                                description: 'The auto-approval list of the private link service.'
                                              },
                                              fqdns: {
                                                type: 'array',
                                                items: { type: 'string' },
                                                description: 'The list of Fqdn.'
                                              },
                                              alias: {
                                                readOnly: true,
                                                type: 'string',
                                                description: 'The alias of the private link service.'
                                              },
                                              enableProxyProtocol: {
                                                type: 'boolean',
                                                description: 'Whether the private link service is enabled for proxy protocol or not.'
                                              }
                                            }
                                          },
                                          etag: {
                                            readOnly: true,
                                            type: 'string',
                                            description: 'A unique read-only string that changes whenever the resource is updated.'
                                          }
                                        },
                                        allOf: [
                                          {
                                            properties: {
                                              id: {
                                                type: 'string',
                                                description: 'Resource ID.'
                                              },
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
                                              location: {
                                                type: 'string',
                                                description: 'Resource location.'
                                              },
                                              tags: {
                                                type: 'object',
                                                additionalProperties: { type: 'string' },
                                                description: 'Resource tags.'
                                              }
                                            },
                                            description: 'Common resource representation.',
                                            'x-ms-azure-resource': true
                                          }
                                        ]
                                      },
                                      migrationPhase: {
                                        type: 'string',
                                        description: 'Migration phase of Network Interface resource.',
                                        enum: [
                                          'None',
                                          'Prepare',
                                          'Commit',
                                          'Abort',
                                          'Committed'
                                        ],
                                        'x-ms-enum': {
                                          name: 'NetworkInterfaceMigrationPhase',
                                          modelAsString: true
                                        }
                                      },
                                      auxiliaryMode: {
                                        type: 'string',
                                        description: 'Auxiliary mode of Network Interface resource.',
                                        enum: [
                                          'None',
                                          'MaxConnections',
                                          'Floating'
                                        ],
                                        'x-ms-enum': {
                                          name: 'NetworkInterfaceAuxiliaryMode',
                                          modelAsString: true
                                        }
                                      }
                                    }
                                  },
                                  etag: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'A unique read-only string that changes whenever the resource is updated.'
                                  }
                                },
                                allOf: [
                                  {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource ID.'
                                      },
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
                                      location: {
                                        type: 'string',
                                        description: 'Resource location.'
                                      },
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
                                description: 'A network interface in a resource group.'
                              },
                              description: 'An array of references to the network interfaces created for this private endpoint.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the private endpoint resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            },
                            privateLinkServiceConnections: {
                              type: 'array',
                              items: {
                                properties: {
                                  properties: {
                                    'x-ms-client-flatten': true,
                                    description: 'Properties of the private link service connection.',
                                    properties: {
                                      provisioningState: {
                                        readOnly: true,
                                        description: 'The provisioning state of the private link service connection resource.',
                                        type: 'string',
                                        enum: [
                                          'Succeeded',
                                          'Updating',
                                          'Deleting',
                                          'Failed'
                                        ],
                                        'x-ms-enum': {
                                          name: 'ProvisioningState',
                                          modelAsString: true
                                        }
                                      },
                                      privateLinkServiceId: {
                                        type: 'string',
                                        description: 'The resource id of private link service.'
                                      },
                                      groupIds: {
                                        type: 'array',
                                        items: { type: 'string' },
                                        description: 'The ID(s) of the group(s) obtained from the remote resource that this private endpoint should connect to.'
                                      },
                                      requestMessage: {
                                        type: 'string',
                                        description: 'A message passed to the owner of the remote resource with this connection request. Restricted to 140 chars.'
                                      },
                                      privateLinkServiceConnectionState: {
                                        description: 'A collection of read-only information about the state of the connection to the remote resource.',
                                        properties: {
                                          status: {
                                            type: 'string',
                                            description: 'Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.'
                                          },
                                          description: {
                                            type: 'string',
                                            description: 'The reason for approval/rejection of the connection.'
                                          },
                                          actionsRequired: {
                                            type: 'string',
                                            description: 'A message indicating if changes on the service provider require any updates on the consumer.'
                                          }
                                        }
                                      }
                                    }
                                  },
                                  name: {
                                    type: 'string',
                                    description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                  },
                                  type: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'The resource type.'
                                  },
                                  etag: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'A unique read-only string that changes whenever the resource is updated.'
                                  }
                                },
                                allOf: [
                                  {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource ID.'
                                      }
                                    },
                                    description: 'Reference to another subresource.',
                                    'x-ms-azure-resource': true
                                  }
                                ],
                                description: 'PrivateLinkServiceConnection resource.'
                              },
                              description: 'A grouping of information about the connection to the remote resource.'
                            },
                            manualPrivateLinkServiceConnections: {
                              type: 'array',
                              items: {
                                properties: {
                                  properties: {
                                    'x-ms-client-flatten': true,
                                    description: 'Properties of the private link service connection.',
                                    properties: {
                                      provisioningState: {
                                        readOnly: true,
                                        description: 'The provisioning state of the private link service connection resource.',
                                        type: 'string',
                                        enum: [
                                          'Succeeded',
                                          'Updating',
                                          'Deleting',
                                          'Failed'
                                        ],
                                        'x-ms-enum': {
                                          name: 'ProvisioningState',
                                          modelAsString: true
                                        }
                                      },
                                      privateLinkServiceId: {
                                        type: 'string',
                                        description: 'The resource id of private link service.'
                                      },
                                      groupIds: {
                                        type: 'array',
                                        items: { type: 'string' },
                                        description: 'The ID(s) of the group(s) obtained from the remote resource that this private endpoint should connect to.'
                                      },
                                      requestMessage: {
                                        type: 'string',
                                        description: 'A message passed to the owner of the remote resource with this connection request. Restricted to 140 chars.'
                                      },
                                      privateLinkServiceConnectionState: {
                                        description: 'A collection of read-only information about the state of the connection to the remote resource.',
                                        properties: {
                                          status: {
                                            type: 'string',
                                            description: 'Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.'
                                          },
                                          description: {
                                            type: 'string',
                                            description: 'The reason for approval/rejection of the connection.'
                                          },
                                          actionsRequired: {
                                            type: 'string',
                                            description: 'A message indicating if changes on the service provider require any updates on the consumer.'
                                          }
                                        }
                                      }
                                    }
                                  },
                                  name: {
                                    type: 'string',
                                    description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                                  },
                                  type: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'The resource type.'
                                  },
                                  etag: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'A unique read-only string that changes whenever the resource is updated.'
                                  }
                                },
                                allOf: [
                                  {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource ID.'
                                      }
                                    },
                                    description: 'Reference to another subresource.',
                                    'x-ms-azure-resource': true
                                  }
                                ],
                                description: 'PrivateLinkServiceConnection resource.'
                              },
                              description: 'A grouping of information about the connection to the remote resource. Used when the network admin does not have access to approve connections to the remote resource.'
                            },
                            customDnsConfigs: {
                              type: 'array',
                              items: {
                                properties: {
                                  fqdn: {
                                    type: 'string',
                                    description: 'Fqdn that resolves to private endpoint ip address.'
                                  },
                                  ipAddresses: {
                                    type: 'array',
                                    items: { type: 'string' },
                                    description: 'A list of private ip addresses of the private endpoint.'
                                  }
                                },
                                description: 'Contains custom Dns resolution configuration from customer.'
                              },
                              description: 'An array of custom dns configurations.'
                            },
                            applicationSecurityGroups: {
                              type: 'array',
                              items: {
                                properties: {
                                  properties: {
                                    'x-ms-client-flatten': true,
                                    description: 'Properties of the application security group.',
                                    properties: {
                                      resourceGuid: {
                                        readOnly: true,
                                        type: 'string',
                                        description: 'The resource GUID property of the application security group resource. It uniquely identifies a resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.'
                                      },
                                      provisioningState: {
                                        readOnly: true,
                                        description: 'The provisioning state of the application security group resource.',
                                        type: 'string',
                                        enum: [
                                          'Succeeded',
                                          'Updating',
                                          'Deleting',
                                          'Failed'
                                        ],
                                        'x-ms-enum': {
                                          name: 'ProvisioningState',
                                          modelAsString: true
                                        }
                                      }
                                    }
                                  },
                                  etag: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'A unique read-only string that changes whenever the resource is updated.'
                                  }
                                },
                                allOf: [
                                  {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource ID.'
                                      },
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
                                      location: {
                                        type: 'string',
                                        description: 'Resource location.'
                                      },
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
                                description: 'An application security group in a resource group.'
                              },
                              description: 'Application security groups in which the private endpoint IP configuration is included.'
                            },
                            ipConfigurations: {
                              type: 'array',
                              items: {
                                type: 'object',
                                properties: {
                                  properties: {
                                    'x-ms-client-flatten': true,
                                    description: 'Properties of private endpoint IP configurations.',
                                    type: 'object',
                                    properties: {
                                      groupId: {
                                        type: 'string',
                                        description: 'The ID of a group obtained from the remote resource that this private endpoint should connect to.'
                                      },
                                      memberName: {
                                        type: 'string',
                                        description: 'The member name of a group obtained from the remote resource that this private endpoint should connect to.'
                                      },
                                      privateIPAddress: {
                                        type: 'string',
                                        description: "A private ip address obtained from the private endpoint's subnet."
                                      }
                                    }
                                  },
                                  name: {
                                    type: 'string',
                                    description: 'The name of the resource that is unique within a resource group.'
                                  },
                                  type: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'The resource type.'
                                  },
                                  etag: {
                                    readOnly: true,
                                    type: 'string',
                                    description: 'A unique read-only string that changes whenever the resource is updated.'
                                  }
                                },
                                description: 'An IP Configuration of the private endpoint.'
                              },
                              description: "A list of IP configurations of the private endpoint. This will be used to map to the First Party Service's endpoints."
                            },
                            customNetworkInterfaceName: {
                              type: 'string',
                              description: 'The custom name of the network interface attached to the private endpoint.'
                            }
                          }
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            },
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
                            location: {
                              type: 'string',
                              description: 'Resource location.'
                            },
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
                      description: 'Private endpoint resource.'
                    },
                    description: 'An array of references to private endpoints.'
                  },
                  ipConfigurations: {
                    readOnly: true,
                    type: 'array',
                    items: {
                      properties: &lt;ref *6&gt; {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the IP configuration.',
                          properties: {
                            privateIPAddress: {
                              type: 'string',
                              description: 'The private IP address of the IP configuration.'
                            },
                            privateIPAllocationMethod: {
                              description: 'The private IP address allocation method.',
                              default: 'Dynamic',
                              type: 'string',
                              enum: [ 'Static', 'Dynamic' ],
                              'x-ms-enum': {
                                name: 'IPAllocationMethod',
                                modelAsString: true
                              }
                            },
                            subnet: {
                              description: 'The reference to the subnet resource.',
                              properties: [Circular *2],
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    }
                                  },
                                  description: 'Reference to another subresource.',
                                  'x-ms-azure-resource': true
                                }
                              ]
                            },
                            publicIPAddress: {
                              description: 'The reference to the public IP resource.',
                              properties: &lt;ref *7&gt; {
                                extendedLocation: {
                                  description: 'The extended location of the public ip address.',
                                  properties: {
                                    name: {
                                      type: 'string',
                                      description: 'The name of the extended location.'
                                    },
                                    type: {
                                      description: 'The type of the extended location.',
                                      type: 'string',
                                      enum: [ 'EdgeZone' ],
                                      'x-ms-enum': {
                                        name: 'ExtendedLocationTypes',
                                        modelAsString: true
                                      }
                                    }
                                  }
                                },
                                sku: {
                                  description: 'The public IP address SKU.',
                                  properties: {
                                    name: {
                                      type: 'string',
                                      description: 'Name of a public IP address SKU.',
                                      enum: [ 'Basic', 'Standard' ],
                                      'x-ms-enum': {
                                        name: 'PublicIPAddressSkuName',
                                        modelAsString: true
                                      }
                                    },
                                    tier: {
                                      type: 'string',
                                      description: 'Tier of a public IP address SKU.',
                                      enum: [ 'Regional', 'Global' ],
                                      'x-ms-enum': {
                                        name: 'PublicIPAddressSkuTier',
                                        modelAsString: true
                                      }
                                    }
                                  }
                                },
                                properties: {
                                  'x-ms-client-flatten': true,
                                  description: 'Public IP address properties.',
                                  properties: {
                                    publicIPAllocationMethod: {
                                      description: 'The public IP address allocation method.',
                                      type: 'string',
                                      enum: [ 'Static', 'Dynamic' ],
                                      'x-ms-enum': {
                                        name: 'IPAllocationMethod',
                                        modelAsString: true
                                      }
                                    },
                                    publicIPAddressVersion: {
                                      description: 'The public IP address version.',
                                      type: 'string',
                                      enum: [ 'IPv4', 'IPv6' ],
                                      'x-ms-enum': {
                                        name: 'IPVersion',
                                        modelAsString: true
                                      }
                                    },
                                    ipConfiguration: {
                                      readOnly: true,
                                      description: 'The IP configuration associated with the public IP address.',
                                      properties: [Circular *6],
                                      allOf: [
                                        {
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            }
                                          },
                                          description: 'Reference to another subresource.',
                                          'x-ms-azure-resource': true
                                        }
                                      ]
                                    },
                                    dnsSettings: {
                                      description: 'The FQDN of the DNS record associated with the public IP address.',
                                      properties: {
                                        domainNameLabel: {
                                          type: 'string',
                                          description: 'The domain name label. The concatenation of the domain name label and the regionalized DNS zone make up the fully qualified domain name associated with the public IP address. If a domain name label is specified, an A DNS record is created for the public IP in the Microsoft Azure DNS system.'
                                        },
                                        fqdn: {
                                          type: 'string',
                                          description: 'The Fully Qualified Domain Name of the A DNS record associated with the public IP. This is the concatenation of the domainNameLabel and the regionalized DNS zone.'
                                        },
                                        reverseFqdn: {
                                          type: 'string',
                                          description: 'The reverse FQDN. A user-visible, fully qualified domain name that resolves to this public IP address. If the reverseFqdn is specified, then a PTR DNS record is created pointing from the IP address in the in-addr.arpa domain to the reverse FQDN.'
                                        }
                                      }
                                    },
                                    ddosSettings: {
                                      description: 'The DDoS protection custom policy associated with the public IP address.',
                                      properties: {
                                        ddosCustomPolicy: {
                                          readOnly: false,
                                          description: 'The DDoS custom policy associated with the public IP.',
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            }
                                          },
                                          'x-ms-azure-resource': true
                                        },
                                        protectionCoverage: {
                                          readOnly: false,
                                          type: 'string',
                                          enum: [ 'Basic', 'Standard' ],
                                          'x-ms-enum': {
                                            name: 'DdosSettingsProtectionCoverage',
                                            modelAsString: true
                                          },
                                          description: 'The DDoS protection policy customizability of the public IP. Only standard coverage will have the ability to be customized.'
                                        },
                                        protectedIP: {
                                          readOnly: false,
                                          type: 'boolean',
                                          description: 'Enables DDoS protection on the public IP.'
                                        }
                                      }
                                    },
                                    ipTags: {
                                      type: 'array',
                                      items: {
                                        properties: {
                                          ipTagType: {
                                            type: 'string',
                                            description: 'The IP tag type. Example: FirstPartyUsage.'
                                          },
                                          tag: {
                                            type: 'string',
                                            description: 'The value of the IP tag associated with the public IP. Example: SQL.'
                                          }
                                        },
                                        description: 'Contains the IpTag associated with the object.'
                                      },
                                      description: 'The list of tags associated with the public IP address.'
                                    },
                                    ipAddress: {
                                      type: 'string',
                                      description: 'The IP address associated with the public IP address resource.'
                                    },
                                    publicIPPrefix: {
                                      description: 'The Public IP Prefix this Public IP Address should be allocated from.',
                                      properties: {
                                        id: {
                                          type: 'string',
                                          description: 'Resource ID.'
                                        }
                                      },
                                      'x-ms-azure-resource': true
                                    },
                                    idleTimeoutInMinutes: {
                                      type: 'integer',
                                      format: 'int32',
                                      description: 'The idle timeout of the public IP address.'
                                    },
                                    resourceGuid: {
                                      readOnly: true,
                                      type: 'string',
                                      description: 'The resource GUID property of the public IP address resource.'
                                    },
                                    provisioningState: {
                                      readOnly: true,
                                      description: 'The provisioning state of the public IP address resource.',
                                      type: 'string',
                                      enum: [
                                        'Succeeded',
                                        'Updating',
                                        'Deleting',
                                        'Failed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'ProvisioningState',
                                        modelAsString: true
                                      }
                                    },
                                    servicePublicIPAddress: {
                                      description: 'The service public IP address of the public IP address resource.',
                                      properties: [Circular *7],
                                      allOf: [
                                        {
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            },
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
                                            location: {
                                              type: 'string',
                                              description: 'Resource location.'
                                            },
                                            tags: {
                                              type: 'object',
                                              additionalProperties: { type: 'string' },
                                              description: 'Resource tags.'
                                            }
                                          },
                                          description: 'Common resource representation.',
                                          'x-ms-azure-resource': true
                                        }
                                      ]
                                    },
                                    natGateway: {
                                      description: 'The NatGateway for the Public IP address.',
                                      properties: {
                                        sku: {
                                          description: 'The nat gateway SKU.',
                                          properties: {
                                            name: {
                                              type: 'string',
                                              description: 'Name of Nat Gateway SKU.',
                                              enum: [ 'Standard' ],
                                              'x-ms-enum': {
                                                name: 'NatGatewaySkuName',
                                                modelAsString: true
                                              }
                                            }
                                          }
                                        },
                                        properties: {
                                          'x-ms-client-flatten': true,
                                          description: 'Nat Gateway properties.',
                                          properties: {
                                            idleTimeoutInMinutes: {
                                              type: 'integer',
                                              format: 'int32',
                                              description: 'The idle timeout of the nat gateway.'
                                            },
                                            publicIpAddresses: {
                                              type: 'array',
                                              items: {
                                                properties: { id: [Object] },
                                                description: 'Reference to another subresource.',
                                                'x-ms-azure-resource': true
                                              },
                                              description: 'An array of public ip addresses associated with the nat gateway resource.'
                                            },
                                            publicIpPrefixes: {
                                              type: 'array',
                                              items: {
                                                properties: { id: [Object] },
                                                description: 'Reference to another subresource.',
                                                'x-ms-azure-resource': true
                                              },
                                              description: 'An array of public ip prefixes associated with the nat gateway resource.'
                                            },
                                            subnets: {
                                              readOnly: true,
                                              type: 'array',
                                              items: {
                                                properties: { id: [Object] },
                                                description: 'Reference to another subresource.',
                                                'x-ms-azure-resource': true
                                              },
                                              description: 'An array of references to the subnets using this nat gateway resource.'
                                            },
                                            resourceGuid: {
                                              readOnly: true,
                                              type: 'string',
                                              description: 'The resource GUID property of the NAT gateway resource.'
                                            },
                                            provisioningState: {
                                              readOnly: true,
                                              description: 'The provisioning state of the NAT gateway resource.',
                                              type: 'string',
                                              enum: [
                                                'Succeeded',
                                                'Updating',
                                                'Deleting',
                                                'Failed'
                                              ],
                                              'x-ms-enum': {
                                                name: 'ProvisioningState',
                                                modelAsString: true
                                              }
                                            }
                                          }
                                        },
                                        zones: {
                                          type: 'array',
                                          items: { type: 'string' },
                                          description: 'A list of availability zones denoting the zone in which Nat Gateway should be deployed.'
                                        },
                                        etag: {
                                          readOnly: true,
                                          type: 'string',
                                          description: 'A unique read-only string that changes whenever the resource is updated.'
                                        }
                                      },
                                      allOf: [
                                        {
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            },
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
                                            location: {
                                              type: 'string',
                                              description: 'Resource location.'
                                            },
                                            tags: {
                                              type: 'object',
                                              additionalProperties: { type: 'string' },
                                              description: 'Resource tags.'
                                            }
                                          },
                                          description: 'Common resource representation.',
                                          'x-ms-azure-resource': true
                                        }
                                      ]
                                    },
                                    migrationPhase: {
                                      type: 'string',
                                      description: 'Migration phase of Public IP Address.',
                                      enum: [
                                        'None',
                                        'Prepare',
                                        'Commit',
                                        'Abort',
                                        'Committed'
                                      ],
                                      'x-ms-enum': {
                                        name: 'PublicIPAddressMigrationPhase',
                                        modelAsString: true
                                      }
                                    },
                                    linkedPublicIPAddress: {
                                      description: 'The linked public IP address of the public IP address resource.',
                                      properties: [Circular *7],
                                      allOf: [
                                        {
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource ID.'
                                            },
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
                                            location: {
                                              type: 'string',
                                              description: 'Resource location.'
                                            },
                                            tags: {
                                              type: 'object',
                                              additionalProperties: { type: 'string' },
                                              description: 'Resource tags.'
                                            }
                                          },
                                          description: 'Common resource representation.',
                                          'x-ms-azure-resource': true
                                        }
                                      ]
                                    },
                                    deleteOption: {
                                      type: 'string',
                                      description: 'Specify what happens to the public IP address when the VM using it is deleted',
                                      enum: [ 'Delete', 'Detach' ],
                                      'x-ms-enum': {
                                        name: 'DeleteOptions',
                                        modelAsString: true
                                      }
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
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    },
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
                                    location: {
                                      type: 'string',
                                      description: 'Resource location.'
                                    },
                                    tags: {
                                      type: 'object',
                                      additionalProperties: { type: 'string' },
                                      description: 'Resource tags.'
                                    }
                                  },
                                  description: 'Common resource representation.',
                                  'x-ms-azure-resource': true
                                }
                              ]
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the IP configuration resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            }
                          }
                        },
                        name: {
                          type: 'string',
                          description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'IP configuration.'
                    },
                    description: 'An array of references to the network interface IP configurations using subnet.'
                  },
                  ipConfigurationProfiles: {
                    readOnly: true,
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the IP configuration profile.',
                          properties: {
                            subnet: {
                              description: 'The reference to the subnet resource to create a container network interface ip configuration.',
                              properties: [Circular *2],
                              allOf: [
                                {
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource ID.'
                                    }
                                  },
                                  description: 'Reference to another subresource.',
                                  'x-ms-azure-resource': true
                                }
                              ]
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the IP configuration profile resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            }
                          }
                        },
                        name: {
                          type: 'string',
                          description: 'The name of the resource. This name can be used to access the resource.'
                        },
                        type: {
                          readOnly: true,
                          type: 'string',
                          description: 'Sub Resource type.'
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'IP configuration profile child resource.'
                    },
                    description: 'Array of IP configuration profiles which reference this subnet.'
                  },
                  ipAllocations: {
                    type: 'array',
                    items: {
                      properties: {
                        id: { type: 'string', description: 'Resource ID.' }
                      },
                      description: 'Reference to another subresource.',
                      'x-ms-azure-resource': true
                    },
                    description: 'Array of IpAllocation which reference this subnet.'
                  },
                  resourceNavigationLinks: {
                    readOnly: true,
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Resource navigation link properties format.',
                          properties: {
                            linkedResourceType: {
                              type: 'string',
                              description: 'Resource type of the linked resource.'
                            },
                            link: {
                              type: 'string',
                              description: 'Link to the external resource.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the resource navigation link resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            }
                          }
                        },
                        name: {
                          type: 'string',
                          description: 'Name of the resource that is unique within a resource group. This name can be used to access the resource.'
                        },
                        id: {
                          type: 'string',
                          readOnly: true,
                          description: 'Resource navigation link identifier.'
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        },
                        type: {
                          readOnly: true,
                          type: 'string',
                          description: 'Resource type.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'ResourceNavigationLink resource.'
                    },
                    description: 'An array of references to the external resources using subnet.'
                  },
                  serviceAssociationLinks: {
                    readOnly: true,
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Resource navigation link properties format.',
                          properties: {
                            linkedResourceType: {
                              type: 'string',
                              description: 'Resource type of the linked resource.'
                            },
                            link: {
                              type: 'string',
                              description: 'Link to the external resource.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the service association link resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            },
                            allowDelete: {
                              type: 'boolean',
                              description: 'If true, the resource can be deleted.'
                            },
                            locations: {
                              type: 'array',
                              items: { type: 'string' },
                              description: 'A list of locations.'
                            }
                          }
                        },
                        name: {
                          type: 'string',
                          description: 'Name of the resource that is unique within a resource group. This name can be used to access the resource.'
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        },
                        type: {
                          readOnly: true,
                          type: 'string',
                          description: 'Resource type.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'ServiceAssociationLink resource.'
                    },
                    description: 'An array of references to services injecting into this subnet.'
                  },
                  delegations: {
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the subnet.',
                          properties: {
                            serviceName: {
                              type: 'string',
                              description: 'The name of the service to whom the subnet should be delegated (e.g. Microsoft.Sql/servers).'
                            },
                            actions: {
                              readOnly: true,
                              type: 'array',
                              items: { type: 'string' },
                              description: 'The actions permitted to the service upon delegation.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the service delegation resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            }
                          }
                        },
                        name: {
                          type: 'string',
                          description: 'The name of the resource that is unique within a subnet. This name can be used to access the resource.'
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        },
                        type: {
                          type: 'string',
                          description: 'Resource type.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'Details the service to which the subnet is delegated.'
                    },
                    description: 'An array of references to the delegations on the subnet.'
                  },
                  purpose: {
                    type: 'string',
                    readOnly: true,
                    description: 'A read-only string identifying the intention of use for this subnet based on delegations and other user-defined properties.'
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the subnet resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  },
                  privateEndpointNetworkPolicies: {
                    type: 'string',
                    default: 'Disabled',
                    description: 'Enable or Disable apply network policies on private end point in the subnet.',
                    enum: [ 'Enabled', 'Disabled' ],
                    'x-ms-enum': {
                      name: 'VirtualNetworkPrivateEndpointNetworkPolicies',
                      modelAsString: true
                    }
                  },
                  privateLinkServiceNetworkPolicies: {
                    type: 'string',
                    default: 'Enabled',
                    description: 'Enable or Disable apply network policies on private link service in the subnet.',
                    enum: [ 'Enabled', 'Disabled' ],
                    'x-ms-enum': {
                      name: 'VirtualNetworkPrivateLinkServiceNetworkPolicies',
                      modelAsString: true
                    }
                  },
                  applicationGatewayIpConfigurations: {
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the application gateway IP configuration.',
                          properties: {
                            subnet: {
                              description: 'Reference to the subnet resource. A subnet from where application gateway gets its private address.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
                              },
                              'x-ms-azure-resource': true
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the application gateway IP configuration resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            }
                          }
                        },
                        name: {
                          type: 'string',
                          description: 'Name of the IP configuration that is unique within an Application Gateway.'
                        },
                        etag: {
                          readOnly: true,
                          type: 'string',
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
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'IP configuration of an application gateway. Currently 1 public and 1 private IP configuration is allowed.'
                    },
                    description: 'Application gateway IP configurations of virtual network resource.'
                  }
                }
              },
              name: {
                type: 'string',
                description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
              },
              etag: {
                readOnly: true,
                type: 'string',
                description: 'A unique read-only string that changes whenever the resource is updated.'
              },
              type: { type: 'string', description: 'Resource type.' }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'Subnet in a virtual network resource.'
          },
          description: 'A list of subnets in a Virtual Network.'
        },
        virtualNetworkPeerings: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the virtual network peering.',
                properties: {
                  allowVirtualNetworkAccess: {
                    type: 'boolean',
                    description: 'Whether the VMs in the local virtual network space would be able to access the VMs in remote virtual network space.'
                  },
                  allowForwardedTraffic: {
                    type: 'boolean',
                    description: 'Whether the forwarded traffic from the VMs in the local virtual network will be allowed/disallowed in remote virtual network.'
                  },
                  allowGatewayTransit: {
                    type: 'boolean',
                    description: 'If gateway links can be used in remote virtual networking to link to this virtual network.'
                  },
                  useRemoteGateways: {
                    type: 'boolean',
                    description: 'If remote gateways can be used on this virtual network. If the flag is set to true, and allowGatewayTransit on remote peering is also true, virtual network will use gateways of remote virtual network for transit. Only one peering can have this flag set to true. This flag cannot be set if virtual network already has a gateway.'
                  },
                  remoteVirtualNetwork: {
                    description: 'The reference to the remote virtual network. The remote virtual network can be in the same or different region (preview). See here to register for the preview and learn more (https://docs.microsoft.com/en-us/azure/virtual-network/virtual-network-create-peering).',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  remoteAddressSpace: {
                    description: 'The reference to the address space peered with the remote virtual network.',
                    properties: {
                      addressPrefixes: {
                        type: 'array',
                        items: { type: 'string' },
                        description: 'A list of address blocks reserved for this virtual network in CIDR notation.'
                      }
                    }
                  },
                  remoteVirtualNetworkAddressSpace: {
                    description: 'The reference to the current address space of the remote virtual network.',
                    properties: {
                      addressPrefixes: {
                        type: 'array',
                        items: { type: 'string' },
                        description: 'A list of address blocks reserved for this virtual network in CIDR notation.'
                      }
                    }
                  },
                  remoteBgpCommunities: {
                    default: null,
                    description: "The reference to the remote virtual network's Bgp Communities.",
                    properties: {
                      virtualNetworkCommunity: {
                        type: 'string',
                        description: 'The BGP community associated with the virtual network.'
                      },
                      regionalCommunity: {
                        type: 'string',
                        readOnly: true,
                        description: 'The BGP community associated with the region of the virtual network.'
                      }
                    },
                    required: [ 'virtualNetworkCommunity' ]
                  },
                  remoteVirtualNetworkEncryption: {
                    readOnly: true,
                    default: null,
                    description: "The reference to the remote virtual network's encryption",
                    type: 'object',
                    properties: {
                      enabled: {
                        type: 'boolean',
                        description: 'Indicates if encryption is enabled on the virtual network.'
                      },
                      enforcement: {
                        type: 'string',
                        description: 'If the encrypted VNet allows VM that does not support encryption',
                        enum: [ 'DropUnencrypted', 'AllowUnencrypted' ],
                        'x-ms-enum': {
                          name: 'VirtualNetworkEncryptionEnforcement',
                          modelAsString: true
                        }
                      }
                    },
                    required: [ 'enabled' ]
                  },
                  peeringState: {
                    type: 'string',
                    description: 'The status of the virtual network peering.',
                    enum: [ 'Initiated', 'Connected', 'Disconnected' ],
                    'x-ms-enum': {
                      name: 'VirtualNetworkPeeringState',
                      modelAsString: true
                    }
                  },
                  peeringSyncLevel: {
                    type: 'string',
                    description: 'The peering sync status of the virtual network peering.',
                    enum: [
                      'FullyInSync',
                      'RemoteNotInSync',
                      'LocalNotInSync',
                      'LocalAndRemoteNotInSync'
                    ],
                    'x-ms-enum': {
                      name: 'VirtualNetworkPeeringLevel',
                      modelAsString: true
                    }
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the virtual network peering resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  },
                  doNotVerifyRemoteGateways: {
                    type: 'boolean',
                    description: 'If we need to verify the provisioning state of the remote gateway.'
                  },
                  resourceGuid: {
                    readOnly: true,
                    type: 'string',
                    description: 'The resourceGuid property of the Virtual Network peering resource.'
                  }
                }
              },
              name: {
                type: 'string',
                description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
              },
              etag: {
                readOnly: true,
                type: 'string',
                description: 'A unique read-only string that changes whenever the resource is updated.'
              },
              type: { type: 'string', description: 'Resource type.' }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'Peerings in a virtual network resource.'
          },
          description: 'A list of peerings in a Virtual Network.'
        },
        resourceGuid: {
          readOnly: true,
          type: 'string',
          description: 'The resourceGuid property of the Virtual Network resource.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the virtual network resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        enableDdosProtection: {
          type: 'boolean',
          default: false,
          description: 'Indicates if DDoS protection is enabled for all the protected resources in the virtual network. It requires a DDoS protection plan associated with the resource.'
        },
        enableVmProtection: {
          type: 'boolean',
          default: false,
          description: 'Indicates if VM protection is enabled for all the subnets in the virtual network.'
        },
        ddosProtectionPlan: {
          default: null,
          description: 'The DDoS protection plan associated with the virtual network.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        bgpCommunities: {
          default: null,
          description: 'Bgp Communities sent over ExpressRoute with each route corresponding to a prefix in this VNET.',
          properties: {
            virtualNetworkCommunity: {
              type: 'string',
              description: 'The BGP community associated with the virtual network.'
            },
            regionalCommunity: {
              type: 'string',
              readOnly: true,
              description: 'The BGP community associated with the region of the virtual network.'
            }
          },
          required: [ 'virtualNetworkCommunity' ]
        },
        encryption: {
          default: null,
          description: 'Indicates if encryption is enabled on virtual network and if VM without encryption is allowed in encrypted VNet.',
          type: 'object',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Indicates if encryption is enabled on the virtual network.'
            },
            enforcement: {
              type: 'string',
              description: 'If the encrypted VNet allows VM that does not support encryption',
              enum: [ 'DropUnencrypted', 'AllowUnencrypted' ],
              'x-ms-enum': {
                name: 'VirtualNetworkEncryptionEnforcement',
                modelAsString: true
              }
            }
          },
          required: [ 'enabled' ]
        },
        ipAllocations: {
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'Array of IpAllocation which reference this VNET.'
        }
      }
    },
    etag: {
      readOnly: true,
      type: 'string',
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
  description: 'Virtual Network resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualNetwork.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
