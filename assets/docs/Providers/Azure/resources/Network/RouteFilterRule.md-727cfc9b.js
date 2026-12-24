// docs/Providers/Azure/resources/Network/RouteFilterRule.md
var frontmatter = {
	"id": "RouteFilterRule",
	"title": "RouteFilterRule"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "RouteFilterRuleCreate",
			"id": "route-filter-rule-create",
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
var contentHtml = `<h1 id="route-filter-rule">RouteFilterRule</h1>
<p>Provides a <strong>RouteFilterRule</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="route-filter-rule-create">RouteFilterRuleCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;RouteFilterRule&quot;,
    group: &quot;Network&quot;,
    name: &quot;myRouteFilterRule&quot;,
    properties: () => ({
      properties: {
        access: &quot;Allow&quot;,
        routeFilterRuleType: &quot;Community&quot;,
        communities: [&quot;12076:5030&quot;, &quot;12076:5040&quot;],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      routeFilter: &quot;myRouteFilter&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"RouteFilterRule"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myRouteFilterRule"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">access</span>: <span class="hljs-string">"Allow"</span>,
        <span class="hljs-attr">routeFilterRuleType</span>: <span class="hljs-string">"Community"</span>,
        <span class="hljs-attr">communities</span>: [<span class="hljs-string">"12076:5030"</span>, <span class="hljs-string">"12076:5040"</span>],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">routeFilter</span>: <span class="hljs-string">"myRouteFilter"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/RouteFilter.md">RouteFilter</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the route filter rule.',
      required: [ 'access', 'routeFilterRuleType', 'communities' ],
      properties: {
        access: {
          description: 'The access type of the rule.',
          type: 'string',
          enum: [ 'Allow', 'Deny' ],
          'x-ms-enum': { name: 'Access', modelAsString: true }
        },
        routeFilterRuleType: {
          type: 'string',
          description: 'The rule type of the rule.',
          enum: [ 'Community' ],
          'x-ms-enum': { name: 'RouteFilterRuleType', modelAsString: true }
        },
        communities: {
          type: 'array',
          items: { type: 'string' },
          description: &quot;The collection for bgp community values to filter on. e.g. ['12076:5010','12076:5020'].&quot;
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the route filter rule resource.',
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
    location: { type: 'string', description: 'Resource location.' },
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
  description: 'Route Filter Rule Resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the route filter rule.',
      required: [ 'access', 'routeFilterRuleType', 'communities' ],
      properties: {
        access: {
          description: 'The access type of the rule.',
          type: 'string',
          enum: [ 'Allow', 'Deny' ],
          'x-ms-enum': { name: 'Access', modelAsString: true }
        },
        routeFilterRuleType: {
          type: 'string',
          description: 'The rule type of the rule.',
          enum: [ 'Community' ],
          'x-ms-enum': { name: 'RouteFilterRuleType', modelAsString: true }
        },
        communities: {
          type: 'array',
          items: { type: 'string' },
          description: "The collection for bgp community values to filter on. e.g. ['12076:5010','12076:5020']."
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the route filter rule resource.',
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
    location: { type: 'string', description: 'Resource location.' },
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
  description: 'Route Filter Rule Resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/routeFilter.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
