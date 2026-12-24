// docs/Providers/Azure/resources/ContainerRegistry/BuildTask.md
var frontmatter = {
	"id": "BuildTask",
	"title": "BuildTask"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "BuildTasks_Create",
			"id": "build-tasks-create",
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
var contentHtml = `<h1 id="build-task">BuildTask</h1>
<p>Provides a <strong>BuildTask</strong> from the <strong>ContainerRegistry</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="build-tasks-create">BuildTasks_Create</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;BuildTask&quot;,
    group: &quot;ContainerRegistry&quot;,
    name: &quot;myBuildTask&quot;,
    properties: () => ({
      properties: {
        sourceRepository: {
          sourceControlType: &quot;Github&quot;,
          repositoryUrl: &quot;https://github.com/Azure/azure-rest-api-specs&quot;,
          sourceControlAuthProperties: {
            tokenType: &quot;OAuth&quot;,
            token: &quot;xxxxxx&quot;,
            scope: &quot;repo&quot;,
          },
          isCommitTriggerEnabled: true,
        },
        platform: { osType: &quot;Linux&quot;, cpu: 2 },
        alias: &quot;myalias&quot;,
        status: &quot;Enabled&quot;,
      },
      location: &quot;eastus&quot;,
      tags: { testkey: &quot;value&quot; },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      registry: &quot;myRegistry&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"BuildTask"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerRegistry"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myBuildTask"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">sourceRepository</span>: {
          <span class="hljs-attr">sourceControlType</span>: <span class="hljs-string">"Github"</span>,
          <span class="hljs-attr">repositoryUrl</span>: <span class="hljs-string">"https://github.com/Azure/azure-rest-api-specs"</span>,
          <span class="hljs-attr">sourceControlAuthProperties</span>: {
            <span class="hljs-attr">tokenType</span>: <span class="hljs-string">"OAuth"</span>,
            <span class="hljs-attr">token</span>: <span class="hljs-string">"xxxxxx"</span>,
            <span class="hljs-attr">scope</span>: <span class="hljs-string">"repo"</span>,
          },
          <span class="hljs-attr">isCommitTriggerEnabled</span>: <span class="hljs-literal">true</span>,
        },
        <span class="hljs-attr">platform</span>: { <span class="hljs-attr">osType</span>: <span class="hljs-string">"Linux"</span>, <span class="hljs-attr">cpu</span>: <span class="hljs-number">2</span> },
        <span class="hljs-attr">alias</span>: <span class="hljs-string">"myalias"</span>,
        <span class="hljs-attr">status</span>: <span class="hljs-string">"Enabled"</span>,
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">testkey</span>: <span class="hljs-string">"value"</span> },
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
<pre><code class="language-js hljs" data-code="{
  description: 'The build task that has the resource properties and all build items. The build task will have all information to schedule a build against it.',
  type: 'object',
  allOf: [
    {
      description: 'An Azure resource.',
      required: [ 'location' ],
      properties: {
        id: {
          description: 'The resource ID.',
          type: 'string',
          readOnly: true
        },
        name: {
          description: 'The name of the resource.',
          type: 'string',
          readOnly: true
        },
        type: {
          description: 'The type of the resource.',
          type: 'string',
          readOnly: true
        },
        location: {
          description: 'The location of the resource. This cannot be changed after the resource is created.',
          type: 'string',
          'x-ms-mutability': [ 'read', 'create' ]
        },
        tags: {
          description: 'The tags of the resource.',
          type: 'object',
          additionalProperties: { type: 'string' },
          'x-ms-mutability': [ 'read', 'create', 'update' ]
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'The properties of a build task.',
      'x-ms-client-flatten': true,
      required: [ 'alias', 'sourceRepository', 'platform' ],
      type: 'object',
      properties: {
        provisioningState: {
          description: 'The provisioning state of the build task.',
          enum: [
            'Creating',
            'Updating',
            'Deleting',
            'Succeeded',
            'Failed',
            'Canceled'
          ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        creationDate: {
          format: 'date-time',
          description: 'The creation date of build task.',
          type: 'string',
          readOnly: true
        },
        alias: {
          description: 'The alternative updatable name for a build task.',
          type: 'string'
        },
        status: {
          description: 'The current status of build task.',
          enum: [ 'Disabled', 'Enabled' ],
          type: 'string',
          'x-ms-enum': { name: 'BuildTaskStatus', modelAsString: true }
        },
        sourceRepository: {
          description: 'The properties that describes the source(code) for the build task.',
          required: [ 'sourceControlType', 'repositoryUrl' ],
          type: 'object',
          properties: {
            sourceControlType: {
              description: 'The type of source control service.',
              enum: [ 'Github', 'VisualStudioTeamService' ],
              type: 'string',
              'x-ms-enum': { name: 'SourceControlType', modelAsString: true }
            },
            repositoryUrl: {
              description: 'The full URL to the source code repository',
              type: 'string'
            },
            isCommitTriggerEnabled: {
              description: 'The value of this property indicates whether the source control commit trigger is enabled or not.',
              default: false,
              type: 'boolean'
            },
            sourceControlAuthProperties: {
              description: 'The authorization properties for accessing the source code repository.',
              required: [ 'token' ],
              type: 'object',
              properties: {
                tokenType: {
                  description: 'The type of Auth token.',
                  enum: [ 'PAT', 'OAuth' ],
                  type: 'string',
                  'x-ms-enum': { name: 'TokenType', modelAsString: true }
                },
                token: {
                  description: 'The access token used to access the source control provider.',
                  type: 'string'
                },
                refreshToken: {
                  description: 'The refresh token used to refresh the access token.',
                  type: 'string'
                },
                scope: {
                  description: 'The scope of the access token.',
                  type: 'string'
                },
                expiresIn: {
                  format: 'int32',
                  description: 'Time in seconds that the token remains valid',
                  type: 'integer'
                }
              }
            }
          }
        },
        platform: {
          description: 'The platform properties against which the build has to happen.',
          required: [ 'osType' ],
          type: 'object',
          properties: {
            osType: {
              description: 'The operating system type required for the build.',
              enum: [ 'Windows', 'Linux' ],
              type: 'string',
              'x-ms-enum': { name: 'OsType', modelAsString: true }
            },
            cpu: {
              format: 'int32',
              description: 'The CPU configuration in terms of number of cores required for the build.',
              type: 'integer'
            }
          }
        },
        timeout: {
          format: 'int32',
          description: 'Build timeout in seconds.',
          default: 3600,
          maximum: 28800,
          minimum: 300,
          type: 'integer'
        }
      }
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'The build task that has the resource properties and all build items. The build task will have all information to schedule a build against it.'</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">allOf</span>: [
    {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'An Azure resource.'</span>,
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'location'</span> ],
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">id</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource ID.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">name</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the resource.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">type</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of the resource.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">location</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The location of the resource. This cannot be changed after the resource is created.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'read'</span>, <span class="hljs-string">'create'</span> ]
        },
        <span class="hljs-attr">tags</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The tags of the resource.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">additionalProperties</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'read'</span>, <span class="hljs-string">'create'</span>, <span class="hljs-string">'update'</span> ]
        }
      },
      <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
    }
  ],
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The properties of a build task.'</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'alias'</span>, <span class="hljs-string">'sourceRepository'</span>, <span class="hljs-string">'platform'</span> ],
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">provisioningState</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The provisioning state of the build task.'</span>,
          <span class="hljs-attr">enum</span>: [
            <span class="hljs-string">'Creating'</span>,
            <span class="hljs-string">'Updating'</span>,
            <span class="hljs-string">'Deleting'</span>,
            <span class="hljs-string">'Succeeded'</span>,
            <span class="hljs-string">'Failed'</span>,
            <span class="hljs-string">'Canceled'</span>
          ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ProvisioningState'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        },
        <span class="hljs-attr">creationDate</span>: {
          <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The creation date of build task.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">alias</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The alternative updatable name for a build task.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
        },
        <span class="hljs-attr">status</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The current status of build task.'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Disabled'</span>, <span class="hljs-string">'Enabled'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'BuildTaskStatus'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        },
        <span class="hljs-attr">sourceRepository</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The properties that describes the source(code) for the build task.'</span>,
          <span class="hljs-attr">required</span>: [ <span class="hljs-string">'sourceControlType'</span>, <span class="hljs-string">'repositoryUrl'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">sourceControlType</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of source control service.'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Github'</span>, <span class="hljs-string">'VisualStudioTeamService'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'SourceControlType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
            },
            <span class="hljs-attr">repositoryUrl</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The full URL to the source code repository'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">isCommitTriggerEnabled</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The value of this property indicates whether the source control commit trigger is enabled or not.'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-literal">false</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
            },
            <span class="hljs-attr">sourceControlAuthProperties</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The authorization properties for accessing the source code repository.'</span>,
              <span class="hljs-attr">required</span>: [ <span class="hljs-string">'token'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">tokenType</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of Auth token.'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'PAT'</span>, <span class="hljs-string">'OAuth'</span> ],
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'TokenType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                },
                <span class="hljs-attr">token</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The access token used to access the source control provider.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">refreshToken</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The refresh token used to refresh the access token.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">scope</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The scope of the access token.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">expiresIn</span>: {
                  <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'Time in seconds that the token remains valid'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>
                }
              }
            }
          }
        },
        <span class="hljs-attr">platform</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The platform properties against which the build has to happen.'</span>,
          <span class="hljs-attr">required</span>: [ <span class="hljs-string">'osType'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">osType</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The operating system type required for the build.'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Windows'</span>, <span class="hljs-string">'Linux'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'OsType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
            },
            <span class="hljs-attr">cpu</span>: {
              <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The CPU configuration in terms of number of cores required for the build.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>
            }
          }
        },
        <span class="hljs-attr">timeout</span>: {
          <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Build timeout in seconds.'</span>,
          <span class="hljs-attr">default</span>: <span class="hljs-number">3600</span>,
          <span class="hljs-attr">maximum</span>: <span class="hljs-number">28800</span>,
          <span class="hljs-attr">minimum</span>: <span class="hljs-number">300</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2018-02-01-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/preview/2018-02-01-preview/containerregistry_build.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
