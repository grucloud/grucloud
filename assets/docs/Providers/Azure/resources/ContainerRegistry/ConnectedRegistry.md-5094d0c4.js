// docs/Providers/Azure/resources/ContainerRegistry/ConnectedRegistry.md
var frontmatter = {
	"id": "ConnectedRegistry",
	"title": "ConnectedRegistry"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "ConnectedRegistryCreate",
			"id": "connected-registry-create",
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
var contentHtml = `<h1 id="connected-registry">ConnectedRegistry</h1>
<p>Provides a <strong>ConnectedRegistry</strong> from the <strong>ContainerRegistry</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="connected-registry-create">ConnectedRegistryCreate</h3>
<pre><code class="language-js hljs" data-code="provider.ContainerRegistry.makeConnectedRegistry({
  name: &quot;myConnectedRegistry&quot;,
  properties: () => ({
    properties: {
      mode: &quot;ReadWrite&quot;,
      parent: {
        syncProperties: {
          tokenId:
            &quot;/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/myResourceGroup/providers/Microsoft.ContainerRegistry/registries/myRegistry/tokens/syncToken&quot;,
          schedule: &quot;0 9 * * *&quot;,
          messageTtl: &quot;P2D&quot;,
          syncWindow: &quot;PT3H&quot;,
        },
      },
      clientTokenIds: [
        &quot;/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/myResourceGroup/providers/Microsoft.ContainerRegistry/registries/myRegistry/tokens/client1Token&quot;,
      ],
      notificationsList: [&quot;hello-world:*:*&quot;, &quot;sample/repo/*:1.0:*&quot;],
    },
  }),
  dependencies: ({ resources }) => ({
    resourceGroup: resources.Resources.ResourceGroup[&quot;myResourceGroup&quot;],
    registry: resources.ContainerRegistry.Registry[&quot;myRegistry&quot;],
  }),
});

" style="position: relative;">provider.<span class="hljs-property">ContainerRegistry</span>.<span class="hljs-title function_">makeConnectedRegistry</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myConnectedRegistry"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">mode</span>: <span class="hljs-string">"ReadWrite"</span>,
      <span class="hljs-attr">parent</span>: {
        <span class="hljs-attr">syncProperties</span>: {
          <span class="hljs-attr">tokenId</span>:
            <span class="hljs-string">"/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/myResourceGroup/providers/Microsoft.ContainerRegistry/registries/myRegistry/tokens/syncToken"</span>,
          <span class="hljs-attr">schedule</span>: <span class="hljs-string">"0 9 * * *"</span>,
          <span class="hljs-attr">messageTtl</span>: <span class="hljs-string">"P2D"</span>,
          <span class="hljs-attr">syncWindow</span>: <span class="hljs-string">"PT3H"</span>,
        },
      },
      <span class="hljs-attr">clientTokenIds</span>: [
        <span class="hljs-string">"/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/myResourceGroup/providers/Microsoft.ContainerRegistry/registries/myRegistry/tokens/client1Token"</span>,
      ],
      <span class="hljs-attr">notificationsList</span>: [<span class="hljs-string">"hello-world:*:*"</span>, <span class="hljs-string">"sample/repo/*:1.0:*"</span>],
    },
  }),
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ resources }</span>) =&gt;</span> ({
    <span class="hljs-attr">resourceGroup</span>: resources.<span class="hljs-property">Resources</span>.<span class="hljs-property">ResourceGroup</span>[<span class="hljs-string">"myResourceGroup"</span>],
    <span class="hljs-attr">registry</span>: resources.<span class="hljs-property">ContainerRegistry</span>.<span class="hljs-property">Registry</span>[<span class="hljs-string">"myRegistry"</span>],
  }),
});

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../ContainerRegistry/Registry.md">Registry</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  description: 'An object that represents a connected registry for a container registry.',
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
        },
        systemData: {
          description: 'Metadata pertaining to creation and last modification of the resource.',
          type: 'object',
          readOnly: true,
          properties: {
            createdBy: {
              description: 'The identity that created the resource.',
              type: 'string'
            },
            createdByType: {
              description: 'The type of identity that created the resource.',
              enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
              type: 'string',
              'x-ms-enum': { name: 'createdByType', modelAsString: true }
            },
            createdAt: {
              format: 'date-time',
              description: 'The timestamp of resource creation (UTC).',
              type: 'string'
            },
            lastModifiedBy: {
              description: 'The identity that last modified the resource.',
              type: 'string'
            },
            lastModifiedByType: {
              description: 'The type of identity that last modified the resource.',
              enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
              type: 'string',
              'x-ms-enum': { name: 'lastModifiedByType', modelAsString: true }
            },
            lastModifiedAt: {
              format: 'date-time',
              description: 'The timestamp of resource modification (UTC).',
              type: 'string'
            }
          }
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'The properties of the connected registry.',
      'x-ms-client-flatten': true,
      required: [ 'mode', 'parent' ],
      type: 'object',
      properties: {
        provisioningState: {
          description: 'Provisioning state of the resource.',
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
        mode: {
          description: 'The mode of the connected registry resource that indicates the permissions of the registry.',
          enum: [ 'ReadWrite', 'ReadOnly', 'Registry', 'Mirror' ],
          type: 'string',
          'x-ms-enum': { name: 'ConnectedRegistryMode', modelAsString: true }
        },
        version: {
          description: 'The current version of ACR runtime on the connected registry.',
          type: 'string',
          readOnly: true
        },
        connectionState: {
          description: 'The current connection state of the connected registry.',
          enum: [ 'Online', 'Offline', 'Syncing', 'Unhealthy' ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'ConnectionState', modelAsString: true }
        },
        lastActivityTime: {
          format: 'date-time',
          description: 'The last activity time of the connected registry.',
          type: 'string',
          readOnly: true
        },
        activation: {
          description: 'The activation properties of the connected registry.',
          readOnly: true,
          type: 'object',
          properties: {
            status: {
              description: 'The activation status of the connected registry.',
              enum: [ 'Active', 'Inactive' ],
              type: 'string',
              readOnly: true,
              'x-ms-enum': { name: 'ActivationStatus', modelAsString: true }
            }
          }
        },
        parent: {
          description: 'The parent of the connected registry.',
          required: [ 'syncProperties' ],
          type: 'object',
          properties: {
            id: {
              description: 'The resource ID of the parent to which the connected registry will be associated.',
              type: 'string'
            },
            syncProperties: {
              description: 'The sync properties of the connected registry with its parent.',
              required: [ 'tokenId', 'messageTtl' ],
              type: 'object',
              properties: {
                tokenId: {
                  description: 'The resource ID of the ACR token used to authenticate the connected registry to its parent during sync.',
                  type: 'string'
                },
                schedule: {
                  description: 'The cron expression indicating the schedule that the connected registry will sync with its parent.',
                  type: 'string'
                },
                syncWindow: {
                  format: 'duration',
                  description: 'The time window during which sync is enabled for each schedule occurrence. Specify the duration using the format P[n]Y[n]M[n]DT[n]H[n]M[n]S as per ISO8601.',
                  type: 'string'
                },
                messageTtl: {
                  format: 'duration',
                  description: 'The period of time for which a message is available to sync before it is expired. Specify the duration using the format P[n]Y[n]M[n]DT[n]H[n]M[n]S as per ISO8601.',
                  type: 'string'
                },
                lastSyncTime: {
                  format: 'date-time',
                  description: 'The last time a sync occurred between the connected registry and its parent.',
                  type: 'string',
                  readOnly: true
                },
                gatewayEndpoint: {
                  description: 'The gateway endpoint used by the connected registry to communicate with its parent.',
                  type: 'string',
                  readOnly: true
                }
              }
            }
          }
        },
        clientTokenIds: {
          description: 'The list of the ACR token resource IDs used to authenticate clients to the connected registry.',
          type: 'array',
          items: { type: 'string' }
        },
        loginServer: {
          description: 'The login server properties of the connected registry.',
          type: 'object',
          properties: {
            host: {
              description: 'The host of the connected registry. Can be FQDN or IP.',
              type: 'string',
              readOnly: true
            },
            tls: {
              description: 'The TLS properties of the connected registry login server.',
              readOnly: true,
              type: 'object',
              properties: {
                status: {
                  description: 'Indicates whether HTTPS is enabled for the login server.',
                  enum: [ 'Enabled', 'Disabled' ],
                  type: 'string',
                  readOnly: true,
                  'x-ms-enum': { name: 'TlsStatus', modelAsString: true }
                },
                certificate: {
                  description: 'The certificate used to configure HTTPS for the login server.',
                  readOnly: true,
                  type: 'object',
                  properties: {
                    type: {
                      description: 'The type of certificate location.',
                      enum: [ 'LocalDirectory' ],
                      type: 'string',
                      readOnly: true,
                      'x-ms-enum': { name: 'CertificateType', modelAsString: true }
                    },
                    location: {
                      description: 'Indicates the location of the certificates.',
                      type: 'string',
                      readOnly: true
                    }
                  }
                }
              }
            }
          }
        },
        logging: {
          description: 'The logging properties of the connected registry.',
          type: 'object',
          properties: {
            logLevel: {
              description: 'The verbosity of logs persisted on the connected registry.',
              default: 'Information',
              enum: [ 'Debug', 'Information', 'Warning', 'Error', 'None' ],
              type: 'string',
              'x-ms-enum': { name: 'LogLevel', modelAsString: true }
            },
            auditLogStatus: {
              description: 'Indicates whether audit logs are enabled on the connected registry.',
              default: 'Disabled',
              enum: [ 'Enabled', 'Disabled' ],
              type: 'string',
              'x-ms-enum': { name: 'AuditLogStatus', modelAsString: true }
            }
          }
        },
        statusDetails: {
          description: 'The list of current statuses of the connected registry.',
          type: 'array',
          items: {
            description: 'The status detail properties of the connected registry.',
            type: 'object',
            properties: {
              type: {
                description: 'The component of the connected registry corresponding to the status.',
                type: 'string',
                readOnly: true
              },
              code: {
                description: 'The code of the status.',
                type: 'string',
                readOnly: true
              },
              description: {
                description: 'The description of the status.',
                type: 'string',
                readOnly: true
              },
              timestamp: {
                format: 'date-time',
                description: 'The timestamp of the status.',
                type: 'string',
                readOnly: true
              },
              correlationId: {
                description: 'The correlation ID of the status.',
                type: 'string',
                readOnly: true
              }
            }
          },
          readOnly: true
        },
        notificationsList: {
          description: 'The list of notifications subscription information for the connected registry.',
          type: 'array',
          items: { type: 'string' }
        }
      }
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'An object that represents a connected registry for a container registry.'</span>,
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
        },
        <span class="hljs-attr">systemData</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Metadata pertaining to creation and last modification of the resource.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">createdBy</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity that created the resource.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">createdByType</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of identity that created the resource.'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'User'</span>, <span class="hljs-string">'Application'</span>, <span class="hljs-string">'ManagedIdentity'</span>, <span class="hljs-string">'Key'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'createdByType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
            },
            <span class="hljs-attr">createdAt</span>: {
              <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The timestamp of resource creation (UTC).'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">lastModifiedBy</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity that last modified the resource.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">lastModifiedByType</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of identity that last modified the resource.'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'User'</span>, <span class="hljs-string">'Application'</span>, <span class="hljs-string">'ManagedIdentity'</span>, <span class="hljs-string">'Key'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'lastModifiedByType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
            },
            <span class="hljs-attr">lastModifiedAt</span>: {
              <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The timestamp of resource modification (UTC).'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            }
          }
        }
      },
      <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
    }
  ],
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The properties of the connected registry.'</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'mode'</span>, <span class="hljs-string">'parent'</span> ],
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">provisioningState</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Provisioning state of the resource.'</span>,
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
        <span class="hljs-attr">mode</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The mode of the connected registry resource that indicates the permissions of the registry.'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'ReadWrite'</span>, <span class="hljs-string">'ReadOnly'</span>, <span class="hljs-string">'Registry'</span>, <span class="hljs-string">'Mirror'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ConnectedRegistryMode'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        },
        <span class="hljs-attr">version</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The current version of ACR runtime on the connected registry.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">connectionState</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The current connection state of the connected registry.'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Online'</span>, <span class="hljs-string">'Offline'</span>, <span class="hljs-string">'Syncing'</span>, <span class="hljs-string">'Unhealthy'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ConnectionState'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        },
        <span class="hljs-attr">lastActivityTime</span>: {
          <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The last activity time of the connected registry.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">activation</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The activation properties of the connected registry.'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">status</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The activation status of the connected registry.'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Active'</span>, <span class="hljs-string">'Inactive'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ActivationStatus'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
            }
          }
        },
        <span class="hljs-attr">parent</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The parent of the connected registry.'</span>,
          <span class="hljs-attr">required</span>: [ <span class="hljs-string">'syncProperties'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">id</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource ID of the parent to which the connected registry will be associated.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">syncProperties</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The sync properties of the connected registry with its parent.'</span>,
              <span class="hljs-attr">required</span>: [ <span class="hljs-string">'tokenId'</span>, <span class="hljs-string">'messageTtl'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">tokenId</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource ID of the ACR token used to authenticate the connected registry to its parent during sync.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">schedule</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The cron expression indicating the schedule that the connected registry will sync with its parent.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">syncWindow</span>: {
                  <span class="hljs-attr">format</span>: <span class="hljs-string">'duration'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The time window during which sync is enabled for each schedule occurrence. Specify the duration using the format P[n]Y[n]M[n]DT[n]H[n]M[n]S as per ISO8601.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">messageTtl</span>: {
                  <span class="hljs-attr">format</span>: <span class="hljs-string">'duration'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The period of time for which a message is available to sync before it is expired. Specify the duration using the format P[n]Y[n]M[n]DT[n]H[n]M[n]S as per ISO8601.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">lastSyncTime</span>: {
                  <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The last time a sync occurred between the connected registry and its parent.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
                },
                <span class="hljs-attr">gatewayEndpoint</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The gateway endpoint used by the connected registry to communicate with its parent.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
                }
              }
            }
          }
        },
        <span class="hljs-attr">clientTokenIds</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The list of the ACR token resource IDs used to authenticate clients to the connected registry.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
          <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
        },
        <span class="hljs-attr">loginServer</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The login server properties of the connected registry.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">host</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The host of the connected registry. Can be FQDN or IP.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
            },
            <span class="hljs-attr">tls</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The TLS properties of the connected registry login server.'</span>,
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">status</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'Indicates whether HTTPS is enabled for the login server.'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Enabled'</span>, <span class="hljs-string">'Disabled'</span> ],
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'TlsStatus'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                },
                <span class="hljs-attr">certificate</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The certificate used to configure HTTPS for the login server.'</span>,
                  <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">type</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of certificate location.'</span>,
                      <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'LocalDirectory'</span> ],
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
                      <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'CertificateType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                    },
                    <span class="hljs-attr">location</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'Indicates the location of the certificates.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
                    }
                  }
                }
              }
            }
          }
        },
        <span class="hljs-attr">logging</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The logging properties of the connected registry.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">logLevel</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The verbosity of logs persisted on the connected registry.'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-string">'Information'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Debug'</span>, <span class="hljs-string">'Information'</span>, <span class="hljs-string">'Warning'</span>, <span class="hljs-string">'Error'</span>, <span class="hljs-string">'None'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'LogLevel'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
            },
            <span class="hljs-attr">auditLogStatus</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Indicates whether audit logs are enabled on the connected registry.'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-string">'Disabled'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Enabled'</span>, <span class="hljs-string">'Disabled'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'AuditLogStatus'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
            }
          }
        },
        <span class="hljs-attr">statusDetails</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The list of current statuses of the connected registry.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
          <span class="hljs-attr">items</span>: {
            <span class="hljs-attr">description</span>: <span class="hljs-string">'The status detail properties of the connected registry.'</span>,
            <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">type</span>: {
                <span class="hljs-attr">description</span>: <span class="hljs-string">'The component of the connected registry corresponding to the status.'</span>,
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
              },
              <span class="hljs-attr">code</span>: {
                <span class="hljs-attr">description</span>: <span class="hljs-string">'The code of the status.'</span>,
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
              },
              <span class="hljs-attr">description</span>: {
                <span class="hljs-attr">description</span>: <span class="hljs-string">'The description of the status.'</span>,
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
              },
              <span class="hljs-attr">timestamp</span>: {
                <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                <span class="hljs-attr">description</span>: <span class="hljs-string">'The timestamp of the status.'</span>,
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
              },
              <span class="hljs-attr">correlationId</span>: {
                <span class="hljs-attr">description</span>: <span class="hljs-string">'The correlation ID of the status.'</span>,
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
              }
            }
          },
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">notificationsList</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The list of notifications subscription information for the connected registry.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
          <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-08-01-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/preview/2021-08-01-preview/containerregistry.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
