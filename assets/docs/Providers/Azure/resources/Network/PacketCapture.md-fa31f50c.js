// docs/Providers/Azure/resources/Network/PacketCapture.md
var frontmatter = {
	"id": "PacketCapture",
	"title": "PacketCapture"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create packet capture",
			"id": "create-packet-capture",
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
var contentHtml = `<h1 id="packet-capture">PacketCapture</h1>
<p>Provides a <strong>PacketCapture</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-packet-capture">Create packet capture</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;PacketCapture&quot;,
    group: &quot;Network&quot;,
    name: &quot;myPacketCapture&quot;,
    properties: () => ({
      properties: {
        target:
          &quot;/subscriptions/subid/resourceGroups/rg2/providers/Microsoft.Compute/virtualMachines/vm1&quot;,
        bytesToCapturePerPacket: 10000,
        totalBytesPerSession: 100000,
        timeLimitInSeconds: 100,
        storageLocation: {
          storageId:
            &quot;/subscriptions/subid/resourceGroups/rg2/providers/Microsoft.Storage/storageAccounts/pcstore&quot;,
          storagePath:
            &quot;https://mytestaccountname.blob.core.windows.net/capture/pc1.cap&quot;,
          filePath: &quot;D:\\\\capture\\\\pc1.cap&quot;,
        },
        filters: [
          { protocol: &quot;TCP&quot;, localIPAddress: &quot;10.0.0.4&quot;, localPort: &quot;80&quot; },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      networkWatcher: &quot;myNetworkWatcher&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"PacketCapture"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myPacketCapture"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">target</span>:
          <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg2/providers/Microsoft.Compute/virtualMachines/vm1"</span>,
        <span class="hljs-attr">bytesToCapturePerPacket</span>: <span class="hljs-number">10000</span>,
        <span class="hljs-attr">totalBytesPerSession</span>: <span class="hljs-number">100000</span>,
        <span class="hljs-attr">timeLimitInSeconds</span>: <span class="hljs-number">100</span>,
        <span class="hljs-attr">storageLocation</span>: {
          <span class="hljs-attr">storageId</span>:
            <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg2/providers/Microsoft.Storage/storageAccounts/pcstore"</span>,
          <span class="hljs-attr">storagePath</span>:
            <span class="hljs-string">"https://mytestaccountname.blob.core.windows.net/capture/pc1.cap"</span>,
          <span class="hljs-attr">filePath</span>: <span class="hljs-string">"D:\\\\capture\\\\pc1.cap"</span>,
        },
        <span class="hljs-attr">filters</span>: [
          { <span class="hljs-attr">protocol</span>: <span class="hljs-string">"TCP"</span>, <span class="hljs-attr">localIPAddress</span>: <span class="hljs-string">"10.0.0.4"</span>, <span class="hljs-attr">localPort</span>: <span class="hljs-string">"80"</span> },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">networkWatcher</span>: <span class="hljs-string">"myNetworkWatcher"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/NetworkWatcher.md">NetworkWatcher</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the packet capture.',
      properties: {
        target: {
          type: 'string',
          description: 'The ID of the targeted resource, only AzureVM and AzureVMSS as target type are currently supported.'
        },
        scope: {
          description: 'A list of AzureVMSS instances which can be included or excluded to run packet capture. If both included and excluded are empty, then the packet capture will run on all instances of AzureVMSS.',
          type: 'object',
          properties: {
            include: {
              type: 'array',
              description: 'List of AzureVMSS instances to run packet capture on.',
              items: { type: 'string' }
            },
            exclude: {
              type: 'array',
              description: 'List of AzureVMSS instances which has to be excluded from the AzureVMSS from running packet capture.',
              items: { type: 'string' }
            }
          }
        },
        targetType: {
          description: 'Target type of the resource provided.',
          type: 'string',
          enum: [ 'AzureVM', 'AzureVMSS' ],
          'x-ms-enum': { name: 'PacketCaptureTargetType', modelAsString: false }
        },
        bytesToCapturePerPacket: {
          type: 'integer',
          format: 'int64',
          minimum: 0,
          maximum: 4294967295,
          default: 0,
          description: 'Number of bytes captured per packet, the remaining bytes are truncated.'
        },
        totalBytesPerSession: {
          type: 'integer',
          format: 'int64',
          minimum: 0,
          maximum: 4294967295,
          default: 1073741824,
          description: 'Maximum size of the capture output.'
        },
        timeLimitInSeconds: {
          type: 'integer',
          format: 'int32',
          minimum: 0,
          maximum: 18000,
          default: 18000,
          description: 'Maximum duration of the capture session in seconds.'
        },
        storageLocation: {
          description: 'The storage location for a packet capture session.',
          properties: {
            storageId: {
              type: 'string',
              description: 'The ID of the storage account to save the packet capture session. Required if no local file path is provided.'
            },
            storagePath: {
              type: 'string',
              description: 'The URI of the storage path to save the packet capture. Must be a well-formed URI describing the location to save the packet capture.'
            },
            filePath: {
              type: 'string',
              description: 'A valid local path on the targeting VM. Must include the name of the capture file (*.cap). For linux virtual machine it must start with /var/captures. Required if no storage ID is provided, otherwise optional.'
            }
          }
        },
        filters: {
          type: 'array',
          items: {
            properties: {
              protocol: {
                type: 'string',
                enum: [ 'TCP', 'UDP', 'Any' ],
                'x-ms-enum': { name: 'PcProtocol', modelAsString: true },
                default: 'Any',
                description: 'Protocol to be filtered on.'
              },
              localIPAddress: {
                type: 'string',
                description: 'Local IP Address to be filtered on. Notation: &quot;127.0.0.1&quot; for single address entry. &quot;127.0.0.1-127.0.0.255&quot; for range. &quot;127.0.0.1;127.0.0.5&quot;? for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.'
              },
              remoteIPAddress: {
                type: 'string',
                description: 'Local IP Address to be filtered on. Notation: &quot;127.0.0.1&quot; for single address entry. &quot;127.0.0.1-127.0.0.255&quot; for range. &quot;127.0.0.1;127.0.0.5;&quot; for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.'
              },
              localPort: {
                type: 'string',
                description: 'Local port to be filtered on. Notation: &quot;80&quot; for single port entry.&quot;80-85&quot; for range. &quot;80;443;&quot; for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.'
              },
              remotePort: {
                type: 'string',
                description: 'Remote port to be filtered on. Notation: &quot;80&quot; for single port entry.&quot;80-85&quot; for range. &quot;80;443;&quot; for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.'
              }
            },
            description: 'Filter that is applied to packet capture request. Multiple filters can be applied.'
          },
          description: 'A list of packet capture filters.'
        }
      },
      required: [ 'target', 'storageLocation' ]
    }
  },
  required: [ 'properties' ],
  description: 'Parameters that define the create packet capture operation.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the packet capture.',
      properties: {
        target: {
          type: 'string',
          description: 'The ID of the targeted resource, only AzureVM and AzureVMSS as target type are currently supported.'
        },
        scope: {
          description: 'A list of AzureVMSS instances which can be included or excluded to run packet capture. If both included and excluded are empty, then the packet capture will run on all instances of AzureVMSS.',
          type: 'object',
          properties: {
            include: {
              type: 'array',
              description: 'List of AzureVMSS instances to run packet capture on.',
              items: { type: 'string' }
            },
            exclude: {
              type: 'array',
              description: 'List of AzureVMSS instances which has to be excluded from the AzureVMSS from running packet capture.',
              items: { type: 'string' }
            }
          }
        },
        targetType: {
          description: 'Target type of the resource provided.',
          type: 'string',
          enum: [ 'AzureVM', 'AzureVMSS' ],
          'x-ms-enum': { name: 'PacketCaptureTargetType', modelAsString: false }
        },
        bytesToCapturePerPacket: {
          type: 'integer',
          format: 'int64',
          minimum: 0,
          maximum: 4294967295,
          default: 0,
          description: 'Number of bytes captured per packet, the remaining bytes are truncated.'
        },
        totalBytesPerSession: {
          type: 'integer',
          format: 'int64',
          minimum: 0,
          maximum: 4294967295,
          default: 1073741824,
          description: 'Maximum size of the capture output.'
        },
        timeLimitInSeconds: {
          type: 'integer',
          format: 'int32',
          minimum: 0,
          maximum: 18000,
          default: 18000,
          description: 'Maximum duration of the capture session in seconds.'
        },
        storageLocation: {
          description: 'The storage location for a packet capture session.',
          properties: {
            storageId: {
              type: 'string',
              description: 'The ID of the storage account to save the packet capture session. Required if no local file path is provided.'
            },
            storagePath: {
              type: 'string',
              description: 'The URI of the storage path to save the packet capture. Must be a well-formed URI describing the location to save the packet capture.'
            },
            filePath: {
              type: 'string',
              description: 'A valid local path on the targeting VM. Must include the name of the capture file (*.cap). For linux virtual machine it must start with /var/captures. Required if no storage ID is provided, otherwise optional.'
            }
          }
        },
        filters: {
          type: 'array',
          items: {
            properties: {
              protocol: {
                type: 'string',
                enum: [ 'TCP', 'UDP', 'Any' ],
                'x-ms-enum': { name: 'PcProtocol', modelAsString: true },
                default: 'Any',
                description: 'Protocol to be filtered on.'
              },
              localIPAddress: {
                type: 'string',
                description: 'Local IP Address to be filtered on. Notation: "127.0.0.1" for single address entry. "127.0.0.1-127.0.0.255" for range. "127.0.0.1;127.0.0.5"? for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.'
              },
              remoteIPAddress: {
                type: 'string',
                description: 'Local IP Address to be filtered on. Notation: "127.0.0.1" for single address entry. "127.0.0.1-127.0.0.255" for range. "127.0.0.1;127.0.0.5;" for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.'
              },
              localPort: {
                type: 'string',
                description: 'Local port to be filtered on. Notation: "80" for single port entry."80-85" for range. "80;443;" for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.'
              },
              remotePort: {
                type: 'string',
                description: 'Remote port to be filtered on. Notation: "80" for single port entry."80-85" for range. "80;443;" for multiple entries. Multiple ranges not currently supported. Mixing ranges with multiple entries not currently supported. Default = null.'
              }
            },
            description: 'Filter that is applied to packet capture request. Multiple filters can be applied.'
          },
          description: 'A list of packet capture filters.'
        }
      },
      required: [ 'target', 'storageLocation' ]
    }
  },
  required: [ 'properties' ],
  description: 'Parameters that define the create packet capture operation.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/networkWatcher.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
