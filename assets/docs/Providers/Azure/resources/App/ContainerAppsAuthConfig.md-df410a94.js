// docs/Providers/Azure/resources/App/ContainerAppsAuthConfig.md
var frontmatter = {
	"id": "ContainerAppsAuthConfig",
	"title": "ContainerAppsAuthConfig"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or Update Container App AuthConfig",
			"id": "create-or-update-container-app-auth-config",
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
var contentHtml = `<h1 id="container-apps-auth-config">ContainerAppsAuthConfig</h1>
<p>Provides a <strong>ContainerAppsAuthConfig</strong> from the <strong>App</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-container-app-auth-config">Create or Update Container App AuthConfig</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ContainerAppsAuthConfig&quot;,
    group: &quot;App&quot;,
    name: &quot;myContainerAppsAuthConfig&quot;,
    properties: () => ({
      properties: {
        platform: { enabled: true },
        globalValidation: { unauthenticatedClientAction: &quot;AllowAnonymous&quot; },
        identityProviders: {
          facebook: {
            registration: {
              appId: &quot;123&quot;,
              appSecretSettingName: &quot;facebook-secret&quot;,
            },
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      containerApp: &quot;myContainerApp&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ContainerAppsAuthConfig"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"App"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myContainerAppsAuthConfig"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">platform</span>: { <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span> },
        <span class="hljs-attr">globalValidation</span>: { <span class="hljs-attr">unauthenticatedClientAction</span>: <span class="hljs-string">"AllowAnonymous"</span> },
        <span class="hljs-attr">identityProviders</span>: {
          <span class="hljs-attr">facebook</span>: {
            <span class="hljs-attr">registration</span>: {
              <span class="hljs-attr">appId</span>: <span class="hljs-string">"123"</span>,
              <span class="hljs-attr">appSecretSettingName</span>: <span class="hljs-string">"facebook-secret"</span>,
            },
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">containerApp</span>: <span class="hljs-string">"myContainerApp"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../App/ContainerApp.md">ContainerApp</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  description: 'Configuration settings for the Azure ContainerApp Service Authentication / Authorization feature.',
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
            },
            systemData: {
              readOnly: true,
              type: 'object',
              description: 'Azure Resource Manager metadata containing createdBy and modifiedBy information.',
              properties: {
                createdBy: {
                  type: 'string',
                  description: 'The identity that created the resource.'
                },
                createdByType: {
                  type: 'string',
                  description: 'The type of identity that created the resource.',
                  enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
                  'x-ms-enum': { name: 'createdByType', modelAsString: true }
                },
                createdAt: {
                  type: 'string',
                  format: 'date-time',
                  description: 'The timestamp of resource creation (UTC).'
                },
                lastModifiedBy: {
                  type: 'string',
                  description: 'The identity that last modified the resource.'
                },
                lastModifiedByType: {
                  type: 'string',
                  description: 'The type of identity that last modified the resource.',
                  enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
                  'x-ms-enum': { name: 'createdByType', modelAsString: true }
                },
                lastModifiedAt: {
                  type: 'string',
                  format: 'date-time',
                  description: 'The timestamp of resource last modification (UTC)'
                }
              }
            }
          },
          'x-ms-azure-resource': true
        }
      ]
    }
  ],
  properties: {
    properties: {
      description: 'AuthConfig resource specific properties',
      type: 'object',
      properties: {
        platform: {
          description: 'The configuration settings of the platform of ContainerApp Service Authentication/Authorization.',
          type: 'object',
          properties: {
            enabled: {
              description: '<code>true</code> if the Authentication / Authorization feature is enabled for the current app; otherwise, <code>false</code>.',
              type: 'boolean'
            },
            runtimeVersion: {
              description: 'The RuntimeVersion of the Authentication / Authorization feature in use for the current app.\\n' +
                'The setting in this value can control the behavior of certain features in the Authentication / Authorization module.',
              type: 'string'
            }
          }
        },
        globalValidation: {
          description: 'The configuration settings that determines the validation flow of users using  Service Authentication/Authorization.',
          type: 'object',
          properties: {
            unauthenticatedClientAction: {
              description: 'The action to take when an unauthenticated client attempts to access the app.',
              enum: [
                'RedirectToLoginPage',
                'AllowAnonymous',
                'Return401',
                'Return403'
              ],
              type: 'string',
              'x-ms-enum': {
                name: 'UnauthenticatedClientActionV2',
                modelAsString: false
              }
            },
            redirectToProvider: {
              description: 'The default authentication provider to use when multiple providers are configured.\\n' +
                'This setting is only needed if multiple providers are configured and the unauthenticated client\\n' +
                'action is set to &quot;RedirectToLoginPage&quot;.',
              type: 'string'
            },
            excludedPaths: {
              description: 'The paths for which unauthenticated flow would not be redirected to the login page.',
              type: 'array',
              items: { type: 'string' }
            }
          }
        },
        identityProviders: {
          description: 'The configuration settings of each of the identity providers used to configure ContainerApp Service Authentication/Authorization.',
          type: 'object',
          properties: {
            azureActiveDirectory: {
              description: 'The configuration settings of the Azure Active directory provider.',
              type: 'object',
              properties: {
                enabled: {
                  description: '<code>false</code> if the Azure Active Directory provider should not be enabled despite the set registration; otherwise, <code>true</code>.',
                  type: 'boolean'
                },
                registration: {
                  description: 'The configuration settings of the Azure Active Directory app registration.',
                  type: 'object',
                  properties: {
                    openIdIssuer: {
                      description: 'The OpenID Connect Issuer URI that represents the entity which issues access tokens for this application.\\n' +
                        'When using Azure Active Directory, this value is the URI of the directory tenant, e.g. https://login.microsoftonline.com/v2.0/{tenant-guid}/.\\n' +
                        'This URI is a case-sensitive identifier for the token issuer.\\n' +
                        'More information on OpenID Connect Discovery: http://openid.net/specs/openid-connect-discovery-1_0.html',
                      type: 'string'
                    },
                    clientId: {
                      description: 'The Client ID of this relying party application, known as the client_id.\\n' +
                        'This setting is required for enabling OpenID Connection authentication with Azure Active Directory or \\n' +
                        'other 3rd party OpenID Connect providers.\\n' +
                        'More information on OpenID Connect: http://openid.net/specs/openid-connect-core-1_0.html',
                      type: 'string'
                    },
                    clientSecretSettingName: {
                      description: 'The app setting name that contains the client secret of the relying party application.',
                      type: 'string'
                    },
                    clientSecretCertificateThumbprint: {
                      description: 'An alternative to the client secret, that is the thumbprint of a certificate used for signing purposes. This property acts as\\n' +
                        'a replacement for the Client Secret. It is also optional.',
                      type: 'string'
                    },
                    clientSecretCertificateSubjectAlternativeName: {
                      description: 'An alternative to the client secret thumbprint, that is the subject alternative name of a certificate used for signing purposes. This property acts as\\n' +
                        'a replacement for the Client Secret Certificate Thumbprint. It is also optional.',
                      type: 'string'
                    },
                    clientSecretCertificateIssuer: {
                      description: 'An alternative to the client secret thumbprint, that is the issuer of a certificate used for signing purposes. This property acts as\\n' +
                        'a replacement for the Client Secret Certificate Thumbprint. It is also optional.',
                      type: 'string'
                    }
                  }
                },
                login: {
                  description: 'The configuration settings of the Azure Active Directory login flow.',
                  type: 'object',
                  properties: {
                    loginParameters: {
                      description: 'Login parameters to send to the OpenID Connect authorization endpoint when\\n' +
                        'a user logs in. Each parameter must be in the form &quot;key=value&quot;.',
                      type: 'array',
                      items: { type: 'string' }
                    },
                    disableWWWAuthenticate: {
                      description: '<code>true</code> if the www-authenticate provider should be omitted from the request; otherwise, <code>false</code>.',
                      type: 'boolean'
                    }
                  }
                },
                validation: {
                  description: 'The configuration settings of the Azure Active Directory token validation flow.',
                  type: 'object',
                  properties: {
                    jwtClaimChecks: {
                      description: 'The configuration settings of the checks that should be made while validating the JWT Claims.',
                      type: 'object',
                      properties: {
                        allowedGroups: {
                          description: 'The list of the allowed groups.',
                          type: 'array',
                          items: { type: 'string' }
                        },
                        allowedClientApplications: {
                          description: 'The list of the allowed client applications.',
                          type: 'array',
                          items: { type: 'string' }
                        }
                      }
                    },
                    allowedAudiences: {
                      description: 'The list of audiences that can make successful authentication/authorization requests.',
                      type: 'array',
                      items: { type: 'string' }
                    },
                    defaultAuthorizationPolicy: {
                      description: 'The configuration settings of the default authorization policy.',
                      type: 'object',
                      properties: {
                        allowedPrincipals: {
                          description: 'The configuration settings of the Azure Active Directory allowed principals.',
                          type: 'object',
                          properties: {
                            groups: {
                              description: 'The list of the allowed groups.',
                              type: 'array',
                              items: { type: 'string' }
                            },
                            identities: {
                              description: 'The list of the allowed identities.',
                              type: 'array',
                              items: { type: 'string' }
                            }
                          }
                        },
                        allowedApplications: {
                          description: 'The configuration settings of the Azure Active Directory allowed applications.',
                          type: 'array',
                          items: { type: 'string' }
                        }
                      }
                    }
                  }
                },
                isAutoProvisioned: {
                  description: 'Gets a value indicating whether the Azure AD configuration was auto-provisioned using 1st party tooling.\\n' +
                    'This is an internal flag primarily intended to support the Azure Management Portal. Users should not\\n' +
                    'read or write to this property.',
                  type: 'boolean'
                }
              }
            },
            facebook: {
              description: 'The configuration settings of the Facebook provider.',
              type: 'object',
              properties: {
                enabled: {
                  description: '<code>false</code> if the Facebook provider should not be enabled despite the set registration; otherwise, <code>true</code>.',
                  type: 'boolean'
                },
                registration: {
                  description: 'The configuration settings of the app registration for the Facebook provider.',
                  type: 'object',
                  properties: {
                    appId: {
                      description: 'The App ID of the app used for login.',
                      type: 'string'
                    },
                    appSecretSettingName: {
                      description: 'The app setting name that contains the app secret.',
                      type: 'string'
                    }
                  }
                },
                graphApiVersion: {
                  description: 'The version of the Facebook api to be used while logging in.',
                  type: 'string'
                },
                login: {
                  description: 'The configuration settings of the login flow.',
                  type: 'object',
                  properties: {
                    scopes: {
                      description: 'A list of the scopes that should be requested while authenticating.',
                      type: 'array',
                      items: { type: 'string' }
                    }
                  }
                }
              }
            },
            gitHub: {
              description: 'The configuration settings of the GitHub provider.',
              type: 'object',
              properties: {
                enabled: {
                  description: '<code>false</code> if the GitHub provider should not be enabled despite the set registration; otherwise, <code>true</code>.',
                  type: 'boolean'
                },
                registration: {
                  description: 'The configuration settings of the app registration for the GitHub provider.',
                  type: 'object',
                  properties: {
                    clientId: {
                      description: 'The Client ID of the app used for login.',
                      type: 'string'
                    },
                    clientSecretSettingName: {
                      description: 'The app setting name that contains the client secret.',
                      type: 'string'
                    }
                  }
                },
                login: {
                  description: 'The configuration settings of the login flow.',
                  type: 'object',
                  properties: {
                    scopes: {
                      description: 'A list of the scopes that should be requested while authenticating.',
                      type: 'array',
                      items: { type: 'string' }
                    }
                  }
                }
              }
            },
            google: {
              description: 'The configuration settings of the Google provider.',
              type: 'object',
              properties: {
                enabled: {
                  description: '<code>false</code> if the Google provider should not be enabled despite the set registration; otherwise, <code>true</code>.',
                  type: 'boolean'
                },
                registration: {
                  description: 'The configuration settings of the app registration for the Google provider.',
                  type: 'object',
                  properties: {
                    clientId: {
                      description: 'The Client ID of the app used for login.',
                      type: 'string'
                    },
                    clientSecretSettingName: {
                      description: 'The app setting name that contains the client secret.',
                      type: 'string'
                    }
                  }
                },
                login: {
                  description: 'The configuration settings of the login flow.',
                  type: 'object',
                  properties: {
                    scopes: {
                      description: 'A list of the scopes that should be requested while authenticating.',
                      type: 'array',
                      items: { type: 'string' }
                    }
                  }
                },
                validation: {
                  description: 'The configuration settings of the Azure Active Directory token validation flow.',
                  type: 'object',
                  properties: {
                    allowedAudiences: {
                      description: 'The configuration settings of the allowed list of audiences from which to validate the JWT token.',
                      type: 'array',
                      items: { type: 'string' }
                    }
                  }
                }
              }
            },
            twitter: {
              description: 'The configuration settings of the Twitter provider.',
              type: 'object',
              properties: {
                enabled: {
                  description: '<code>false</code> if the Twitter provider should not be enabled despite the set registration; otherwise, <code>true</code>.',
                  type: 'boolean'
                },
                registration: {
                  description: 'The configuration settings of the app registration for the Twitter provider.',
                  type: 'object',
                  properties: {
                    consumerKey: {
                      description: 'The OAuth 1.0a consumer key of the Twitter application used for sign-in.\\n' +
                        'This setting is required for enabling Twitter Sign-In.\\n' +
                        'Twitter Sign-In documentation: https://dev.twitter.com/web/sign-in',
                      type: 'string'
                    },
                    consumerSecretSettingName: {
                      description: 'The app setting name that contains the OAuth 1.0a consumer secret of the Twitter\\n' +
                        'application used for sign-in.',
                      type: 'string'
                    }
                  }
                }
              }
            },
            apple: {
              description: 'The configuration settings of the Apple provider.',
              type: 'object',
              properties: {
                enabled: {
                  description: '<code>false</code> if the Apple provider should not be enabled despite the set registration; otherwise, <code>true</code>.',
                  type: 'boolean'
                },
                registration: {
                  description: 'The configuration settings of the Apple registration.',
                  type: 'object',
                  properties: {
                    clientId: {
                      description: 'The Client ID of the app used for login.',
                      type: 'string'
                    },
                    clientSecretSettingName: {
                      description: 'The app setting name that contains the client secret.',
                      type: 'string'
                    }
                  }
                },
                login: {
                  description: 'The configuration settings of the login flow.',
                  type: 'object',
                  properties: {
                    scopes: {
                      description: 'A list of the scopes that should be requested while authenticating.',
                      type: 'array',
                      items: { type: 'string' }
                    }
                  }
                }
              }
            },
            azureStaticWebApps: {
              description: 'The configuration settings of the Azure Static Web Apps provider.',
              type: 'object',
              properties: {
                enabled: {
                  description: '<code>false</code> if the Azure Static Web Apps provider should not be enabled despite the set registration; otherwise, <code>true</code>.',
                  type: 'boolean'
                },
                registration: {
                  description: 'The configuration settings of the Azure Static Web Apps registration.',
                  type: 'object',
                  properties: {
                    clientId: {
                      description: 'The Client ID of the app used for login.',
                      type: 'string'
                    }
                  }
                }
              }
            },
            customOpenIdConnectProviders: {
              description: 'The map of the name of the alias of each custom Open ID Connect provider to the\\n' +
                'configuration settings of the custom Open ID Connect provider.',
              type: 'object',
              additionalProperties: {
                description: 'The configuration settings of the custom Open ID Connect provider.',
                type: 'object',
                properties: {
                  enabled: {
                    description: '<code>false</code> if the custom Open ID provider provider should not be enabled; otherwise, <code>true</code>.',
                    type: 'boolean'
                  },
                  registration: {
                    description: 'The configuration settings of the app registration for the custom Open ID Connect provider.',
                    type: 'object',
                    properties: {
                      clientId: {
                        description: 'The client id of the custom Open ID Connect provider.',
                        type: 'string'
                      },
                      clientCredential: {
                        description: 'The authentication credentials of the custom Open ID Connect provider.',
                        type: 'object',
                        properties: {
                          method: {
                            description: 'The method that should be used to authenticate the user.',
                            enum: [ 'ClientSecretPost' ],
                            type: 'string',
                            'x-ms-enum': {
                              name: 'ClientCredentialMethod',
                              modelAsString: false
                            }
                          },
                          clientSecretSettingName: {
                            description: 'The app setting that contains the client secret for the custom Open ID Connect provider.',
                            type: 'string'
                          }
                        }
                      },
                      openIdConnectConfiguration: {
                        description: 'The configuration settings of the endpoints used for the custom Open ID Connect provider.',
                        type: 'object',
                        properties: {
                          authorizationEndpoint: {
                            description: 'The endpoint to be used to make an authorization request.',
                            type: 'string'
                          },
                          tokenEndpoint: {
                            description: 'The endpoint to be used to request a token.',
                            type: 'string'
                          },
                          issuer: {
                            description: 'The endpoint that issues the token.',
                            type: 'string'
                          },
                          certificationUri: {
                            description: 'The endpoint that provides the keys necessary to validate the token.',
                            type: 'string'
                          },
                          wellKnownOpenIdConfiguration: {
                            description: 'The endpoint that contains all the configuration endpoints for the provider.',
                            type: 'string'
                          }
                        }
                      }
                    }
                  },
                  login: {
                    description: 'The configuration settings of the login flow of the custom Open ID Connect provider.',
                    type: 'object',
                    properties: {
                      nameClaimType: {
                        description: 'The name of the claim that contains the users name.',
                        type: 'string'
                      },
                      scopes: {
                        description: 'A list of the scopes that should be requested while authenticating.',
                        type: 'array',
                        items: { type: 'string' }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        login: {
          description: 'The configuration settings of the login flow of users using ContainerApp Service Authentication/Authorization.',
          type: 'object',
          properties: {
            routes: {
              description: 'The routes that specify the endpoints used for login and logout requests.',
              type: 'object',
              properties: {
                logoutEndpoint: {
                  description: 'The endpoint at which a logout request should be made.',
                  type: 'string'
                }
              }
            },
            preserveUrlFragmentsForLogins: {
              description: '<code>true</code> if the fragments from the request are preserved after the login request is made; otherwise, <code>false</code>.',
              type: 'boolean'
            },
            allowedExternalRedirectUrls: {
              description: 'External URLs that can be redirected to as part of logging in or logging out of the app. Note that the query string part of the URL is ignored.\\n' +
                'This is an advanced setting typically only needed by Windows Store application backends.\\n' +
                'Note that URLs within the current domain are always implicitly allowed.',
              type: 'array',
              items: { type: 'string' }
            },
            cookieExpiration: {
              description: &quot;The configuration settings of the session cookie's expiration.&quot;,
              type: 'object',
              properties: {
                convention: {
                  description: &quot;The convention used when determining the session cookie's expiration.&quot;,
                  enum: [ 'FixedTime', 'IdentityProviderDerived' ],
                  type: 'string',
                  'x-ms-enum': {
                    name: 'CookieExpirationConvention',
                    modelAsString: false
                  }
                },
                timeToExpiration: {
                  description: 'The time after the request is made when the session cookie should expire.',
                  type: 'string'
                }
              }
            },
            nonce: {
              description: 'The configuration settings of the nonce used in the login flow.',
              type: 'object',
              properties: {
                validateNonce: {
                  description: '<code>false</code> if the nonce should not be validated while completing the login flow; otherwise, <code>true</code>.',
                  type: 'boolean'
                },
                nonceExpirationInterval: {
                  description: 'The time after the request is made when the nonce should expire.',
                  type: 'string'
                }
              }
            }
          }
        },
        httpSettings: {
          description: 'The configuration settings of the HTTP requests for authentication and authorization requests made against ContainerApp Service Authentication/Authorization.',
          type: 'object',
          properties: {
            requireHttps: {
              description: '<code>false</code> if the authentication/authorization responses not having the HTTPS scheme are permissible; otherwise, <code>true</code>.',
              type: 'boolean'
            },
            routes: {
              description: 'The configuration settings of the paths HTTP requests.',
              type: 'object',
              properties: {
                apiPrefix: {
                  description: 'The prefix that should precede all the authentication/authorization paths.',
                  type: 'string'
                }
              }
            },
            forwardProxy: {
              description: 'The configuration settings of a forward proxy used to make the requests.',
              type: 'object',
              properties: {
                convention: {
                  description: 'The convention used to determine the url of the request made.',
                  enum: [ 'NoProxy', 'Standard', 'Custom' ],
                  type: 'string',
                  'x-ms-enum': {
                    name: 'ForwardProxyConvention',
                    modelAsString: false
                  }
                },
                customHostHeaderName: {
                  description: 'The name of the header containing the host of the request.',
                  type: 'string'
                },
                customProtoHeaderName: {
                  description: 'The name of the header containing the scheme of the request.',
                  type: 'string'
                }
              }
            }
          }
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Configuration settings for the Azure ContainerApp Service Authentication / Authorization feature.'</span>,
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
            },
            <span class="hljs-attr">systemData</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Azure Resource Manager metadata containing createdBy and modifiedBy information.'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">createdBy</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity that created the resource.'</span>
                },
                <span class="hljs-attr">createdByType</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of identity that created the resource.'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'User'</span>, <span class="hljs-string">'Application'</span>, <span class="hljs-string">'ManagedIdentity'</span>, <span class="hljs-string">'Key'</span> ],
                  <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'createdByType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                },
                <span class="hljs-attr">createdAt</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The timestamp of resource creation (UTC).'</span>
                },
                <span class="hljs-attr">lastModifiedBy</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity that last modified the resource.'</span>
                },
                <span class="hljs-attr">lastModifiedByType</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of identity that last modified the resource.'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'User'</span>, <span class="hljs-string">'Application'</span>, <span class="hljs-string">'ManagedIdentity'</span>, <span class="hljs-string">'Key'</span> ],
                  <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'createdByType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                },
                <span class="hljs-attr">lastModifiedAt</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The timestamp of resource last modification (UTC)'</span>
                }
              }
            }
          },
          <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
        }
      ]
    }
  ],
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'AuthConfig resource specific properties'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">platform</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the platform of ContainerApp Service Authentication/Authorization.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">enabled</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;true&lt;/code&gt; if the Authentication / Authorization feature is enabled for the current app; otherwise, &lt;code&gt;false&lt;/code&gt;.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
            },
            <span class="hljs-attr">runtimeVersion</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The RuntimeVersion of the Authentication / Authorization feature in use for the current app.\\n'</span> +
                <span class="hljs-string">'The setting in this value can control the behavior of certain features in the Authentication / Authorization module.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            }
          }
        },
        <span class="hljs-attr">globalValidation</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings that determines the validation flow of users using  Service Authentication/Authorization.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">unauthenticatedClientAction</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The action to take when an unauthenticated client attempts to access the app.'</span>,
              <span class="hljs-attr">enum</span>: [
                <span class="hljs-string">'RedirectToLoginPage'</span>,
                <span class="hljs-string">'AllowAnonymous'</span>,
                <span class="hljs-string">'Return401'</span>,
                <span class="hljs-string">'Return403'</span>
              ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-string">'x-ms-enum'</span>: {
                <span class="hljs-attr">name</span>: <span class="hljs-string">'UnauthenticatedClientActionV2'</span>,
                <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span>
              }
            },
            <span class="hljs-attr">redirectToProvider</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The default authentication provider to use when multiple providers are configured.\\n'</span> +
                <span class="hljs-string">'This setting is only needed if multiple providers are configured and the unauthenticated client\\n'</span> +
                <span class="hljs-string">'action is set to "RedirectToLoginPage".'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">excludedPaths</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The paths for which unauthenticated flow would not be redirected to the login page.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
              <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
            }
          }
        },
        <span class="hljs-attr">identityProviders</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of each of the identity providers used to configure ContainerApp Service Authentication/Authorization.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">azureActiveDirectory</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the Azure Active directory provider.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">enabled</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;false&lt;/code&gt; if the Azure Active Directory provider should not be enabled despite the set registration; otherwise, &lt;code&gt;true&lt;/code&gt;.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
                },
                <span class="hljs-attr">registration</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the Azure Active Directory app registration.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">openIdIssuer</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The OpenID Connect Issuer URI that represents the entity which issues access tokens for this application.\\n'</span> +
                        <span class="hljs-string">'When using Azure Active Directory, this value is the URI of the directory tenant, e.g. https://login.microsoftonline.com/v2.0/{tenant-guid}/.\\n'</span> +
                        <span class="hljs-string">'This URI is a case-sensitive identifier for the token issuer.\\n'</span> +
                        <span class="hljs-string">'More information on OpenID Connect Discovery: http://openid.net/specs/openid-connect-discovery-1_0.html'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">clientId</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The Client ID of this relying party application, known as the client_id.\\n'</span> +
                        <span class="hljs-string">'This setting is required for enabling OpenID Connection authentication with Azure Active Directory or \\n'</span> +
                        <span class="hljs-string">'other 3rd party OpenID Connect providers.\\n'</span> +
                        <span class="hljs-string">'More information on OpenID Connect: http://openid.net/specs/openid-connect-core-1_0.html'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">clientSecretSettingName</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The app setting name that contains the client secret of the relying party application.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">clientSecretCertificateThumbprint</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'An alternative to the client secret, that is the thumbprint of a certificate used for signing purposes. This property acts as\\n'</span> +
                        <span class="hljs-string">'a replacement for the Client Secret. It is also optional.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">clientSecretCertificateSubjectAlternativeName</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'An alternative to the client secret thumbprint, that is the subject alternative name of a certificate used for signing purposes. This property acts as\\n'</span> +
                        <span class="hljs-string">'a replacement for the Client Secret Certificate Thumbprint. It is also optional.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">clientSecretCertificateIssuer</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'An alternative to the client secret thumbprint, that is the issuer of a certificate used for signing purposes. This property acts as\\n'</span> +
                        <span class="hljs-string">'a replacement for the Client Secret Certificate Thumbprint. It is also optional.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    }
                  }
                },
                <span class="hljs-attr">login</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the Azure Active Directory login flow.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">loginParameters</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'Login parameters to send to the OpenID Connect authorization endpoint when\\n'</span> +
                        <span class="hljs-string">'a user logs in. Each parameter must be in the form "key=value".'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                      <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
                    },
                    <span class="hljs-attr">disableWWWAuthenticate</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;true&lt;/code&gt; if the www-authenticate provider should be omitted from the request; otherwise, &lt;code&gt;false&lt;/code&gt;.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
                    }
                  }
                },
                <span class="hljs-attr">validation</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the Azure Active Directory token validation flow.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">jwtClaimChecks</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the checks that should be made while validating the JWT Claims.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">allowedGroups</span>: {
                          <span class="hljs-attr">description</span>: <span class="hljs-string">'The list of the allowed groups.'</span>,
                          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                          <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
                        },
                        <span class="hljs-attr">allowedClientApplications</span>: {
                          <span class="hljs-attr">description</span>: <span class="hljs-string">'The list of the allowed client applications.'</span>,
                          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                          <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
                        }
                      }
                    },
                    <span class="hljs-attr">allowedAudiences</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The list of audiences that can make successful authentication/authorization requests.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                      <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
                    },
                    <span class="hljs-attr">defaultAuthorizationPolicy</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the default authorization policy.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">allowedPrincipals</span>: {
                          <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the Azure Active Directory allowed principals.'</span>,
                          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                          <span class="hljs-attr">properties</span>: {
                            <span class="hljs-attr">groups</span>: {
                              <span class="hljs-attr">description</span>: <span class="hljs-string">'The list of the allowed groups.'</span>,
                              <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                              <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
                            },
                            <span class="hljs-attr">identities</span>: {
                              <span class="hljs-attr">description</span>: <span class="hljs-string">'The list of the allowed identities.'</span>,
                              <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                              <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
                            }
                          }
                        },
                        <span class="hljs-attr">allowedApplications</span>: {
                          <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the Azure Active Directory allowed applications.'</span>,
                          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                          <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
                        }
                      }
                    }
                  }
                },
                <span class="hljs-attr">isAutoProvisioned</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'Gets a value indicating whether the Azure AD configuration was auto-provisioned using 1st party tooling.\\n'</span> +
                    <span class="hljs-string">'This is an internal flag primarily intended to support the Azure Management Portal. Users should not\\n'</span> +
                    <span class="hljs-string">'read or write to this property.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
                }
              }
            },
            <span class="hljs-attr">facebook</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the Facebook provider.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">enabled</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;false&lt;/code&gt; if the Facebook provider should not be enabled despite the set registration; otherwise, &lt;code&gt;true&lt;/code&gt;.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
                },
                <span class="hljs-attr">registration</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the app registration for the Facebook provider.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">appId</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The App ID of the app used for login.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">appSecretSettingName</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The app setting name that contains the app secret.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    }
                  }
                },
                <span class="hljs-attr">graphApiVersion</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The version of the Facebook api to be used while logging in.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">login</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the login flow.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">scopes</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'A list of the scopes that should be requested while authenticating.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                      <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
                    }
                  }
                }
              }
            },
            <span class="hljs-attr">gitHub</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the GitHub provider.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">enabled</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;false&lt;/code&gt; if the GitHub provider should not be enabled despite the set registration; otherwise, &lt;code&gt;true&lt;/code&gt;.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
                },
                <span class="hljs-attr">registration</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the app registration for the GitHub provider.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">clientId</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The Client ID of the app used for login.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">clientSecretSettingName</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The app setting name that contains the client secret.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    }
                  }
                },
                <span class="hljs-attr">login</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the login flow.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">scopes</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'A list of the scopes that should be requested while authenticating.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                      <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
                    }
                  }
                }
              }
            },
            <span class="hljs-attr">google</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the Google provider.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">enabled</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;false&lt;/code&gt; if the Google provider should not be enabled despite the set registration; otherwise, &lt;code&gt;true&lt;/code&gt;.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
                },
                <span class="hljs-attr">registration</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the app registration for the Google provider.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">clientId</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The Client ID of the app used for login.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">clientSecretSettingName</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The app setting name that contains the client secret.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    }
                  }
                },
                <span class="hljs-attr">login</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the login flow.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">scopes</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'A list of the scopes that should be requested while authenticating.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                      <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
                    }
                  }
                },
                <span class="hljs-attr">validation</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the Azure Active Directory token validation flow.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">allowedAudiences</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the allowed list of audiences from which to validate the JWT token.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                      <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
                    }
                  }
                }
              }
            },
            <span class="hljs-attr">twitter</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the Twitter provider.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">enabled</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;false&lt;/code&gt; if the Twitter provider should not be enabled despite the set registration; otherwise, &lt;code&gt;true&lt;/code&gt;.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
                },
                <span class="hljs-attr">registration</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the app registration for the Twitter provider.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">consumerKey</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The OAuth 1.0a consumer key of the Twitter application used for sign-in.\\n'</span> +
                        <span class="hljs-string">'This setting is required for enabling Twitter Sign-In.\\n'</span> +
                        <span class="hljs-string">'Twitter Sign-In documentation: https://dev.twitter.com/web/sign-in'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">consumerSecretSettingName</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The app setting name that contains the OAuth 1.0a consumer secret of the Twitter\\n'</span> +
                        <span class="hljs-string">'application used for sign-in.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    }
                  }
                }
              }
            },
            <span class="hljs-attr">apple</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the Apple provider.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">enabled</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;false&lt;/code&gt; if the Apple provider should not be enabled despite the set registration; otherwise, &lt;code&gt;true&lt;/code&gt;.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
                },
                <span class="hljs-attr">registration</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the Apple registration.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">clientId</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The Client ID of the app used for login.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    },
                    <span class="hljs-attr">clientSecretSettingName</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The app setting name that contains the client secret.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    }
                  }
                },
                <span class="hljs-attr">login</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the login flow.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">scopes</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'A list of the scopes that should be requested while authenticating.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                      <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
                    }
                  }
                }
              }
            },
            <span class="hljs-attr">azureStaticWebApps</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the Azure Static Web Apps provider.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">enabled</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;false&lt;/code&gt; if the Azure Static Web Apps provider should not be enabled despite the set registration; otherwise, &lt;code&gt;true&lt;/code&gt;.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
                },
                <span class="hljs-attr">registration</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the Azure Static Web Apps registration.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">clientId</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'The Client ID of the app used for login.'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                    }
                  }
                }
              }
            },
            <span class="hljs-attr">customOpenIdConnectProviders</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The map of the name of the alias of each custom Open ID Connect provider to the\\n'</span> +
                <span class="hljs-string">'configuration settings of the custom Open ID Connect provider.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">additionalProperties</span>: {
                <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the custom Open ID Connect provider.'</span>,
                <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">enabled</span>: {
                    <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;false&lt;/code&gt; if the custom Open ID provider provider should not be enabled; otherwise, &lt;code&gt;true&lt;/code&gt;.'</span>,
                    <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
                  },
                  <span class="hljs-attr">registration</span>: {
                    <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the app registration for the custom Open ID Connect provider.'</span>,
                    <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                    <span class="hljs-attr">properties</span>: {
                      <span class="hljs-attr">clientId</span>: {
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'The client id of the custom Open ID Connect provider.'</span>,
                        <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                      },
                      <span class="hljs-attr">clientCredential</span>: {
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'The authentication credentials of the custom Open ID Connect provider.'</span>,
                        <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                        <span class="hljs-attr">properties</span>: {
                          <span class="hljs-attr">method</span>: {
                            <span class="hljs-attr">description</span>: <span class="hljs-string">'The method that should be used to authenticate the user.'</span>,
                            <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'ClientSecretPost'</span> ],
                            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                            <span class="hljs-string">'x-ms-enum'</span>: {
                              <span class="hljs-attr">name</span>: <span class="hljs-string">'ClientCredentialMethod'</span>,
                              <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span>
                            }
                          },
                          <span class="hljs-attr">clientSecretSettingName</span>: {
                            <span class="hljs-attr">description</span>: <span class="hljs-string">'The app setting that contains the client secret for the custom Open ID Connect provider.'</span>,
                            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                          }
                        }
                      },
                      <span class="hljs-attr">openIdConnectConfiguration</span>: {
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the endpoints used for the custom Open ID Connect provider.'</span>,
                        <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                        <span class="hljs-attr">properties</span>: {
                          <span class="hljs-attr">authorizationEndpoint</span>: {
                            <span class="hljs-attr">description</span>: <span class="hljs-string">'The endpoint to be used to make an authorization request.'</span>,
                            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                          },
                          <span class="hljs-attr">tokenEndpoint</span>: {
                            <span class="hljs-attr">description</span>: <span class="hljs-string">'The endpoint to be used to request a token.'</span>,
                            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                          },
                          <span class="hljs-attr">issuer</span>: {
                            <span class="hljs-attr">description</span>: <span class="hljs-string">'The endpoint that issues the token.'</span>,
                            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                          },
                          <span class="hljs-attr">certificationUri</span>: {
                            <span class="hljs-attr">description</span>: <span class="hljs-string">'The endpoint that provides the keys necessary to validate the token.'</span>,
                            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                          },
                          <span class="hljs-attr">wellKnownOpenIdConfiguration</span>: {
                            <span class="hljs-attr">description</span>: <span class="hljs-string">'The endpoint that contains all the configuration endpoints for the provider.'</span>,
                            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                          }
                        }
                      }
                    }
                  },
                  <span class="hljs-attr">login</span>: {
                    <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the login flow of the custom Open ID Connect provider.'</span>,
                    <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                    <span class="hljs-attr">properties</span>: {
                      <span class="hljs-attr">nameClaimType</span>: {
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the claim that contains the users name.'</span>,
                        <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                      },
                      <span class="hljs-attr">scopes</span>: {
                        <span class="hljs-attr">description</span>: <span class="hljs-string">'A list of the scopes that should be requested while authenticating.'</span>,
                        <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                        <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        <span class="hljs-attr">login</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the login flow of users using ContainerApp Service Authentication/Authorization.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">routes</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The routes that specify the endpoints used for login and logout requests.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">logoutEndpoint</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The endpoint at which a logout request should be made.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                }
              }
            },
            <span class="hljs-attr">preserveUrlFragmentsForLogins</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;true&lt;/code&gt; if the fragments from the request are preserved after the login request is made; otherwise, &lt;code&gt;false&lt;/code&gt;.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
            },
            <span class="hljs-attr">allowedExternalRedirectUrls</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'External URLs that can be redirected to as part of logging in or logging out of the app. Note that the query string part of the URL is ignored.\\n'</span> +
                <span class="hljs-string">'This is an advanced setting typically only needed by Windows Store application backends.\\n'</span> +
                <span class="hljs-string">'Note that URLs within the current domain are always implicitly allowed.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
              <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
            },
            <span class="hljs-attr">cookieExpiration</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">"The configuration settings of the session cookie's expiration."</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">convention</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">"The convention used when determining the session cookie's expiration."</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'FixedTime'</span>, <span class="hljs-string">'IdentityProviderDerived'</span> ],
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-string">'x-ms-enum'</span>: {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">'CookieExpirationConvention'</span>,
                    <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span>
                  }
                },
                <span class="hljs-attr">timeToExpiration</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The time after the request is made when the session cookie should expire.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                }
              }
            },
            <span class="hljs-attr">nonce</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the nonce used in the login flow.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">validateNonce</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;false&lt;/code&gt; if the nonce should not be validated while completing the login flow; otherwise, &lt;code&gt;true&lt;/code&gt;.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
                },
                <span class="hljs-attr">nonceExpirationInterval</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The time after the request is made when the nonce should expire.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                }
              }
            }
          }
        },
        <span class="hljs-attr">httpSettings</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the HTTP requests for authentication and authorization requests made against ContainerApp Service Authentication/Authorization.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">requireHttps</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;false&lt;/code&gt; if the authentication/authorization responses not having the HTTPS scheme are permissible; otherwise, &lt;code&gt;true&lt;/code&gt;.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
            },
            <span class="hljs-attr">routes</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of the paths HTTP requests.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">apiPrefix</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The prefix that should precede all the authentication/authorization paths.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                }
              }
            },
            <span class="hljs-attr">forwardProxy</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The configuration settings of a forward proxy used to make the requests.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">convention</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The convention used to determine the url of the request made.'</span>,
                  <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'NoProxy'</span>, <span class="hljs-string">'Standard'</span>, <span class="hljs-string">'Custom'</span> ],
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-string">'x-ms-enum'</span>: {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">'ForwardProxyConvention'</span>,
                    <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span>
                  }
                },
                <span class="hljs-attr">customHostHeaderName</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the header containing the host of the request.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">customProtoHeaderName</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the header containing the scheme of the request.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                }
              }
            }
          }
        }
      },
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/app/resource-manager/Microsoft.App/stable/2022-03-01/AuthConfigs.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
