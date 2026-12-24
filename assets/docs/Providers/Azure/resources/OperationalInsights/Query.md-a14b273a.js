// docs/Providers/Azure/resources/OperationalInsights/Query.md
var frontmatter = {
	"id": "Query",
	"title": "Query"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "QueryPut",
			"id": "query-put",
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
var contentHtml = `<h1 id="query">Query</h1>
<p>Provides a <strong>Query</strong> from the <strong>OperationalInsights</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="query-put">QueryPut</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Query&quot;,
    group: &quot;OperationalInsights&quot;,
    name: &quot;myQuery&quot;,
    properties: () => ({
      properties: {
        displayName: &quot;Exceptions - New in the last 24 hours&quot;,
        description: &quot;my description&quot;,
        body: &quot;let newExceptionsTimeRange = 1d;\\nlet timeRangeToCheckBefore = 7d;\\nexceptions\\n| where timestamp < ago(timeRangeToCheckBefore)\\n| summarize count() by problemId\\n| join kind= rightanti (\\nexceptions\\n| where timestamp >= ago(newExceptionsTimeRange)\\n| extend stack = tostring(details[0].rawStack)\\n| summarize count(), dcount(user_AuthenticatedId), min(timestamp), max(timestamp), any(stack) by problemId  \\n) on problemId \\n| order by  count_ desc\\n&quot;,
        related: { categories: [&quot;analytics&quot;] },
        tags: { &quot;my-label&quot;: [&quot;label1&quot;], &quot;my-other-label&quot;: [&quot;label2&quot;] },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      queryPack: &quot;myQueryPack&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Query"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"OperationalInsights"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myQuery"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">displayName</span>: <span class="hljs-string">"Exceptions - New in the last 24 hours"</span>,
        <span class="hljs-attr">description</span>: <span class="hljs-string">"my description"</span>,
        <span class="hljs-attr">body</span>: <span class="hljs-string">"let newExceptionsTimeRange = 1d;\\nlet timeRangeToCheckBefore = 7d;\\nexceptions\\n| where timestamp &lt; ago(timeRangeToCheckBefore)\\n| summarize count() by problemId\\n| join kind= rightanti (\\nexceptions\\n| where timestamp &gt;= ago(newExceptionsTimeRange)\\n| extend stack = tostring(details[0].rawStack)\\n| summarize count(), dcount(user_AuthenticatedId), min(timestamp), max(timestamp), any(stack) by problemId  \\n) on problemId \\n| order by  count_ desc\\n"</span>,
        <span class="hljs-attr">related</span>: { <span class="hljs-attr">categories</span>: [<span class="hljs-string">"analytics"</span>] },
        <span class="hljs-attr">tags</span>: { <span class="hljs-string">"my-label"</span>: [<span class="hljs-string">"label1"</span>], <span class="hljs-string">"my-other-label"</span>: [<span class="hljs-string">"label2"</span>] },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">queryPack</span>: <span class="hljs-string">"myQueryPack"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../OperationalInsights/QueryPack.md">QueryPack</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties that define an Log Analytics QueryPack-Query resource.',
      type: 'object',
      'x-ms-azure-resource': true,
      properties: {
        id: {
          type: 'string',
          description: 'The unique ID of your application. This field cannot be changed.',
          readOnly: true
        },
        displayName: {
          type: 'string',
          readOnly: false,
          description: 'Unique display name for your query within the Query Pack.'
        },
        timeCreated: {
          type: 'string',
          readOnly: true,
          description: 'Creation Date for the Log Analytics Query, in ISO 8601 format.',
          format: 'date-time'
        },
        timeModified: {
          type: 'string',
          readOnly: true,
          description: 'Last modified date of the Log Analytics Query, in ISO 8601 format.',
          format: 'date-time'
        },
        author: {
          type: 'string',
          readOnly: true,
          description: 'Object Id of user creating the query.'
        },
        description: {
          type: 'string',
          readOnly: false,
          description: 'Description of the query.'
        },
        body: {
          type: 'string',
          readOnly: false,
          description: 'Body of the query.'
        },
        related: {
          description: 'The related metadata items for the function.',
          type: 'object',
          properties: {
            categories: {
              description: 'The related categories for the function.',
              type: 'array',
              items: { type: 'string' }
            },
            resourceTypes: {
              description: 'The related resource types for the function.',
              type: 'array',
              items: { type: 'string' }
            },
            solutions: {
              description: 'The related Log Analytics solutions for the function.',
              type: 'array',
              items: { type: 'string' }
            }
          }
        },
        tags: {
          description: 'Tags associated with the query.',
          type: 'object',
          additionalProperties: { type: 'array', items: { type: 'string' } }
        },
        properties: {
          type: 'object',
          description: 'Additional properties that can be set for the query.'
        }
      },
      required: [ 'body', 'displayName' ]
    }
  },
  allOf: [
    {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          readOnly: true,
          description: 'Azure resource Id'
        },
        name: {
          type: 'string',
          readOnly: true,
          description: 'Azure resource name'
        },
        type: {
          type: 'string',
          readOnly: true,
          description: 'Azure resource type'
        },
        systemData: {
          readOnly: true,
          description: 'Read only system data',
          type: 'object',
          properties: {
            createdBy: {
              type: 'string',
              description: 'An identifier for the identity that created the resource'
            },
            createdByType: {
              description: 'The type of identity that created the resource',
              type: 'string',
              enum: [ 'user', 'application', 'managedIdentity', 'key' ],
              'x-ms-enum': { name: 'IdentityType', modelAsString: true }
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'The timestamp of resource creation (UTC)'
            },
            lastModifiedBy: {
              type: 'string',
              description: 'An identifier for the identity that last modified the resource'
            },
            lastModifiedByType: {
              description: 'The type of identity that last modified the resource',
              type: 'string',
              enum: [ 'user', 'application', 'managedIdentity', 'key' ],
              'x-ms-enum': { name: 'IdentityType', modelAsString: true }
            },
            lastModifiedAt: {
              type: 'string',
              format: 'date-time',
              description: 'The timestamp of resource last modification (UTC)'
            }
          }
        }
      },
      description: 'An Azure resource QueryPack-Query object'
    }
  ],
  description: 'A Log Analytics QueryPack-Query definition.',
  'x-ms-azure-resource': true
}
" style="position: relative;">{
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties that define an Log Analytics QueryPack-Query resource.',
      type: 'object',
      'x-ms-azure-resource': true,
      properties: {
        id: {
          type: 'string',
          description: 'The unique ID of your application. This field cannot be changed.',
          readOnly: true
        },
        displayName: {
          type: 'string',
          readOnly: false,
          description: 'Unique display name for your query within the Query Pack.'
        },
        timeCreated: {
          type: 'string',
          readOnly: true,
          description: 'Creation Date for the Log Analytics Query, in ISO 8601 format.',
          format: 'date-time'
        },
        timeModified: {
          type: 'string',
          readOnly: true,
          description: 'Last modified date of the Log Analytics Query, in ISO 8601 format.',
          format: 'date-time'
        },
        author: {
          type: 'string',
          readOnly: true,
          description: 'Object Id of user creating the query.'
        },
        description: {
          type: 'string',
          readOnly: false,
          description: 'Description of the query.'
        },
        body: {
          type: 'string',
          readOnly: false,
          description: 'Body of the query.'
        },
        related: {
          description: 'The related metadata items for the function.',
          type: 'object',
          properties: {
            categories: {
              description: 'The related categories for the function.',
              type: 'array',
              items: { type: 'string' }
            },
            resourceTypes: {
              description: 'The related resource types for the function.',
              type: 'array',
              items: { type: 'string' }
            },
            solutions: {
              description: 'The related Log Analytics solutions for the function.',
              type: 'array',
              items: { type: 'string' }
            }
          }
        },
        tags: {
          description: 'Tags associated with the query.',
          type: 'object',
          additionalProperties: { type: 'array', items: { type: 'string' } }
        },
        properties: {
          type: 'object',
          description: 'Additional properties that can be set for the query.'
        }
      },
      required: [ 'body', 'displayName' ]
    }
  },
  allOf: [
    {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          readOnly: true,
          description: 'Azure resource Id'
        },
        name: {
          type: 'string',
          readOnly: true,
          description: 'Azure resource name'
        },
        type: {
          type: 'string',
          readOnly: true,
          description: 'Azure resource type'
        },
        systemData: {
          readOnly: true,
          description: 'Read only system data',
          type: 'object',
          properties: {
            createdBy: {
              type: 'string',
              description: 'An identifier for the identity that created the resource'
            },
            createdByType: {
              description: 'The type of identity that created the resource',
              type: 'string',
              enum: [ 'user', 'application', 'managedIdentity', 'key' ],
              'x-ms-enum': { name: 'IdentityType', modelAsString: true }
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'The timestamp of resource creation (UTC)'
            },
            lastModifiedBy: {
              type: 'string',
              description: 'An identifier for the identity that last modified the resource'
            },
            lastModifiedByType: {
              description: 'The type of identity that last modified the resource',
              type: 'string',
              enum: [ 'user', 'application', 'managedIdentity', 'key' ],
              'x-ms-enum': { name: 'IdentityType', modelAsString: true }
            },
            lastModifiedAt: {
              type: 'string',
              format: 'date-time',
              description: 'The timestamp of resource last modification (UTC)'
            }
          }
        }
      },
      description: 'An Azure resource QueryPack-Query object'
    }
  ],
  description: 'A Log Analytics QueryPack-Query definition.',
  'x-ms-azure-resource': true
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2019-09-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/stable/2019-09-01/QueryPackQueries.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
