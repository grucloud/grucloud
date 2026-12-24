// docs/Providers/Azure/resources/Authorization/ScopeAccessReviewDefaultSetting.md
var frontmatter = {
	"id": "ScopeAccessReviewDefaultSetting",
	"title": "ScopeAccessReviewDefaultSetting"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "GetAccessReviewDefaultSettings",
			"id": "get-access-review-default-settings",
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
var contentHtml = `<h1 id="scope-access-review-default-setting">ScopeAccessReviewDefaultSetting</h1>
<p>Provides a <strong>ScopeAccessReviewDefaultSetting</strong> from the <strong>Authorization</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="get-access-review-default-settings">GetAccessReviewDefaultSettings</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ScopeAccessReviewDefaultSetting&quot;,
    group: &quot;Authorization&quot;,
    name: &quot;myScopeAccessReviewDefaultSetting&quot;,
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ScopeAccessReviewDefaultSetting"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Authorization"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myScopeAccessReviewDefaultSetting"</span>,
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  type: 'object',
  properties: {
    mailNotificationsEnabled: {
      type: 'boolean',
      description: 'Flag to indicate whether sending mails to reviewers and the review creator is enabled.'
    },
    reminderNotificationsEnabled: {
      type: 'boolean',
      description: 'Flag to indicate whether sending reminder emails to reviewers are enabled.'
    },
    defaultDecisionEnabled: {
      type: 'boolean',
      description: 'Flag to indicate whether reviewers are required to provide a justification when reviewing access.'
    },
    justificationRequiredOnApproval: {
      type: 'boolean',
      description: 'Flag to indicate whether the reviewer is required to pass justification when recording a decision.'
    },
    defaultDecision: {
      type: 'string',
      description: 'This specifies the behavior for the autoReview feature when an access review completes.',
      enum: [ 'Approve', 'Deny', 'Recommendation' ],
      'x-ms-enum': { name: 'DefaultDecisionType', modelAsString: true }
    },
    autoApplyDecisionsEnabled: {
      type: 'boolean',
      description: 'Flag to indicate whether auto-apply capability, to automatically change the target object access resource, is enabled. If not enabled, a user must, after the review completes, apply the access review.'
    },
    recommendationsEnabled: {
      type: 'boolean',
      description: 'Flag to indicate whether showing recommendations to reviewers is enabled.'
    },
    recommendationLookBackDuration: {
      type: 'string',
      format: 'duration',
      description: 'Recommendations for access reviews are calculated by looking back at 30 days of data(w.r.t the start date of the review) by default. However, in some scenarios, customers want to change how far back to look at and want to configure 60 days, 90 days, etc. instead. This setting allows customers to configure this duration. The value should be in ISO  8601 format (http://en.wikipedia.org/wiki/ISO_8601#Durations).This code can be used to convert TimeSpan to a valid interval string: XmlConvert.ToString(new TimeSpan(hours, minutes, seconds))'
    },
    instanceDurationInDays: {
      type: 'integer',
      format: 'int32',
      description: 'The duration in days for an instance.'
    },
    recurrence: {
      'x-ms-client-flatten': true,
      description: 'Access Review Settings.',
      type: 'object',
      properties: {
        pattern: {
          'x-ms-client-flatten': true,
          description: 'Access Review schedule definition recurrence pattern.',
          type: 'object',
          properties: {
            type: {
              type: 'string',
              description: 'The recurrence type : weekly, monthly, etc.',
              enum: [ 'weekly', 'absoluteMonthly' ],
              'x-ms-enum': {
                name: 'AccessReviewRecurrencePatternType',
                modelAsString: true
              }
            },
            interval: {
              type: 'integer',
              format: 'int32',
              description: 'The interval for recurrence. For a quarterly review, the interval is 3 for type : absoluteMonthly.'
            }
          }
        },
        range: {
          'x-ms-client-flatten': true,
          description: 'Access Review schedule definition recurrence range.',
          type: 'object',
          properties: {
            type: {
              type: 'string',
              description: 'The recurrence range type. The possible values are: endDate, noEnd, numbered.',
              enum: [ 'endDate', 'noEnd', 'numbered' ],
              'x-ms-enum': {
                name: 'AccessReviewRecurrenceRangeType',
                modelAsString: true
              }
            },
            numberOfOccurrences: {
              type: 'integer',
              format: 'int32',
              description: 'The number of times to repeat the access review. Required and must be positive if type is numbered.'
            },
            startDate: {
              type: 'string',
              format: 'date-time',
              description: 'The DateTime when the review is scheduled to be start. This could be a date in the future. Required on create.',
              'x-nullable': true
            },
            endDate: {
              type: 'string',
              format: 'date-time',
              description: 'The DateTime when the review is scheduled to end. Required if type is endDate',
              'x-nullable': true
            }
          }
        }
      }
    }
  },
  description: 'Settings of an Access Review.'
}
" style="position: relative;">{
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">mailNotificationsEnabled</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Flag to indicate whether sending mails to reviewers and the review creator is enabled.'</span>
    },
    <span class="hljs-attr">reminderNotificationsEnabled</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Flag to indicate whether sending reminder emails to reviewers are enabled.'</span>
    },
    <span class="hljs-attr">defaultDecisionEnabled</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Flag to indicate whether reviewers are required to provide a justification when reviewing access.'</span>
    },
    <span class="hljs-attr">justificationRequiredOnApproval</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Flag to indicate whether the reviewer is required to pass justification when recording a decision.'</span>
    },
    <span class="hljs-attr">defaultDecision</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'This specifies the behavior for the autoReview feature when an access review completes.'</span>,
      <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Approve'</span>, <span class="hljs-string">'Deny'</span>, <span class="hljs-string">'Recommendation'</span> ],
      <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'DefaultDecisionType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
    },
    <span class="hljs-attr">autoApplyDecisionsEnabled</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Flag to indicate whether auto-apply capability, to automatically change the target object access resource, is enabled. If not enabled, a user must, after the review completes, apply the access review.'</span>
    },
    <span class="hljs-attr">recommendationsEnabled</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Flag to indicate whether showing recommendations to reviewers is enabled.'</span>
    },
    <span class="hljs-attr">recommendationLookBackDuration</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">format</span>: <span class="hljs-string">'duration'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Recommendations for access reviews are calculated by looking back at 30 days of data(w.r.t the start date of the review) by default. However, in some scenarios, customers want to change how far back to look at and want to configure 60 days, 90 days, etc. instead. This setting allows customers to configure this duration. The value should be in ISO  8601 format (http://en.wikipedia.org/wiki/ISO_8601#Durations).This code can be used to convert TimeSpan to a valid interval string: XmlConvert.ToString(new TimeSpan(hours, minutes, seconds))'</span>
    },
    <span class="hljs-attr">instanceDurationInDays</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
      <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The duration in days for an instance.'</span>
    },
    <span class="hljs-attr">recurrence</span>: {
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Access Review Settings.'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">pattern</span>: {
          <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Access Review schedule definition recurrence pattern.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">type</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The recurrence type : weekly, monthly, etc.'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'weekly'</span>, <span class="hljs-string">'absoluteMonthly'</span> ],
              <span class="hljs-string">'x-ms-enum'</span>: {
                <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewRecurrencePatternType'</span>,
                <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
              }
            },
            <span class="hljs-attr">interval</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
              <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The interval for recurrence. For a quarterly review, the interval is 3 for type : absoluteMonthly.'</span>
            }
          }
        },
        <span class="hljs-attr">range</span>: {
          <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Access Review schedule definition recurrence range.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">type</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The recurrence range type. The possible values are: endDate, noEnd, numbered.'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'endDate'</span>, <span class="hljs-string">'noEnd'</span>, <span class="hljs-string">'numbered'</span> ],
              <span class="hljs-string">'x-ms-enum'</span>: {
                <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewRecurrenceRangeType'</span>,
                <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
              }
            },
            <span class="hljs-attr">numberOfOccurrences</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
              <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The number of times to repeat the access review. Required and must be positive if type is numbered.'</span>
            },
            <span class="hljs-attr">startDate</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The DateTime when the review is scheduled to be start. This could be a date in the future. Required on create.'</span>,
              <span class="hljs-string">'x-nullable'</span>: <span class="hljs-literal">true</span>
            },
            <span class="hljs-attr">endDate</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The DateTime when the review is scheduled to end. Required if type is endDate'</span>,
              <span class="hljs-string">'x-nullable'</span>: <span class="hljs-literal">true</span>
            }
          }
        }
      }
    }
  },
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Settings of an Access Review.'</span>
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-12-01-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/authorization/resource-manager/Microsoft.Authorization/preview/2021-12-01-preview/authorization-AccessReviewCalls.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
