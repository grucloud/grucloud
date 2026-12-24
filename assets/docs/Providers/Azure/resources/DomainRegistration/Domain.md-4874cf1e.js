// docs/Providers/Azure/resources/DomainRegistration/Domain.md
var frontmatter = {
	"id": "Domain",
	"title": "Domain"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create App Service Domain",
			"id": "create-app-service-domain",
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
var contentHtml = `<h1 id="domain">Domain</h1>
<p>Provides a <strong>Domain</strong> from the <strong>DomainRegistration</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-app-service-domain">Create App Service Domain</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Domain&quot;,
    group: &quot;DomainRegistration&quot;,
    name: &quot;myDomain&quot;,
    properties: () => ({
      location: &quot;global&quot;,
      tags: {},
      properties: {
        authCode: &quot;exampleAuthCode&quot;,
        privacy: false,
        autoRenew: true,
        dnsType: &quot;DefaultDomainRegistrarDns&quot;,
        consent: {
          agreementKeys: [&quot;agreementKey1&quot;],
          agreedBy: &quot;192.0.2.1&quot;,
          agreedAt: &quot;2021-09-10T19:30:53Z&quot;,
        },
        contactTech: {
          email: &quot;tech@email.com&quot;,
          fax: &quot;1-245-534-2242&quot;,
          nameFirst: &quot;John&quot;,
          nameLast: &quot;Doe&quot;,
          nameMiddle: &quot;&quot;,
          jobTitle: &quot;Tech&quot;,
          organization: &quot;Microsoft Inc.&quot;,
          phone: &quot;1-245-534-2242&quot;,
          addressMailing: {
            address1: &quot;3400 State St&quot;,
            city: &quot;Chicago&quot;,
            state: &quot;IL&quot;,
            country: &quot;United States&quot;,
            postalCode: &quot;67098&quot;,
          },
        },
        contactBilling: {
          email: &quot;billing@email.com&quot;,
          fax: &quot;1-245-534-2242&quot;,
          nameFirst: &quot;John&quot;,
          nameLast: &quot;Doe&quot;,
          nameMiddle: &quot;&quot;,
          jobTitle: &quot;Billing&quot;,
          organization: &quot;Microsoft Inc.&quot;,
          phone: &quot;1-245-534-2242&quot;,
          addressMailing: {
            address1: &quot;3400 State St&quot;,
            city: &quot;Chicago&quot;,
            state: &quot;IL&quot;,
            country: &quot;United States&quot;,
            postalCode: &quot;67098&quot;,
          },
        },
        contactAdmin: {
          email: &quot;admin@email.com&quot;,
          fax: &quot;1-245-534-2242&quot;,
          nameFirst: &quot;John&quot;,
          nameLast: &quot;Doe&quot;,
          nameMiddle: &quot;&quot;,
          jobTitle: &quot;Admin&quot;,
          organization: &quot;Microsoft Inc.&quot;,
          phone: &quot;1-245-534-2242&quot;,
          addressMailing: {
            address1: &quot;3400 State St&quot;,
            city: &quot;Chicago&quot;,
            state: &quot;IL&quot;,
            country: &quot;United States&quot;,
            postalCode: &quot;67098&quot;,
          },
        },
        contactRegistrant: {
          email: &quot;registrant@email.com&quot;,
          fax: &quot;1-245-534-2242&quot;,
          nameFirst: &quot;John&quot;,
          nameLast: &quot;Doe&quot;,
          nameMiddle: &quot;&quot;,
          jobTitle: &quot;Registrant&quot;,
          organization: &quot;Microsoft Inc.&quot;,
          phone: &quot;1-245-534-2242&quot;,
          addressMailing: {
            address1: &quot;3400 State St&quot;,
            city: &quot;Chicago&quot;,
            state: &quot;IL&quot;,
            country: &quot;United States&quot;,
            postalCode: &quot;67098&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Domain"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DomainRegistration"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDomain"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"global"</span>,
      <span class="hljs-attr">tags</span>: {},
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">authCode</span>: <span class="hljs-string">"exampleAuthCode"</span>,
        <span class="hljs-attr">privacy</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">autoRenew</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">dnsType</span>: <span class="hljs-string">"DefaultDomainRegistrarDns"</span>,
        <span class="hljs-attr">consent</span>: {
          <span class="hljs-attr">agreementKeys</span>: [<span class="hljs-string">"agreementKey1"</span>],
          <span class="hljs-attr">agreedBy</span>: <span class="hljs-string">"192.0.2.1"</span>,
          <span class="hljs-attr">agreedAt</span>: <span class="hljs-string">"2021-09-10T19:30:53Z"</span>,
        },
        <span class="hljs-attr">contactTech</span>: {
          <span class="hljs-attr">email</span>: <span class="hljs-string">"tech@email.com"</span>,
          <span class="hljs-attr">fax</span>: <span class="hljs-string">"1-245-534-2242"</span>,
          <span class="hljs-attr">nameFirst</span>: <span class="hljs-string">"John"</span>,
          <span class="hljs-attr">nameLast</span>: <span class="hljs-string">"Doe"</span>,
          <span class="hljs-attr">nameMiddle</span>: <span class="hljs-string">""</span>,
          <span class="hljs-attr">jobTitle</span>: <span class="hljs-string">"Tech"</span>,
          <span class="hljs-attr">organization</span>: <span class="hljs-string">"Microsoft Inc."</span>,
          <span class="hljs-attr">phone</span>: <span class="hljs-string">"1-245-534-2242"</span>,
          <span class="hljs-attr">addressMailing</span>: {
            <span class="hljs-attr">address1</span>: <span class="hljs-string">"3400 State St"</span>,
            <span class="hljs-attr">city</span>: <span class="hljs-string">"Chicago"</span>,
            <span class="hljs-attr">state</span>: <span class="hljs-string">"IL"</span>,
            <span class="hljs-attr">country</span>: <span class="hljs-string">"United States"</span>,
            <span class="hljs-attr">postalCode</span>: <span class="hljs-string">"67098"</span>,
          },
        },
        <span class="hljs-attr">contactBilling</span>: {
          <span class="hljs-attr">email</span>: <span class="hljs-string">"billing@email.com"</span>,
          <span class="hljs-attr">fax</span>: <span class="hljs-string">"1-245-534-2242"</span>,
          <span class="hljs-attr">nameFirst</span>: <span class="hljs-string">"John"</span>,
          <span class="hljs-attr">nameLast</span>: <span class="hljs-string">"Doe"</span>,
          <span class="hljs-attr">nameMiddle</span>: <span class="hljs-string">""</span>,
          <span class="hljs-attr">jobTitle</span>: <span class="hljs-string">"Billing"</span>,
          <span class="hljs-attr">organization</span>: <span class="hljs-string">"Microsoft Inc."</span>,
          <span class="hljs-attr">phone</span>: <span class="hljs-string">"1-245-534-2242"</span>,
          <span class="hljs-attr">addressMailing</span>: {
            <span class="hljs-attr">address1</span>: <span class="hljs-string">"3400 State St"</span>,
            <span class="hljs-attr">city</span>: <span class="hljs-string">"Chicago"</span>,
            <span class="hljs-attr">state</span>: <span class="hljs-string">"IL"</span>,
            <span class="hljs-attr">country</span>: <span class="hljs-string">"United States"</span>,
            <span class="hljs-attr">postalCode</span>: <span class="hljs-string">"67098"</span>,
          },
        },
        <span class="hljs-attr">contactAdmin</span>: {
          <span class="hljs-attr">email</span>: <span class="hljs-string">"admin@email.com"</span>,
          <span class="hljs-attr">fax</span>: <span class="hljs-string">"1-245-534-2242"</span>,
          <span class="hljs-attr">nameFirst</span>: <span class="hljs-string">"John"</span>,
          <span class="hljs-attr">nameLast</span>: <span class="hljs-string">"Doe"</span>,
          <span class="hljs-attr">nameMiddle</span>: <span class="hljs-string">""</span>,
          <span class="hljs-attr">jobTitle</span>: <span class="hljs-string">"Admin"</span>,
          <span class="hljs-attr">organization</span>: <span class="hljs-string">"Microsoft Inc."</span>,
          <span class="hljs-attr">phone</span>: <span class="hljs-string">"1-245-534-2242"</span>,
          <span class="hljs-attr">addressMailing</span>: {
            <span class="hljs-attr">address1</span>: <span class="hljs-string">"3400 State St"</span>,
            <span class="hljs-attr">city</span>: <span class="hljs-string">"Chicago"</span>,
            <span class="hljs-attr">state</span>: <span class="hljs-string">"IL"</span>,
            <span class="hljs-attr">country</span>: <span class="hljs-string">"United States"</span>,
            <span class="hljs-attr">postalCode</span>: <span class="hljs-string">"67098"</span>,
          },
        },
        <span class="hljs-attr">contactRegistrant</span>: {
          <span class="hljs-attr">email</span>: <span class="hljs-string">"registrant@email.com"</span>,
          <span class="hljs-attr">fax</span>: <span class="hljs-string">"1-245-534-2242"</span>,
          <span class="hljs-attr">nameFirst</span>: <span class="hljs-string">"John"</span>,
          <span class="hljs-attr">nameLast</span>: <span class="hljs-string">"Doe"</span>,
          <span class="hljs-attr">nameMiddle</span>: <span class="hljs-string">""</span>,
          <span class="hljs-attr">jobTitle</span>: <span class="hljs-string">"Registrant"</span>,
          <span class="hljs-attr">organization</span>: <span class="hljs-string">"Microsoft Inc."</span>,
          <span class="hljs-attr">phone</span>: <span class="hljs-string">"1-245-534-2242"</span>,
          <span class="hljs-attr">addressMailing</span>: {
            <span class="hljs-attr">address1</span>: <span class="hljs-string">"3400 State St"</span>,
            <span class="hljs-attr">city</span>: <span class="hljs-string">"Chicago"</span>,
            <span class="hljs-attr">state</span>: <span class="hljs-string">"IL"</span>,
            <span class="hljs-attr">country</span>: <span class="hljs-string">"United States"</span>,
            <span class="hljs-attr">postalCode</span>: <span class="hljs-string">"67098"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  description: 'Information about a domain.',
  type: 'object',
  allOf: [
    {
      description: 'Azure resource. This resource is tracked in Azure Resource Manager',
      required: [ 'location' ],
      type: 'object',
      properties: {
        id: { description: 'Resource Id.', type: 'string', readOnly: true },
        name: {
          description: 'Resource Name.',
          type: 'string',
          readOnly: true
        },
        kind: { description: 'Kind of resource.', type: 'string' },
        location: { description: 'Resource Location.', type: 'string' },
        type: {
          description: 'Resource type.',
          type: 'string',
          readOnly: true
        },
        tags: {
          description: 'Resource tags.',
          type: 'object',
          additionalProperties: { type: 'string' }
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'Domain resource specific properties',
      required: [
        'contactAdmin',
        'contactBilling',
        'contactRegistrant',
        'contactTech',
        'consent'
      ],
      type: 'object',
      properties: {
        contactAdmin: {
          description: 'Administrative contact.',
          'x-ms-mutability': [ 'create' ],
          required: [ 'email', 'nameFirst', 'nameLast', 'phone' ],
          type: 'object',
          properties: {
            addressMailing: {
              description: 'Mailing address.',
              required: [ 'address1', 'city', 'country', 'postalCode', 'state' ],
              type: 'object',
              properties: {
                address1: {
                  description: 'First line of an Address.',
                  type: 'string'
                },
                address2: {
                  description: 'The second line of the Address. Optional.',
                  type: 'string'
                },
                city: {
                  description: 'The city for the address.',
                  type: 'string'
                },
                country: {
                  description: 'The country for the address.',
                  type: 'string'
                },
                postalCode: {
                  description: 'The postal code for the address.',
                  type: 'string'
                },
                state: {
                  description: 'The state or province for the address.',
                  type: 'string'
                }
              }
            },
            email: { description: 'Email address.', type: 'string' },
            fax: { description: 'Fax number.', type: 'string' },
            jobTitle: { description: 'Job title.', type: 'string' },
            nameFirst: { description: 'First name.', type: 'string' },
            nameLast: { description: 'Last name.', type: 'string' },
            nameMiddle: { description: 'Middle name.', type: 'string' },
            organization: {
              description: 'Organization contact belongs to.',
              type: 'string'
            },
            phone: { description: 'Phone number.', type: 'string' }
          }
        },
        contactBilling: {
          description: 'Billing contact.',
          'x-ms-mutability': [ 'create' ],
          required: [ 'email', 'nameFirst', 'nameLast', 'phone' ],
          type: 'object',
          properties: {
            addressMailing: {
              description: 'Mailing address.',
              required: [ 'address1', 'city', 'country', 'postalCode', 'state' ],
              type: 'object',
              properties: {
                address1: {
                  description: 'First line of an Address.',
                  type: 'string'
                },
                address2: {
                  description: 'The second line of the Address. Optional.',
                  type: 'string'
                },
                city: {
                  description: 'The city for the address.',
                  type: 'string'
                },
                country: {
                  description: 'The country for the address.',
                  type: 'string'
                },
                postalCode: {
                  description: 'The postal code for the address.',
                  type: 'string'
                },
                state: {
                  description: 'The state or province for the address.',
                  type: 'string'
                }
              }
            },
            email: { description: 'Email address.', type: 'string' },
            fax: { description: 'Fax number.', type: 'string' },
            jobTitle: { description: 'Job title.', type: 'string' },
            nameFirst: { description: 'First name.', type: 'string' },
            nameLast: { description: 'Last name.', type: 'string' },
            nameMiddle: { description: 'Middle name.', type: 'string' },
            organization: {
              description: 'Organization contact belongs to.',
              type: 'string'
            },
            phone: { description: 'Phone number.', type: 'string' }
          }
        },
        contactRegistrant: {
          description: 'Registrant contact.',
          'x-ms-mutability': [ 'create' ],
          required: [ 'email', 'nameFirst', 'nameLast', 'phone' ],
          type: 'object',
          properties: {
            addressMailing: {
              description: 'Mailing address.',
              required: [ 'address1', 'city', 'country', 'postalCode', 'state' ],
              type: 'object',
              properties: {
                address1: {
                  description: 'First line of an Address.',
                  type: 'string'
                },
                address2: {
                  description: 'The second line of the Address. Optional.',
                  type: 'string'
                },
                city: {
                  description: 'The city for the address.',
                  type: 'string'
                },
                country: {
                  description: 'The country for the address.',
                  type: 'string'
                },
                postalCode: {
                  description: 'The postal code for the address.',
                  type: 'string'
                },
                state: {
                  description: 'The state or province for the address.',
                  type: 'string'
                }
              }
            },
            email: { description: 'Email address.', type: 'string' },
            fax: { description: 'Fax number.', type: 'string' },
            jobTitle: { description: 'Job title.', type: 'string' },
            nameFirst: { description: 'First name.', type: 'string' },
            nameLast: { description: 'Last name.', type: 'string' },
            nameMiddle: { description: 'Middle name.', type: 'string' },
            organization: {
              description: 'Organization contact belongs to.',
              type: 'string'
            },
            phone: { description: 'Phone number.', type: 'string' }
          }
        },
        contactTech: {
          description: 'Technical contact.',
          'x-ms-mutability': [ 'create' ],
          required: [ 'email', 'nameFirst', 'nameLast', 'phone' ],
          type: 'object',
          properties: {
            addressMailing: {
              description: 'Mailing address.',
              required: [ 'address1', 'city', 'country', 'postalCode', 'state' ],
              type: 'object',
              properties: {
                address1: {
                  description: 'First line of an Address.',
                  type: 'string'
                },
                address2: {
                  description: 'The second line of the Address. Optional.',
                  type: 'string'
                },
                city: {
                  description: 'The city for the address.',
                  type: 'string'
                },
                country: {
                  description: 'The country for the address.',
                  type: 'string'
                },
                postalCode: {
                  description: 'The postal code for the address.',
                  type: 'string'
                },
                state: {
                  description: 'The state or province for the address.',
                  type: 'string'
                }
              }
            },
            email: { description: 'Email address.', type: 'string' },
            fax: { description: 'Fax number.', type: 'string' },
            jobTitle: { description: 'Job title.', type: 'string' },
            nameFirst: { description: 'First name.', type: 'string' },
            nameLast: { description: 'Last name.', type: 'string' },
            nameMiddle: { description: 'Middle name.', type: 'string' },
            organization: {
              description: 'Organization contact belongs to.',
              type: 'string'
            },
            phone: { description: 'Phone number.', type: 'string' }
          }
        },
        registrationStatus: {
          description: 'Domain registration status.',
          enum: [
            'Active',              'Awaiting',
            'Cancelled',           'Confiscated',
            'Disabled',            'Excluded',
            'Expired',             'Failed',
            'Held',                'Locked',
            'Parked',              'Pending',
            'Reserved',            'Reverted',
            'Suspended',           'Transferred',
            'Unknown',             'Unlocked',
            'Unparked',            'Updated',
            'JsonConverterFailed'
          ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'DomainStatus', modelAsString: false }
        },
        provisioningState: {
          description: 'Domain provisioning state.',
          enum: [
            'Succeeded',
            'Failed',
            'Canceled',
            'InProgress',
            'Deleting'
          ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: false }
        },
        nameServers: {
          description: 'Name servers.',
          type: 'array',
          items: { type: 'string' },
          readOnly: true
        },
        privacy: {
          description: '<code>true</code> if domain privacy is enabled for this domain; otherwise, <code>false</code>.',
          type: 'boolean'
        },
        createdTime: {
          format: 'date-time',
          description: 'Domain creation timestamp.',
          type: 'string',
          readOnly: true
        },
        expirationTime: {
          format: 'date-time',
          description: 'Domain expiration timestamp.',
          type: 'string',
          readOnly: true
        },
        lastRenewedTime: {
          format: 'date-time',
          description: 'Timestamp when the domain was renewed last time.',
          type: 'string',
          readOnly: true
        },
        autoRenew: {
          description: '<code>true</code> if the domain should be automatically renewed; otherwise, <code>false</code>.',
          default: true,
          type: 'boolean'
        },
        readyForDnsRecordManagement: {
          description: '<code>true</code> if Azure can assign this domain to App Service apps; otherwise, <code>false</code>. This value will be <code>true</code> if domain registration status is active and \\n' +
            ' it is hosted on name servers Azure has programmatic access to.',
          type: 'boolean',
          readOnly: true
        },
        managedHostNames: {
          description: 'All hostnames derived from the domain and assigned to Azure resources.',
          type: 'array',
          items: {
            description: 'Details of a hostname derived from a domain.',
            type: 'object',
            properties: {
              name: { description: 'Name of the hostname.', type: 'string' },
              siteNames: {
                description: 'List of apps the hostname is assigned to. This list will have more than one app only if the hostname is pointing to a Traffic Manager.',
                type: 'array',
                items: { type: 'string' }
              },
              azureResourceName: {
                description: 'Name of the Azure resource the hostname is assigned to. If it is assigned to a Traffic Manager then it will be the Traffic Manager name otherwise it will be the app name.',
                type: 'string'
              },
              azureResourceType: {
                description: 'Type of the Azure resource the hostname is assigned to.',
                enum: [ 'Website', 'TrafficManager' ],
                type: 'string',
                'x-ms-enum': { name: 'AzureResourceType', modelAsString: false }
              },
              customHostNameDnsRecordType: {
                description: 'Type of the DNS record.',
                enum: [ 'CName', 'A' ],
                type: 'string',
                'x-ms-enum': {
                  name: 'CustomHostNameDnsRecordType',
                  modelAsString: false
                }
              },
              hostNameType: {
                description: 'Type of the hostname.',
                enum: [ 'Verified', 'Managed' ],
                type: 'string',
                'x-ms-enum': { name: 'HostNameType', modelAsString: false }
              }
            }
          },
          readOnly: true,
          'x-ms-identifiers': [ 'name' ]
        },
        consent: {
          description: 'Legal agreement consent.',
          'x-ms-mutability': [ 'create' ],
          type: 'object',
          properties: {
            agreementKeys: {
              description: 'List of applicable legal agreement keys. This list can be retrieved using ListLegalAgreements API under <code>TopLevelDomain</code> resource.',
              type: 'array',
              items: { type: 'string' }
            },
            agreedBy: { description: 'Client IP address.', type: 'string' },
            agreedAt: {
              format: 'date-time',
              description: 'Timestamp when the agreements were accepted.',
              type: 'string'
            }
          }
        },
        domainNotRenewableReasons: {
          description: 'Reasons why domain is not renewable.',
          type: 'array',
          items: {
            enum: [
              'RegistrationStatusNotSupportedForRenewal',
              'ExpirationNotInRenewalTimeRange',
              'SubscriptionNotActive'
            ],
            type: 'string',
            'x-ms-enum': { name: 'ResourceNotRenewableReason', modelAsString: true }
          },
          readOnly: true
        },
        dnsType: {
          description: 'Current DNS type',
          enum: [ 'AzureDns', 'DefaultDomainRegistrarDns' ],
          type: 'string',
          'x-ms-enum': { name: 'DnsType', modelAsString: false }
        },
        dnsZoneId: { description: 'Azure DNS Zone to use', type: 'string' },
        targetDnsType: {
          description: 'Target DNS type (would be used for migration)',
          enum: [ 'AzureDns', 'DefaultDomainRegistrarDns' ],
          type: 'string',
          'x-ms-enum': { name: 'DnsType', modelAsString: false }
        },
        authCode: { type: 'string', 'x-ms-mutability': [ 'create', 'read' ] }
      },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Information about a domain.'</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">allOf</span>: [
    {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Azure resource. This resource is tracked in Azure Resource Manager'</span>,
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'location'</span> ],
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">id</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Resource Id.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>, <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span> },
        <span class="hljs-attr">name</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Resource Name.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">kind</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Kind of resource.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
        <span class="hljs-attr">location</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Resource Location.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
        <span class="hljs-attr">type</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Resource type.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">tags</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Resource tags.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">additionalProperties</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
        }
      },
      <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
    }
  ],
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Domain resource specific properties'</span>,
      <span class="hljs-attr">required</span>: [
        <span class="hljs-string">'contactAdmin'</span>,
        <span class="hljs-string">'contactBilling'</span>,
        <span class="hljs-string">'contactRegistrant'</span>,
        <span class="hljs-string">'contactTech'</span>,
        <span class="hljs-string">'consent'</span>
      ],
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">contactAdmin</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Administrative contact.'</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span> ],
          <span class="hljs-attr">required</span>: [ <span class="hljs-string">'email'</span>, <span class="hljs-string">'nameFirst'</span>, <span class="hljs-string">'nameLast'</span>, <span class="hljs-string">'phone'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">addressMailing</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Mailing address.'</span>,
              <span class="hljs-attr">required</span>: [ <span class="hljs-string">'address1'</span>, <span class="hljs-string">'city'</span>, <span class="hljs-string">'country'</span>, <span class="hljs-string">'postalCode'</span>, <span class="hljs-string">'state'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">address1</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'First line of an Address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">address2</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The second line of the Address. Optional.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">city</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The city for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">country</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The country for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">postalCode</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The postal code for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">state</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The state or province for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                }
              }
            },
            <span class="hljs-attr">email</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Email address.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">fax</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Fax number.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">jobTitle</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Job title.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">nameFirst</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'First name.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">nameLast</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Last name.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">nameMiddle</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Middle name.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">organization</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Organization contact belongs to.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">phone</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Phone number.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
          }
        },
        <span class="hljs-attr">contactBilling</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Billing contact.'</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span> ],
          <span class="hljs-attr">required</span>: [ <span class="hljs-string">'email'</span>, <span class="hljs-string">'nameFirst'</span>, <span class="hljs-string">'nameLast'</span>, <span class="hljs-string">'phone'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">addressMailing</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Mailing address.'</span>,
              <span class="hljs-attr">required</span>: [ <span class="hljs-string">'address1'</span>, <span class="hljs-string">'city'</span>, <span class="hljs-string">'country'</span>, <span class="hljs-string">'postalCode'</span>, <span class="hljs-string">'state'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">address1</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'First line of an Address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">address2</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The second line of the Address. Optional.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">city</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The city for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">country</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The country for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">postalCode</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The postal code for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">state</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The state or province for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                }
              }
            },
            <span class="hljs-attr">email</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Email address.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">fax</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Fax number.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">jobTitle</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Job title.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">nameFirst</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'First name.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">nameLast</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Last name.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">nameMiddle</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Middle name.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">organization</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Organization contact belongs to.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">phone</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Phone number.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
          }
        },
        <span class="hljs-attr">contactRegistrant</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Registrant contact.'</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span> ],
          <span class="hljs-attr">required</span>: [ <span class="hljs-string">'email'</span>, <span class="hljs-string">'nameFirst'</span>, <span class="hljs-string">'nameLast'</span>, <span class="hljs-string">'phone'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">addressMailing</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Mailing address.'</span>,
              <span class="hljs-attr">required</span>: [ <span class="hljs-string">'address1'</span>, <span class="hljs-string">'city'</span>, <span class="hljs-string">'country'</span>, <span class="hljs-string">'postalCode'</span>, <span class="hljs-string">'state'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">address1</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'First line of an Address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">address2</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The second line of the Address. Optional.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">city</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The city for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">country</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The country for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">postalCode</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The postal code for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">state</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The state or province for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                }
              }
            },
            <span class="hljs-attr">email</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Email address.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">fax</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Fax number.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">jobTitle</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Job title.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">nameFirst</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'First name.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">nameLast</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Last name.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">nameMiddle</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Middle name.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">organization</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Organization contact belongs to.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">phone</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Phone number.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
          }
        },
        <span class="hljs-attr">contactTech</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Technical contact.'</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span> ],
          <span class="hljs-attr">required</span>: [ <span class="hljs-string">'email'</span>, <span class="hljs-string">'nameFirst'</span>, <span class="hljs-string">'nameLast'</span>, <span class="hljs-string">'phone'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">addressMailing</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Mailing address.'</span>,
              <span class="hljs-attr">required</span>: [ <span class="hljs-string">'address1'</span>, <span class="hljs-string">'city'</span>, <span class="hljs-string">'country'</span>, <span class="hljs-string">'postalCode'</span>, <span class="hljs-string">'state'</span> ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">address1</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'First line of an Address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">address2</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The second line of the Address. Optional.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">city</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The city for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">country</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The country for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">postalCode</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The postal code for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                },
                <span class="hljs-attr">state</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'The state or province for the address.'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
                }
              }
            },
            <span class="hljs-attr">email</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Email address.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">fax</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Fax number.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">jobTitle</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Job title.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">nameFirst</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'First name.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">nameLast</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Last name.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">nameMiddle</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Middle name.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">organization</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Organization contact belongs to.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            },
            <span class="hljs-attr">phone</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Phone number.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
          }
        },
        <span class="hljs-attr">registrationStatus</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Domain registration status.'</span>,
          <span class="hljs-attr">enum</span>: [
            <span class="hljs-string">'Active'</span>,              <span class="hljs-string">'Awaiting'</span>,
            <span class="hljs-string">'Cancelled'</span>,           <span class="hljs-string">'Confiscated'</span>,
            <span class="hljs-string">'Disabled'</span>,            <span class="hljs-string">'Excluded'</span>,
            <span class="hljs-string">'Expired'</span>,             <span class="hljs-string">'Failed'</span>,
            <span class="hljs-string">'Held'</span>,                <span class="hljs-string">'Locked'</span>,
            <span class="hljs-string">'Parked'</span>,              <span class="hljs-string">'Pending'</span>,
            <span class="hljs-string">'Reserved'</span>,            <span class="hljs-string">'Reverted'</span>,
            <span class="hljs-string">'Suspended'</span>,           <span class="hljs-string">'Transferred'</span>,
            <span class="hljs-string">'Unknown'</span>,             <span class="hljs-string">'Unlocked'</span>,
            <span class="hljs-string">'Unparked'</span>,            <span class="hljs-string">'Updated'</span>,
            <span class="hljs-string">'JsonConverterFailed'</span>
          ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'DomainStatus'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span> }
        },
        <span class="hljs-attr">provisioningState</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Domain provisioning state.'</span>,
          <span class="hljs-attr">enum</span>: [
            <span class="hljs-string">'Succeeded'</span>,
            <span class="hljs-string">'Failed'</span>,
            <span class="hljs-string">'Canceled'</span>,
            <span class="hljs-string">'InProgress'</span>,
            <span class="hljs-string">'Deleting'</span>
          ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ProvisioningState'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span> }
        },
        <span class="hljs-attr">nameServers</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Name servers.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
          <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">privacy</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;true&lt;/code&gt; if domain privacy is enabled for this domain; otherwise, &lt;code&gt;false&lt;/code&gt;.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
        },
        <span class="hljs-attr">createdTime</span>: {
          <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Domain creation timestamp.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">expirationTime</span>: {
          <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Domain expiration timestamp.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">lastRenewedTime</span>: {
          <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Timestamp when the domain was renewed last time.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">autoRenew</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;true&lt;/code&gt; if the domain should be automatically renewed; otherwise, &lt;code&gt;false&lt;/code&gt;.'</span>,
          <span class="hljs-attr">default</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>
        },
        <span class="hljs-attr">readyForDnsRecordManagement</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'&lt;code&gt;true&lt;/code&gt; if Azure can assign this domain to App Service apps; otherwise, &lt;code&gt;false&lt;/code&gt;. This value will be &lt;code&gt;true&lt;/code&gt; if domain registration status is active and \\n'</span> +
            <span class="hljs-string">' it is hosted on name servers Azure has programmatic access to.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">managedHostNames</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'All hostnames derived from the domain and assigned to Azure resources.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
          <span class="hljs-attr">items</span>: {
            <span class="hljs-attr">description</span>: <span class="hljs-string">'Details of a hostname derived from a domain.'</span>,
            <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">name</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Name of the hostname.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
              <span class="hljs-attr">siteNames</span>: {
                <span class="hljs-attr">description</span>: <span class="hljs-string">'List of apps the hostname is assigned to. This list will have more than one app only if the hostname is pointing to a Traffic Manager.'</span>,
                <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
                <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
              },
              <span class="hljs-attr">azureResourceName</span>: {
                <span class="hljs-attr">description</span>: <span class="hljs-string">'Name of the Azure resource the hostname is assigned to. If it is assigned to a Traffic Manager then it will be the Traffic Manager name otherwise it will be the app name.'</span>,
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
              },
              <span class="hljs-attr">azureResourceType</span>: {
                <span class="hljs-attr">description</span>: <span class="hljs-string">'Type of the Azure resource the hostname is assigned to.'</span>,
                <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Website'</span>, <span class="hljs-string">'TrafficManager'</span> ],
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'AzureResourceType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span> }
              },
              <span class="hljs-attr">customHostNameDnsRecordType</span>: {
                <span class="hljs-attr">description</span>: <span class="hljs-string">'Type of the DNS record.'</span>,
                <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'CName'</span>, <span class="hljs-string">'A'</span> ],
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-string">'x-ms-enum'</span>: {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">'CustomHostNameDnsRecordType'</span>,
                  <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span>
                }
              },
              <span class="hljs-attr">hostNameType</span>: {
                <span class="hljs-attr">description</span>: <span class="hljs-string">'Type of the hostname.'</span>,
                <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Verified'</span>, <span class="hljs-string">'Managed'</span> ],
                <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'HostNameType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span> }
              }
            }
          },
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-string">'x-ms-identifiers'</span>: [ <span class="hljs-string">'name'</span> ]
        },
        <span class="hljs-attr">consent</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Legal agreement consent.'</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">agreementKeys</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'List of applicable legal agreement keys. This list can be retrieved using ListLegalAgreements API under &lt;code&gt;TopLevelDomain&lt;/code&gt; resource.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
              <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
            },
            <span class="hljs-attr">agreedBy</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Client IP address.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">agreedAt</span>: {
              <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Timestamp when the agreements were accepted.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            }
          }
        },
        <span class="hljs-attr">domainNotRenewableReasons</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Reasons why domain is not renewable.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>,
          <span class="hljs-attr">items</span>: {
            <span class="hljs-attr">enum</span>: [
              <span class="hljs-string">'RegistrationStatusNotSupportedForRenewal'</span>,
              <span class="hljs-string">'ExpirationNotInRenewalTimeRange'</span>,
              <span class="hljs-string">'SubscriptionNotActive'</span>
            ],
            <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
            <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ResourceNotRenewableReason'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
          },
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">dnsType</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Current DNS type'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'AzureDns'</span>, <span class="hljs-string">'DefaultDomainRegistrarDns'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'DnsType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span> }
        },
        <span class="hljs-attr">dnsZoneId</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Azure DNS Zone to use'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
        <span class="hljs-attr">targetDnsType</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Target DNS type (would be used for migration)'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'AzureDns'</span>, <span class="hljs-string">'DefaultDomainRegistrarDns'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'DnsType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span> }
        },
        <span class="hljs-attr">authCode</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>, <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span>, <span class="hljs-string">'read'</span> ] }
      },
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/web/resource-manager/Microsoft.DomainRegistration/stable/2022-03-01/Domains.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
