// docs/Providers/Azure/resources/Network/FirewallPolicy.md
var frontmatter = {
	"id": "FirewallPolicy",
	"title": "FirewallPolicy"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create FirewallPolicy",
			"id": "create-firewall-policy",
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
var contentHtml = `<h1 id="firewall-policy">FirewallPolicy</h1>
<p>Provides a <strong>FirewallPolicy</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-firewall-policy">Create FirewallPolicy</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FirewallPolicy&quot;,
    group: &quot;Network&quot;,
    name: &quot;myFirewallPolicy&quot;,
    properties: () => ({
      tags: { key1: &quot;value1&quot; },
      location: &quot;West US&quot;,
      properties: {
        threatIntelMode: &quot;Alert&quot;,
        threatIntelWhitelist: {
          ipAddresses: [&quot;20.3.4.5&quot;],
          fqdns: [&quot;*.microsoft.com&quot;],
        },
        insights: {
          isEnabled: true,
          retentionDays: 100,
          logAnalyticsResources: {
            workspaces: [
              {
                region: &quot;westus&quot;,
                workspaceId: {
                  id: &quot;/subscriptions/subid/resourcegroups/rg1/providers/microsoft.operationalinsights/workspaces/workspace1&quot;,
                },
              },
              {
                region: &quot;eastus&quot;,
                workspaceId: {
                  id: &quot;/subscriptions/subid/resourcegroups/rg1/providers/microsoft.operationalinsights/workspaces/workspace2&quot;,
                },
              },
            ],
            defaultWorkspaceId: {
              id: &quot;/subscriptions/subid/resourcegroups/rg1/providers/microsoft.operationalinsights/workspaces/defaultWorkspace&quot;,
            },
          },
        },
        snat: { privateRanges: [&quot;IANAPrivateRanges&quot;] },
        sql: { allowSqlRedirect: true },
        dnsSettings: {
          servers: [&quot;30.3.4.5&quot;],
          enableProxy: true,
          requireProxyForNetworkRules: false,
        },
        explicitProxy: {
          enableExplicitProxy: true,
          httpPort: 8087,
          httpsPort: 8087,
          enablePacFile: true,
          pacFilePort: 8087,
          pacFile:
            &quot;https://tinawstorage.file.core.windows.net/?sv=2020-02-10&amp;ss=bfqt&amp;srt=sco&amp;sp=rwdlacuptfx&amp;se=2021-06-04T07:01:12Z&amp;st=2021-06-03T23:01:12Z&amp;sip=68.65.171.11&amp;spr=https&amp;sig=Plsa0RRVpGbY0IETZZOT6znOHcSro71LLTTbzquYPgs%3D&quot;,
        },
        sku: { tier: &quot;Premium&quot; },
        intrusionDetection: {
          mode: &quot;Alert&quot;,
          configuration: {
            signatureOverrides: [{ id: &quot;2525004&quot;, mode: &quot;Deny&quot; }],
            bypassTrafficSettings: [
              {
                name: &quot;bypassRule1&quot;,
                description: &quot;Rule 1&quot;,
                protocol: &quot;TCP&quot;,
                sourceAddresses: [&quot;1.2.3.4&quot;],
                destinationAddresses: [&quot;5.6.7.8&quot;],
                destinationPorts: [&quot;*&quot;],
              },
            ],
          },
        },
        transportSecurity: {
          certificateAuthority: {
            name: &quot;clientcert&quot;,
            keyVaultSecretId: &quot;https://kv/secret&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      workspace: [&quot;myWorkspace&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FirewallPolicy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFirewallPolicy"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">threatIntelMode</span>: <span class="hljs-string">"Alert"</span>,
        <span class="hljs-attr">threatIntelWhitelist</span>: {
          <span class="hljs-attr">ipAddresses</span>: [<span class="hljs-string">"20.3.4.5"</span>],
          <span class="hljs-attr">fqdns</span>: [<span class="hljs-string">"*.microsoft.com"</span>],
        },
        <span class="hljs-attr">insights</span>: {
          <span class="hljs-attr">isEnabled</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">retentionDays</span>: <span class="hljs-number">100</span>,
          <span class="hljs-attr">logAnalyticsResources</span>: {
            <span class="hljs-attr">workspaces</span>: [
              {
                <span class="hljs-attr">region</span>: <span class="hljs-string">"westus"</span>,
                <span class="hljs-attr">workspaceId</span>: {
                  <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourcegroups/rg1/providers/microsoft.operationalinsights/workspaces/workspace1"</span>,
                },
              },
              {
                <span class="hljs-attr">region</span>: <span class="hljs-string">"eastus"</span>,
                <span class="hljs-attr">workspaceId</span>: {
                  <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourcegroups/rg1/providers/microsoft.operationalinsights/workspaces/workspace2"</span>,
                },
              },
            ],
            <span class="hljs-attr">defaultWorkspaceId</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourcegroups/rg1/providers/microsoft.operationalinsights/workspaces/defaultWorkspace"</span>,
            },
          },
        },
        <span class="hljs-attr">snat</span>: { <span class="hljs-attr">privateRanges</span>: [<span class="hljs-string">"IANAPrivateRanges"</span>] },
        <span class="hljs-attr">sql</span>: { <span class="hljs-attr">allowSqlRedirect</span>: <span class="hljs-literal">true</span> },
        <span class="hljs-attr">dnsSettings</span>: {
          <span class="hljs-attr">servers</span>: [<span class="hljs-string">"30.3.4.5"</span>],
          <span class="hljs-attr">enableProxy</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">requireProxyForNetworkRules</span>: <span class="hljs-literal">false</span>,
        },
        <span class="hljs-attr">explicitProxy</span>: {
          <span class="hljs-attr">enableExplicitProxy</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">httpPort</span>: <span class="hljs-number">8087</span>,
          <span class="hljs-attr">httpsPort</span>: <span class="hljs-number">8087</span>,
          <span class="hljs-attr">enablePacFile</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">pacFilePort</span>: <span class="hljs-number">8087</span>,
          <span class="hljs-attr">pacFile</span>:
            <span class="hljs-string">"https://tinawstorage.file.core.windows.net/?sv=2020-02-10&amp;ss=bfqt&amp;srt=sco&amp;sp=rwdlacuptfx&amp;se=2021-06-04T07:01:12Z&amp;st=2021-06-03T23:01:12Z&amp;sip=68.65.171.11&amp;spr=https&amp;sig=Plsa0RRVpGbY0IETZZOT6znOHcSro71LLTTbzquYPgs%3D"</span>,
        },
        <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Premium"</span> },
        <span class="hljs-attr">intrusionDetection</span>: {
          <span class="hljs-attr">mode</span>: <span class="hljs-string">"Alert"</span>,
          <span class="hljs-attr">configuration</span>: {
            <span class="hljs-attr">signatureOverrides</span>: [{ <span class="hljs-attr">id</span>: <span class="hljs-string">"2525004"</span>, <span class="hljs-attr">mode</span>: <span class="hljs-string">"Deny"</span> }],
            <span class="hljs-attr">bypassTrafficSettings</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"bypassRule1"</span>,
                <span class="hljs-attr">description</span>: <span class="hljs-string">"Rule 1"</span>,
                <span class="hljs-attr">protocol</span>: <span class="hljs-string">"TCP"</span>,
                <span class="hljs-attr">sourceAddresses</span>: [<span class="hljs-string">"1.2.3.4"</span>],
                <span class="hljs-attr">destinationAddresses</span>: [<span class="hljs-string">"5.6.7.8"</span>],
                <span class="hljs-attr">destinationPorts</span>: [<span class="hljs-string">"*"</span>],
              },
            ],
          },
        },
        <span class="hljs-attr">transportSecurity</span>: {
          <span class="hljs-attr">certificateAuthority</span>: {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"clientcert"</span>,
            <span class="hljs-attr">keyVaultSecretId</span>: <span class="hljs-string">"https://kv/secret"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">workspace</span>: [<span class="hljs-string">"myWorkspace"</span>],
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../ManagedIdentity/UserAssignedIdentity.md">UserAssignedIdentity</a></li>
<li><a href="../OperationalInsights/Workspace.md">Workspace</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the firewall policy.',
      type: 'object',
      properties: {
        ruleCollectionGroups: {
          type: 'array',
          readOnly: true,
          description: 'List of references to FirewallPolicyRuleCollectionGroups.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the firewall policy resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        basePolicy: {
          readOnly: false,
          description: 'The parent firewall policy from which rules are inherited.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        firewalls: {
          type: 'array',
          readOnly: true,
          description: 'List of references to Azure Firewalls that this Firewall Policy is associated with.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        childPolicies: {
          type: 'array',
          readOnly: true,
          description: 'List of references to Child Firewall Policies.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        threatIntelMode: {
          description: 'The operation mode for Threat Intelligence.',
          type: 'string',
          enum: [ 'Alert', 'Deny', 'Off' ],
          'x-ms-enum': { name: 'AzureFirewallThreatIntelMode', modelAsString: true }
        },
        threatIntelWhitelist: {
          description: 'ThreatIntel Whitelist for Firewall Policy.',
          type: 'object',
          properties: {
            ipAddresses: {
              type: 'array',
              description: 'List of IP addresses for the ThreatIntel Whitelist.',
              items: { type: 'string' }
            },
            fqdns: {
              type: 'array',
              description: 'List of FQDNs for the ThreatIntel Whitelist.',
              items: { type: 'string' }
            }
          }
        },
        insights: {
          description: 'Insights on Firewall Policy.',
          type: 'object',
          properties: {
            isEnabled: {
              type: 'boolean',
              description: 'A flag to indicate if the insights are enabled on the policy.'
            },
            retentionDays: {
              type: 'integer',
              format: 'int32',
              description: 'Number of days the insights should be enabled on the policy.'
            },
            logAnalyticsResources: {
              description: 'Workspaces needed to configure the Firewall Policy Insights.',
              type: 'object',
              properties: {
                workspaces: {
                  type: 'array',
                  description: 'List of workspaces for Firewall Policy Insights.',
                  items: {
                    type: 'object',
                    description: 'Log Analytics Workspace for Firewall Policy Insights.',
                    properties: {
                      region: {
                        type: 'string',
                        description: 'Region to configure the Workspace.'
                      },
                      workspaceId: {
                        description: 'The workspace Id for Firewall Policy Insights.',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource ID.'
                          }
                        },
                        'x-ms-azure-resource': true
                      }
                    }
                  },
                  'x-ms-identifiers': []
                },
                defaultWorkspaceId: {
                  description: 'The default workspace Id for Firewall Policy Insights.',
                  properties: {
                    id: { type: 'string', description: 'Resource ID.' }
                  },
                  'x-ms-azure-resource': true
                }
              }
            }
          }
        },
        snat: {
          description: 'The private IP addresses/IP ranges to which traffic will not be SNAT.',
          type: 'object',
          properties: {
            privateRanges: {
              type: 'array',
              description: 'List of private IP addresses/IP address ranges to not be SNAT.',
              items: { type: 'string' }
            },
            autoLearnPrivateRanges: {
              type: 'string',
              description: 'The operation mode for automatically learning private ranges to not be SNAT',
              enum: [ 'Enabled', 'Disabled' ],
              'x-ms-enum': {
                name: 'AutoLearnPrivateRangesMode',
                modelAsString: true
              }
            }
          }
        },
        sql: {
          description: 'SQL Settings definition.',
          type: 'object',
          properties: {
            allowSqlRedirect: {
              type: 'boolean',
              description: 'A flag to indicate if SQL Redirect traffic filtering is enabled. Turning on the flag requires no rule using port 11000-11999.'
            }
          }
        },
        dnsSettings: {
          description: 'DNS Proxy Settings definition.',
          type: 'object',
          properties: {
            servers: {
              type: 'array',
              description: 'List of Custom DNS Servers.',
              items: { type: 'string' }
            },
            enableProxy: {
              type: 'boolean',
              description: 'Enable DNS Proxy on Firewalls attached to the Firewall Policy.'
            },
            requireProxyForNetworkRules: {
              type: 'boolean',
              description: 'FQDNs in Network Rules are supported when set to true.',
              'x-nullable': true
            }
          }
        },
        explicitProxy: {
          description: 'Explicit Proxy Settings definition.',
          type: 'object',
          properties: {
            enableExplicitProxy: {
              type: 'boolean',
              description: 'When set to true, explicit proxy mode is enabled.',
              'x-nullable': true
            },
            httpPort: {
              type: 'integer',
              format: 'int32',
              maximum: 64000,
              exclusiveMaximum: false,
              minimum: 0,
              exclusiveMinimum: false,
              description: 'Port number for explicit proxy http protocol, cannot be greater than 64000.'
            },
            httpsPort: {
              type: 'integer',
              format: 'int32',
              maximum: 64000,
              exclusiveMaximum: false,
              minimum: 0,
              exclusiveMinimum: false,
              description: 'Port number for explicit proxy https protocol, cannot be greater than 64000.'
            },
            enablePacFile: {
              type: 'boolean',
              description: 'When set to true, pac file port and url needs to be provided.',
              'x-nullable': true
            },
            pacFilePort: {
              type: 'integer',
              format: 'int32',
              maximum: 64000,
              exclusiveMaximum: false,
              minimum: 0,
              exclusiveMinimum: false,
              description: 'Port number for firewall to serve PAC file.'
            },
            pacFile: { type: 'string', description: 'SAS URL for PAC file.' }
          }
        },
        intrusionDetection: {
          description: 'The configuration for Intrusion detection.',
          type: 'object',
          properties: {
            mode: {
              description: 'Intrusion detection general state.',
              type: 'string',
              enum: [ 'Off', 'Alert', 'Deny' ],
              'x-ms-enum': {
                name: 'FirewallPolicyIntrusionDetectionStateType',
                modelAsString: true
              }
            },
            configuration: {
              description: 'Intrusion detection configuration properties.',
              type: 'object',
              properties: {
                signatureOverrides: {
                  type: 'array',
                  description: 'List of specific signatures states.',
                  items: {
                    type: 'object',
                    properties: {
                      id: { type: 'string', description: 'Signature id.' },
                      mode: {
                        description: 'The signature state.',
                        type: 'string',
                        enum: [ 'Off', 'Alert', 'Deny' ],
                        'x-ms-enum': {
                          name: 'FirewallPolicyIntrusionDetectionStateType',
                          modelAsString: true
                        }
                      }
                    },
                    description: 'Intrusion detection signatures specification states.'
                  }
                },
                bypassTrafficSettings: {
                  type: 'array',
                  description: 'List of rules for traffic to bypass.',
                  items: {
                    type: 'object',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'Name of the bypass traffic rule.'
                      },
                      description: {
                        type: 'string',
                        description: 'Description of the bypass traffic rule.'
                      },
                      protocol: {
                        type: 'string',
                        description: 'The rule bypass protocol.',
                        enum: [ 'TCP', 'UDP', 'ICMP', 'ANY' ],
                        'x-ms-enum': {
                          name: 'FirewallPolicyIntrusionDetectionProtocol',
                          modelAsString: true
                        }
                      },
                      sourceAddresses: {
                        type: 'array',
                        description: 'List of source IP addresses or ranges for this rule.',
                        items: { type: 'string' }
                      },
                      destinationAddresses: {
                        type: 'array',
                        description: 'List of destination IP addresses or ranges for this rule.',
                        items: { type: 'string' }
                      },
                      destinationPorts: {
                        type: 'array',
                        description: 'List of destination ports or ranges.',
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
                    description: 'Intrusion detection bypass traffic specification.'
                  },
                  'x-ms-identifiers': []
                },
                privateRanges: {
                  type: 'array',
                  description: 'IDPS Private IP address ranges are used to identify traffic direction (i.e. inbound, outbound, etc.). By default, only ranges defined by IANA RFC 1918 are considered private IP addresses. To modify default ranges, specify your Private IP address ranges with this property',
                  items: { type: 'string' },
                  'x-ms-identifiers': []
                }
              }
            }
          }
        },
        transportSecurity: {
          description: 'TLS Configuration definition.',
          type: 'object',
          properties: {
            certificateAuthority: {
              description: 'The CA used for intermediate CA generation.',
              type: 'object',
              properties: {
                keyVaultSecretId: {
                  type: 'string',
                  description: &quot;Secret Id of (base-64 encoded unencrypted pfx) 'Secret' or 'Certificate' object stored in KeyVault.&quot;
                },
                name: {
                  type: 'string',
                  description: 'Name of the CA certificate.'
                }
              }
            }
          }
        },
        sku: {
          description: 'The Firewall Policy SKU.',
          type: 'object',
          properties: {
            tier: {
              type: 'string',
              description: 'Tier of Firewall Policy.',
              enum: [ 'Standard', 'Premium', 'Basic' ],
              'x-ms-enum': { name: 'FirewallPolicySkuTier', modelAsString: true }
            }
          }
        }
      }
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    identity: {
      description: 'The identity of the firewall policy.',
      properties: {
        principalId: {
          readOnly: true,
          type: 'string',
          description: 'The principal id of the system assigned identity. This property will only be provided for a system assigned identity.'
        },
        tenantId: {
          readOnly: true,
          type: 'string',
          description: 'The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.'
        },
        type: {
          type: 'string',
          description: &quot;The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.&quot;,
          enum: [
            'SystemAssigned',
            'UserAssigned',
            'SystemAssigned, UserAssigned',
            'None'
          ],
          'x-ms-enum': { name: 'ResourceIdentityType', modelAsString: false }
        },
        userAssignedIdentities: {
          type: 'object',
          additionalProperties: {
            type: 'object',
            properties: {
              principalId: {
                readOnly: true,
                type: 'string',
                description: 'The principal id of user assigned identity.'
              },
              clientId: {
                readOnly: true,
                type: 'string',
                description: 'The client id of user assigned identity.'
              }
            }
          },
          description: &quot;The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.&quot;
        }
      }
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
  description: 'FirewallPolicy Resource.'
}
" style="position: relative;">{
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the firewall policy.',
      type: 'object',
      properties: {
        ruleCollectionGroups: {
          type: 'array',
          readOnly: true,
          description: 'List of references to FirewallPolicyRuleCollectionGroups.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the firewall policy resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        basePolicy: {
          readOnly: false,
          description: 'The parent firewall policy from which rules are inherited.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        firewalls: {
          type: 'array',
          readOnly: true,
          description: 'List of references to Azure Firewalls that this Firewall Policy is associated with.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        childPolicies: {
          type: 'array',
          readOnly: true,
          description: 'List of references to Child Firewall Policies.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        threatIntelMode: {
          description: 'The operation mode for Threat Intelligence.',
          type: 'string',
          enum: [ 'Alert', 'Deny', 'Off' ],
          'x-ms-enum': { name: 'AzureFirewallThreatIntelMode', modelAsString: true }
        },
        threatIntelWhitelist: {
          description: 'ThreatIntel Whitelist for Firewall Policy.',
          type: 'object',
          properties: {
            ipAddresses: {
              type: 'array',
              description: 'List of IP addresses for the ThreatIntel Whitelist.',
              items: { type: 'string' }
            },
            fqdns: {
              type: 'array',
              description: 'List of FQDNs for the ThreatIntel Whitelist.',
              items: { type: 'string' }
            }
          }
        },
        insights: {
          description: 'Insights on Firewall Policy.',
          type: 'object',
          properties: {
            isEnabled: {
              type: 'boolean',
              description: 'A flag to indicate if the insights are enabled on the policy.'
            },
            retentionDays: {
              type: 'integer',
              format: 'int32',
              description: 'Number of days the insights should be enabled on the policy.'
            },
            logAnalyticsResources: {
              description: 'Workspaces needed to configure the Firewall Policy Insights.',
              type: 'object',
              properties: {
                workspaces: {
                  type: 'array',
                  description: 'List of workspaces for Firewall Policy Insights.',
                  items: {
                    type: 'object',
                    description: 'Log Analytics Workspace for Firewall Policy Insights.',
                    properties: {
                      region: {
                        type: 'string',
                        description: 'Region to configure the Workspace.'
                      },
                      workspaceId: {
                        description: 'The workspace Id for Firewall Policy Insights.',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource ID.'
                          }
                        },
                        'x-ms-azure-resource': true
                      }
                    }
                  },
                  'x-ms-identifiers': []
                },
                defaultWorkspaceId: {
                  description: 'The default workspace Id for Firewall Policy Insights.',
                  properties: {
                    id: { type: 'string', description: 'Resource ID.' }
                  },
                  'x-ms-azure-resource': true
                }
              }
            }
          }
        },
        snat: {
          description: 'The private IP addresses/IP ranges to which traffic will not be SNAT.',
          type: 'object',
          properties: {
            privateRanges: {
              type: 'array',
              description: 'List of private IP addresses/IP address ranges to not be SNAT.',
              items: { type: 'string' }
            },
            autoLearnPrivateRanges: {
              type: 'string',
              description: 'The operation mode for automatically learning private ranges to not be SNAT',
              enum: [ 'Enabled', 'Disabled' ],
              'x-ms-enum': {
                name: 'AutoLearnPrivateRangesMode',
                modelAsString: true
              }
            }
          }
        },
        sql: {
          description: 'SQL Settings definition.',
          type: 'object',
          properties: {
            allowSqlRedirect: {
              type: 'boolean',
              description: 'A flag to indicate if SQL Redirect traffic filtering is enabled. Turning on the flag requires no rule using port 11000-11999.'
            }
          }
        },
        dnsSettings: {
          description: 'DNS Proxy Settings definition.',
          type: 'object',
          properties: {
            servers: {
              type: 'array',
              description: 'List of Custom DNS Servers.',
              items: { type: 'string' }
            },
            enableProxy: {
              type: 'boolean',
              description: 'Enable DNS Proxy on Firewalls attached to the Firewall Policy.'
            },
            requireProxyForNetworkRules: {
              type: 'boolean',
              description: 'FQDNs in Network Rules are supported when set to true.',
              'x-nullable': true
            }
          }
        },
        explicitProxy: {
          description: 'Explicit Proxy Settings definition.',
          type: 'object',
          properties: {
            enableExplicitProxy: {
              type: 'boolean',
              description: 'When set to true, explicit proxy mode is enabled.',
              'x-nullable': true
            },
            httpPort: {
              type: 'integer',
              format: 'int32',
              maximum: 64000,
              exclusiveMaximum: false,
              minimum: 0,
              exclusiveMinimum: false,
              description: 'Port number for explicit proxy http protocol, cannot be greater than 64000.'
            },
            httpsPort: {
              type: 'integer',
              format: 'int32',
              maximum: 64000,
              exclusiveMaximum: false,
              minimum: 0,
              exclusiveMinimum: false,
              description: 'Port number for explicit proxy https protocol, cannot be greater than 64000.'
            },
            enablePacFile: {
              type: 'boolean',
              description: 'When set to true, pac file port and url needs to be provided.',
              'x-nullable': true
            },
            pacFilePort: {
              type: 'integer',
              format: 'int32',
              maximum: 64000,
              exclusiveMaximum: false,
              minimum: 0,
              exclusiveMinimum: false,
              description: 'Port number for firewall to serve PAC file.'
            },
            pacFile: { type: 'string', description: 'SAS URL for PAC file.' }
          }
        },
        intrusionDetection: {
          description: 'The configuration for Intrusion detection.',
          type: 'object',
          properties: {
            mode: {
              description: 'Intrusion detection general state.',
              type: 'string',
              enum: [ 'Off', 'Alert', 'Deny' ],
              'x-ms-enum': {
                name: 'FirewallPolicyIntrusionDetectionStateType',
                modelAsString: true
              }
            },
            configuration: {
              description: 'Intrusion detection configuration properties.',
              type: 'object',
              properties: {
                signatureOverrides: {
                  type: 'array',
                  description: 'List of specific signatures states.',
                  items: {
                    type: 'object',
                    properties: {
                      id: { type: 'string', description: 'Signature id.' },
                      mode: {
                        description: 'The signature state.',
                        type: 'string',
                        enum: [ 'Off', 'Alert', 'Deny' ],
                        'x-ms-enum': {
                          name: 'FirewallPolicyIntrusionDetectionStateType',
                          modelAsString: true
                        }
                      }
                    },
                    description: 'Intrusion detection signatures specification states.'
                  }
                },
                bypassTrafficSettings: {
                  type: 'array',
                  description: 'List of rules for traffic to bypass.',
                  items: {
                    type: 'object',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'Name of the bypass traffic rule.'
                      },
                      description: {
                        type: 'string',
                        description: 'Description of the bypass traffic rule.'
                      },
                      protocol: {
                        type: 'string',
                        description: 'The rule bypass protocol.',
                        enum: [ 'TCP', 'UDP', 'ICMP', 'ANY' ],
                        'x-ms-enum': {
                          name: 'FirewallPolicyIntrusionDetectionProtocol',
                          modelAsString: true
                        }
                      },
                      sourceAddresses: {
                        type: 'array',
                        description: 'List of source IP addresses or ranges for this rule.',
                        items: { type: 'string' }
                      },
                      destinationAddresses: {
                        type: 'array',
                        description: 'List of destination IP addresses or ranges for this rule.',
                        items: { type: 'string' }
                      },
                      destinationPorts: {
                        type: 'array',
                        description: 'List of destination ports or ranges.',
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
                    description: 'Intrusion detection bypass traffic specification.'
                  },
                  'x-ms-identifiers': []
                },
                privateRanges: {
                  type: 'array',
                  description: 'IDPS Private IP address ranges are used to identify traffic direction (i.e. inbound, outbound, etc.). By default, only ranges defined by IANA RFC 1918 are considered private IP addresses. To modify default ranges, specify your Private IP address ranges with this property',
                  items: { type: 'string' },
                  'x-ms-identifiers': []
                }
              }
            }
          }
        },
        transportSecurity: {
          description: 'TLS Configuration definition.',
          type: 'object',
          properties: {
            certificateAuthority: {
              description: 'The CA used for intermediate CA generation.',
              type: 'object',
              properties: {
                keyVaultSecretId: {
                  type: 'string',
                  description: "Secret Id of (base-64 encoded unencrypted pfx) 'Secret' or 'Certificate' object stored in KeyVault."
                },
                name: {
                  type: 'string',
                  description: 'Name of the CA certificate.'
                }
              }
            }
          }
        },
        sku: {
          description: 'The Firewall Policy SKU.',
          type: 'object',
          properties: {
            tier: {
              type: 'string',
              description: 'Tier of Firewall Policy.',
              enum: [ 'Standard', 'Premium', 'Basic' ],
              'x-ms-enum': { name: 'FirewallPolicySkuTier', modelAsString: true }
            }
          }
        }
      }
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    identity: {
      description: 'The identity of the firewall policy.',
      properties: {
        principalId: {
          readOnly: true,
          type: 'string',
          description: 'The principal id of the system assigned identity. This property will only be provided for a system assigned identity.'
        },
        tenantId: {
          readOnly: true,
          type: 'string',
          description: 'The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.'
        },
        type: {
          type: 'string',
          description: "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
          enum: [
            'SystemAssigned',
            'UserAssigned',
            'SystemAssigned, UserAssigned',
            'None'
          ],
          'x-ms-enum': { name: 'ResourceIdentityType', modelAsString: false }
        },
        userAssignedIdentities: {
          type: 'object',
          additionalProperties: {
            type: 'object',
            properties: {
              principalId: {
                readOnly: true,
                type: 'string',
                description: 'The principal id of user assigned identity.'
              },
              clientId: {
                readOnly: true,
                type: 'string',
                description: 'The client id of user assigned identity.'
              }
            }
          },
          description: "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'."
        }
      }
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
  description: 'FirewallPolicy Resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/firewallPolicy.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
