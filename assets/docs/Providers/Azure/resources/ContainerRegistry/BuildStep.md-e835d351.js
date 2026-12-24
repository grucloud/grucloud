// docs/Providers/Azure/resources/ContainerRegistry/BuildStep.md
var frontmatter = {
	"id": "BuildStep",
	"title": "BuildStep"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "BuildSteps_Create",
			"id": "build-steps-create",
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
var contentHtml = `<h1 id="build-step">BuildStep</h1>
<p>Provides a <strong>BuildStep</strong> from the <strong>ContainerRegistry</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="build-steps-create">BuildSteps_Create</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;BuildStep&quot;,
    group: &quot;ContainerRegistry&quot;,
    name: &quot;myBuildStep&quot;,
    properties: () => ({
      properties: {
        type: &quot;Docker&quot;,
        imageNames: [&quot;azurerest:testtag&quot;],
        dockerFilePath: &quot;subfolder/Dockerfile&quot;,
        contextPath: &quot;dockerfiles&quot;,
        isPushEnabled: true,
        noCache: true,
        buildArguments: [
          {
            type: &quot;DockerBuildArgument&quot;,
            name: &quot;mytestargument&quot;,
            value: &quot;mytestvalue&quot;,
            isSecret: false,
          },
          {
            type: &quot;DockerBuildArgument&quot;,
            name: &quot;mysecrettestargument&quot;,
            value: &quot;mysecrettestvalue&quot;,
            isSecret: true,
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      registry: &quot;myRegistry&quot;,
      buildTask: &quot;myBuildTask&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"BuildStep"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerRegistry"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myBuildStep"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">"Docker"</span>,
        <span class="hljs-attr">imageNames</span>: [<span class="hljs-string">"azurerest:testtag"</span>],
        <span class="hljs-attr">dockerFilePath</span>: <span class="hljs-string">"subfolder/Dockerfile"</span>,
        <span class="hljs-attr">contextPath</span>: <span class="hljs-string">"dockerfiles"</span>,
        <span class="hljs-attr">isPushEnabled</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">noCache</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">buildArguments</span>: [
          {
            <span class="hljs-attr">type</span>: <span class="hljs-string">"DockerBuildArgument"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"mytestargument"</span>,
            <span class="hljs-attr">value</span>: <span class="hljs-string">"mytestvalue"</span>,
            <span class="hljs-attr">isSecret</span>: <span class="hljs-literal">false</span>,
          },
          {
            <span class="hljs-attr">type</span>: <span class="hljs-string">"DockerBuildArgument"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"mysecrettestargument"</span>,
            <span class="hljs-attr">value</span>: <span class="hljs-string">"mysecrettestvalue"</span>,
            <span class="hljs-attr">isSecret</span>: <span class="hljs-literal">true</span>,
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">registry</span>: <span class="hljs-string">"myRegistry"</span>,
      <span class="hljs-attr">buildTask</span>: <span class="hljs-string">"myBuildTask"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../ContainerRegistry/Registry.md">Registry</a></li>
<li><a href="../ContainerRegistry/BuildTask.md">BuildTask</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  description: 'Build step resource properties',
  type: 'object',
  allOf: [
    {
      description: 'The resource model definition for a ARM proxy resource. It will have everything other than required location and tags.',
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
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'The properties of a build step.',
      type: 'object',
      properties: {
        provisioningState: {
          description: 'The provisioning state of the build step.',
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
        type: {
          description: 'The type of the step.',
          enum: [ 'Docker' ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'BuildStepType', modelAsString: true }
        }
      },
      discriminator: 'type'
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Build step resource properties'</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">allOf</span>: [
    {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource model definition for a ARM proxy resource. It will have everything other than required location and tags.'</span>,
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
        }
      },
      <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
    }
  ],
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The properties of a build step.'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">provisioningState</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The provisioning state of the build step.'</span>,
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
        <span class="hljs-attr">type</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of the step.'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Docker'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'BuildStepType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        }
      },
      <span class="hljs-attr">discriminator</span>: <span class="hljs-string">'type'</span>
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2018-02-01-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/preview/2018-02-01-preview/containerregistry_build.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
