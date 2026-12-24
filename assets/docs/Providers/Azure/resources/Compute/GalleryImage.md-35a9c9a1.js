// docs/Providers/Azure/resources/Compute/GalleryImage.md
var frontmatter = {
	"id": "GalleryImage",
	"title": "GalleryImage"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or update a simple gallery image.",
			"id": "create-or-update-a-simple-gallery-image",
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
var contentHtml = `<h1 id="gallery-image">GalleryImage</h1>
<p>Provides a <strong>GalleryImage</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-a-simple-gallery-image">Create or update a simple gallery image.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GalleryImage&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGalleryImage&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        osType: &quot;Windows&quot;,
        osState: &quot;Generalized&quot;,
        hyperVGeneration: &quot;V1&quot;,
        identifier: {
          publisher: &quot;myPublisherName&quot;,
          offer: &quot;myOfferName&quot;,
          sku: &quot;mySkuName&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      gallery: &quot;myGallery&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GalleryImage"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGalleryImage"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">osType</span>: <span class="hljs-string">"Windows"</span>,
        <span class="hljs-attr">osState</span>: <span class="hljs-string">"Generalized"</span>,
        <span class="hljs-attr">hyperVGeneration</span>: <span class="hljs-string">"V1"</span>,
        <span class="hljs-attr">identifier</span>: {
          <span class="hljs-attr">publisher</span>: <span class="hljs-string">"myPublisherName"</span>,
          <span class="hljs-attr">offer</span>: <span class="hljs-string">"myOfferName"</span>,
          <span class="hljs-attr">sku</span>: <span class="hljs-string">"mySkuName"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">gallery</span>: <span class="hljs-string">"myGallery"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Compute/Gallery.md">Gallery</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        description: {
          type: 'string',
          description: 'The description of this gallery image definition resource. This property is updatable.'
        },
        eula: {
          type: 'string',
          description: 'The Eula agreement for the gallery image definition.'
        },
        privacyStatementUri: { type: 'string', description: 'The privacy statement uri.' },
        releaseNoteUri: { type: 'string', description: 'The release note uri.' },
        osType: {
          type: 'string',
          description: 'This property allows you to specify the type of the OS that is included in the disk when creating a VM from a managed image. <br><br> Possible values are: <br><br> **Windows** <br><br> **Linux**',
          enum: [ 'Windows', 'Linux' ],
          'x-ms-enum': { name: 'OperatingSystemTypes', modelAsString: false }
        },
        osState: {
          type: 'string',
          description: &quot;This property allows the user to specify whether the virtual machines created under this image are 'Generalized' or 'Specialized'.&quot;,
          enum: [ 'Generalized', 'Specialized' ],
          'x-ms-enum': { name: 'OperatingSystemStateTypes', modelAsString: false }
        },
        hyperVGeneration: {
          type: 'string',
          description: 'The hypervisor generation of the Virtual Machine. Applicable to OS disks only.',
          enum: [ 'V1', 'V2' ],
          'x-ms-enum': { name: 'HyperVGeneration', modelAsString: true }
        },
        endOfLifeDate: {
          type: 'string',
          format: 'date-time',
          description: 'The end of life date of the gallery image definition. This property can be used for decommissioning purposes. This property is updatable.'
        },
        identifier: {
          properties: {
            publisher: {
              type: 'string',
              description: 'The name of the gallery image definition publisher.'
            },
            offer: {
              type: 'string',
              description: 'The name of the gallery image definition offer.'
            },
            sku: {
              type: 'string',
              description: 'The name of the gallery image definition SKU.'
            }
          },
          required: [ 'publisher', 'offer', 'sku' ],
          description: 'This is the gallery image definition identifier.'
        },
        recommended: {
          properties: {
            vCPUs: {
              properties: {
                min: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The minimum number of the resource.'
                },
                max: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The maximum number of the resource.'
                }
              },
              description: 'Describes the resource range.'
            },
            memory: {
              properties: {
                min: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The minimum number of the resource.'
                },
                max: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The maximum number of the resource.'
                }
              },
              description: 'Describes the resource range.'
            }
          },
          description: 'The properties describe the recommended machine configuration for this Image Definition. These properties are updatable.'
        },
        disallowed: {
          properties: {
            diskTypes: {
              type: 'array',
              items: { type: 'string' },
              description: 'A list of disk types.'
            }
          },
          description: 'Describes the disallowed disk types.'
        },
        purchasePlan: {
          properties: {
            name: { type: 'string', description: 'The plan ID.' },
            publisher: { type: 'string', description: 'The publisher ID.' },
            product: { type: 'string', description: 'The product ID.' }
          },
          description: 'Describes the gallery image definition purchase plan. This is used by marketplace images.'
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
        features: {
          type: 'array',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'The name of the gallery image feature.'
              },
              value: {
                type: 'string',
                description: 'The value of the gallery image feature.'
              }
            },
            description: 'A feature for gallery image.'
          },
          'x-ms-identifiers': [ 'name' ],
          description: 'A list of gallery image features.'
        },
        architecture: {
          type: 'string',
          description: 'The architecture of the image. Applicable to OS disks only.',
          enum: [ 'x64', 'Arm64' ],
          'x-ms-enum': { name: 'Architecture', modelAsString: true }
        }
      },
      required: [ 'osType', 'osState', 'identifier' ],
      description: 'Describes the properties of a gallery image definition.'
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
  description: 'Specifies information about the gallery image definition that you want to create or update.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        description: {
          type: 'string',
          description: 'The description of this gallery image definition resource. This property is updatable.'
        },
        eula: {
          type: 'string',
          description: 'The Eula agreement for the gallery image definition.'
        },
        privacyStatementUri: { type: 'string', description: 'The privacy statement uri.' },
        releaseNoteUri: { type: 'string', description: 'The release note uri.' },
        osType: {
          type: 'string',
          description: 'This property allows you to specify the type of the OS that is included in the disk when creating a VM from a managed image. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; **Windows** &lt;br&gt;&lt;br&gt; **Linux**',
          enum: [ 'Windows', 'Linux' ],
          'x-ms-enum': { name: 'OperatingSystemTypes', modelAsString: false }
        },
        osState: {
          type: 'string',
          description: "This property allows the user to specify whether the virtual machines created under this image are 'Generalized' or 'Specialized'.",
          enum: [ 'Generalized', 'Specialized' ],
          'x-ms-enum': { name: 'OperatingSystemStateTypes', modelAsString: false }
        },
        hyperVGeneration: {
          type: 'string',
          description: 'The hypervisor generation of the Virtual Machine. Applicable to OS disks only.',
          enum: [ 'V1', 'V2' ],
          'x-ms-enum': { name: 'HyperVGeneration', modelAsString: true }
        },
        endOfLifeDate: {
          type: 'string',
          format: 'date-time',
          description: 'The end of life date of the gallery image definition. This property can be used for decommissioning purposes. This property is updatable.'
        },
        identifier: {
          properties: {
            publisher: {
              type: 'string',
              description: 'The name of the gallery image definition publisher.'
            },
            offer: {
              type: 'string',
              description: 'The name of the gallery image definition offer.'
            },
            sku: {
              type: 'string',
              description: 'The name of the gallery image definition SKU.'
            }
          },
          required: [ 'publisher', 'offer', 'sku' ],
          description: 'This is the gallery image definition identifier.'
        },
        recommended: {
          properties: {
            vCPUs: {
              properties: {
                min: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The minimum number of the resource.'
                },
                max: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The maximum number of the resource.'
                }
              },
              description: 'Describes the resource range.'
            },
            memory: {
              properties: {
                min: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The minimum number of the resource.'
                },
                max: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The maximum number of the resource.'
                }
              },
              description: 'Describes the resource range.'
            }
          },
          description: 'The properties describe the recommended machine configuration for this Image Definition. These properties are updatable.'
        },
        disallowed: {
          properties: {
            diskTypes: {
              type: 'array',
              items: { type: 'string' },
              description: 'A list of disk types.'
            }
          },
          description: 'Describes the disallowed disk types.'
        },
        purchasePlan: {
          properties: {
            name: { type: 'string', description: 'The plan ID.' },
            publisher: { type: 'string', description: 'The publisher ID.' },
            product: { type: 'string', description: 'The product ID.' }
          },
          description: 'Describes the gallery image definition purchase plan. This is used by marketplace images.'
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
        features: {
          type: 'array',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'The name of the gallery image feature.'
              },
              value: {
                type: 'string',
                description: 'The value of the gallery image feature.'
              }
            },
            description: 'A feature for gallery image.'
          },
          'x-ms-identifiers': [ 'name' ],
          description: 'A list of gallery image features.'
        },
        architecture: {
          type: 'string',
          description: 'The architecture of the image. Applicable to OS disks only.',
          enum: [ 'x64', 'Arm64' ],
          'x-ms-enum': { name: 'Architecture', modelAsString: true }
        }
      },
      required: [ 'osType', 'osState', 'identifier' ],
      description: 'Describes the properties of a gallery image definition.'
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
  description: 'Specifies information about the gallery image definition that you want to create or update.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-03</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/GalleryRP/stable/2022-01-03/gallery.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
