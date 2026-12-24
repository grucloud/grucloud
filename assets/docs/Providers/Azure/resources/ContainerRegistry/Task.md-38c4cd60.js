// docs/Providers/Azure/resources/ContainerRegistry/Task.md
var frontmatter = {
	"id": "Task",
	"title": "Task"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Tasks_Create",
				"id": "tasks-create",
				"level": 3,
				"children": []
			},
			{
				"value": "Tasks_Create_WithSystemAndUserIdentities",
				"id": "tasks-create-with-system-and-user-identities",
				"level": 3,
				"children": []
			},
			{
				"value": "Tasks_Create_WithUserIdentities_WithSystemIdentity",
				"id": "tasks-create-with-user-identities-with-system-identity",
				"level": 3,
				"children": []
			},
			{
				"value": "Tasks_Create_WithUserIdentities",
				"id": "tasks-create-with-user-identities",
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
var contentHtml = `<h1 id="task">Task</h1>
<p>Provides a <strong>Task</strong> from the <strong>ContainerRegistry</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="tasks-create">Tasks_Create</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Task&quot;,
    group: &quot;ContainerRegistry&quot;,
    name: &quot;myTask&quot;,
    properties: () => ({
      properties: {
        status: &quot;Enabled&quot;,
        platform: { os: &quot;Linux&quot;, architecture: &quot;amd64&quot; },
        agentConfiguration: { cpu: 2 },
        step: {
          type: &quot;Docker&quot;,
          imageNames: [&quot;azurerest:testtag&quot;],
          dockerFilePath: &quot;src/DockerFile&quot;,
          contextPath: &quot;src&quot;,
          isPushEnabled: true,
          noCache: false,
          arguments: [
            { name: &quot;mytestargument&quot;, value: &quot;mytestvalue&quot;, isSecret: false },
            {
              name: &quot;mysecrettestargument&quot;,
              value: &quot;mysecrettestvalue&quot;,
              isSecret: true,
            },
          ],
        },
        trigger: {
          timerTriggers: [{ name: &quot;myTimerTrigger&quot;, schedule: &quot;30 9 * * 1-5&quot; }],
          sourceTriggers: [
            {
              name: &quot;mySourceTrigger&quot;,
              sourceRepository: {
                sourceControlType: &quot;Github&quot;,
                repositoryUrl: &quot;https://github.com/Azure/azure-rest-api-specs&quot;,
                branch: &quot;master&quot;,
                sourceControlAuthProperties: {
                  tokenType: &quot;PAT&quot;,
                  token: &quot;xxxxx&quot;,
                },
              },
              sourceTriggerEvents: [&quot;commit&quot;],
            },
          ],
          baseImageTrigger: {
            name: &quot;myBaseImageTrigger&quot;,
            baseImageTriggerType: &quot;Runtime&quot;,
          },
        },
      },
      location: &quot;eastus&quot;,
      identity: { type: &quot;SystemAssigned&quot; },
      tags: { testkey: &quot;value&quot; },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      registry: &quot;myRegistry&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Task"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerRegistry"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myTask"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">status</span>: <span class="hljs-string">"Enabled"</span>,
        <span class="hljs-attr">platform</span>: { <span class="hljs-attr">os</span>: <span class="hljs-string">"Linux"</span>, <span class="hljs-attr">architecture</span>: <span class="hljs-string">"amd64"</span> },
        <span class="hljs-attr">agentConfiguration</span>: { <span class="hljs-attr">cpu</span>: <span class="hljs-number">2</span> },
        <span class="hljs-attr">step</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">"Docker"</span>,
          <span class="hljs-attr">imageNames</span>: [<span class="hljs-string">"azurerest:testtag"</span>],
          <span class="hljs-attr">dockerFilePath</span>: <span class="hljs-string">"src/DockerFile"</span>,
          <span class="hljs-attr">contextPath</span>: <span class="hljs-string">"src"</span>,
          <span class="hljs-attr">isPushEnabled</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">noCache</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-attr">arguments</span>: [
            { <span class="hljs-attr">name</span>: <span class="hljs-string">"mytestargument"</span>, <span class="hljs-attr">value</span>: <span class="hljs-string">"mytestvalue"</span>, <span class="hljs-attr">isSecret</span>: <span class="hljs-literal">false</span> },
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"mysecrettestargument"</span>,
              <span class="hljs-attr">value</span>: <span class="hljs-string">"mysecrettestvalue"</span>,
              <span class="hljs-attr">isSecret</span>: <span class="hljs-literal">true</span>,
            },
          ],
        },
        <span class="hljs-attr">trigger</span>: {
          <span class="hljs-attr">timerTriggers</span>: [{ <span class="hljs-attr">name</span>: <span class="hljs-string">"myTimerTrigger"</span>, <span class="hljs-attr">schedule</span>: <span class="hljs-string">"30 9 * * 1-5"</span> }],
          <span class="hljs-attr">sourceTriggers</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"mySourceTrigger"</span>,
              <span class="hljs-attr">sourceRepository</span>: {
                <span class="hljs-attr">sourceControlType</span>: <span class="hljs-string">"Github"</span>,
                <span class="hljs-attr">repositoryUrl</span>: <span class="hljs-string">"https://github.com/Azure/azure-rest-api-specs"</span>,
                <span class="hljs-attr">branch</span>: <span class="hljs-string">"master"</span>,
                <span class="hljs-attr">sourceControlAuthProperties</span>: {
                  <span class="hljs-attr">tokenType</span>: <span class="hljs-string">"PAT"</span>,
                  <span class="hljs-attr">token</span>: <span class="hljs-string">"xxxxx"</span>,
                },
              },
              <span class="hljs-attr">sourceTriggerEvents</span>: [<span class="hljs-string">"commit"</span>],
            },
          ],
          <span class="hljs-attr">baseImageTrigger</span>: {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myBaseImageTrigger"</span>,
            <span class="hljs-attr">baseImageTriggerType</span>: <span class="hljs-string">"Runtime"</span>,
          },
        },
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>,
      <span class="hljs-attr">identity</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"SystemAssigned"</span> },
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">testkey</span>: <span class="hljs-string">"value"</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">registry</span>: <span class="hljs-string">"myRegistry"</span>,
    }),
  },
];

</code></pre>
<h3 id="tasks-create-with-system-and-user-identities">Tasks_Create_WithSystemAndUserIdentities</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Task&quot;,
    group: &quot;ContainerRegistry&quot;,
    name: &quot;myTask&quot;,
    properties: () => ({
      properties: {
        status: &quot;Enabled&quot;,
        platform: { os: &quot;Linux&quot;, architecture: &quot;amd64&quot; },
        agentConfiguration: { cpu: 2 },
        step: {
          type: &quot;Docker&quot;,
          imageNames: [&quot;azurerest:testtag&quot;],
          dockerFilePath: &quot;src/DockerFile&quot;,
          contextPath: &quot;src&quot;,
          isPushEnabled: true,
          noCache: false,
          arguments: [
            { name: &quot;mytestargument&quot;, value: &quot;mytestvalue&quot;, isSecret: false },
            {
              name: &quot;mysecrettestargument&quot;,
              value: &quot;mysecrettestvalue&quot;,
              isSecret: true,
            },
          ],
        },
        trigger: {
          timerTriggers: [{ name: &quot;myTimerTrigger&quot;, schedule: &quot;30 9 * * 1-5&quot; }],
          sourceTriggers: [
            {
              name: &quot;mySourceTrigger&quot;,
              sourceRepository: {
                sourceControlType: &quot;Github&quot;,
                repositoryUrl: &quot;https://github.com/Azure/azure-rest-api-specs&quot;,
                branch: &quot;master&quot;,
                sourceControlAuthProperties: {
                  tokenType: &quot;PAT&quot;,
                  token: &quot;xxxxx&quot;,
                },
              },
              sourceTriggerEvents: [&quot;commit&quot;],
            },
          ],
          baseImageTrigger: {
            name: &quot;myBaseImageTrigger&quot;,
            baseImageTriggerType: &quot;Runtime&quot;,
          },
        },
      },
      location: &quot;eastus&quot;,
      identity: {
        type: &quot;SystemAssigned, UserAssigned&quot;,
        userAssignedIdentities: {
          &quot;/subscriptions/f9d7ebed-adbd-4cb4-b973-aaf82c136138/resourcegroups/myResourceGroup1/providers/Microsoft.ManagedIdentity/userAssignedIdentities/identity2&quot;:
            {},
        },
      },
      tags: { testkey: &quot;value&quot; },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      registry: &quot;myRegistry&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Task"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerRegistry"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myTask"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">status</span>: <span class="hljs-string">"Enabled"</span>,
        <span class="hljs-attr">platform</span>: { <span class="hljs-attr">os</span>: <span class="hljs-string">"Linux"</span>, <span class="hljs-attr">architecture</span>: <span class="hljs-string">"amd64"</span> },
        <span class="hljs-attr">agentConfiguration</span>: { <span class="hljs-attr">cpu</span>: <span class="hljs-number">2</span> },
        <span class="hljs-attr">step</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">"Docker"</span>,
          <span class="hljs-attr">imageNames</span>: [<span class="hljs-string">"azurerest:testtag"</span>],
          <span class="hljs-attr">dockerFilePath</span>: <span class="hljs-string">"src/DockerFile"</span>,
          <span class="hljs-attr">contextPath</span>: <span class="hljs-string">"src"</span>,
          <span class="hljs-attr">isPushEnabled</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">noCache</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-attr">arguments</span>: [
            { <span class="hljs-attr">name</span>: <span class="hljs-string">"mytestargument"</span>, <span class="hljs-attr">value</span>: <span class="hljs-string">"mytestvalue"</span>, <span class="hljs-attr">isSecret</span>: <span class="hljs-literal">false</span> },
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"mysecrettestargument"</span>,
              <span class="hljs-attr">value</span>: <span class="hljs-string">"mysecrettestvalue"</span>,
              <span class="hljs-attr">isSecret</span>: <span class="hljs-literal">true</span>,
            },
          ],
        },
        <span class="hljs-attr">trigger</span>: {
          <span class="hljs-attr">timerTriggers</span>: [{ <span class="hljs-attr">name</span>: <span class="hljs-string">"myTimerTrigger"</span>, <span class="hljs-attr">schedule</span>: <span class="hljs-string">"30 9 * * 1-5"</span> }],
          <span class="hljs-attr">sourceTriggers</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"mySourceTrigger"</span>,
              <span class="hljs-attr">sourceRepository</span>: {
                <span class="hljs-attr">sourceControlType</span>: <span class="hljs-string">"Github"</span>,
                <span class="hljs-attr">repositoryUrl</span>: <span class="hljs-string">"https://github.com/Azure/azure-rest-api-specs"</span>,
                <span class="hljs-attr">branch</span>: <span class="hljs-string">"master"</span>,
                <span class="hljs-attr">sourceControlAuthProperties</span>: {
                  <span class="hljs-attr">tokenType</span>: <span class="hljs-string">"PAT"</span>,
                  <span class="hljs-attr">token</span>: <span class="hljs-string">"xxxxx"</span>,
                },
              },
              <span class="hljs-attr">sourceTriggerEvents</span>: [<span class="hljs-string">"commit"</span>],
            },
          ],
          <span class="hljs-attr">baseImageTrigger</span>: {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myBaseImageTrigger"</span>,
            <span class="hljs-attr">baseImageTriggerType</span>: <span class="hljs-string">"Runtime"</span>,
          },
        },
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>,
      <span class="hljs-attr">identity</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">"SystemAssigned, UserAssigned"</span>,
        <span class="hljs-attr">userAssignedIdentities</span>: {
          <span class="hljs-string">"/subscriptions/f9d7ebed-adbd-4cb4-b973-aaf82c136138/resourcegroups/myResourceGroup1/providers/Microsoft.ManagedIdentity/userAssignedIdentities/identity2"</span>:
            {},
        },
      },
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">testkey</span>: <span class="hljs-string">"value"</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">registry</span>: <span class="hljs-string">"myRegistry"</span>,
    }),
  },
];

</code></pre>
<h3 id="tasks-create-with-user-identities-with-system-identity">Tasks_Create_WithUserIdentities_WithSystemIdentity</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Task&quot;,
    group: &quot;ContainerRegistry&quot;,
    name: &quot;myTask&quot;,
    properties: () => ({
      properties: {
        status: &quot;Enabled&quot;,
        platform: { os: &quot;Linux&quot;, architecture: &quot;amd64&quot; },
        agentConfiguration: { cpu: 2 },
        step: {
          type: &quot;Docker&quot;,
          imageNames: [&quot;azurerest:testtag&quot;],
          dockerFilePath: &quot;src/DockerFile&quot;,
          contextPath: &quot;src&quot;,
          isPushEnabled: true,
          noCache: false,
          arguments: [
            { name: &quot;mytestargument&quot;, value: &quot;mytestvalue&quot;, isSecret: false },
            {
              name: &quot;mysecrettestargument&quot;,
              value: &quot;mysecrettestvalue&quot;,
              isSecret: true,
            },
          ],
        },
        trigger: {
          timerTriggers: [{ name: &quot;myTimerTrigger&quot;, schedule: &quot;30 9 * * 1-5&quot; }],
          sourceTriggers: [
            {
              name: &quot;mySourceTrigger&quot;,
              sourceRepository: {
                sourceControlType: &quot;Github&quot;,
                repositoryUrl: &quot;https://github.com/Azure/azure-rest-api-specs&quot;,
                branch: &quot;master&quot;,
                sourceControlAuthProperties: {
                  tokenType: &quot;PAT&quot;,
                  token: &quot;xxxxx&quot;,
                },
              },
              sourceTriggerEvents: [&quot;commit&quot;],
            },
          ],
          baseImageTrigger: {
            name: &quot;myBaseImageTrigger&quot;,
            baseImageTriggerType: &quot;Runtime&quot;,
          },
        },
      },
      location: &quot;eastus&quot;,
      identity: { type: &quot;SystemAssigned&quot; },
      tags: { testkey: &quot;value&quot; },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      registry: &quot;myRegistry&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Task"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerRegistry"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myTask"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">status</span>: <span class="hljs-string">"Enabled"</span>,
        <span class="hljs-attr">platform</span>: { <span class="hljs-attr">os</span>: <span class="hljs-string">"Linux"</span>, <span class="hljs-attr">architecture</span>: <span class="hljs-string">"amd64"</span> },
        <span class="hljs-attr">agentConfiguration</span>: { <span class="hljs-attr">cpu</span>: <span class="hljs-number">2</span> },
        <span class="hljs-attr">step</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">"Docker"</span>,
          <span class="hljs-attr">imageNames</span>: [<span class="hljs-string">"azurerest:testtag"</span>],
          <span class="hljs-attr">dockerFilePath</span>: <span class="hljs-string">"src/DockerFile"</span>,
          <span class="hljs-attr">contextPath</span>: <span class="hljs-string">"src"</span>,
          <span class="hljs-attr">isPushEnabled</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">noCache</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-attr">arguments</span>: [
            { <span class="hljs-attr">name</span>: <span class="hljs-string">"mytestargument"</span>, <span class="hljs-attr">value</span>: <span class="hljs-string">"mytestvalue"</span>, <span class="hljs-attr">isSecret</span>: <span class="hljs-literal">false</span> },
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"mysecrettestargument"</span>,
              <span class="hljs-attr">value</span>: <span class="hljs-string">"mysecrettestvalue"</span>,
              <span class="hljs-attr">isSecret</span>: <span class="hljs-literal">true</span>,
            },
          ],
        },
        <span class="hljs-attr">trigger</span>: {
          <span class="hljs-attr">timerTriggers</span>: [{ <span class="hljs-attr">name</span>: <span class="hljs-string">"myTimerTrigger"</span>, <span class="hljs-attr">schedule</span>: <span class="hljs-string">"30 9 * * 1-5"</span> }],
          <span class="hljs-attr">sourceTriggers</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"mySourceTrigger"</span>,
              <span class="hljs-attr">sourceRepository</span>: {
                <span class="hljs-attr">sourceControlType</span>: <span class="hljs-string">"Github"</span>,
                <span class="hljs-attr">repositoryUrl</span>: <span class="hljs-string">"https://github.com/Azure/azure-rest-api-specs"</span>,
                <span class="hljs-attr">branch</span>: <span class="hljs-string">"master"</span>,
                <span class="hljs-attr">sourceControlAuthProperties</span>: {
                  <span class="hljs-attr">tokenType</span>: <span class="hljs-string">"PAT"</span>,
                  <span class="hljs-attr">token</span>: <span class="hljs-string">"xxxxx"</span>,
                },
              },
              <span class="hljs-attr">sourceTriggerEvents</span>: [<span class="hljs-string">"commit"</span>],
            },
          ],
          <span class="hljs-attr">baseImageTrigger</span>: {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myBaseImageTrigger"</span>,
            <span class="hljs-attr">baseImageTriggerType</span>: <span class="hljs-string">"Runtime"</span>,
          },
        },
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>,
      <span class="hljs-attr">identity</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"SystemAssigned"</span> },
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">testkey</span>: <span class="hljs-string">"value"</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">registry</span>: <span class="hljs-string">"myRegistry"</span>,
    }),
  },
];

</code></pre>
<h3 id="tasks-create-with-user-identities">Tasks_Create_WithUserIdentities</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Task&quot;,
    group: &quot;ContainerRegistry&quot;,
    name: &quot;myTask&quot;,
    properties: () => ({
      properties: {
        status: &quot;Enabled&quot;,
        platform: { os: &quot;Linux&quot;, architecture: &quot;amd64&quot; },
        agentConfiguration: { cpu: 2 },
        step: {
          type: &quot;Docker&quot;,
          imageNames: [&quot;azurerest:testtag&quot;],
          dockerFilePath: &quot;src/DockerFile&quot;,
          contextPath: &quot;src&quot;,
          isPushEnabled: true,
          noCache: false,
          arguments: [
            { name: &quot;mytestargument&quot;, value: &quot;mytestvalue&quot;, isSecret: false },
            {
              name: &quot;mysecrettestargument&quot;,
              value: &quot;mysecrettestvalue&quot;,
              isSecret: true,
            },
          ],
        },
        trigger: {
          timerTriggers: [{ name: &quot;myTimerTrigger&quot;, schedule: &quot;30 9 * * 1-5&quot; }],
          sourceTriggers: [
            {
              name: &quot;mySourceTrigger&quot;,
              sourceRepository: {
                sourceControlType: &quot;Github&quot;,
                repositoryUrl: &quot;https://github.com/Azure/azure-rest-api-specs&quot;,
                branch: &quot;master&quot;,
                sourceControlAuthProperties: {
                  tokenType: &quot;PAT&quot;,
                  token: &quot;xxxxx&quot;,
                },
              },
              sourceTriggerEvents: [&quot;commit&quot;],
            },
          ],
          baseImageTrigger: {
            name: &quot;myBaseImageTrigger&quot;,
            baseImageTriggerType: &quot;Runtime&quot;,
          },
        },
      },
      location: &quot;eastus&quot;,
      identity: {
        type: &quot;UserAssigned&quot;,
        userAssignedIdentities: {
          &quot;/subscriptions/f9d7ebed-adbd-4cb4-b973-aaf82c136138/resourcegroups/myResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/identity1&quot;:
            {},
          &quot;/subscriptions/f9d7ebed-adbd-4cb4-b973-aaf82c136138/resourcegroups/myResourceGroup1/providers/Microsoft.ManagedIdentity/userAssignedIdentities/identity2&quot;:
            {},
        },
      },
      tags: { testkey: &quot;value&quot; },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      registry: &quot;myRegistry&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Task"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerRegistry"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myTask"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">status</span>: <span class="hljs-string">"Enabled"</span>,
        <span class="hljs-attr">platform</span>: { <span class="hljs-attr">os</span>: <span class="hljs-string">"Linux"</span>, <span class="hljs-attr">architecture</span>: <span class="hljs-string">"amd64"</span> },
        <span class="hljs-attr">agentConfiguration</span>: { <span class="hljs-attr">cpu</span>: <span class="hljs-number">2</span> },
        <span class="hljs-attr">step</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">"Docker"</span>,
          <span class="hljs-attr">imageNames</span>: [<span class="hljs-string">"azurerest:testtag"</span>],
          <span class="hljs-attr">dockerFilePath</span>: <span class="hljs-string">"src/DockerFile"</span>,
          <span class="hljs-attr">contextPath</span>: <span class="hljs-string">"src"</span>,
          <span class="hljs-attr">isPushEnabled</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">noCache</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-attr">arguments</span>: [
            { <span class="hljs-attr">name</span>: <span class="hljs-string">"mytestargument"</span>, <span class="hljs-attr">value</span>: <span class="hljs-string">"mytestvalue"</span>, <span class="hljs-attr">isSecret</span>: <span class="hljs-literal">false</span> },
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"mysecrettestargument"</span>,
              <span class="hljs-attr">value</span>: <span class="hljs-string">"mysecrettestvalue"</span>,
              <span class="hljs-attr">isSecret</span>: <span class="hljs-literal">true</span>,
            },
          ],
        },
        <span class="hljs-attr">trigger</span>: {
          <span class="hljs-attr">timerTriggers</span>: [{ <span class="hljs-attr">name</span>: <span class="hljs-string">"myTimerTrigger"</span>, <span class="hljs-attr">schedule</span>: <span class="hljs-string">"30 9 * * 1-5"</span> }],
          <span class="hljs-attr">sourceTriggers</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"mySourceTrigger"</span>,
              <span class="hljs-attr">sourceRepository</span>: {
                <span class="hljs-attr">sourceControlType</span>: <span class="hljs-string">"Github"</span>,
                <span class="hljs-attr">repositoryUrl</span>: <span class="hljs-string">"https://github.com/Azure/azure-rest-api-specs"</span>,
                <span class="hljs-attr">branch</span>: <span class="hljs-string">"master"</span>,
                <span class="hljs-attr">sourceControlAuthProperties</span>: {
                  <span class="hljs-attr">tokenType</span>: <span class="hljs-string">"PAT"</span>,
                  <span class="hljs-attr">token</span>: <span class="hljs-string">"xxxxx"</span>,
                },
              },
              <span class="hljs-attr">sourceTriggerEvents</span>: [<span class="hljs-string">"commit"</span>],
            },
          ],
          <span class="hljs-attr">baseImageTrigger</span>: {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myBaseImageTrigger"</span>,
            <span class="hljs-attr">baseImageTriggerType</span>: <span class="hljs-string">"Runtime"</span>,
          },
        },
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>,
      <span class="hljs-attr">identity</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">"UserAssigned"</span>,
        <span class="hljs-attr">userAssignedIdentities</span>: {
          <span class="hljs-string">"/subscriptions/f9d7ebed-adbd-4cb4-b973-aaf82c136138/resourcegroups/myResourceGroup/providers/Microsoft.ManagedIdentity/userAssignedIdentities/identity1"</span>:
            {},
          <span class="hljs-string">"/subscriptions/f9d7ebed-adbd-4cb4-b973-aaf82c136138/resourcegroups/myResourceGroup1/providers/Microsoft.ManagedIdentity/userAssignedIdentities/identity2"</span>:
            {},
        },
      },
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">testkey</span>: <span class="hljs-string">"value"</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">registry</span>: <span class="hljs-string">"myRegistry"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../ManagedIdentity/UserAssignedIdentity.md">UserAssignedIdentity</a></li>
<li><a href="../ContainerRegistry/Registry.md">Registry</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'The task that has the ARM resource and task properties. \\r\\n' +
    'The task will have all information to schedule a run against it.',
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
          additionalProperties: { type: 'string' }
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    identity: {
      description: 'Identity for the resource.',
      type: 'object',
      properties: {
        principalId: {
          description: 'The principal ID of resource identity.',
          type: 'string'
        },
        tenantId: { description: 'The tenant ID of resource.', type: 'string' },
        type: {
          description: 'The identity type.',
          enum: [
            'SystemAssigned',
            'UserAssigned',
            'SystemAssigned, UserAssigned',
            'None'
          ],
          type: 'string',
          'x-ms-enum': { name: 'ResourceIdentityType', modelAsString: false }
        },
        userAssignedIdentities: {
          description: 'The list of user identities associated with the resource. The user identity \\r\\n' +
            'dictionary key references will be ARM resource ids in the form: \\r\\n' +
            &quot;'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/\\r\\n&quot; +
            &quot;    providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.&quot;,
          type: 'object',
          additionalProperties: {
            type: 'object',
            properties: {
              principalId: {
                description: 'The principal id of user assigned identity.',
                type: 'string'
              },
              clientId: {
                description: 'The client id of user assigned identity.',
                type: 'string'
              }
            }
          }
        }
      }
    },
    properties: {
      description: 'The properties of a task.',
      'x-ms-client-flatten': true,
      required: [ 'platform', 'step' ],
      type: 'object',
      properties: {
        provisioningState: {
          description: 'The provisioning state of the task.',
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
          description: 'The creation date of task.',
          type: 'string',
          readOnly: true
        },
        status: {
          description: 'The current status of task.',
          enum: [ 'Disabled', 'Enabled' ],
          type: 'string',
          'x-ms-enum': { name: 'TaskStatus', modelAsString: true }
        },
        platform: {
          description: 'The platform properties against which the run has to happen.',
          required: [ 'os' ],
          type: 'object',
          properties: {
            os: {
              description: 'The operating system type required for the run.',
              enum: [ 'Windows', 'Linux' ],
              type: 'string',
              'x-ms-enum': { name: 'OS', modelAsString: true }
            },
            architecture: {
              description: 'The OS architecture.',
              enum: [ 'amd64', 'x86', 'arm' ],
              type: 'string',
              'x-ms-enum': { name: 'Architecture', modelAsString: true }
            },
            variant: {
              description: 'Variant of the CPU.',
              enum: [ 'v6', 'v7', 'v8' ],
              type: 'string',
              'x-ms-enum': { name: 'Variant', modelAsString: true }
            }
          }
        },
        agentConfiguration: {
          description: 'The machine configuration of the run agent.',
          type: 'object',
          properties: {
            cpu: {
              format: 'int32',
              description: 'The CPU configuration in terms of number of cores required for the run.',
              type: 'integer'
            }
          }
        },
        timeout: {
          format: 'int32',
          description: 'Run timeout in seconds.',
          default: 3600,
          maximum: 28800,
          minimum: 300,
          type: 'integer'
        },
        step: {
          description: 'The properties of a task step.',
          required: [ 'type' ],
          type: 'object',
          properties: {
            type: {
              description: 'The type of the step.',
              enum: [ 'Docker', 'FileTask', 'EncodedTask' ],
              type: 'string',
              'x-ms-enum': { name: 'StepType', modelAsString: true }
            },
            baseImageDependencies: {
              description: 'List of base image dependencies for a step.',
              type: 'array',
              items: {
                description: 'Properties that describe a base image dependency.',
                type: 'object',
                properties: {
                  type: {
                    description: 'The type of the base image dependency.',
                    enum: [ 'BuildTime', 'RunTime' ],
                    type: 'string',
                    'x-ms-enum': {
                      name: 'BaseImageDependencyType',
                      modelAsString: true
                    }
                  },
                  registry: {
                    description: 'The registry login server.',
                    type: 'string'
                  },
                  repository: {
                    description: 'The repository name.',
                    type: 'string'
                  },
                  tag: { description: 'The tag name.', type: 'string' },
                  digest: {
                    description: 'The sha256-based digest of the image manifest.',
                    type: 'string'
                  }
                }
              },
              readOnly: true
            },
            contextPath: {
              description: 'The URL(absolute or relative) of the source context for the task step.',
              type: 'string'
            },
            contextAccessToken: {
              description: 'The token (git PAT or SAS token of storage account blob) associated with the context for a step.',
              type: 'string'
            }
          },
          discriminator: 'type'
        },
        trigger: {
          description: 'The properties that describe all triggers for the task.',
          type: 'object',
          properties: {
            timerTriggers: {
              description: 'The collection of timer triggers.',
              type: 'array',
              items: {
                description: 'The properties of a timer trigger.',
                required: [ 'schedule', 'name' ],
                type: 'object',
                properties: {
                  schedule: {
                    description: 'The CRON expression for the task schedule',
                    type: 'string'
                  },
                  status: {
                    description: 'The current status of trigger.',
                    default: 'Enabled',
                    enum: [ 'Disabled', 'Enabled' ],
                    type: 'string',
                    'x-ms-enum': { name: 'TriggerStatus', modelAsString: true }
                  },
                  name: {
                    description: 'The name of the trigger.',
                    type: 'string'
                  }
                }
              }
            },
            sourceTriggers: {
              description: 'The collection of triggers based on source code repository.',
              type: 'array',
              items: {
                description: 'The properties of a source based trigger.',
                required: [ 'sourceRepository', 'sourceTriggerEvents', 'name' ],
                type: 'object',
                properties: {
                  sourceRepository: {
                    description: 'The properties that describes the source(code) for the task.',
                    required: [ 'sourceControlType', 'repositoryUrl' ],
                    type: 'object',
                    properties: {
                      sourceControlType: {
                        description: 'The type of source control service.',
                        enum: [ 'Github', 'VisualStudioTeamService' ],
                        type: 'string',
                        'x-ms-enum': {
                          name: 'SourceControlType',
                          modelAsString: true
                        }
                      },
                      repositoryUrl: {
                        description: 'The full URL to the source code repository',
                        type: 'string'
                      },
                      branch: {
                        description: 'The branch name of the source code.',
                        type: 'string'
                      },
                      sourceControlAuthProperties: {
                        description: 'The authorization properties for accessing the source code repository and to set up\\r\\n' +
                          'webhooks for notifications.',
                        required: [ 'tokenType', 'token' ],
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
                  sourceTriggerEvents: {
                    description: 'The source event corresponding to the trigger.',
                    type: 'array',
                    items: {
                      enum: [ 'commit', 'pullrequest' ],
                      type: 'string',
                      'x-ms-enum': {
                        name: 'SourceTriggerEvent',
                        modelAsString: true
                      }
                    }
                  },
                  status: {
                    description: 'The current status of trigger.',
                    default: 'Enabled',
                    enum: [ 'Disabled', 'Enabled' ],
                    type: 'string',
                    'x-ms-enum': { name: 'TriggerStatus', modelAsString: true }
                  },
                  name: {
                    description: 'The name of the trigger.',
                    type: 'string'
                  }
                }
              }
            },
            baseImageTrigger: {
              description: 'The trigger based on base image dependencies.',
              required: [ 'baseImageTriggerType', 'name' ],
              type: 'object',
              properties: {
                baseImageTriggerType: {
                  description: 'The type of the auto trigger for base image dependency updates.',
                  enum: [ 'All', 'Runtime' ],
                  type: 'string',
                  'x-ms-enum': { name: 'BaseImageTriggerType', modelAsString: true }
                },
                status: {
                  description: 'The current status of trigger.',
                  default: 'Enabled',
                  enum: [ 'Disabled', 'Enabled' ],
                  type: 'string',
                  'x-ms-enum': { name: 'TriggerStatus', modelAsString: true }
                },
                name: {
                  description: 'The name of the trigger.',
                  type: 'string'
                }
              }
            }
          }
        },
        credentials: {
          description: 'The properties that describes a set of credentials that will be used when this run is invoked.',
          type: 'object',
          properties: {
            sourceRegistry: {
              description: 'Describes the credential parameters for accessing the source registry.',
              type: 'object',
              properties: {
                loginMode: {
                  description: 'The authentication mode which determines the source registry login scope. The credentials for the source registry\\r\\n' +
                    'will be generated using the given scope. These credentials will be used to login to\\r\\n' +
                    'the source registry during the run.',
                  enum: [ 'None', 'Default' ],
                  type: 'string',
                  'x-ms-enum': {
                    name: 'SourceRegistryLoginMode',
                    modelAsString: true
                  }
                }
              }
            },
            customRegistries: {
              description: 'Describes the credential parameters for accessing other custom registries. The key\\r\\n' +
                'for the dictionary item will be the registry login server (myregistry.azurecr.io) and\\r\\n' +
                'the value of the item will be the registry credentials for accessing the registry.',
              type: 'object',
              additionalProperties: {
                description: 'Describes the credentials that will be used to access a custom registry during a run.',
                type: 'object',
                properties: {
                  userName: {
                    description: 'The username for logging into the custom registry.',
                    type: 'object',
                    properties: {
                      value: {
                        description: 'The value of the secret. The format of this value will be determined\\r\\n' +
                          'based on the type of the secret object. If the type is Opaque, the value will be\\r\\n' +
                          'used as is without any modification.',
                        type: 'string'
                      },
                      type: {
                        description: 'The type of the secret object which determines how the value of the secret object has to be\\r\\n' +
                          'interpreted.',
                        enum: [ 'Opaque', 'Vaultsecret' ],
                        type: 'string',
                        'x-ms-enum': {
                          name: 'SecretObjectType',
                          modelAsString: true
                        }
                      }
                    }
                  },
                  password: {
                    description: 'The password for logging into the custom registry. The password is a secret \\r\\n' +
                      'object that allows multiple ways of providing the value for it.',
                    type: 'object',
                    properties: {
                      value: {
                        description: 'The value of the secret. The format of this value will be determined\\r\\n' +
                          'based on the type of the secret object. If the type is Opaque, the value will be\\r\\n' +
                          'used as is without any modification.',
                        type: 'string'
                      },
                      type: {
                        description: 'The type of the secret object which determines how the value of the secret object has to be\\r\\n' +
                          'interpreted.',
                        enum: [ 'Opaque', 'Vaultsecret' ],
                        type: 'string',
                        'x-ms-enum': {
                          name: 'SecretObjectType',
                          modelAsString: true
                        }
                      }
                    }
                  },
                  identity: {
                    description: 'Indicates the managed identity assigned to the custom credential. If a user-assigned identity\\r\\n' +
                      'this value is the Client ID. If a system-assigned identity, the value will be \`system\`. In\\r\\n' +
                      'the case of a system-assigned identity, the Client ID will be determined by the runner. This\\r\\n' +
                      'identity may be used to authenticate to key vault to retrieve credentials or it may be the only \\r\\n' +
                      'source of authentication used for accessing the registry.',
                    type: 'string'
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
" style="position: relative;">{
  description: 'The task that has the ARM resource and task properties. \\r\\n' +
    'The task will have all information to schedule a run against it.',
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
          additionalProperties: { type: 'string' }
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    identity: {
      description: 'Identity for the resource.',
      type: 'object',
      properties: {
        principalId: {
          description: 'The principal ID of resource identity.',
          type: 'string'
        },
        tenantId: { description: 'The tenant ID of resource.', type: 'string' },
        type: {
          description: 'The identity type.',
          enum: [
            'SystemAssigned',
            'UserAssigned',
            'SystemAssigned, UserAssigned',
            'None'
          ],
          type: 'string',
          'x-ms-enum': { name: 'ResourceIdentityType', modelAsString: false }
        },
        userAssignedIdentities: {
          description: 'The list of user identities associated with the resource. The user identity \\r\\n' +
            'dictionary key references will be ARM resource ids in the form: \\r\\n' +
            "'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/\\r\\n" +
            "    providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
          type: 'object',
          additionalProperties: {
            type: 'object',
            properties: {
              principalId: {
                description: 'The principal id of user assigned identity.',
                type: 'string'
              },
              clientId: {
                description: 'The client id of user assigned identity.',
                type: 'string'
              }
            }
          }
        }
      }
    },
    properties: {
      description: 'The properties of a task.',
      'x-ms-client-flatten': true,
      required: [ 'platform', 'step' ],
      type: 'object',
      properties: {
        provisioningState: {
          description: 'The provisioning state of the task.',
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
          description: 'The creation date of task.',
          type: 'string',
          readOnly: true
        },
        status: {
          description: 'The current status of task.',
          enum: [ 'Disabled', 'Enabled' ],
          type: 'string',
          'x-ms-enum': { name: 'TaskStatus', modelAsString: true }
        },
        platform: {
          description: 'The platform properties against which the run has to happen.',
          required: [ 'os' ],
          type: 'object',
          properties: {
            os: {
              description: 'The operating system type required for the run.',
              enum: [ 'Windows', 'Linux' ],
              type: 'string',
              'x-ms-enum': { name: 'OS', modelAsString: true }
            },
            architecture: {
              description: 'The OS architecture.',
              enum: [ 'amd64', 'x86', 'arm' ],
              type: 'string',
              'x-ms-enum': { name: 'Architecture', modelAsString: true }
            },
            variant: {
              description: 'Variant of the CPU.',
              enum: [ 'v6', 'v7', 'v8' ],
              type: 'string',
              'x-ms-enum': { name: 'Variant', modelAsString: true }
            }
          }
        },
        agentConfiguration: {
          description: 'The machine configuration of the run agent.',
          type: 'object',
          properties: {
            cpu: {
              format: 'int32',
              description: 'The CPU configuration in terms of number of cores required for the run.',
              type: 'integer'
            }
          }
        },
        timeout: {
          format: 'int32',
          description: 'Run timeout in seconds.',
          default: 3600,
          maximum: 28800,
          minimum: 300,
          type: 'integer'
        },
        step: {
          description: 'The properties of a task step.',
          required: [ 'type' ],
          type: 'object',
          properties: {
            type: {
              description: 'The type of the step.',
              enum: [ 'Docker', 'FileTask', 'EncodedTask' ],
              type: 'string',
              'x-ms-enum': { name: 'StepType', modelAsString: true }
            },
            baseImageDependencies: {
              description: 'List of base image dependencies for a step.',
              type: 'array',
              items: {
                description: 'Properties that describe a base image dependency.',
                type: 'object',
                properties: {
                  type: {
                    description: 'The type of the base image dependency.',
                    enum: [ 'BuildTime', 'RunTime' ],
                    type: 'string',
                    'x-ms-enum': {
                      name: 'BaseImageDependencyType',
                      modelAsString: true
                    }
                  },
                  registry: {
                    description: 'The registry login server.',
                    type: 'string'
                  },
                  repository: {
                    description: 'The repository name.',
                    type: 'string'
                  },
                  tag: { description: 'The tag name.', type: 'string' },
                  digest: {
                    description: 'The sha256-based digest of the image manifest.',
                    type: 'string'
                  }
                }
              },
              readOnly: true
            },
            contextPath: {
              description: 'The URL(absolute or relative) of the source context for the task step.',
              type: 'string'
            },
            contextAccessToken: {
              description: 'The token (git PAT or SAS token of storage account blob) associated with the context for a step.',
              type: 'string'
            }
          },
          discriminator: 'type'
        },
        trigger: {
          description: 'The properties that describe all triggers for the task.',
          type: 'object',
          properties: {
            timerTriggers: {
              description: 'The collection of timer triggers.',
              type: 'array',
              items: {
                description: 'The properties of a timer trigger.',
                required: [ 'schedule', 'name' ],
                type: 'object',
                properties: {
                  schedule: {
                    description: 'The CRON expression for the task schedule',
                    type: 'string'
                  },
                  status: {
                    description: 'The current status of trigger.',
                    default: 'Enabled',
                    enum: [ 'Disabled', 'Enabled' ],
                    type: 'string',
                    'x-ms-enum': { name: 'TriggerStatus', modelAsString: true }
                  },
                  name: {
                    description: 'The name of the trigger.',
                    type: 'string'
                  }
                }
              }
            },
            sourceTriggers: {
              description: 'The collection of triggers based on source code repository.',
              type: 'array',
              items: {
                description: 'The properties of a source based trigger.',
                required: [ 'sourceRepository', 'sourceTriggerEvents', 'name' ],
                type: 'object',
                properties: {
                  sourceRepository: {
                    description: 'The properties that describes the source(code) for the task.',
                    required: [ 'sourceControlType', 'repositoryUrl' ],
                    type: 'object',
                    properties: {
                      sourceControlType: {
                        description: 'The type of source control service.',
                        enum: [ 'Github', 'VisualStudioTeamService' ],
                        type: 'string',
                        'x-ms-enum': {
                          name: 'SourceControlType',
                          modelAsString: true
                        }
                      },
                      repositoryUrl: {
                        description: 'The full URL to the source code repository',
                        type: 'string'
                      },
                      branch: {
                        description: 'The branch name of the source code.',
                        type: 'string'
                      },
                      sourceControlAuthProperties: {
                        description: 'The authorization properties for accessing the source code repository and to set up\\r\\n' +
                          'webhooks for notifications.',
                        required: [ 'tokenType', 'token' ],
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
                  sourceTriggerEvents: {
                    description: 'The source event corresponding to the trigger.',
                    type: 'array',
                    items: {
                      enum: [ 'commit', 'pullrequest' ],
                      type: 'string',
                      'x-ms-enum': {
                        name: 'SourceTriggerEvent',
                        modelAsString: true
                      }
                    }
                  },
                  status: {
                    description: 'The current status of trigger.',
                    default: 'Enabled',
                    enum: [ 'Disabled', 'Enabled' ],
                    type: 'string',
                    'x-ms-enum': { name: 'TriggerStatus', modelAsString: true }
                  },
                  name: {
                    description: 'The name of the trigger.',
                    type: 'string'
                  }
                }
              }
            },
            baseImageTrigger: {
              description: 'The trigger based on base image dependencies.',
              required: [ 'baseImageTriggerType', 'name' ],
              type: 'object',
              properties: {
                baseImageTriggerType: {
                  description: 'The type of the auto trigger for base image dependency updates.',
                  enum: [ 'All', 'Runtime' ],
                  type: 'string',
                  'x-ms-enum': { name: 'BaseImageTriggerType', modelAsString: true }
                },
                status: {
                  description: 'The current status of trigger.',
                  default: 'Enabled',
                  enum: [ 'Disabled', 'Enabled' ],
                  type: 'string',
                  'x-ms-enum': { name: 'TriggerStatus', modelAsString: true }
                },
                name: {
                  description: 'The name of the trigger.',
                  type: 'string'
                }
              }
            }
          }
        },
        credentials: {
          description: 'The properties that describes a set of credentials that will be used when this run is invoked.',
          type: 'object',
          properties: {
            sourceRegistry: {
              description: 'Describes the credential parameters for accessing the source registry.',
              type: 'object',
              properties: {
                loginMode: {
                  description: 'The authentication mode which determines the source registry login scope. The credentials for the source registry\\r\\n' +
                    'will be generated using the given scope. These credentials will be used to login to\\r\\n' +
                    'the source registry during the run.',
                  enum: [ 'None', 'Default' ],
                  type: 'string',
                  'x-ms-enum': {
                    name: 'SourceRegistryLoginMode',
                    modelAsString: true
                  }
                }
              }
            },
            customRegistries: {
              description: 'Describes the credential parameters for accessing other custom registries. The key\\r\\n' +
                'for the dictionary item will be the registry login server (myregistry.azurecr.io) and\\r\\n' +
                'the value of the item will be the registry credentials for accessing the registry.',
              type: 'object',
              additionalProperties: {
                description: 'Describes the credentials that will be used to access a custom registry during a run.',
                type: 'object',
                properties: {
                  userName: {
                    description: 'The username for logging into the custom registry.',
                    type: 'object',
                    properties: {
                      value: {
                        description: 'The value of the secret. The format of this value will be determined\\r\\n' +
                          'based on the type of the secret object. If the type is Opaque, the value will be\\r\\n' +
                          'used as is without any modification.',
                        type: 'string'
                      },
                      type: {
                        description: 'The type of the secret object which determines how the value of the secret object has to be\\r\\n' +
                          'interpreted.',
                        enum: [ 'Opaque', 'Vaultsecret' ],
                        type: 'string',
                        'x-ms-enum': {
                          name: 'SecretObjectType',
                          modelAsString: true
                        }
                      }
                    }
                  },
                  password: {
                    description: 'The password for logging into the custom registry. The password is a secret \\r\\n' +
                      'object that allows multiple ways of providing the value for it.',
                    type: 'object',
                    properties: {
                      value: {
                        description: 'The value of the secret. The format of this value will be determined\\r\\n' +
                          'based on the type of the secret object. If the type is Opaque, the value will be\\r\\n' +
                          'used as is without any modification.',
                        type: 'string'
                      },
                      type: {
                        description: 'The type of the secret object which determines how the value of the secret object has to be\\r\\n' +
                          'interpreted.',
                        enum: [ 'Opaque', 'Vaultsecret' ],
                        type: 'string',
                        'x-ms-enum': {
                          name: 'SecretObjectType',
                          modelAsString: true
                        }
                      }
                    }
                  },
                  identity: {
                    description: 'Indicates the managed identity assigned to the custom credential. If a user-assigned identity\\r\\n' +
                      'this value is the Client ID. If a system-assigned identity, the value will be \`system\`. In\\r\\n' +
                      'the case of a system-assigned identity, the Client ID will be determined by the runner. This\\r\\n' +
                      'identity may be used to authenticate to key vault to retrieve credentials or it may be the only \\r\\n' +
                      'source of authentication used for accessing the registry.',
                    type: 'string'
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2019-04-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/stable/2019-04-01/containerregistry_build.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
