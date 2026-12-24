// docs/Providers/Azure/resources/Storage/ObjectReplicationPolicy.md
var frontmatter = {
	"id": "ObjectReplicationPolicy",
	"title": "ObjectReplicationPolicy"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "StorageAccountCreateObjectReplicationPolicyOnDestination",
				"id": "storage-account-create-object-replication-policy-on-destination",
				"level": 3,
				"children": []
			},
			{
				"value": "StorageAccountCreateObjectReplicationPolicyOnSource",
				"id": "storage-account-create-object-replication-policy-on-source",
				"level": 3,
				"children": []
			},
			{
				"value": "StorageAccountUpdateObjectReplicationPolicyOnDestination",
				"id": "storage-account-update-object-replication-policy-on-destination",
				"level": 3,
				"children": []
			},
			{
				"value": "StorageAccountUpdateObjectReplicationPolicyOnSource",
				"id": "storage-account-update-object-replication-policy-on-source",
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
var contentHtml = `<h1 id="object-replication-policy">ObjectReplicationPolicy</h1>
<p>Provides a <strong>ObjectReplicationPolicy</strong> from the <strong>Storage</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="storage-account-create-object-replication-policy-on-destination">StorageAccountCreateObjectReplicationPolicyOnDestination</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ObjectReplicationPolicy&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myObjectReplicationPolicy&quot;,
    properties: () => ({
      properties: {
        sourceAccount: &quot;src1122&quot;,
        destinationAccount: &quot;dst112&quot;,
        rules: [
          {
            sourceContainer: &quot;scont139&quot;,
            destinationContainer: &quot;dcont139&quot;,
            filters: { prefixMatch: [&quot;blobA&quot;, &quot;blobB&quot;] },
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ObjectReplicationPolicy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myObjectReplicationPolicy"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">sourceAccount</span>: <span class="hljs-string">"src1122"</span>,
        <span class="hljs-attr">destinationAccount</span>: <span class="hljs-string">"dst112"</span>,
        <span class="hljs-attr">rules</span>: [
          {
            <span class="hljs-attr">sourceContainer</span>: <span class="hljs-string">"scont139"</span>,
            <span class="hljs-attr">destinationContainer</span>: <span class="hljs-string">"dcont139"</span>,
            <span class="hljs-attr">filters</span>: { <span class="hljs-attr">prefixMatch</span>: [<span class="hljs-string">"blobA"</span>, <span class="hljs-string">"blobB"</span>] },
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="storage-account-create-object-replication-policy-on-source">StorageAccountCreateObjectReplicationPolicyOnSource</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ObjectReplicationPolicy&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myObjectReplicationPolicy&quot;,
    properties: () => ({
      properties: {
        sourceAccount: &quot;src1122&quot;,
        destinationAccount: &quot;dst112&quot;,
        rules: [
          {
            ruleId: &quot;d5d18a48-8801-4554-aeaa-74faf65f5ef9&quot;,
            sourceContainer: &quot;scont139&quot;,
            destinationContainer: &quot;dcont139&quot;,
            filters: {
              prefixMatch: [&quot;blobA&quot;, &quot;blobB&quot;],
              minCreationTime: &quot;2020-02-19T16:05:00Z&quot;,
            },
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ObjectReplicationPolicy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myObjectReplicationPolicy"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">sourceAccount</span>: <span class="hljs-string">"src1122"</span>,
        <span class="hljs-attr">destinationAccount</span>: <span class="hljs-string">"dst112"</span>,
        <span class="hljs-attr">rules</span>: [
          {
            <span class="hljs-attr">ruleId</span>: <span class="hljs-string">"d5d18a48-8801-4554-aeaa-74faf65f5ef9"</span>,
            <span class="hljs-attr">sourceContainer</span>: <span class="hljs-string">"scont139"</span>,
            <span class="hljs-attr">destinationContainer</span>: <span class="hljs-string">"dcont139"</span>,
            <span class="hljs-attr">filters</span>: {
              <span class="hljs-attr">prefixMatch</span>: [<span class="hljs-string">"blobA"</span>, <span class="hljs-string">"blobB"</span>],
              <span class="hljs-attr">minCreationTime</span>: <span class="hljs-string">"2020-02-19T16:05:00Z"</span>,
            },
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="storage-account-update-object-replication-policy-on-destination">StorageAccountUpdateObjectReplicationPolicyOnDestination</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ObjectReplicationPolicy&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myObjectReplicationPolicy&quot;,
    properties: () => ({
      properties: {
        sourceAccount: &quot;src1122&quot;,
        destinationAccount: &quot;dst112&quot;,
        rules: [
          {
            ruleId: &quot;d5d18a48-8801-4554-aeaa-74faf65f5ef9&quot;,
            sourceContainer: &quot;scont139&quot;,
            destinationContainer: &quot;dcont139&quot;,
            filters: { prefixMatch: [&quot;blobA&quot;, &quot;blobB&quot;] },
          },
          { sourceContainer: &quot;scont179&quot;, destinationContainer: &quot;dcont179&quot; },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ObjectReplicationPolicy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myObjectReplicationPolicy"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">sourceAccount</span>: <span class="hljs-string">"src1122"</span>,
        <span class="hljs-attr">destinationAccount</span>: <span class="hljs-string">"dst112"</span>,
        <span class="hljs-attr">rules</span>: [
          {
            <span class="hljs-attr">ruleId</span>: <span class="hljs-string">"d5d18a48-8801-4554-aeaa-74faf65f5ef9"</span>,
            <span class="hljs-attr">sourceContainer</span>: <span class="hljs-string">"scont139"</span>,
            <span class="hljs-attr">destinationContainer</span>: <span class="hljs-string">"dcont139"</span>,
            <span class="hljs-attr">filters</span>: { <span class="hljs-attr">prefixMatch</span>: [<span class="hljs-string">"blobA"</span>, <span class="hljs-string">"blobB"</span>] },
          },
          { <span class="hljs-attr">sourceContainer</span>: <span class="hljs-string">"scont179"</span>, <span class="hljs-attr">destinationContainer</span>: <span class="hljs-string">"dcont179"</span> },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="storage-account-update-object-replication-policy-on-source">StorageAccountUpdateObjectReplicationPolicyOnSource</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ObjectReplicationPolicy&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myObjectReplicationPolicy&quot;,
    properties: () => ({
      properties: {
        sourceAccount: &quot;src1122&quot;,
        destinationAccount: &quot;dst112&quot;,
        rules: [
          {
            ruleId: &quot;d5d18a48-8801-4554-aeaa-74faf65f5ef9&quot;,
            sourceContainer: &quot;scont139&quot;,
            destinationContainer: &quot;dcont139&quot;,
            filters: { prefixMatch: [&quot;blobA&quot;, &quot;blobB&quot;] },
          },
          {
            ruleId: &quot;cfbb4bc2-8b60-429f-b05a-d1e0942b33b2&quot;,
            sourceContainer: &quot;scont179&quot;,
            destinationContainer: &quot;dcont179&quot;,
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ObjectReplicationPolicy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myObjectReplicationPolicy"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">sourceAccount</span>: <span class="hljs-string">"src1122"</span>,
        <span class="hljs-attr">destinationAccount</span>: <span class="hljs-string">"dst112"</span>,
        <span class="hljs-attr">rules</span>: [
          {
            <span class="hljs-attr">ruleId</span>: <span class="hljs-string">"d5d18a48-8801-4554-aeaa-74faf65f5ef9"</span>,
            <span class="hljs-attr">sourceContainer</span>: <span class="hljs-string">"scont139"</span>,
            <span class="hljs-attr">destinationContainer</span>: <span class="hljs-string">"dcont139"</span>,
            <span class="hljs-attr">filters</span>: { <span class="hljs-attr">prefixMatch</span>: [<span class="hljs-string">"blobA"</span>, <span class="hljs-string">"blobB"</span>] },
          },
          {
            <span class="hljs-attr">ruleId</span>: <span class="hljs-string">"cfbb4bc2-8b60-429f-b05a-d1e0942b33b2"</span>,
            <span class="hljs-attr">sourceContainer</span>: <span class="hljs-string">"scont179"</span>,
            <span class="hljs-attr">destinationContainer</span>: <span class="hljs-string">"dcont179"</span>,
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Storage/StorageAccount.md">StorageAccount</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Returns the Storage Account Object Replication Policy.',
      properties: {
        policyId: {
          readOnly: true,
          type: 'string',
          description: 'A unique id for object replication policy.'
        },
        enabledTime: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'Indicates when the policy is enabled on the source account.'
        },
        sourceAccount: {
          type: 'string',
          description: 'Required. Source account name. It should be full resource id if allowCrossTenantReplication set to false.'
        },
        destinationAccount: {
          type: 'string',
          description: 'Required. Destination account name. It should be full resource id if allowCrossTenantReplication set to false.'
        },
        rules: {
          type: 'array',
          items: {
            properties: {
              ruleId: {
                type: 'string',
                description: 'Rule Id is auto-generated for each new rule on destination account. It is required for put policy on source account.'
              },
              sourceContainer: {
                type: 'string',
                description: 'Required. Source container name.'
              },
              destinationContainer: {
                type: 'string',
                description: 'Required. Destination container name.'
              },
              filters: {
                description: 'Optional. An object that defines the filter set.',
                properties: {
                  prefixMatch: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Optional. Filters the results to replicate only blobs whose names begin with the specified prefix.'
                  },
                  minCreationTime: {
                    type: 'string',
                    description: &quot;Blobs created after the time will be replicated to the destination. It must be in datetime format 'yyyy-MM-ddTHH:mm:ssZ'. Example: 2020-02-19T16:05:00Z&quot;
                  }
                }
              }
            },
            required: [ 'sourceContainer', 'destinationContainer' ],
            description: 'The replication policy rule between two containers.'
          },
          description: 'The storage account object replication rules.'
        }
      },
      required: [ 'sourceAccount', 'destinationAccount' ]
    }
  },
  allOf: [
    {
      title: 'Resource',
      description: 'Common fields that are returned in the response for all Azure Resource Manager resources',
      type: 'object',
      properties: {
        id: {
          readOnly: true,
          type: 'string',
          description: 'Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}'
        },
        name: {
          readOnly: true,
          type: 'string',
          description: 'The name of the resource'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'The type of the resource. E.g. &quot;Microsoft.Compute/virtualMachines&quot; or &quot;Microsoft.Storage/storageAccounts&quot;'
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  description: 'The replication policy between two storage accounts. Multiple rules can be defined in one policy.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Returns the Storage Account Object Replication Policy.',
      properties: {
        policyId: {
          readOnly: true,
          type: 'string',
          description: 'A unique id for object replication policy.'
        },
        enabledTime: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'Indicates when the policy is enabled on the source account.'
        },
        sourceAccount: {
          type: 'string',
          description: 'Required. Source account name. It should be full resource id if allowCrossTenantReplication set to false.'
        },
        destinationAccount: {
          type: 'string',
          description: 'Required. Destination account name. It should be full resource id if allowCrossTenantReplication set to false.'
        },
        rules: {
          type: 'array',
          items: {
            properties: {
              ruleId: {
                type: 'string',
                description: 'Rule Id is auto-generated for each new rule on destination account. It is required for put policy on source account.'
              },
              sourceContainer: {
                type: 'string',
                description: 'Required. Source container name.'
              },
              destinationContainer: {
                type: 'string',
                description: 'Required. Destination container name.'
              },
              filters: {
                description: 'Optional. An object that defines the filter set.',
                properties: {
                  prefixMatch: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Optional. Filters the results to replicate only blobs whose names begin with the specified prefix.'
                  },
                  minCreationTime: {
                    type: 'string',
                    description: "Blobs created after the time will be replicated to the destination. It must be in datetime format 'yyyy-MM-ddTHH:mm:ssZ'. Example: 2020-02-19T16:05:00Z"
                  }
                }
              }
            },
            required: [ 'sourceContainer', 'destinationContainer' ],
            description: 'The replication policy rule between two containers.'
          },
          description: 'The storage account object replication rules.'
        }
      },
      required: [ 'sourceAccount', 'destinationAccount' ]
    }
  },
  allOf: [
    {
      title: 'Resource',
      description: 'Common fields that are returned in the response for all Azure Resource Manager resources',
      type: 'object',
      properties: {
        id: {
          readOnly: true,
          type: 'string',
          description: 'Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}'
        },
        name: {
          readOnly: true,
          type: 'string',
          description: 'The name of the resource'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"'
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  description: 'The replication policy between two storage accounts. Multiple rules can be defined in one policy.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/storage/resource-manager/Microsoft.Storage/stable/2022-05-01/storage.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
