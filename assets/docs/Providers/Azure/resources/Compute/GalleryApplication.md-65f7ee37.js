// docs/Providers/Azure/resources/Compute/GalleryApplication.md
var frontmatter = {
	"id": "GalleryApplication",
	"title": "GalleryApplication"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or update a simple gallery Application.",
			"id": "create-or-update-a-simple-gallery-application",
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
var contentHtml = `<h1 id="gallery-application">GalleryApplication</h1>
<p>Provides a <strong>GalleryApplication</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-a-simple-gallery-application">Create or update a simple gallery Application.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GalleryApplication&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGalleryApplication&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        description: &quot;This is the gallery application description.&quot;,
        eula: &quot;This is the gallery application EULA.&quot;,
        privacyStatementUri: &quot;myPrivacyStatementUri}&quot;,
        releaseNoteUri: &quot;myReleaseNoteUri&quot;,
        supportedOSType: &quot;Windows&quot;,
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GalleryApplication"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGalleryApplication"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">description</span>: <span class="hljs-string">"This is the gallery application description."</span>,
        <span class="hljs-attr">eula</span>: <span class="hljs-string">"This is the gallery application EULA."</span>,
        <span class="hljs-attr">privacyStatementUri</span>: <span class="hljs-string">"myPrivacyStatementUri}"</span>,
        <span class="hljs-attr">releaseNoteUri</span>: <span class="hljs-string">"myReleaseNoteUri"</span>,
        <span class="hljs-attr">supportedOSType</span>: <span class="hljs-string">"Windows"</span>,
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
          description: 'The description of this gallery Application Definition resource. This property is updatable.'
        },
        eula: {
          type: 'string',
          description: 'The Eula agreement for the gallery Application Definition.'
        },
        privacyStatementUri: { type: 'string', description: 'The privacy statement uri.' },
        releaseNoteUri: { type: 'string', description: 'The release note uri.' },
        endOfLifeDate: {
          type: 'string',
          format: 'date-time',
          description: 'The end of life date of the gallery Application Definition. This property can be used for decommissioning purposes. This property is updatable.'
        },
        supportedOSType: {
          type: 'string',
          description: 'This property allows you to specify the supported type of the OS that application is built for. <br><br> Possible values are: <br><br> **Windows** <br><br> **Linux**',
          enum: [ 'Windows', 'Linux' ],
          'x-ms-enum': { name: 'OperatingSystemTypes', modelAsString: false }
        }
      },
      required: [ 'supportedOSType' ],
      description: 'Describes the properties of a gallery Application Definition.'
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
  description: 'Specifies information about the gallery Application Definition that you want to create or update.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        description: {
          type: 'string',
          description: 'The description of this gallery Application Definition resource. This property is updatable.'
        },
        eula: {
          type: 'string',
          description: 'The Eula agreement for the gallery Application Definition.'
        },
        privacyStatementUri: { type: 'string', description: 'The privacy statement uri.' },
        releaseNoteUri: { type: 'string', description: 'The release note uri.' },
        endOfLifeDate: {
          type: 'string',
          format: 'date-time',
          description: 'The end of life date of the gallery Application Definition. This property can be used for decommissioning purposes. This property is updatable.'
        },
        supportedOSType: {
          type: 'string',
          description: 'This property allows you to specify the supported type of the OS that application is built for. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; **Windows** &lt;br&gt;&lt;br&gt; **Linux**',
          enum: [ 'Windows', 'Linux' ],
          'x-ms-enum': { name: 'OperatingSystemTypes', modelAsString: false }
        }
      },
      required: [ 'supportedOSType' ],
      description: 'Describes the properties of a gallery Application Definition.'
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
  description: 'Specifies information about the gallery Application Definition that you want to create or update.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-03</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/GalleryRP/stable/2022-01-03/gallery.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
