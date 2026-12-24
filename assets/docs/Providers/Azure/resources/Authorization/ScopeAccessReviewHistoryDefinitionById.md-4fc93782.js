// docs/Providers/Azure/resources/Authorization/ScopeAccessReviewHistoryDefinitionById.md
var frontmatter = {
	"id": "ScopeAccessReviewHistoryDefinitionById",
	"title": "ScopeAccessReviewHistoryDefinitionById"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "PutAccessReviewHistoryDefinition",
			"id": "put-access-review-history-definition",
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
var contentHtml = `<h1 id="scope-access-review-history-definition-by-id">ScopeAccessReviewHistoryDefinitionById</h1>
<p>Provides a <strong>ScopeAccessReviewHistoryDefinitionById</strong> from the <strong>Authorization</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="put-access-review-history-definition">PutAccessReviewHistoryDefinition</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ScopeAccessReviewHistoryDefinitionById&quot;,
    group: &quot;Authorization&quot;,
    name: &quot;myScopeAccessReviewHistoryDefinitionById&quot;,
    dependencies: ({}) => ({ roleDefinition: [&quot;myRoleDefinition&quot;] }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ScopeAccessReviewHistoryDefinitionById"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Authorization"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myScopeAccessReviewHistoryDefinitionById"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">roleDefinition</span>: [<span class="hljs-string">"myRoleDefinition"</span>] }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Authorization/RoleDefinition.md">RoleDefinition</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  type: 'object',
  properties: {
    displayName: {
      type: 'string',
      description: 'The display name for the history definition.'
    },
    reviewHistoryPeriodStartDateTime: {
      type: 'string',
      format: 'date-time',
      description: 'Date time used when selecting review data, all reviews included in data start on or after this date. For use only with one-time/non-recurring reports.',
      'x-nullable': true,
      readOnly: true
    },
    reviewHistoryPeriodEndDateTime: {
      type: 'string',
      format: 'date-time',
      description: 'Date time used when selecting review data, all reviews included in data end on or before this date. For use only with one-time/non-recurring reports.',
      'x-nullable': true,
      readOnly: true
    },
    decisions: {
      type: 'array',
      items: {
        type: 'string',
        description: &quot;Represents a reviewer's decision for a given review&quot;,
        enum: [ 'Approve', 'Deny', 'NotReviewed', 'DontKnow', 'NotNotified' ],
        'x-ms-enum': { name: 'AccessReviewResult', modelAsString: true }
      },
      description: 'Collection of review decisions which the history data should be filtered on. For example if Approve and Deny are supplied the data will only contain review results in which the decision maker approved or denied a review request.',
      'x-nullable': true
    },
    status: {
      type: 'string',
      readOnly: true,
      description: 'This read-only field specifies the of the requested review history data. This is either requested, in-progress, done or error.',
      enum: [ 'Requested', 'InProgress', 'Done', 'Error' ],
      'x-ms-enum': {
        name: 'AccessReviewHistoryDefinitionStatus',
        modelAsString: true
      }
    },
    createdDateTime: {
      type: 'string',
      format: 'date-time',
      description: 'Date time when history definition was created',
      'x-nullable': true,
      readOnly: true
    },
    createdBy: {
      'x-nullable': true,
      readOnly: true,
      'x-ms-client-flatten': true,
      description: 'The user or other identity who created this history definition.',
      type: 'object',
      properties: {
        principalId: {
          type: 'string',
          readOnly: true,
          description: 'The identity id'
        },
        principalType: {
          type: 'string',
          readOnly: true,
          description: 'The identity type : user/servicePrincipal',
          enum: [ 'user', 'servicePrincipal' ],
          'x-ms-enum': {
            name: 'AccessReviewActorIdentityType',
            modelAsString: true
          }
        },
        principalName: {
          type: 'string',
          readOnly: true,
          description: 'The identity display name'
        },
        userPrincipalName: {
          type: 'string',
          readOnly: true,
          description: 'The user principal name(if valid)'
        }
      }
    },
    scopes: {
      'x-nullable': false,
      type: 'array',
      items: {
        type: 'object',
        properties: {
          resourceId: {
            type: 'string',
            readOnly: true,
            description: 'ResourceId in which this review is getting created'
          },
          roleDefinitionId: {
            type: 'string',
            readOnly: true,
            description: 'This is used to indicate the role being reviewed'
          },
          principalType: {
            type: 'string',
            readOnly: true,
            description: 'The identity type user/servicePrincipal to review',
            enum: [
              'user',
              'guestUser',
              'servicePrincipal',
              'user,group',
              'redeemedGuestUser'
            ],
            'x-ms-enum': {
              name: 'AccessReviewScopePrincipalType',
              modelAsString: true
            }
          },
          assignmentState: {
            type: 'string',
            readOnly: true,
            description: 'The role assignment state eligible/active to review',
            enum: [ 'eligible', 'active' ],
            'x-ms-enum': {
              name: 'AccessReviewScopeAssignmentState',
              modelAsString: true
            }
          },
          inactiveDuration: {
            type: 'string',
            format: 'duration',
            description: 'Duration users are inactive for. The value should be in ISO  8601 format (http://en.wikipedia.org/wiki/ISO_8601#Durations).This code can be used to convert TimeSpan to a valid interval string: XmlConvert.ToString(new TimeSpan(hours, minutes, seconds))'
          },
          expandNestedMemberships: {
            type: 'boolean',
            description: 'Flag to indicate whether to expand nested memberships or not.'
          },
          includeInheritedAccess: {
            type: 'boolean',
            description: 'Flag to indicate whether to expand nested memberships or not.'
          },
          includeAccessBelowResource: {
            type: 'boolean',
            description: 'Flag to indicate whether to expand nested memberships or not.'
          },
          excludeResourceId: {
            type: 'string',
            description: 'This is used to indicate the resource id(s) to exclude'
          },
          excludeRoleDefinitionId: {
            type: 'string',
            description: 'This is used to indicate the role definition id(s) to exclude'
          }
        },
        description: 'Descriptor for what needs to be reviewed'
      },
      description: 'A collection of scopes used when selecting review history data',
      'x-ms-identifiers': []
    },
    settings: {
      'x-ms-client-flatten': true,
      'x-nullable': true,
      description: 'Recurrence settings for recurring history reports, skip for one-time reports.',
      type: 'object',
      properties: {
        pattern: {
          'x-ms-client-flatten': true,
          description: 'Access Review History Definition recurrence settings.',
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
          description: 'Access Review History Definition recurrence settings.',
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
    },
    instances: {
      type: 'array',
      items: {
        'x-ms-azure-resource': true,
        type: 'object',
        properties: {
          id: {
            type: 'string',
            readOnly: true,
            description: 'The access review history definition instance id.'
          },
          name: {
            type: 'string',
            readOnly: true,
            description: 'The access review history definition instance unique id.'
          },
          type: {
            type: 'string',
            readOnly: true,
            description: 'The resource type.'
          },
          properties: {
            'x-ms-client-flatten': true,
            description: 'Access Review History Definition Instance properties.',
            type: 'object',
            properties: {
              reviewHistoryPeriodStartDateTime: {
                type: 'string',
                format: 'date-time',
                readOnly: false,
                description: 'Date time used when selecting review data, all reviews included in data start on or after this date. For use only with one-time/non-recurring reports.'
              },
              reviewHistoryPeriodEndDateTime: {
                type: 'string',
                format: 'date-time',
                readOnly: false,
                description: 'Date time used when selecting review data, all reviews included in data end on or before this date. For use only with one-time/non-recurring reports.'
              },
              displayName: {
                type: 'string',
                description: 'The display name for the parent history definition.'
              },
              status: {
                type: 'string',
                readOnly: true,
                description: 'Status of the requested review history instance data. This is either requested, in-progress, done or error. The state transitions are as follows - Requested -> InProgress -> Done -> Expired',
                enum: [ 'Requested', 'InProgress', 'Done', 'Error' ],
                'x-ms-enum': {
                  name: 'AccessReviewHistoryDefinitionStatus',
                  modelAsString: true
                }
              },
              runDateTime: {
                type: 'string',
                format: 'date-time',
                description: 'Date time when the history data report is scheduled to be generated.',
                'x-nullable': true
              },
              fulfilledDateTime: {
                type: 'string',
                format: 'date-time',
                description: 'Date time when the history data report is scheduled to be generated.',
                'x-nullable': true
              },
              downloadUri: {
                readOnly: true,
                type: 'string',
                description: &quot;Uri which can be used to retrieve review history data. To generate this Uri, generateDownloadUri() must be called for a specific accessReviewHistoryDefinitionInstance. The link expires after a 24 hour period. Callers can see the expiration date time by looking at the 'se' parameter in the generated uri.&quot;
              },
              expiration: {
                type: 'string',
                format: 'date-time',
                description: 'Date time when history data report expires and the associated data is deleted.',
                'x-nullable': true
              }
            }
          }
        },
        description: 'Access Review History Definition Instance.'
      },
      description: 'Set of access review history instances for this history definition.'
    }
  },
  description: 'Access Review History Instances.'
}
" style="position: relative;">{
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">displayName</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The display name for the history definition.'</span>
    },
    <span class="hljs-attr">reviewHistoryPeriodStartDateTime</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Date time used when selecting review data, all reviews included in data start on or after this date. For use only with one-time/non-recurring reports.'</span>,
      <span class="hljs-string">'x-nullable'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
    },
    <span class="hljs-attr">reviewHistoryPeriodEndDateTime</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Date time used when selecting review data, all reviews included in data end on or before this date. For use only with one-time/non-recurring reports.'</span>,
      <span class="hljs-string">'x-nullable'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
    },
    <span class="hljs-attr">decisions</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
      <span class="hljs-attr">items</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
        <span class="hljs-attr">description</span>: <span class="hljs-string">"Represents a reviewer's decision for a given review"</span>,
        <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Approve'</span>, <span class="hljs-string">'Deny'</span>, <span class="hljs-string">'NotReviewed'</span>, <span class="hljs-string">'DontKnow'</span>, <span class="hljs-string">'NotNotified'</span> ],
        <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewResult'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
      },
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Collection of review decisions which the history data should be filtered on. For example if Approve and Deny are supplied the data will only contain review results in which the decision maker approved or denied a review request.'</span>,
      <span class="hljs-string">'x-nullable'</span>: <span class="hljs-literal">true</span>
    },
    <span class="hljs-attr">status</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'This read-only field specifies the of the requested review history data. This is either requested, in-progress, done or error.'</span>,
      <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Requested'</span>, <span class="hljs-string">'InProgress'</span>, <span class="hljs-string">'Done'</span>, <span class="hljs-string">'Error'</span> ],
      <span class="hljs-string">'x-ms-enum'</span>: {
        <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewHistoryDefinitionStatus'</span>,
        <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
      }
    },
    <span class="hljs-attr">createdDateTime</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Date time when history definition was created'</span>,
      <span class="hljs-string">'x-nullable'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
    },
    <span class="hljs-attr">createdBy</span>: {
      <span class="hljs-string">'x-nullable'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The user or other identity who created this history definition.'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">principalId</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity id'</span>
        },
        <span class="hljs-attr">principalType</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity type : user/servicePrincipal'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'user'</span>, <span class="hljs-string">'servicePrincipal'</span> ],
          <span class="hljs-string">'x-ms-enum'</span>: {
            <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewActorIdentityType'</span>,
            <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
          }
        },
        <span class="hljs-attr">principalName</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity display name'</span>
        },
        <span class="hljs-attr">userPrincipalName</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The user principal name(if valid)'</span>
        }
      }
    },
    <span class="hljs-attr">scopes</span>: {
      <span class="hljs-string">'x-nullable'</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
      <span class="hljs-attr">items</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
        <span class="hljs-attr">properties</span>: {
          <span class="hljs-attr">resourceId</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'ResourceId in which this review is getting created'</span>
          },
          <span class="hljs-attr">roleDefinitionId</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'This is used to indicate the role being reviewed'</span>
          },
          <span class="hljs-attr">principalType</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity type user/servicePrincipal to review'</span>,
            <span class="hljs-attr">enum</span>: [
              <span class="hljs-string">'user'</span>,
              <span class="hljs-string">'guestUser'</span>,
              <span class="hljs-string">'servicePrincipal'</span>,
              <span class="hljs-string">'user,group'</span>,
              <span class="hljs-string">'redeemedGuestUser'</span>
            ],
            <span class="hljs-string">'x-ms-enum'</span>: {
              <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewScopePrincipalType'</span>,
              <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
            }
          },
          <span class="hljs-attr">assignmentState</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The role assignment state eligible/active to review'</span>,
            <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'eligible'</span>, <span class="hljs-string">'active'</span> ],
            <span class="hljs-string">'x-ms-enum'</span>: {
              <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewScopeAssignmentState'</span>,
              <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
            }
          },
          <span class="hljs-attr">inactiveDuration</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">format</span>: <span class="hljs-string">'duration'</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'Duration users are inactive for. The value should be in ISO  8601 format (http://en.wikipedia.org/wiki/ISO_8601#Durations).This code can be used to convert TimeSpan to a valid interval string: XmlConvert.ToString(new TimeSpan(hours, minutes, seconds))'</span>
          },
          <span class="hljs-attr">expandNestedMemberships</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'Flag to indicate whether to expand nested memberships or not.'</span>
          },
          <span class="hljs-attr">includeInheritedAccess</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'Flag to indicate whether to expand nested memberships or not.'</span>
          },
          <span class="hljs-attr">includeAccessBelowResource</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'Flag to indicate whether to expand nested memberships or not.'</span>
          },
          <span class="hljs-attr">excludeResourceId</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'This is used to indicate the resource id(s) to exclude'</span>
          },
          <span class="hljs-attr">excludeRoleDefinitionId</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'This is used to indicate the role definition id(s) to exclude'</span>
          }
        },
        <span class="hljs-attr">description</span>: <span class="hljs-string">'Descriptor for what needs to be reviewed'</span>
      },
      <span class="hljs-attr">description</span>: <span class="hljs-string">'A collection of scopes used when selecting review history data'</span>,
      <span class="hljs-string">'x-ms-identifiers'</span>: []
    },
    <span class="hljs-attr">settings</span>: {
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-string">'x-nullable'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Recurrence settings for recurring history reports, skip for one-time reports.'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">pattern</span>: {
          <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Access Review History Definition recurrence settings.'</span>,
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
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Access Review History Definition recurrence settings.'</span>,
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
    },
    <span class="hljs-attr">instances</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
      <span class="hljs-attr">items</span>: {
        <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
        <span class="hljs-attr">properties</span>: {
          <span class="hljs-attr">id</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The access review history definition instance id.'</span>
          },
          <span class="hljs-attr">name</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The access review history definition instance unique id.'</span>
          },
          <span class="hljs-attr">type</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource type.'</span>
          },
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'Access Review History Definition Instance properties.'</span>,
            <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">reviewHistoryPeriodStartDateTime</span>: {
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">false</span>,
                <span class="hljs-attr">description</span>: <span class="hljs-string">'Date time used when selecting review data, all reviews included in data start on or after this date. For use only with one-time/non-recurring reports.'</span>
              },
              <span class="hljs-attr">reviewHistoryPeriodEndDateTime</span>: {
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">false</span>,
                <span class="hljs-attr">description</span>: <span class="hljs-string">'Date time used when selecting review data, all reviews included in data end on or before this date. For use only with one-time/non-recurring reports.'</span>
              },
              <span class="hljs-attr">displayName</span>: {
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-attr">description</span>: <span class="hljs-string">'The display name for the parent history definition.'</span>
              },
              <span class="hljs-attr">status</span>: {
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
                <span class="hljs-attr">description</span>: <span class="hljs-string">'Status of the requested review history instance data. This is either requested, in-progress, done or error. The state transitions are as follows - Requested -&gt; InProgress -&gt; Done -&gt; Expired'</span>,
                <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Requested'</span>, <span class="hljs-string">'InProgress'</span>, <span class="hljs-string">'Done'</span>, <span class="hljs-string">'Error'</span> ],
                <span class="hljs-string">'x-ms-enum'</span>: {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewHistoryDefinitionStatus'</span>,
                  <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
                }
              },
              <span class="hljs-attr">runDateTime</span>: {
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                <span class="hljs-attr">description</span>: <span class="hljs-string">'Date time when the history data report is scheduled to be generated.'</span>,
                <span class="hljs-string">'x-nullable'</span>: <span class="hljs-literal">true</span>
              },
              <span class="hljs-attr">fulfilledDateTime</span>: {
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                <span class="hljs-attr">description</span>: <span class="hljs-string">'Date time when the history data report is scheduled to be generated.'</span>,
                <span class="hljs-string">'x-nullable'</span>: <span class="hljs-literal">true</span>
              },
              <span class="hljs-attr">downloadUri</span>: {
                <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-attr">description</span>: <span class="hljs-string">"Uri which can be used to retrieve review history data. To generate this Uri, generateDownloadUri() must be called for a specific accessReviewHistoryDefinitionInstance. The link expires after a 24 hour period. Callers can see the expiration date time by looking at the 'se' parameter in the generated uri."</span>
              },
              <span class="hljs-attr">expiration</span>: {
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                <span class="hljs-attr">description</span>: <span class="hljs-string">'Date time when history data report expires and the associated data is deleted.'</span>,
                <span class="hljs-string">'x-nullable'</span>: <span class="hljs-literal">true</span>
              }
            }
          }
        },
        <span class="hljs-attr">description</span>: <span class="hljs-string">'Access Review History Definition Instance.'</span>
      },
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Set of access review history instances for this history definition.'</span>
    }
  },
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Access Review History Instances.'</span>
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-12-01-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/authorization/resource-manager/Microsoft.Authorization/preview/2021-12-01-preview/authorization-AccessReviewCalls.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
