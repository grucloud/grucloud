// docs/Providers/Azure/resources/DBforPostgreSQL/ServerSecurityAlertPolicy.md
var frontmatter = {
	"id": "ServerSecurityAlertPolicy",
	"title": "ServerSecurityAlertPolicy"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Update a server's threat detection policy with all parameters",
			"id": "update-a-servers-threat-detection-policy-with-all-parameters",
			"level": 3,
			"children": []
		}, {
			"value": "Update a server's threat detection policy with minimal parameters",
			"id": "update-a-servers-threat-detection-policy-with-minimal-parameters",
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
var contentHtml = `<h1 id="server-security-alert-policy">ServerSecurityAlertPolicy</h1>
<p>Provides a <strong>ServerSecurityAlertPolicy</strong> from the <strong>DBforPostgreSQL</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="update-a-servers-threat-detection-policy-with-all-parameters">Update a server's threat detection policy with all parameters</h3>
<pre><code class="language-js hljs" data-code="provider.DBforPostgreSQL.makeServerSecurityAlertPolicy({
  name: &quot;myServerSecurityAlertPolicy&quot;,
  properties: () => ({
    properties: {
      state: &quot;Enabled&quot;,
      emailAccountAdmins: true,
      emailAddresses: [&quot;testSecurityAlert@microsoft.com&quot;],
      disabledAlerts: [&quot;Access_Anomaly&quot;, &quot;Usage_Anomaly&quot;],
      retentionDays: 5,
      storageAccountAccessKey:
        &quot;sdlfkjabc+sdlfkjsdlkfsjdfLDKFTERLKFDFKLjsdfksjdflsdkfD2342309432849328476458/3RSD==&quot;,
      storageEndpoint: &quot;https://mystorage.blob.core.windows.net&quot;,
    },
  }),
  dependencies: ({ resources }) => ({
    resourceGroup: resources.Resources.ResourceGroup[&quot;myResourceGroup&quot;],
    server: resources.DBforPostgreSQL.Server[&quot;myServer&quot;],
  }),
});

" style="position: relative;">provider.<span class="hljs-property">DBforPostgreSQL</span>.<span class="hljs-title function_">makeServerSecurityAlertPolicy</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myServerSecurityAlertPolicy"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">state</span>: <span class="hljs-string">"Enabled"</span>,
      <span class="hljs-attr">emailAccountAdmins</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">emailAddresses</span>: [<span class="hljs-string">"testSecurityAlert@microsoft.com"</span>],
      <span class="hljs-attr">disabledAlerts</span>: [<span class="hljs-string">"Access_Anomaly"</span>, <span class="hljs-string">"Usage_Anomaly"</span>],
      <span class="hljs-attr">retentionDays</span>: <span class="hljs-number">5</span>,
      <span class="hljs-attr">storageAccountAccessKey</span>:
        <span class="hljs-string">"sdlfkjabc+sdlfkjsdlkfsjdfLDKFTERLKFDFKLjsdfksjdflsdkfD2342309432849328476458/3RSD=="</span>,
      <span class="hljs-attr">storageEndpoint</span>: <span class="hljs-string">"https://mystorage.blob.core.windows.net"</span>,
    },
  }),
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ resources }</span>) =&gt;</span> ({
    <span class="hljs-attr">resourceGroup</span>: resources.<span class="hljs-property">Resources</span>.<span class="hljs-property">ResourceGroup</span>[<span class="hljs-string">"myResourceGroup"</span>],
    <span class="hljs-attr">server</span>: resources.<span class="hljs-property">DBforPostgreSQL</span>.<span class="hljs-property">Server</span>[<span class="hljs-string">"myServer"</span>],
  }),
});

</code></pre>
<h3 id="update-a-servers-threat-detection-policy-with-minimal-parameters">Update a server's threat detection policy with minimal parameters</h3>
<pre><code class="language-js hljs" data-code="provider.DBforPostgreSQL.makeServerSecurityAlertPolicy({
  name: &quot;myServerSecurityAlertPolicy&quot;,
  properties: () => ({
    properties: { state: &quot;Disabled&quot;, emailAccountAdmins: true },
  }),
  dependencies: ({ resources }) => ({
    resourceGroup: resources.Resources.ResourceGroup[&quot;myResourceGroup&quot;],
    server: resources.DBforPostgreSQL.Server[&quot;myServer&quot;],
  }),
});

" style="position: relative;">provider.<span class="hljs-property">DBforPostgreSQL</span>.<span class="hljs-title function_">makeServerSecurityAlertPolicy</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myServerSecurityAlertPolicy"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">properties</span>: { <span class="hljs-attr">state</span>: <span class="hljs-string">"Disabled"</span>, <span class="hljs-attr">emailAccountAdmins</span>: <span class="hljs-literal">true</span> },
  }),
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ resources }</span>) =&gt;</span> ({
    <span class="hljs-attr">resourceGroup</span>: resources.<span class="hljs-property">Resources</span>.<span class="hljs-property">ResourceGroup</span>[<span class="hljs-string">"myResourceGroup"</span>],
    <span class="hljs-attr">server</span>: resources.<span class="hljs-property">DBforPostgreSQL</span>.<span class="hljs-property">Server</span>[<span class="hljs-string">"myServer"</span>],
  }),
});

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../DBforPostgreSQL/Server.md">Server</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  description: 'A server security alert policy.',
  type: 'object',
  allOf: [
    {
      title: 'Proxy Resource',
      description: 'The resource model definition for a Azure Resource Manager proxy resource. It will not have tags and a location',
      type: 'object',
      allOf: [
        {
          title: 'Resource',
          description: 'Common fields that are returned in the response for all Azure Resource Manager resources',
          type: 'object',
          properties: {
            id: {
              readOnly: true,
              type: 'string',
              description: 'Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}'
            },
            name: {
              readOnly: true,
              type: 'string',
              description: 'The name of the resource'
            },
            type: {
              readOnly: true,
              type: 'string',
              description: 'The type of the resource. E.g. &quot;Microsoft.Compute/virtualMachines&quot; or &quot;Microsoft.Storage/storageAccounts&quot;'
            }
          },
          'x-ms-azure-resource': true
        }
      ]
    }
  ],
  properties: {
    properties: {
      description: 'Resource properties.',
      'x-ms-client-flatten': true,
      required: [ 'state' ],
      type: 'object',
      properties: {
        state: {
          description: 'Specifies the state of the policy, whether it is enabled or disabled.',
          enum: [ 'Enabled', 'Disabled' ],
          type: 'string',
          'x-ms-enum': {
            name: 'ServerSecurityAlertPolicyState',
            modelAsString: false
          }
        },
        disabledAlerts: {
          description: 'Specifies an array of alerts that are disabled. Allowed values are: Sql_Injection, Sql_Injection_Vulnerability, Access_Anomaly',
          type: 'array',
          items: { type: 'string' }
        },
        emailAddresses: {
          description: 'Specifies an array of e-mail addresses to which the alert is sent.',
          type: 'array',
          items: { type: 'string' }
        },
        emailAccountAdmins: {
          description: 'Specifies that the alert is sent to the account administrators.',
          type: 'boolean'
        },
        storageEndpoint: {
          description: 'Specifies the blob storage endpoint (e.g. https://MyAccount.blob.core.windows.net). This blob storage will hold all Threat Detection audit logs.',
          type: 'string'
        },
        storageAccountAccessKey: {
          description: 'Specifies the identifier key of the Threat Detection audit storage account.',
          type: 'string'
        },
        retentionDays: {
          format: 'int32',
          description: 'Specifies the number of days to keep in the Threat Detection audit logs.',
          type: 'integer'
        }
      }
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'A server security alert policy.'</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">allOf</span>: [
    {
      <span class="hljs-attr">title</span>: <span class="hljs-string">'Proxy Resource'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource model definition for a Azure Resource Manager proxy resource. It will not have tags and a location'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">allOf</span>: [
        {
          <span class="hljs-attr">title</span>: <span class="hljs-string">'Resource'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Common fields that are returned in the response for all Azure Resource Manager resources'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">id</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}'</span>
            },
            <span class="hljs-attr">name</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the resource'</span>
            },
            <span class="hljs-attr">type</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"'</span>
            }
          },
          <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
        }
      ]
    }
  ],
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Resource properties.'</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'state'</span> ],
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">state</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Specifies the state of the policy, whether it is enabled or disabled.'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Enabled'</span>, <span class="hljs-string">'Disabled'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-string">'x-ms-enum'</span>: {
            <span class="hljs-attr">name</span>: <span class="hljs-string">'ServerSecurityAlertPolicyState'</span>,
            <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span>
          }
        },
        <span class="hljs-attr">disabledAlerts</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Specifies an array of alerts that are disabled. Allowed values are: Sql_Injection, Sql_Injection_Vulnerability, Access_Anomaly'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
          <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
        },
        <span class="hljs-attr">emailAddresses</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Specifies an array of e-mail addresses to which the alert is sent.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
          <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
        },
        <span class="hljs-attr">emailAccountAdmins</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Specifies that the alert is sent to the account administrators.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
        },
        <span class="hljs-attr">storageEndpoint</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Specifies the blob storage endpoint (e.g. https://MyAccount.blob.core.windows.net). This blob storage will hold all Threat Detection audit logs.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
        },
        <span class="hljs-attr">storageAccountAccessKey</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Specifies the identifier key of the Threat Detection audit storage account.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
        },
        <span class="hljs-attr">retentionDays</span>: {
          <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Specifies the number of days to keep in the Threat Detection audit logs.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2017-12-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/stable/2017-12-01/ServerSecurityAlertPolicies.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
