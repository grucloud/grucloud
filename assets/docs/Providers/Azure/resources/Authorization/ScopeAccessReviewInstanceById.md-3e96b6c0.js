// docs/Providers/Azure/resources/Authorization/ScopeAccessReviewInstanceById.md
var frontmatter = {
	"id": "ScopeAccessReviewInstanceById",
	"title": "ScopeAccessReviewInstanceById"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "GetAccessReviews",
			"id": "get-access-reviews",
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
var contentHtml = `<h1 id="scope-access-review-instance-by-id">ScopeAccessReviewInstanceById</h1>
<p>Provides a <strong>ScopeAccessReviewInstanceById</strong> from the <strong>Authorization</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="get-access-reviews">GetAccessReviews</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ScopeAccessReviewInstanceById&quot;,
    group: &quot;Authorization&quot;,
    name: &quot;myScopeAccessReviewInstanceById&quot;,
    dependencies: ({}) => ({
      scheduleDefinitionId: &quot;myScopeAccessReviewScheduleDefinitionById&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ScopeAccessReviewInstanceById"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Authorization"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myScopeAccessReviewInstanceById"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">scheduleDefinitionId</span>: <span class="hljs-string">"myScopeAccessReviewScheduleDefinitionById"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Authorization/ScopeAccessReviewScheduleDefinitionById.md">ScopeAccessReviewScheduleDefinitionById</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  type: 'object',
  properties: {
    status: {
      type: 'string',
      readOnly: true,
      description: 'This read-only field specifies the status of an access review instance.',
      enum: [
        'NotStarted',    'InProgress',
        'Completed',     'Applied',
        'Initializing',  'Applying',
        'Completing',    'Scheduled',
        'AutoReviewing', 'AutoReviewed',
        'Starting'
      ],
      'x-ms-enum': { name: 'AccessReviewInstanceStatus', modelAsString: true }
    },
    startDateTime: {
      type: 'string',
      format: 'date-time',
      description: 'The DateTime when the review instance is scheduled to be start.',
      'x-nullable': false
    },
    endDateTime: {
      type: 'string',
      format: 'date-time',
      description: 'The DateTime when the review instance is scheduled to end.',
      'x-nullable': false
    },
    reviewers: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          principalId: {
            type: 'string',
            description: 'The id of the reviewer(user/servicePrincipal)'
          },
          principalType: {
            type: 'string',
            readOnly: true,
            description: 'The identity type : user/servicePrincipal',
            enum: [ 'user', 'servicePrincipal' ],
            'x-ms-enum': { name: 'AccessReviewReviewerType', modelAsString: true }
          }
        },
        description: 'Descriptor for what needs to be reviewed'
      },
      'x-ms-identifiers': [ 'principalId' ],
      description: 'This is the collection of reviewers.'
    },
    backupReviewers: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          principalId: {
            type: 'string',
            description: 'The id of the reviewer(user/servicePrincipal)'
          },
          principalType: {
            type: 'string',
            readOnly: true,
            description: 'The identity type : user/servicePrincipal',
            enum: [ 'user', 'servicePrincipal' ],
            'x-ms-enum': { name: 'AccessReviewReviewerType', modelAsString: true }
          }
        },
        description: 'Descriptor for what needs to be reviewed'
      },
      'x-ms-identifiers': [ 'principalId' ],
      description: 'This is the collection of backup reviewers.'
    },
    reviewersType: {
      type: 'string',
      readOnly: true,
      description: 'This field specifies the type of reviewers for a review. Usually for a review, reviewers are explicitly assigned. However, in some cases, the reviewers may not be assigned and instead be chosen dynamically. For example managers review or self review.',
      enum: [ 'Assigned', 'Self', 'Managers' ],
      'x-ms-enum': {
        name: 'AccessReviewInstanceReviewersType',
        modelAsString: true
      }
    }
  },
  description: 'Access Review Instance properties.'
}
" style="position: relative;">{
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">status</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'This read-only field specifies the status of an access review instance.'</span>,
      <span class="hljs-attr">enum</span>: [
        <span class="hljs-string">'NotStarted'</span>,    <span class="hljs-string">'InProgress'</span>,
        <span class="hljs-string">'Completed'</span>,     <span class="hljs-string">'Applied'</span>,
        <span class="hljs-string">'Initializing'</span>,  <span class="hljs-string">'Applying'</span>,
        <span class="hljs-string">'Completing'</span>,    <span class="hljs-string">'Scheduled'</span>,
        <span class="hljs-string">'AutoReviewing'</span>, <span class="hljs-string">'AutoReviewed'</span>,
        <span class="hljs-string">'Starting'</span>
      ],
      <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewInstanceStatus'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
    },
    <span class="hljs-attr">startDateTime</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The DateTime when the review instance is scheduled to be start.'</span>,
      <span class="hljs-string">'x-nullable'</span>: <span class="hljs-literal">false</span>
    },
    <span class="hljs-attr">endDateTime</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The DateTime when the review instance is scheduled to end.'</span>,
      <span class="hljs-string">'x-nullable'</span>: <span class="hljs-literal">false</span>
    },
    <span class="hljs-attr">reviewers</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
      <span class="hljs-attr">items</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
        <span class="hljs-attr">properties</span>: {
          <span class="hljs-attr">principalId</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The id of the reviewer(user/servicePrincipal)'</span>
          },
          <span class="hljs-attr">principalType</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity type : user/servicePrincipal'</span>,
            <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'user'</span>, <span class="hljs-string">'servicePrincipal'</span> ],
            <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewReviewerType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
          }
        },
        <span class="hljs-attr">description</span>: <span class="hljs-string">'Descriptor for what needs to be reviewed'</span>
      },
      <span class="hljs-string">'x-ms-identifiers'</span>: [ <span class="hljs-string">'principalId'</span> ],
      <span class="hljs-attr">description</span>: <span class="hljs-string">'This is the collection of reviewers.'</span>
    },
    <span class="hljs-attr">backupReviewers</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
      <span class="hljs-attr">items</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
        <span class="hljs-attr">properties</span>: {
          <span class="hljs-attr">principalId</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The id of the reviewer(user/servicePrincipal)'</span>
          },
          <span class="hljs-attr">principalType</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity type : user/servicePrincipal'</span>,
            <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'user'</span>, <span class="hljs-string">'servicePrincipal'</span> ],
            <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewReviewerType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
          }
        },
        <span class="hljs-attr">description</span>: <span class="hljs-string">'Descriptor for what needs to be reviewed'</span>
      },
      <span class="hljs-string">'x-ms-identifiers'</span>: [ <span class="hljs-string">'principalId'</span> ],
      <span class="hljs-attr">description</span>: <span class="hljs-string">'This is the collection of backup reviewers.'</span>
    },
    <span class="hljs-attr">reviewersType</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'This field specifies the type of reviewers for a review. Usually for a review, reviewers are explicitly assigned. However, in some cases, the reviewers may not be assigned and instead be chosen dynamically. For example managers review or self review.'</span>,
      <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Assigned'</span>, <span class="hljs-string">'Self'</span>, <span class="hljs-string">'Managers'</span> ],
      <span class="hljs-string">'x-ms-enum'</span>: {
        <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewInstanceReviewersType'</span>,
        <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
      }
    }
  },
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Access Review Instance properties.'</span>
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-12-01-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/authorization/resource-manager/Microsoft.Authorization/preview/2021-12-01-preview/authorization-AccessReviewCalls.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
