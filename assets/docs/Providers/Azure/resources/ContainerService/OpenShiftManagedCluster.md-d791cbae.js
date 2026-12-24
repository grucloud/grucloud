// docs/Providers/Azure/resources/ContainerService/OpenShiftManagedCluster.md
var frontmatter = {
	"id": "OpenShiftManagedCluster",
	"title": "OpenShiftManagedCluster"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create/Update OpenShift Managed Cluster",
			"id": "create-update-open-shift-managed-cluster",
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
		"value": "Misc",
		"id": "misc",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="open-shift-managed-cluster">OpenShiftManagedCluster</h1>
<p>Provides a <strong>OpenShiftManagedCluster</strong> from the <strong>ContainerService</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-update-open-shift-managed-cluster">Create/Update OpenShift Managed Cluster</h3>
<pre><code class="language-js hljs" data-code="provider.ContainerService.makeOpenShiftManagedCluster({
  name: &quot;myOpenShiftManagedCluster&quot;,
  properties: () => ({
    location: &quot;location1&quot;,
    tags: { tier: &quot;production&quot;, archv2: &quot;&quot; },
    properties: {
      openShiftVersion: &quot;v3.11&quot;,
      networkProfile: { vnetCidr: &quot;10.0.0.0/8&quot; },
      masterPoolProfile: {
        name: &quot;master&quot;,
        count: 3,
        vmSize: &quot;Standard_D4s_v3&quot;,
        osType: &quot;Linux&quot;,
        subnetCidr: &quot;10.0.0.0/24&quot;,
      },
      agentPoolProfiles: [
        {
          name: &quot;infra&quot;,
          role: &quot;infra&quot;,
          count: 2,
          vmSize: &quot;Standard_D4s_v3&quot;,
          osType: &quot;Linux&quot;,
          subnetCidr: &quot;10.0.0.0/24&quot;,
        },
        {
          name: &quot;compute&quot;,
          role: &quot;compute&quot;,
          count: 4,
          vmSize: &quot;Standard_D4s_v3&quot;,
          osType: &quot;Linux&quot;,
          subnetCidr: &quot;10.0.0.0/24&quot;,
        },
      ],
      routerProfiles: [{ name: &quot;default&quot; }],
      authProfile: {
        identityProviders: [
          {
            name: &quot;Azure AD&quot;,
            provider: {
              kind: &quot;AADIdentityProvider&quot;,
              clientId: &quot;clientId&quot;,
              secret: &quot;secret&quot;,
              tenantId: &quot;tenantId&quot;,
              customerAdminGroupId: &quot;customerAdminGroupId&quot;,
            },
          },
        ],
      },
    },
  }),
  dependencies: ({ resources }) => ({
    resourceGroup: resources.Resources.ResourceGroup[&quot;myResourceGroup&quot;],
  }),
});

" style="position: relative;">provider.<span class="hljs-property">ContainerService</span>.<span class="hljs-title function_">makeOpenShiftManagedCluster</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myOpenShiftManagedCluster"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">location</span>: <span class="hljs-string">"location1"</span>,
    <span class="hljs-attr">tags</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"production"</span>, <span class="hljs-attr">archv2</span>: <span class="hljs-string">""</span> },
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">openShiftVersion</span>: <span class="hljs-string">"v3.11"</span>,
      <span class="hljs-attr">networkProfile</span>: { <span class="hljs-attr">vnetCidr</span>: <span class="hljs-string">"10.0.0.0/8"</span> },
      <span class="hljs-attr">masterPoolProfile</span>: {
        <span class="hljs-attr">name</span>: <span class="hljs-string">"master"</span>,
        <span class="hljs-attr">count</span>: <span class="hljs-number">3</span>,
        <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D4s_v3"</span>,
        <span class="hljs-attr">osType</span>: <span class="hljs-string">"Linux"</span>,
        <span class="hljs-attr">subnetCidr</span>: <span class="hljs-string">"10.0.0.0/24"</span>,
      },
      <span class="hljs-attr">agentPoolProfiles</span>: [
        {
          <span class="hljs-attr">name</span>: <span class="hljs-string">"infra"</span>,
          <span class="hljs-attr">role</span>: <span class="hljs-string">"infra"</span>,
          <span class="hljs-attr">count</span>: <span class="hljs-number">2</span>,
          <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D4s_v3"</span>,
          <span class="hljs-attr">osType</span>: <span class="hljs-string">"Linux"</span>,
          <span class="hljs-attr">subnetCidr</span>: <span class="hljs-string">"10.0.0.0/24"</span>,
        },
        {
          <span class="hljs-attr">name</span>: <span class="hljs-string">"compute"</span>,
          <span class="hljs-attr">role</span>: <span class="hljs-string">"compute"</span>,
          <span class="hljs-attr">count</span>: <span class="hljs-number">4</span>,
          <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D4s_v3"</span>,
          <span class="hljs-attr">osType</span>: <span class="hljs-string">"Linux"</span>,
          <span class="hljs-attr">subnetCidr</span>: <span class="hljs-string">"10.0.0.0/24"</span>,
        },
      ],
      <span class="hljs-attr">routerProfiles</span>: [{ <span class="hljs-attr">name</span>: <span class="hljs-string">"default"</span> }],
      <span class="hljs-attr">authProfile</span>: {
        <span class="hljs-attr">identityProviders</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"Azure AD"</span>,
            <span class="hljs-attr">provider</span>: {
              <span class="hljs-attr">kind</span>: <span class="hljs-string">"AADIdentityProvider"</span>,
              <span class="hljs-attr">clientId</span>: <span class="hljs-string">"clientId"</span>,
              <span class="hljs-attr">secret</span>: <span class="hljs-string">"secret"</span>,
              <span class="hljs-attr">tenantId</span>: <span class="hljs-string">"tenantId"</span>,
              <span class="hljs-attr">customerAdminGroupId</span>: <span class="hljs-string">"customerAdminGroupId"</span>,
            },
          },
        ],
      },
    },
  }),
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ resources }</span>) =&gt;</span> ({
    <span class="hljs-attr">resourceGroup</span>: resources.<span class="hljs-property">Resources</span>.<span class="hljs-property">ResourceGroup</span>[<span class="hljs-string">"myResourceGroup"</span>],
  }),
});

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
</ul>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2019-04-30</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerservice/resource-manager/Microsoft.ContainerService/stable/2019-04-30/openShiftManagedClusters.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
