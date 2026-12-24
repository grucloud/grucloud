// docs/Providers/Azure/resources/ContainerRegistry/Webhook.md
var frontmatter = {
	"id": "Webhook",
	"title": "Webhook"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "WebhookCreate",
			"id": "webhook-create",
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
var contentHtml = `<h1 id="webhook">Webhook</h1>
<p>Provides a <strong>Webhook</strong> from the <strong>ContainerRegistry</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="webhook-create">WebhookCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Webhook&quot;,
    group: &quot;ContainerRegistry&quot;,
    name: &quot;myWebhook&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      tags: { key: &quot;value&quot; },
      properties: {
        serviceUri: &quot;http://myservice.com&quot;,
        customHeaders: {
          Authorization:
            &quot;Basic 000000000000000000000000000000000000000000000000000&quot;,
        },
        status: &quot;enabled&quot;,
        scope: &quot;myRepository&quot;,
        actions: [&quot;push&quot;],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      registry: &quot;myRegistry&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Webhook"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerRegistry"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myWebhook"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key</span>: <span class="hljs-string">"value"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">serviceUri</span>: <span class="hljs-string">"http://myservice.com"</span>,
        <span class="hljs-attr">customHeaders</span>: {
          <span class="hljs-title class_">Authorization</span>:
            <span class="hljs-string">"Basic 000000000000000000000000000000000000000000000000000"</span>,
        },
        <span class="hljs-attr">status</span>: <span class="hljs-string">"enabled"</span>,
        <span class="hljs-attr">scope</span>: <span class="hljs-string">"myRepository"</span>,
        <span class="hljs-attr">actions</span>: [<span class="hljs-string">"push"</span>],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">registry</span>: <span class="hljs-string">"myRegistry"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../ContainerRegistry/Registry.md">Registry</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'The parameters for creating a webhook.',
  required: [ 'location' ],
  type: 'object',
  properties: {
    tags: {
      description: 'The tags for the webhook.',
      type: 'object',
      additionalProperties: { type: 'string' }
    },
    location: {
      description: 'The location of the webhook. This cannot be changed after the resource is created.',
      type: 'string'
    },
    properties: {
      description: 'The properties that the webhook will be created with.',
      'x-ms-client-flatten': true,
      required: [ 'serviceUri', 'actions' ],
      type: 'object',
      properties: {
        serviceUri: {
          description: 'The service URI for the webhook to post notifications.',
          type: 'string',
          'x-ms-secret': true
        },
        customHeaders: {
          description: 'Custom headers that will be added to the webhook notifications.',
          type: 'object',
          additionalProperties: { type: 'string' },
          'x-ms-secret': true
        },
        status: {
          description: 'The status of the webhook at the time the operation was called.',
          enum: [ 'enabled', 'disabled' ],
          type: 'string',
          'x-ms-enum': { name: 'WebhookStatus', modelAsString: true }
        },
        scope: {
          description: &quot;The scope of repositories where the event can be triggered. For example, 'foo:*' means events for all tags under repository 'foo'. 'foo:bar' means events for 'foo:bar' only. 'foo' is equivalent to 'foo:latest'. Empty means all events.&quot;,
          type: 'string'
        },
        actions: {
          description: 'The list of actions that trigger the webhook to post notifications.',
          type: 'array',
          items: {
            enum: [
              'push',
              'delete',
              'quarantine',
              'chart_push',
              'chart_delete'
            ],
            type: 'string',
            'x-ms-enum': { name: 'WebhookAction', modelAsString: true }
          }
        }
      }
    }
  }
}
" style="position: relative;">{
  description: 'The parameters for creating a webhook.',
  required: [ 'location' ],
  type: 'object',
  properties: {
    tags: {
      description: 'The tags for the webhook.',
      type: 'object',
      additionalProperties: { type: 'string' }
    },
    location: {
      description: 'The location of the webhook. This cannot be changed after the resource is created.',
      type: 'string'
    },
    properties: {
      description: 'The properties that the webhook will be created with.',
      'x-ms-client-flatten': true,
      required: [ 'serviceUri', 'actions' ],
      type: 'object',
      properties: {
        serviceUri: {
          description: 'The service URI for the webhook to post notifications.',
          type: 'string',
          'x-ms-secret': true
        },
        customHeaders: {
          description: 'Custom headers that will be added to the webhook notifications.',
          type: 'object',
          additionalProperties: { type: 'string' },
          'x-ms-secret': true
        },
        status: {
          description: 'The status of the webhook at the time the operation was called.',
          enum: [ 'enabled', 'disabled' ],
          type: 'string',
          'x-ms-enum': { name: 'WebhookStatus', modelAsString: true }
        },
        scope: {
          description: "The scope of repositories where the event can be triggered. For example, 'foo:*' means events for all tags under repository 'foo'. 'foo:bar' means events for 'foo:bar' only. 'foo' is equivalent to 'foo:latest'. Empty means all events.",
          type: 'string'
        },
        actions: {
          description: 'The list of actions that trigger the webhook to post notifications.',
          type: 'array',
          items: {
            enum: [
              'push',
              'delete',
              'quarantine',
              'chart_push',
              'chart_delete'
            ],
            type: 'string',
            'x-ms-enum': { name: 'WebhookAction', modelAsString: true }
          }
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-09-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/stable/2021-09-01/containerregistry.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
