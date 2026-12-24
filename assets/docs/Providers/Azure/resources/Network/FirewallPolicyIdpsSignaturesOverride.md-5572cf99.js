// docs/Providers/Azure/resources/Network/FirewallPolicyIdpsSignaturesOverride.md
var frontmatter = {
	"id": "FirewallPolicyIdpsSignaturesOverride",
	"title": "FirewallPolicyIdpsSignaturesOverride"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "put signature overrides",
			"id": "put-signature-overrides",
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
var contentHtml = `<h1 id="firewall-policy-idps-signatures-override">FirewallPolicyIdpsSignaturesOverride</h1>
<p>Provides a <strong>FirewallPolicyIdpsSignaturesOverride</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="put-signature-overrides">put signature overrides</h3>
<pre><code class="language-js hljs" data-code="provider.Network.makeFirewallPolicyIdpsSignaturesOverride({
  name: &quot;myFirewallPolicyIdpsSignaturesOverride&quot;,
  properties: () => ({
    id: &quot;/subscriptions/e747cc13-97d4-4a79-b463-42d7f4e558f2/resourceGroups/rg1/providers/Microsoft.Network/firewallPolicies/firewallPolicy/signatureOverrides/default&quot;,
    name: &quot;default&quot;,
    type: &quot;Microsoft.Network/firewallPolicies/signatureOverrides&quot;,
    properties: { signatures: { 2000105: &quot;Off&quot;, 2000106: &quot;Deny&quot; } },
  }),
  dependencies: ({ resources }) => ({
    resourceGroup: resources.Resources.ResourceGroup[&quot;myResourceGroup&quot;],
    securityPartnerProvider:
      resources.Network.SecurityPartnerProvider[&quot;mySecurityPartnerProvider&quot;],
    firewallPolicy: resources.Network.FirewallPolicy[&quot;myFirewallPolicy&quot;],
  }),
});

" style="position: relative;">provider.<span class="hljs-property">Network</span>.<span class="hljs-title function_">makeFirewallPolicyIdpsSignaturesOverride</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myFirewallPolicyIdpsSignaturesOverride"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/e747cc13-97d4-4a79-b463-42d7f4e558f2/resourceGroups/rg1/providers/Microsoft.Network/firewallPolicies/firewallPolicy/signatureOverrides/default"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"default"</span>,
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Microsoft.Network/firewallPolicies/signatureOverrides"</span>,
    <span class="hljs-attr">properties</span>: { <span class="hljs-attr">signatures</span>: { <span class="hljs-number">2000105</span>: <span class="hljs-string">"Off"</span>, <span class="hljs-number">2000106</span>: <span class="hljs-string">"Deny"</span> } },
  }),
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ resources }</span>) =&gt;</span> ({
    <span class="hljs-attr">resourceGroup</span>: resources.<span class="hljs-property">Resources</span>.<span class="hljs-property">ResourceGroup</span>[<span class="hljs-string">"myResourceGroup"</span>],
    <span class="hljs-attr">securityPartnerProvider</span>:
      resources.<span class="hljs-property">Network</span>.<span class="hljs-property">SecurityPartnerProvider</span>[<span class="hljs-string">"mySecurityPartnerProvider"</span>],
    <span class="hljs-attr">firewallPolicy</span>: resources.<span class="hljs-property">Network</span>.<span class="hljs-property">FirewallPolicy</span>[<span class="hljs-string">"myFirewallPolicy"</span>],
  }),
});

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/SecurityPartnerProvider.md">SecurityPartnerProvider</a></li>
<li><a href="../Network/FirewallPolicy.md">FirewallPolicy</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  'x-ms-azure-resource': true,
  type: 'object',
  description: 'Contains all specific policy signatures overrides for the IDPS',
  properties: {
    name: {
      type: 'string',
      description: 'Contains the name of the resource (default)'
    },
    id: {
      description: 'Will contain the resource id of the signature override resource',
      type: 'string'
    },
    type: {
      type: 'string',
      description: 'Will contain the type of the resource: Microsoft.Network/firewallPolicies/intrusionDetectionSignaturesOverrides'
    },
    properties: {
      type: 'object',
      description: 'Will contain the properties of the resource (the actual signature overrides)',
      properties: {
        signatures: { type: 'object', additionalProperties: { type: 'string' } }
      }
    }
  }
}
" style="position: relative;">{
  <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Contains all specific policy signatures overrides for the IDPS'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">name</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Contains the name of the resource (default)'</span>
    },
    <span class="hljs-attr">id</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Will contain the resource id of the signature override resource'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
    },
    <span class="hljs-attr">type</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Will contain the type of the resource: Microsoft.Network/firewallPolicies/intrusionDetectionSignaturesOverrides'</span>
    },
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Will contain the properties of the resource (the actual signature overrides)'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">signatures</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>, <span class="hljs-attr">additionalProperties</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> } }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-05-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2021-05-01/firewallPolicy.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
