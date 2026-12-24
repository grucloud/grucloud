// docs/Providers/Azure/resources/Authorization/ScopeAccessReviewScheduleDefinitionById.md
var frontmatter = {
	"id": "ScopeAccessReviewScheduleDefinitionById",
	"title": "ScopeAccessReviewScheduleDefinitionById"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "PutAccessReview",
			"id": "put-access-review",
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
var contentHtml = `<h1 id="scope-access-review-schedule-definition-by-id">ScopeAccessReviewScheduleDefinitionById</h1>
<p>Provides a <strong>ScopeAccessReviewScheduleDefinitionById</strong> from the <strong>Authorization</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="put-access-review">PutAccessReview</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ScopeAccessReviewScheduleDefinitionById&quot;,
    group: &quot;Authorization&quot;,
    name: &quot;myScopeAccessReviewScheduleDefinitionById&quot;,
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ScopeAccessReviewScheduleDefinitionById"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Authorization"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myScopeAccessReviewScheduleDefinitionById"</span>,
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  type: 'object',
  properties: {
    displayName: {
      type: 'string',
      description: 'The display name for the schedule definition.'
    },
    status: {
      type: 'string',
      readOnly: true,
      description: 'This read-only field specifies the status of an accessReview.',
      enum: [
        'NotStarted',    'InProgress',
        'Completed',     'Applied',
        'Initializing',  'Applying',
        'Completing',    'Scheduled',
        'AutoReviewing', 'AutoReviewed',
        'Starting'
      ],
      'x-ms-enum': {
        name: 'AccessReviewScheduleDefinitionStatus',
        modelAsString: true
      }
    },
    descriptionForAdmins: {
      type: 'string',
      description: 'The description provided by the access review creator and visible to admins.'
    },
    descriptionForReviewers: {
      type: 'string',
      description: 'The description provided by the access review creator to be shown to reviewers.'
    },
    createdBy: {
      readOnly: true,
      'x-ms-client-flatten': true,
      description: 'The user or other identity who created this review.',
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
    settings: {
      'x-ms-client-flatten': true,
      description: 'Access Review Settings.',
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
      }
    },
    scope: {
      readOnly: true,
      'x-ms-client-flatten': true,
      description: 'This is used to define what to include in scope of the review. The scope definition includes the resourceId and roleDefinitionId.',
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
      }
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
        name: 'AccessReviewScheduleDefinitionReviewersType',
        modelAsString: true
      }
    },
    instances: {
      type: 'array',
      items: {
        type: 'object',
        'x-ms-azure-resource': true,
        properties: {
          id: {
            type: 'string',
            readOnly: true,
            description: 'The access review instance id.'
          },
          name: {
            type: 'string',
            readOnly: true,
            description: 'The access review instance name.'
          },
          type: {
            type: 'string',
            readOnly: true,
            description: 'The resource type.'
          },
          properties: {
            'x-ms-client-flatten': true,
            description: 'Access Review properties.',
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
                'x-ms-enum': {
                  name: 'AccessReviewInstanceStatus',
                  modelAsString: true
                }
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
                      'x-ms-enum': {
                        name: 'AccessReviewReviewerType',
                        modelAsString: true
                      }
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
                      'x-ms-enum': {
                        name: 'AccessReviewReviewerType',
                        modelAsString: true
                      }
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
            }
          }
        },
        description: 'Access Review Instance.'
      },
      description: 'This is the collection of instances returned when one does an expand on it.'
    }
  },
  description: 'Access Review.'
}
" style="position: relative;">{
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">displayName</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The display name for the schedule definition.'</span>
    },
    <span class="hljs-attr">status</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'This read-only field specifies the status of an accessReview.'</span>,
      <span class="hljs-attr">enum</span>: [
        <span class="hljs-string">'NotStarted'</span>,    <span class="hljs-string">'InProgress'</span>,
        <span class="hljs-string">'Completed'</span>,     <span class="hljs-string">'Applied'</span>,
        <span class="hljs-string">'Initializing'</span>,  <span class="hljs-string">'Applying'</span>,
        <span class="hljs-string">'Completing'</span>,    <span class="hljs-string">'Scheduled'</span>,
        <span class="hljs-string">'AutoReviewing'</span>, <span class="hljs-string">'AutoReviewed'</span>,
        <span class="hljs-string">'Starting'</span>
      ],
      <span class="hljs-string">'x-ms-enum'</span>: {
        <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewScheduleDefinitionStatus'</span>,
        <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
      }
    },
    <span class="hljs-attr">descriptionForAdmins</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The description provided by the access review creator and visible to admins.'</span>
    },
    <span class="hljs-attr">descriptionForReviewers</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The description provided by the access review creator to be shown to reviewers.'</span>
    },
    <span class="hljs-attr">createdBy</span>: {
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The user or other identity who created this review.'</span>,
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
    <span class="hljs-attr">settings</span>: {
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Access Review Settings.'</span>,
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
      }
    },
    <span class="hljs-attr">scope</span>: {
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'This is used to define what to include in scope of the review. The scope definition includes the resourceId and roleDefinitionId.'</span>,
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
      }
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
        <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewScheduleDefinitionReviewersType'</span>,
        <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
      }
    },
    <span class="hljs-attr">instances</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
      <span class="hljs-attr">items</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
        <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">properties</span>: {
          <span class="hljs-attr">id</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The access review instance id.'</span>
          },
          <span class="hljs-attr">name</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The access review instance name.'</span>
          },
          <span class="hljs-attr">type</span>: {
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource type.'</span>
          },
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">'Access Review properties.'</span>,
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
                <span class="hljs-string">'x-ms-enum'</span>: {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewInstanceStatus'</span>,
                  <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
                }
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
                      <span class="hljs-string">'x-ms-enum'</span>: {
                        <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewReviewerType'</span>,
                        <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
                      }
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
                      <span class="hljs-string">'x-ms-enum'</span>: {
                        <span class="hljs-attr">name</span>: <span class="hljs-string">'AccessReviewReviewerType'</span>,
                        <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
                      }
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
            }
          }
        },
        <span class="hljs-attr">description</span>: <span class="hljs-string">'Access Review Instance.'</span>
      },
      <span class="hljs-attr">description</span>: <span class="hljs-string">'This is the collection of instances returned when one does an expand on it.'</span>
    }
  },
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Access Review.'</span>
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-12-01-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/authorization/resource-manager/Microsoft.Authorization/preview/2021-12-01-preview/authorization-AccessReviewCalls.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
