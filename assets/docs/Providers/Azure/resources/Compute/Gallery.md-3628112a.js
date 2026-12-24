// docs/Providers/Azure/resources/Compute/Gallery.md
var frontmatter = {
	"id": "Gallery",
	"title": "Gallery"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Create or update a simple gallery.",
				"id": "create-or-update-a-simple-gallery",
				"level": 3,
				"children": []
			},
			{
				"value": "Create or update a simple gallery with sharing profile.",
				"id": "create-or-update-a-simple-gallery-with-sharing-profile",
				"level": 3,
				"children": []
			},
			{
				"value": "Create or update a simple gallery with soft deletion enabled.",
				"id": "create-or-update-a-simple-gallery-with-soft-deletion-enabled",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a community gallery.",
				"id": "create-a-community-gallery",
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
var contentHtml = `<h1 id="gallery">Gallery</h1>
<p>Provides a <strong>Gallery</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-a-simple-gallery">Create or update a simple gallery.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Gallery&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGallery&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: { description: &quot;This is the gallery description.&quot; },
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Gallery"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGallery"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">"This is the gallery description."</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h3 id="create-or-update-a-simple-gallery-with-sharing-profile">Create or update a simple gallery with sharing profile.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Gallery&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGallery&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        description: &quot;This is the gallery description.&quot;,
        sharingProfile: { permissions: &quot;Groups&quot; },
      },
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Gallery"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGallery"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">description</span>: <span class="hljs-string">"This is the gallery description."</span>,
        <span class="hljs-attr">sharingProfile</span>: { <span class="hljs-attr">permissions</span>: <span class="hljs-string">"Groups"</span> },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h3 id="create-or-update-a-simple-gallery-with-soft-deletion-enabled">Create or update a simple gallery with soft deletion enabled.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Gallery&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGallery&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        description: &quot;This is the gallery description.&quot;,
        softDeletePolicy: { isSoftDeleteEnabled: true },
      },
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Gallery"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGallery"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">description</span>: <span class="hljs-string">"This is the gallery description."</span>,
        <span class="hljs-attr">softDeletePolicy</span>: { <span class="hljs-attr">isSoftDeleteEnabled</span>: <span class="hljs-literal">true</span> },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h3 id="create-a-community-gallery">Create a community gallery.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Gallery&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGallery&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        description: &quot;This is the gallery description.&quot;,
        sharingProfile: {
          permissions: &quot;Community&quot;,
          communityGalleryInfo: {
            publisherUri: &quot;uri&quot;,
            publisherContact: &quot;pir@microsoft.com&quot;,
            eula: &quot;eula&quot;,
            publicNamePrefix: &quot;PirPublic&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Gallery"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGallery"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">description</span>: <span class="hljs-string">"This is the gallery description."</span>,
        <span class="hljs-attr">sharingProfile</span>: {
          <span class="hljs-attr">permissions</span>: <span class="hljs-string">"Community"</span>,
          <span class="hljs-attr">communityGalleryInfo</span>: {
            <span class="hljs-attr">publisherUri</span>: <span class="hljs-string">"uri"</span>,
            <span class="hljs-attr">publisherContact</span>: <span class="hljs-string">"pir@microsoft.com"</span>,
            <span class="hljs-attr">eula</span>: <span class="hljs-string">"eula"</span>,
            <span class="hljs-attr">publicNamePrefix</span>: <span class="hljs-string">"PirPublic"</span>,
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
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        description: {
          type: 'string',
          description: 'The description of this Shared Image Gallery resource. This property is updatable.'
        },
        identifier: {
          properties: {
            uniqueName: {
              readOnly: true,
              type: 'string',
              description: 'The unique name of the Shared Image Gallery. This name is generated automatically by Azure.'
            }
          },
          description: 'Describes the gallery unique name.'
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          title: 'The current state of the gallery or gallery artifact.',
          description: 'The provisioning state, which only appears in the response.',
          enum: [
            'Creating',
            'Updating',
            'Failed',
            'Succeeded',
            'Deleting',
            'Migrating'
          ],
          'x-ms-enum': { name: 'GalleryProvisioningState', modelAsString: true }
        },
        sharingProfile: {
          description: 'Profile for gallery sharing to subscription or tenant',
          properties: {
            permissions: {
              type: 'string',
              description: 'This property allows you to specify the permission of sharing gallery. <br><br> Possible values are: <br><br> **Private** <br><br> **Groups** <br><br> **Community**',
              enum: [ 'Private', 'Groups', 'Community' ],
              'x-ms-enum': {
                name: 'GallerySharingPermissionTypes',
                modelAsString: true
              }
            },
            groups: {
              readOnly: true,
              type: 'array',
              items: {
                description: 'Group of the gallery sharing profile',
                properties: {
                  type: {
                    type: 'string',
                    description: 'This property allows you to specify the type of sharing group. <br><br> Possible values are: <br><br> **Subscriptions** <br><br> **AADTenants**',
                    enum: [ 'Subscriptions', 'AADTenants' ],
                    'x-ms-enum': {
                      name: 'SharingProfileGroupTypes',
                      modelAsString: true
                    }
                  },
                  ids: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'A list of subscription/tenant ids the gallery is aimed to be shared to.'
                  }
                }
              },
              'x-ms-identifiers': [],
              description: 'A list of sharing profile groups.'
            },
            communityGalleryInfo: {
              description: 'Information of community gallery if current gallery is shared to community.',
              type: 'object',
              properties: {
                publisherUri: {
                  type: 'string',
                  description: 'The link to the publisher website. Visible to all users.'
                },
                publisherContact: {
                  type: 'string',
                  description: 'Community gallery publisher support email. The email address of the publisher. Visible to all users.'
                },
                eula: {
                  type: 'string',
                  description: 'End-user license agreement for community gallery image.'
                },
                publicNamePrefix: {
                  type: 'string',
                  description: 'The prefix of the gallery name that will be displayed publicly. Visible to all users.'
                },
                communityGalleryEnabled: {
                  readOnly: true,
                  type: 'boolean',
                  description: 'Contains info about whether community gallery sharing is enabled.'
                },
                publicNames: {
                  readOnly: true,
                  type: 'array',
                  items: { type: 'string' },
                  description: 'Community gallery public name list.'
                }
              }
            }
          }
        },
        softDeletePolicy: {
          type: 'object',
          properties: {
            isSoftDeleteEnabled: {
              type: 'boolean',
              description: 'Enables soft-deletion for resources in this gallery, allowing them to be recovered within retention time.'
            }
          },
          description: 'Contains information about the soft deletion policy of the gallery.'
        },
        sharingStatus: {
          readOnly: true,
          type: 'object',
          properties: {
            aggregatedState: {
              type: 'string',
              description: 'Aggregated sharing state of current gallery.',
              readOnly: true,
              title: 'The sharing state of the gallery.',
              enum: [ 'Succeeded', 'InProgress', 'Failed', 'Unknown' ],
              'x-ms-enum': { name: 'SharingState', modelAsString: true }
            },
            summary: {
              type: 'array',
              items: {
                type: 'object',
                description: 'Gallery regional sharing status',
                properties: {
                  region: { type: 'string', description: 'Region name' },
                  state: {
                    type: 'string',
                    description: 'Gallery sharing state in current region',
                    readOnly: true,
                    title: 'The sharing state of the gallery.',
                    enum: [ 'Succeeded', 'InProgress', 'Failed', 'Unknown' ],
                    'x-ms-enum': { name: 'SharingState', modelAsString: true }
                  },
                  details: {
                    type: 'string',
                    description: 'Details of gallery regional sharing failure.'
                  }
                }
              },
              'x-ms-identifiers': [ 'region' ],
              description: 'Summary of all regional sharing status.'
            }
          },
          description: 'Sharing status of current gallery.'
        }
      },
      description: 'Describes the properties of a Shared Image Gallery.'
    }
  },
  allOf: [
    {
      description: 'The Resource model definition.',
      properties: {
        id: { readOnly: true, type: 'string', description: 'Resource Id' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type'
        },
        location: { type: 'string', description: 'Resource location' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags'
        }
      },
      required: [ 'location' ],
      'x-ms-azure-resource': true
    }
  ],
  description: 'Specifies information about the Shared Image Gallery that you want to create or update.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        description: {
          type: 'string',
          description: 'The description of this Shared Image Gallery resource. This property is updatable.'
        },
        identifier: {
          properties: {
            uniqueName: {
              readOnly: true,
              type: 'string',
              description: 'The unique name of the Shared Image Gallery. This name is generated automatically by Azure.'
            }
          },
          description: 'Describes the gallery unique name.'
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          title: 'The current state of the gallery or gallery artifact.',
          description: 'The provisioning state, which only appears in the response.',
          enum: [
            'Creating',
            'Updating',
            'Failed',
            'Succeeded',
            'Deleting',
            'Migrating'
          ],
          'x-ms-enum': { name: 'GalleryProvisioningState', modelAsString: true }
        },
        sharingProfile: {
          description: 'Profile for gallery sharing to subscription or tenant',
          properties: {
            permissions: {
              type: 'string',
              description: 'This property allows you to specify the permission of sharing gallery. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; **Private** &lt;br&gt;&lt;br&gt; **Groups** &lt;br&gt;&lt;br&gt; **Community**',
              enum: [ 'Private', 'Groups', 'Community' ],
              'x-ms-enum': {
                name: 'GallerySharingPermissionTypes',
                modelAsString: true
              }
            },
            groups: {
              readOnly: true,
              type: 'array',
              items: {
                description: 'Group of the gallery sharing profile',
                properties: {
                  type: {
                    type: 'string',
                    description: 'This property allows you to specify the type of sharing group. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; **Subscriptions** &lt;br&gt;&lt;br&gt; **AADTenants**',
                    enum: [ 'Subscriptions', 'AADTenants' ],
                    'x-ms-enum': {
                      name: 'SharingProfileGroupTypes',
                      modelAsString: true
                    }
                  },
                  ids: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'A list of subscription/tenant ids the gallery is aimed to be shared to.'
                  }
                }
              },
              'x-ms-identifiers': [],
              description: 'A list of sharing profile groups.'
            },
            communityGalleryInfo: {
              description: 'Information of community gallery if current gallery is shared to community.',
              type: 'object',
              properties: {
                publisherUri: {
                  type: 'string',
                  description: 'The link to the publisher website. Visible to all users.'
                },
                publisherContact: {
                  type: 'string',
                  description: 'Community gallery publisher support email. The email address of the publisher. Visible to all users.'
                },
                eula: {
                  type: 'string',
                  description: 'End-user license agreement for community gallery image.'
                },
                publicNamePrefix: {
                  type: 'string',
                  description: 'The prefix of the gallery name that will be displayed publicly. Visible to all users.'
                },
                communityGalleryEnabled: {
                  readOnly: true,
                  type: 'boolean',
                  description: 'Contains info about whether community gallery sharing is enabled.'
                },
                publicNames: {
                  readOnly: true,
                  type: 'array',
                  items: { type: 'string' },
                  description: 'Community gallery public name list.'
                }
              }
            }
          }
        },
        softDeletePolicy: {
          type: 'object',
          properties: {
            isSoftDeleteEnabled: {
              type: 'boolean',
              description: 'Enables soft-deletion for resources in this gallery, allowing them to be recovered within retention time.'
            }
          },
          description: 'Contains information about the soft deletion policy of the gallery.'
        },
        sharingStatus: {
          readOnly: true,
          type: 'object',
          properties: {
            aggregatedState: {
              type: 'string',
              description: 'Aggregated sharing state of current gallery.',
              readOnly: true,
              title: 'The sharing state of the gallery.',
              enum: [ 'Succeeded', 'InProgress', 'Failed', 'Unknown' ],
              'x-ms-enum': { name: 'SharingState', modelAsString: true }
            },
            summary: {
              type: 'array',
              items: {
                type: 'object',
                description: 'Gallery regional sharing status',
                properties: {
                  region: { type: 'string', description: 'Region name' },
                  state: {
                    type: 'string',
                    description: 'Gallery sharing state in current region',
                    readOnly: true,
                    title: 'The sharing state of the gallery.',
                    enum: [ 'Succeeded', 'InProgress', 'Failed', 'Unknown' ],
                    'x-ms-enum': { name: 'SharingState', modelAsString: true }
                  },
                  details: {
                    type: 'string',
                    description: 'Details of gallery regional sharing failure.'
                  }
                }
              },
              'x-ms-identifiers': [ 'region' ],
              description: 'Summary of all regional sharing status.'
            }
          },
          description: 'Sharing status of current gallery.'
        }
      },
      description: 'Describes the properties of a Shared Image Gallery.'
    }
  },
  allOf: [
    {
      description: 'The Resource model definition.',
      properties: {
        id: { readOnly: true, type: 'string', description: 'Resource Id' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type'
        },
        location: { type: 'string', description: 'Resource location' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags'
        }
      },
      required: [ 'location' ],
      'x-ms-azure-resource': true
    }
  ],
  description: 'Specifies information about the Shared Image Gallery that you want to create or update.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-03</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/GalleryRP/stable/2022-01-03/gallery.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
