// docs/Providers/Azure/resources/Network/ConnectionMonitor.md
var frontmatter = {
	"id": "ConnectionMonitor",
	"title": "ConnectionMonitor"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create connection monitor V1",
			"id": "create-connection-monitor-v1",
			"level": 3,
			"children": []
		}, {
			"value": "Create connection monitor V2",
			"id": "create-connection-monitor-v2",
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
var contentHtml = `<h1 id="connection-monitor">ConnectionMonitor</h1>
<p>Provides a <strong>ConnectionMonitor</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-connection-monitor-v1">Create connection monitor V1</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ConnectionMonitor&quot;,
    group: &quot;Network&quot;,
    name: &quot;myConnectionMonitor&quot;,
    properties: () => ({
      location: &quot;eastus&quot;,
      properties: {
        endpoints: [
          {
            name: &quot;source&quot;,
            resourceId:
              &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Compute/virtualMachines/ct1&quot;,
          },
          { name: &quot;destination&quot;, address: &quot;bing.com&quot; },
        ],
        testConfigurations: [
          {
            name: &quot;tcp&quot;,
            testFrequencySec: 60,
            protocol: &quot;Tcp&quot;,
            tcpConfiguration: { port: 80 },
          },
        ],
        testGroups: [
          {
            name: &quot;tg&quot;,
            testConfigurations: [&quot;tcp&quot;],
            sources: [&quot;source&quot;],
            destinations: [&quot;destination&quot;],
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      workspaces: [&quot;myWorkspace&quot;],
      networkWatcher: &quot;myNetworkWatcher&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ConnectionMonitor"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myConnectionMonitor"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">endpoints</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"source"</span>,
            <span class="hljs-attr">resourceId</span>:
              <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Compute/virtualMachines/ct1"</span>,
          },
          { <span class="hljs-attr">name</span>: <span class="hljs-string">"destination"</span>, <span class="hljs-attr">address</span>: <span class="hljs-string">"bing.com"</span> },
        ],
        <span class="hljs-attr">testConfigurations</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"tcp"</span>,
            <span class="hljs-attr">testFrequencySec</span>: <span class="hljs-number">60</span>,
            <span class="hljs-attr">protocol</span>: <span class="hljs-string">"Tcp"</span>,
            <span class="hljs-attr">tcpConfiguration</span>: { <span class="hljs-attr">port</span>: <span class="hljs-number">80</span> },
          },
        ],
        <span class="hljs-attr">testGroups</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"tg"</span>,
            <span class="hljs-attr">testConfigurations</span>: [<span class="hljs-string">"tcp"</span>],
            <span class="hljs-attr">sources</span>: [<span class="hljs-string">"source"</span>],
            <span class="hljs-attr">destinations</span>: [<span class="hljs-string">"destination"</span>],
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">workspaces</span>: [<span class="hljs-string">"myWorkspace"</span>],
      <span class="hljs-attr">networkWatcher</span>: <span class="hljs-string">"myNetworkWatcher"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-connection-monitor-v2">Create connection monitor V2</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ConnectionMonitor&quot;,
    group: &quot;Network&quot;,
    name: &quot;myConnectionMonitor&quot;,
    properties: () => ({
      properties: {
        endpoints: [
          {
            name: &quot;vm1&quot;,
            resourceId:
              &quot;/subscriptions/96e68903-0a56-4819-9987-8d08ad6a1f99/resourceGroups/NwRgIrinaCentralUSEUAP/providers/Microsoft.Compute/virtualMachines/vm1&quot;,
          },
          {
            name: &quot;CanaryWorkspaceVamshi&quot;,
            resourceId:
              &quot;/subscriptions/96e68903-0a56-4819-9987-8d08ad6a1f99/resourceGroups/vasamudrRG/providers/Microsoft.OperationalInsights/workspaces/vasamudrWorkspace&quot;,
            filter: {
              type: &quot;Include&quot;,
              items: [{ type: &quot;AgentAddress&quot;, address: &quot;npmuser&quot; }],
            },
          },
          { name: &quot;bing&quot;, address: &quot;bing.com&quot; },
          { name: &quot;google&quot;, address: &quot;google.com&quot; },
        ],
        testConfigurations: [
          {
            name: &quot;testConfig1&quot;,
            testFrequencySec: 60,
            protocol: &quot;Tcp&quot;,
            tcpConfiguration: { port: 80, disableTraceRoute: false },
          },
        ],
        testGroups: [
          {
            name: &quot;test1&quot;,
            disable: false,
            testConfigurations: [&quot;testConfig1&quot;],
            sources: [&quot;vm1&quot;, &quot;CanaryWorkspaceVamshi&quot;],
            destinations: [&quot;bing&quot;, &quot;google&quot;],
          },
        ],
        outputs: [],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      workspaces: [&quot;myWorkspace&quot;],
      networkWatcher: &quot;myNetworkWatcher&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ConnectionMonitor"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myConnectionMonitor"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">endpoints</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"vm1"</span>,
            <span class="hljs-attr">resourceId</span>:
              <span class="hljs-string">"/subscriptions/96e68903-0a56-4819-9987-8d08ad6a1f99/resourceGroups/NwRgIrinaCentralUSEUAP/providers/Microsoft.Compute/virtualMachines/vm1"</span>,
          },
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"CanaryWorkspaceVamshi"</span>,
            <span class="hljs-attr">resourceId</span>:
              <span class="hljs-string">"/subscriptions/96e68903-0a56-4819-9987-8d08ad6a1f99/resourceGroups/vasamudrRG/providers/Microsoft.OperationalInsights/workspaces/vasamudrWorkspace"</span>,
            <span class="hljs-attr">filter</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">"Include"</span>,
              <span class="hljs-attr">items</span>: [{ <span class="hljs-attr">type</span>: <span class="hljs-string">"AgentAddress"</span>, <span class="hljs-attr">address</span>: <span class="hljs-string">"npmuser"</span> }],
            },
          },
          { <span class="hljs-attr">name</span>: <span class="hljs-string">"bing"</span>, <span class="hljs-attr">address</span>: <span class="hljs-string">"bing.com"</span> },
          { <span class="hljs-attr">name</span>: <span class="hljs-string">"google"</span>, <span class="hljs-attr">address</span>: <span class="hljs-string">"google.com"</span> },
        ],
        <span class="hljs-attr">testConfigurations</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"testConfig1"</span>,
            <span class="hljs-attr">testFrequencySec</span>: <span class="hljs-number">60</span>,
            <span class="hljs-attr">protocol</span>: <span class="hljs-string">"Tcp"</span>,
            <span class="hljs-attr">tcpConfiguration</span>: { <span class="hljs-attr">port</span>: <span class="hljs-number">80</span>, <span class="hljs-attr">disableTraceRoute</span>: <span class="hljs-literal">false</span> },
          },
        ],
        <span class="hljs-attr">testGroups</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"test1"</span>,
            <span class="hljs-attr">disable</span>: <span class="hljs-literal">false</span>,
            <span class="hljs-attr">testConfigurations</span>: [<span class="hljs-string">"testConfig1"</span>],
            <span class="hljs-attr">sources</span>: [<span class="hljs-string">"vm1"</span>, <span class="hljs-string">"CanaryWorkspaceVamshi"</span>],
            <span class="hljs-attr">destinations</span>: [<span class="hljs-string">"bing"</span>, <span class="hljs-string">"google"</span>],
          },
        ],
        <span class="hljs-attr">outputs</span>: [],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">workspaces</span>: [<span class="hljs-string">"myWorkspace"</span>],
      <span class="hljs-attr">networkWatcher</span>: <span class="hljs-string">"myNetworkWatcher"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../OperationalInsights/Workspace.md">Workspace</a></li>
<li><a href="../Network/NetworkWatcher.md">NetworkWatcher</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    location: { type: 'string', description: 'Connection monitor location.' },
    tags: {
      type: 'object',
      additionalProperties: { type: 'string' },
      description: 'Connection monitor tags.'
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the connection monitor.',
      properties: {
        source: {
          description: 'Describes the source of connection monitor.',
          properties: {
            resourceId: {
              type: 'string',
              description: 'The ID of the resource used as the source by connection monitor.'
            },
            port: {
              type: 'integer',
              format: 'int32',
              minimum: 0,
              maximum: 65535,
              description: 'The source port used by connection monitor.'
            }
          },
          required: [ 'resourceId' ]
        },
        destination: {
          description: 'Describes the destination of connection monitor.',
          properties: {
            resourceId: {
              type: 'string',
              description: 'The ID of the resource used as the destination by connection monitor.'
            },
            address: {
              type: 'string',
              description: 'Address of the connection monitor destination (IP or domain name).'
            },
            port: {
              type: 'integer',
              format: 'int32',
              minimum: 0,
              maximum: 65535,
              description: 'The destination port used by connection monitor.'
            }
          }
        },
        autoStart: {
          type: 'boolean',
          default: true,
          description: 'Determines if the connection monitor will start automatically once created.'
        },
        monitoringIntervalInSeconds: {
          type: 'integer',
          format: 'int32',
          minimum: 30,
          maximum: 1800,
          default: 60,
          description: 'Monitoring interval in seconds.'
        },
        endpoints: {
          type: 'array',
          description: 'List of connection monitor endpoints.',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'The name of the connection monitor endpoint.'
              },
              type: {
                type: 'string',
                enum: [
                  'AzureVM',
                  'AzureVNet',
                  'AzureSubnet',
                  'ExternalAddress',
                  'MMAWorkspaceMachine',
                  'MMAWorkspaceNetwork',
                  'AzureArcVM',
                  'AzureVMSS'
                ],
                'x-ms-enum': { name: 'EndpointType', modelAsString: true },
                description: 'The endpoint type.'
              },
              resourceId: {
                type: 'string',
                description: 'Resource ID of the connection monitor endpoint.'
              },
              address: {
                type: 'string',
                description: 'Address of the connection monitor endpoint (IP or domain name).'
              },
              filter: {
                description: 'Filter for sub-items within the endpoint.',
                properties: {
                  type: {
                    type: 'string',
                    enum: [ 'Include' ],
                    'x-ms-enum': {
                      name: 'ConnectionMonitorEndpointFilterType',
                      modelAsString: true
                    },
                    description: &quot;The behavior of the endpoint filter. Currently only 'Include' is supported.&quot;
                  },
                  items: {
                    type: 'array',
                    description: 'List of items in the filter.',
                    items: {
                      properties: {
                        type: {
                          type: 'string',
                          enum: [ 'AgentAddress' ],
                          'x-ms-enum': {
                            name: 'ConnectionMonitorEndpointFilterItemType',
                            modelAsString: true
                          },
                          description: &quot;The type of item included in the filter. Currently only 'AgentAddress' is supported.&quot;
                        },
                        address: {
                          type: 'string',
                          description: 'The address of the filter item.'
                        }
                      },
                      description: 'Describes the connection monitor endpoint filter item.'
                    }
                  }
                }
              },
              scope: {
                description: 'Endpoint scope.',
                properties: {
                  include: {
                    type: 'array',
                    description: 'List of items which needs to be included to the endpoint scope.',
                    items: {
                      properties: {
                        address: {
                          type: 'string',
                          description: 'The address of the endpoint item. Supported types are IPv4/IPv6 subnet mask or IPv4/IPv6 IP address.'
                        }
                      },
                      description: 'Describes the connection monitor endpoint scope item.'
                    }
                  },
                  exclude: {
                    type: 'array',
                    description: 'List of items which needs to be excluded from the endpoint scope.',
                    items: {
                      properties: {
                        address: {
                          type: 'string',
                          description: 'The address of the endpoint item. Supported types are IPv4/IPv6 subnet mask or IPv4/IPv6 IP address.'
                        }
                      },
                      description: 'Describes the connection monitor endpoint scope item.'
                    }
                  }
                }
              },
              coverageLevel: {
                type: 'string',
                enum: [
                  'Default',
                  'Low',
                  'BelowAverage',
                  'Average',
                  'AboveAverage',
                  'Full'
                ],
                'x-ms-enum': { name: 'CoverageLevel', modelAsString: true },
                description: 'Test coverage for the endpoint.'
              }
            },
            required: [ 'name' ],
            description: 'Describes the connection monitor endpoint.'
          }
        },
        testConfigurations: {
          type: 'array',
          description: 'List of connection monitor test configurations.',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'The name of the connection monitor test configuration.'
              },
              testFrequencySec: {
                type: 'integer',
                format: 'int32',
                description: 'The frequency of test evaluation, in seconds.'
              },
              protocol: {
                type: 'string',
                enum: [ 'Tcp', 'Http', 'Icmp' ],
                'x-ms-enum': {
                  name: 'ConnectionMonitorTestConfigurationProtocol',
                  modelAsString: true
                },
                description: 'The protocol to use in test evaluation.'
              },
              preferredIPVersion: {
                type: 'string',
                enum: [ 'IPv4', 'IPv6' ],
                'x-ms-enum': { name: 'PreferredIPVersion', modelAsString: true },
                description: 'The preferred IP version to use in test evaluation. The connection monitor may choose to use a different version depending on other parameters.'
              },
              httpConfiguration: {
                description: 'The parameters used to perform test evaluation over HTTP.',
                properties: {
                  port: {
                    type: 'integer',
                    format: 'int32',
                    minimum: 0,
                    maximum: 65535,
                    description: 'The port to connect to.'
                  },
                  method: {
                    type: 'string',
                    description: 'The HTTP method to use.',
                    enum: [ 'Get', 'Post' ],
                    'x-ms-enum': {
                      name: 'HTTPConfigurationMethod',
                      modelAsString: true
                    }
                  },
                  path: {
                    type: 'string',
                    description: 'The path component of the URI. For instance, &quot;/dir1/dir2&quot;.'
                  },
                  requestHeaders: {
                    type: 'array',
                    description: 'The HTTP headers to transmit with the request.',
                    items: {
                      properties: {
                        name: {
                          type: 'string',
                          description: 'The name in HTTP header.'
                        },
                        value: {
                          type: 'string',
                          description: 'The value in HTTP header.'
                        }
                      },
                      description: 'The HTTP header.'
                    }
                  },
                  validStatusCodeRanges: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'HTTP status codes to consider successful. For instance, &quot;2xx,301-304,418&quot;.'
                  },
                  preferHTTPS: {
                    type: 'boolean',
                    description: 'Value indicating whether HTTPS is preferred over HTTP in cases where the choice is not explicit.'
                  }
                }
              },
              tcpConfiguration: {
                description: 'The parameters used to perform test evaluation over TCP.',
                properties: {
                  port: {
                    type: 'integer',
                    format: 'int32',
                    minimum: 0,
                    maximum: 65535,
                    description: 'The port to connect to.'
                  },
                  disableTraceRoute: {
                    type: 'boolean',
                    description: 'Value indicating whether path evaluation with trace route should be disabled.'
                  },
                  destinationPortBehavior: {
                    type: 'string',
                    description: 'Destination port behavior.',
                    enum: [ 'None', 'ListenIfAvailable' ],
                    'x-ms-enum': {
                      name: 'DestinationPortBehavior',
                      modelAsString: true
                    }
                  }
                }
              },
              icmpConfiguration: {
                description: 'The parameters used to perform test evaluation over ICMP.',
                properties: {
                  disableTraceRoute: {
                    type: 'boolean',
                    description: 'Value indicating whether path evaluation with trace route should be disabled.'
                  }
                }
              },
              successThreshold: {
                description: 'The threshold for declaring a test successful.',
                properties: {
                  checksFailedPercent: {
                    type: 'integer',
                    format: 'int32',
                    description: 'The maximum percentage of failed checks permitted for a test to evaluate as successful.'
                  },
                  roundTripTimeMs: {
                    type: 'number',
                    description: 'The maximum round-trip time in milliseconds permitted for a test to evaluate as successful.'
                  }
                }
              }
            },
            required: [ 'name', 'protocol' ],
            description: 'Describes a connection monitor test configuration.'
          }
        },
        testGroups: {
          type: 'array',
          description: 'List of connection monitor test groups.',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'The name of the connection monitor test group.'
              },
              disable: {
                type: 'boolean',
                description: 'Value indicating whether test group is disabled.'
              },
              testConfigurations: {
                type: 'array',
                items: { type: 'string' },
                description: 'List of test configuration names.'
              },
              sources: {
                type: 'array',
                items: { type: 'string' },
                description: 'List of source endpoint names.'
              },
              destinations: {
                type: 'array',
                items: { type: 'string' },
                description: 'List of destination endpoint names.'
              }
            },
            required: [ 'name', 'testConfigurations', 'sources', 'destinations' ],
            description: 'Describes the connection monitor test group.'
          }
        },
        outputs: {
          type: 'array',
          description: 'List of connection monitor outputs.',
          items: {
            properties: {
              type: {
                type: 'string',
                description: 'Connection monitor output destination type. Currently, only &quot;Workspace&quot; is supported.',
                enum: [ 'Workspace' ],
                'x-ms-enum': { name: 'OutputType', modelAsString: true }
              },
              workspaceSettings: {
                description: 'Describes the settings for producing output into a log analytics workspace.',
                properties: {
                  workspaceResourceId: {
                    type: 'string',
                    description: 'Log analytics workspace resource ID.'
                  }
                }
              }
            },
            description: 'Describes a connection monitor output destination.'
          }
        },
        notes: {
          type: 'string',
          description: 'Optional notes to be associated with the connection monitor.'
        }
      }
    }
  },
  required: [ 'properties' ],
  description: 'Parameters that define the operation to create a connection monitor.'
}
" style="position: relative;">{
  properties: {
    location: { type: 'string', description: 'Connection monitor location.' },
    tags: {
      type: 'object',
      additionalProperties: { type: 'string' },
      description: 'Connection monitor tags.'
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the connection monitor.',
      properties: {
        source: {
          description: 'Describes the source of connection monitor.',
          properties: {
            resourceId: {
              type: 'string',
              description: 'The ID of the resource used as the source by connection monitor.'
            },
            port: {
              type: 'integer',
              format: 'int32',
              minimum: 0,
              maximum: 65535,
              description: 'The source port used by connection monitor.'
            }
          },
          required: [ 'resourceId' ]
        },
        destination: {
          description: 'Describes the destination of connection monitor.',
          properties: {
            resourceId: {
              type: 'string',
              description: 'The ID of the resource used as the destination by connection monitor.'
            },
            address: {
              type: 'string',
              description: 'Address of the connection monitor destination (IP or domain name).'
            },
            port: {
              type: 'integer',
              format: 'int32',
              minimum: 0,
              maximum: 65535,
              description: 'The destination port used by connection monitor.'
            }
          }
        },
        autoStart: {
          type: 'boolean',
          default: true,
          description: 'Determines if the connection monitor will start automatically once created.'
        },
        monitoringIntervalInSeconds: {
          type: 'integer',
          format: 'int32',
          minimum: 30,
          maximum: 1800,
          default: 60,
          description: 'Monitoring interval in seconds.'
        },
        endpoints: {
          type: 'array',
          description: 'List of connection monitor endpoints.',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'The name of the connection monitor endpoint.'
              },
              type: {
                type: 'string',
                enum: [
                  'AzureVM',
                  'AzureVNet',
                  'AzureSubnet',
                  'ExternalAddress',
                  'MMAWorkspaceMachine',
                  'MMAWorkspaceNetwork',
                  'AzureArcVM',
                  'AzureVMSS'
                ],
                'x-ms-enum': { name: 'EndpointType', modelAsString: true },
                description: 'The endpoint type.'
              },
              resourceId: {
                type: 'string',
                description: 'Resource ID of the connection monitor endpoint.'
              },
              address: {
                type: 'string',
                description: 'Address of the connection monitor endpoint (IP or domain name).'
              },
              filter: {
                description: 'Filter for sub-items within the endpoint.',
                properties: {
                  type: {
                    type: 'string',
                    enum: [ 'Include' ],
                    'x-ms-enum': {
                      name: 'ConnectionMonitorEndpointFilterType',
                      modelAsString: true
                    },
                    description: "The behavior of the endpoint filter. Currently only 'Include' is supported."
                  },
                  items: {
                    type: 'array',
                    description: 'List of items in the filter.',
                    items: {
                      properties: {
                        type: {
                          type: 'string',
                          enum: [ 'AgentAddress' ],
                          'x-ms-enum': {
                            name: 'ConnectionMonitorEndpointFilterItemType',
                            modelAsString: true
                          },
                          description: "The type of item included in the filter. Currently only 'AgentAddress' is supported."
                        },
                        address: {
                          type: 'string',
                          description: 'The address of the filter item.'
                        }
                      },
                      description: 'Describes the connection monitor endpoint filter item.'
                    }
                  }
                }
              },
              scope: {
                description: 'Endpoint scope.',
                properties: {
                  include: {
                    type: 'array',
                    description: 'List of items which needs to be included to the endpoint scope.',
                    items: {
                      properties: {
                        address: {
                          type: 'string',
                          description: 'The address of the endpoint item. Supported types are IPv4/IPv6 subnet mask or IPv4/IPv6 IP address.'
                        }
                      },
                      description: 'Describes the connection monitor endpoint scope item.'
                    }
                  },
                  exclude: {
                    type: 'array',
                    description: 'List of items which needs to be excluded from the endpoint scope.',
                    items: {
                      properties: {
                        address: {
                          type: 'string',
                          description: 'The address of the endpoint item. Supported types are IPv4/IPv6 subnet mask or IPv4/IPv6 IP address.'
                        }
                      },
                      description: 'Describes the connection monitor endpoint scope item.'
                    }
                  }
                }
              },
              coverageLevel: {
                type: 'string',
                enum: [
                  'Default',
                  'Low',
                  'BelowAverage',
                  'Average',
                  'AboveAverage',
                  'Full'
                ],
                'x-ms-enum': { name: 'CoverageLevel', modelAsString: true },
                description: 'Test coverage for the endpoint.'
              }
            },
            required: [ 'name' ],
            description: 'Describes the connection monitor endpoint.'
          }
        },
        testConfigurations: {
          type: 'array',
          description: 'List of connection monitor test configurations.',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'The name of the connection monitor test configuration.'
              },
              testFrequencySec: {
                type: 'integer',
                format: 'int32',
                description: 'The frequency of test evaluation, in seconds.'
              },
              protocol: {
                type: 'string',
                enum: [ 'Tcp', 'Http', 'Icmp' ],
                'x-ms-enum': {
                  name: 'ConnectionMonitorTestConfigurationProtocol',
                  modelAsString: true
                },
                description: 'The protocol to use in test evaluation.'
              },
              preferredIPVersion: {
                type: 'string',
                enum: [ 'IPv4', 'IPv6' ],
                'x-ms-enum': { name: 'PreferredIPVersion', modelAsString: true },
                description: 'The preferred IP version to use in test evaluation. The connection monitor may choose to use a different version depending on other parameters.'
              },
              httpConfiguration: {
                description: 'The parameters used to perform test evaluation over HTTP.',
                properties: {
                  port: {
                    type: 'integer',
                    format: 'int32',
                    minimum: 0,
                    maximum: 65535,
                    description: 'The port to connect to.'
                  },
                  method: {
                    type: 'string',
                    description: 'The HTTP method to use.',
                    enum: [ 'Get', 'Post' ],
                    'x-ms-enum': {
                      name: 'HTTPConfigurationMethod',
                      modelAsString: true
                    }
                  },
                  path: {
                    type: 'string',
                    description: 'The path component of the URI. For instance, "/dir1/dir2".'
                  },
                  requestHeaders: {
                    type: 'array',
                    description: 'The HTTP headers to transmit with the request.',
                    items: {
                      properties: {
                        name: {
                          type: 'string',
                          description: 'The name in HTTP header.'
                        },
                        value: {
                          type: 'string',
                          description: 'The value in HTTP header.'
                        }
                      },
                      description: 'The HTTP header.'
                    }
                  },
                  validStatusCodeRanges: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'HTTP status codes to consider successful. For instance, "2xx,301-304,418".'
                  },
                  preferHTTPS: {
                    type: 'boolean',
                    description: 'Value indicating whether HTTPS is preferred over HTTP in cases where the choice is not explicit.'
                  }
                }
              },
              tcpConfiguration: {
                description: 'The parameters used to perform test evaluation over TCP.',
                properties: {
                  port: {
                    type: 'integer',
                    format: 'int32',
                    minimum: 0,
                    maximum: 65535,
                    description: 'The port to connect to.'
                  },
                  disableTraceRoute: {
                    type: 'boolean',
                    description: 'Value indicating whether path evaluation with trace route should be disabled.'
                  },
                  destinationPortBehavior: {
                    type: 'string',
                    description: 'Destination port behavior.',
                    enum: [ 'None', 'ListenIfAvailable' ],
                    'x-ms-enum': {
                      name: 'DestinationPortBehavior',
                      modelAsString: true
                    }
                  }
                }
              },
              icmpConfiguration: {
                description: 'The parameters used to perform test evaluation over ICMP.',
                properties: {
                  disableTraceRoute: {
                    type: 'boolean',
                    description: 'Value indicating whether path evaluation with trace route should be disabled.'
                  }
                }
              },
              successThreshold: {
                description: 'The threshold for declaring a test successful.',
                properties: {
                  checksFailedPercent: {
                    type: 'integer',
                    format: 'int32',
                    description: 'The maximum percentage of failed checks permitted for a test to evaluate as successful.'
                  },
                  roundTripTimeMs: {
                    type: 'number',
                    description: 'The maximum round-trip time in milliseconds permitted for a test to evaluate as successful.'
                  }
                }
              }
            },
            required: [ 'name', 'protocol' ],
            description: 'Describes a connection monitor test configuration.'
          }
        },
        testGroups: {
          type: 'array',
          description: 'List of connection monitor test groups.',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'The name of the connection monitor test group.'
              },
              disable: {
                type: 'boolean',
                description: 'Value indicating whether test group is disabled.'
              },
              testConfigurations: {
                type: 'array',
                items: { type: 'string' },
                description: 'List of test configuration names.'
              },
              sources: {
                type: 'array',
                items: { type: 'string' },
                description: 'List of source endpoint names.'
              },
              destinations: {
                type: 'array',
                items: { type: 'string' },
                description: 'List of destination endpoint names.'
              }
            },
            required: [ 'name', 'testConfigurations', 'sources', 'destinations' ],
            description: 'Describes the connection monitor test group.'
          }
        },
        outputs: {
          type: 'array',
          description: 'List of connection monitor outputs.',
          items: {
            properties: {
              type: {
                type: 'string',
                description: 'Connection monitor output destination type. Currently, only "Workspace" is supported.',
                enum: [ 'Workspace' ],
                'x-ms-enum': { name: 'OutputType', modelAsString: true }
              },
              workspaceSettings: {
                description: 'Describes the settings for producing output into a log analytics workspace.',
                properties: {
                  workspaceResourceId: {
                    type: 'string',
                    description: 'Log analytics workspace resource ID.'
                  }
                }
              }
            },
            description: 'Describes a connection monitor output destination.'
          }
        },
        notes: {
          type: 'string',
          description: 'Optional notes to be associated with the connection monitor.'
        }
      }
    }
  },
  required: [ 'properties' ],
  description: 'Parameters that define the operation to create a connection monitor.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/networkWatcher.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
