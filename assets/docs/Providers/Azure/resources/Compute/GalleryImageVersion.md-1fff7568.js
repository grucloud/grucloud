// docs/Providers/Azure/resources/Compute/GalleryImageVersion.md
var frontmatter = {
	"id": "GalleryImageVersion",
	"title": "GalleryImageVersion"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Create or update a simple Gallery Image Version using managed image as source.",
				"id": "create-or-update-a-simple-gallery-image-version-using-managed-image-as-source",
				"level": 3,
				"children": []
			},
			{
				"value": "Create or update a simple Gallery Image Version using snapshots as a source.",
				"id": "create-or-update-a-simple-gallery-image-version-using-snapshots-as-a-source",
				"level": 3,
				"children": []
			},
			{
				"value": "Create or update a simple Gallery Image Version using VM as source.",
				"id": "create-or-update-a-simple-gallery-image-version-using-vm-as-source",
				"level": 3,
				"children": []
			},
			{
				"value": "Create or update a simple Gallery Image Version using shared image as source.",
				"id": "create-or-update-a-simple-gallery-image-version-using-shared-image-as-source",
				"level": 3,
				"children": []
			},
			{
				"value": "Create or update a simple Gallery Image Version using mix of disks and snapshots as a source.",
				"id": "create-or-update-a-simple-gallery-image-version-using-mix-of-disks-and-snapshots-as-a-source",
				"level": 3,
				"children": []
			},
			{
				"value": "Create or update a simple Gallery Image Version using vhd as a source.",
				"id": "create-or-update-a-simple-gallery-image-version-using-vhd-as-a-source",
				"level": 3,
				"children": []
			},
			{
				"value": "Create or update a simple Gallery Image Version using shallow replication mode.",
				"id": "create-or-update-a-simple-gallery-image-version-using-shallow-replication-mode",
				"level": 3,
				"children": []
			},
			{
				"value": "Create or update a simple gallery image version with target extended locations specified.",
				"id": "create-or-update-a-simple-gallery-image-version-with-target-extended-locations-specified",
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
var contentHtml = `<h1 id="gallery-image-version">GalleryImageVersion</h1>
<p>Provides a <strong>GalleryImageVersion</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-a-simple-gallery-image-version-using-managed-image-as-source">Create or update a simple Gallery Image Version using managed image as source.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GalleryImageVersion&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGalleryImageVersion&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        publishingProfile: {
          targetRegions: [
            {
              name: &quot;West US&quot;,
              regionalReplicaCount: 1,
              encryption: {
                osDiskImage: {
                  diskEncryptionSetId:
                    &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet&quot;,
                },
                dataDiskImages: [
                  {
                    lun: 0,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherWestUSDiskEncryptionSet&quot;,
                  },
                  {
                    lun: 1,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet&quot;,
                  },
                ],
              },
            },
            {
              name: &quot;East US&quot;,
              regionalReplicaCount: 2,
              storageAccountType: &quot;Standard_ZRS&quot;,
              encryption: {
                osDiskImage: {
                  diskEncryptionSetId:
                    &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet&quot;,
                },
                dataDiskImages: [
                  {
                    lun: 0,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherEastUSDiskEncryptionSet&quot;,
                  },
                  {
                    lun: 1,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet&quot;,
                  },
                ],
              },
            },
          ],
        },
        storageProfile: {
          source: {
            id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/images/{imageName}&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
      gallery: &quot;myGallery&quot;,
      galleryImage: &quot;myGalleryImage&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GalleryImageVersion"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGalleryImageVersion"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">publishingProfile</span>: {
          <span class="hljs-attr">targetRegions</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"West US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">encryption</span>: {
                <span class="hljs-attr">osDiskImage</span>: {
                  <span class="hljs-attr">diskEncryptionSetId</span>:
                    <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet"</span>,
                },
                <span class="hljs-attr">dataDiskImages</span>: [
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">0</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherWestUSDiskEncryptionSet"</span>,
                  },
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet"</span>,
                  },
                ],
              },
            },
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"East US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">2</span>,
              <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_ZRS"</span>,
              <span class="hljs-attr">encryption</span>: {
                <span class="hljs-attr">osDiskImage</span>: {
                  <span class="hljs-attr">diskEncryptionSetId</span>:
                    <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet"</span>,
                },
                <span class="hljs-attr">dataDiskImages</span>: [
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">0</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherEastUSDiskEncryptionSet"</span>,
                  },
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet"</span>,
                  },
                ],
              },
            },
          ],
        },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">source</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/images/{imageName}"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
      <span class="hljs-attr">gallery</span>: <span class="hljs-string">"myGallery"</span>,
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-or-update-a-simple-gallery-image-version-using-snapshots-as-a-source">Create or update a simple Gallery Image Version using snapshots as a source.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GalleryImageVersion&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGalleryImageVersion&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        publishingProfile: {
          targetRegions: [
            {
              name: &quot;West US&quot;,
              regionalReplicaCount: 1,
              encryption: {
                osDiskImage: {
                  diskEncryptionSetId:
                    &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet&quot;,
                },
                dataDiskImages: [
                  {
                    lun: 1,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet&quot;,
                  },
                ],
              },
            },
            {
              name: &quot;East US&quot;,
              regionalReplicaCount: 2,
              storageAccountType: &quot;Standard_ZRS&quot;,
              encryption: {
                osDiskImage: {
                  diskEncryptionSetId:
                    &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet&quot;,
                },
                dataDiskImages: [
                  {
                    lun: 1,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet&quot;,
                  },
                ],
              },
            },
          ],
        },
        storageProfile: {
          osDiskImage: {
            source: {
              id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/snapshots/{osSnapshotName}&quot;,
            },
            hostCaching: &quot;ReadOnly&quot;,
          },
          dataDiskImages: [
            {
              source: {
                id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/disks/{dataDiskName}&quot;,
              },
              lun: 1,
              hostCaching: &quot;None&quot;,
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
      gallery: &quot;myGallery&quot;,
      galleryImage: &quot;myGalleryImage&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GalleryImageVersion"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGalleryImageVersion"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">publishingProfile</span>: {
          <span class="hljs-attr">targetRegions</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"West US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">encryption</span>: {
                <span class="hljs-attr">osDiskImage</span>: {
                  <span class="hljs-attr">diskEncryptionSetId</span>:
                    <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet"</span>,
                },
                <span class="hljs-attr">dataDiskImages</span>: [
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet"</span>,
                  },
                ],
              },
            },
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"East US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">2</span>,
              <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_ZRS"</span>,
              <span class="hljs-attr">encryption</span>: {
                <span class="hljs-attr">osDiskImage</span>: {
                  <span class="hljs-attr">diskEncryptionSetId</span>:
                    <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet"</span>,
                },
                <span class="hljs-attr">dataDiskImages</span>: [
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet"</span>,
                  },
                ],
              },
            },
          ],
        },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">osDiskImage</span>: {
            <span class="hljs-attr">source</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/snapshots/{osSnapshotName}"</span>,
            },
            <span class="hljs-attr">hostCaching</span>: <span class="hljs-string">"ReadOnly"</span>,
          },
          <span class="hljs-attr">dataDiskImages</span>: [
            {
              <span class="hljs-attr">source</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/disks/{dataDiskName}"</span>,
              },
              <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">hostCaching</span>: <span class="hljs-string">"None"</span>,
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
      <span class="hljs-attr">gallery</span>: <span class="hljs-string">"myGallery"</span>,
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-or-update-a-simple-gallery-image-version-using-vm-as-source">Create or update a simple Gallery Image Version using VM as source.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GalleryImageVersion&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGalleryImageVersion&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        publishingProfile: {
          targetRegions: [
            {
              name: &quot;West US&quot;,
              regionalReplicaCount: 2,
              encryption: {
                osDiskImage: {
                  diskEncryptionSetId:
                    &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet&quot;,
                },
                dataDiskImages: [
                  {
                    lun: 0,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherWestUSDiskEncryptionSet&quot;,
                  },
                  {
                    lun: 1,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet&quot;,
                  },
                ],
              },
            },
            {
              name: &quot;East US&quot;,
              regionalReplicaCount: 2,
              storageAccountType: &quot;Standard_ZRS&quot;,
              encryption: {
                osDiskImage: {
                  diskEncryptionSetId:
                    &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet&quot;,
                },
                dataDiskImages: [
                  {
                    lun: 0,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherEastUSDiskEncryptionSet&quot;,
                  },
                  {
                    lun: 1,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet&quot;,
                  },
                ],
              },
            },
          ],
        },
        storageProfile: {
          source: {
            id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/virtualMachines/{vmName}&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
      gallery: &quot;myGallery&quot;,
      galleryImage: &quot;myGalleryImage&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GalleryImageVersion"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGalleryImageVersion"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">publishingProfile</span>: {
          <span class="hljs-attr">targetRegions</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"West US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">2</span>,
              <span class="hljs-attr">encryption</span>: {
                <span class="hljs-attr">osDiskImage</span>: {
                  <span class="hljs-attr">diskEncryptionSetId</span>:
                    <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet"</span>,
                },
                <span class="hljs-attr">dataDiskImages</span>: [
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">0</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherWestUSDiskEncryptionSet"</span>,
                  },
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet"</span>,
                  },
                ],
              },
            },
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"East US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">2</span>,
              <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_ZRS"</span>,
              <span class="hljs-attr">encryption</span>: {
                <span class="hljs-attr">osDiskImage</span>: {
                  <span class="hljs-attr">diskEncryptionSetId</span>:
                    <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet"</span>,
                },
                <span class="hljs-attr">dataDiskImages</span>: [
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">0</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherEastUSDiskEncryptionSet"</span>,
                  },
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet"</span>,
                  },
                ],
              },
            },
          ],
        },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">source</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/virtualMachines/{vmName}"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
      <span class="hljs-attr">gallery</span>: <span class="hljs-string">"myGallery"</span>,
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-or-update-a-simple-gallery-image-version-using-shared-image-as-source">Create or update a simple Gallery Image Version using shared image as source.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GalleryImageVersion&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGalleryImageVersion&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        publishingProfile: {
          targetRegions: [
            {
              name: &quot;West US&quot;,
              regionalReplicaCount: 1,
              encryption: {
                osDiskImage: {
                  diskEncryptionSetId:
                    &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet&quot;,
                },
                dataDiskImages: [
                  {
                    lun: 0,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherWestUSDiskEncryptionSet&quot;,
                  },
                  {
                    lun: 1,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet&quot;,
                  },
                ],
              },
            },
            {
              name: &quot;East US&quot;,
              regionalReplicaCount: 2,
              storageAccountType: &quot;Standard_ZRS&quot;,
              encryption: {
                osDiskImage: {
                  diskEncryptionSetId:
                    &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet&quot;,
                },
                dataDiskImages: [
                  {
                    lun: 0,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherEastUSDiskEncryptionSet&quot;,
                  },
                  {
                    lun: 1,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet&quot;,
                  },
                ],
              },
            },
          ],
        },
        storageProfile: {
          source: {
            id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/galleries/{galleryName}/images/{imageDefinitionName}/versions/{versionName}&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
      gallery: &quot;myGallery&quot;,
      galleryImage: &quot;myGalleryImage&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GalleryImageVersion"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGalleryImageVersion"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">publishingProfile</span>: {
          <span class="hljs-attr">targetRegions</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"West US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">encryption</span>: {
                <span class="hljs-attr">osDiskImage</span>: {
                  <span class="hljs-attr">diskEncryptionSetId</span>:
                    <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet"</span>,
                },
                <span class="hljs-attr">dataDiskImages</span>: [
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">0</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherWestUSDiskEncryptionSet"</span>,
                  },
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet"</span>,
                  },
                ],
              },
            },
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"East US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">2</span>,
              <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_ZRS"</span>,
              <span class="hljs-attr">encryption</span>: {
                <span class="hljs-attr">osDiskImage</span>: {
                  <span class="hljs-attr">diskEncryptionSetId</span>:
                    <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet"</span>,
                },
                <span class="hljs-attr">dataDiskImages</span>: [
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">0</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherEastUSDiskEncryptionSet"</span>,
                  },
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet"</span>,
                  },
                ],
              },
            },
          ],
        },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">source</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/galleries/{galleryName}/images/{imageDefinitionName}/versions/{versionName}"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
      <span class="hljs-attr">gallery</span>: <span class="hljs-string">"myGallery"</span>,
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-or-update-a-simple-gallery-image-version-using-mix-of-disks-and-snapshots-as-a-source">Create or update a simple Gallery Image Version using mix of disks and snapshots as a source.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GalleryImageVersion&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGalleryImageVersion&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        publishingProfile: {
          targetRegions: [
            {
              name: &quot;West US&quot;,
              regionalReplicaCount: 1,
              encryption: {
                osDiskImage: {
                  diskEncryptionSetId:
                    &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet&quot;,
                },
                dataDiskImages: [
                  {
                    lun: 1,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet&quot;,
                  },
                ],
              },
            },
            {
              name: &quot;East US&quot;,
              regionalReplicaCount: 2,
              storageAccountType: &quot;Standard_ZRS&quot;,
              encryption: {
                osDiskImage: {
                  diskEncryptionSetId:
                    &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet&quot;,
                },
                dataDiskImages: [
                  {
                    lun: 1,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet&quot;,
                  },
                ],
              },
            },
          ],
        },
        storageProfile: {
          osDiskImage: {
            source: {
              id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/snapshots/{osSnapshotName}&quot;,
            },
            hostCaching: &quot;ReadOnly&quot;,
          },
          dataDiskImages: [
            {
              source: {
                id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/disks/{dataDiskName}&quot;,
              },
              lun: 1,
              hostCaching: &quot;None&quot;,
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
      gallery: &quot;myGallery&quot;,
      galleryImage: &quot;myGalleryImage&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GalleryImageVersion"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGalleryImageVersion"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">publishingProfile</span>: {
          <span class="hljs-attr">targetRegions</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"West US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">encryption</span>: {
                <span class="hljs-attr">osDiskImage</span>: {
                  <span class="hljs-attr">diskEncryptionSetId</span>:
                    <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet"</span>,
                },
                <span class="hljs-attr">dataDiskImages</span>: [
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet"</span>,
                  },
                ],
              },
            },
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"East US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">2</span>,
              <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_ZRS"</span>,
              <span class="hljs-attr">encryption</span>: {
                <span class="hljs-attr">osDiskImage</span>: {
                  <span class="hljs-attr">diskEncryptionSetId</span>:
                    <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet"</span>,
                },
                <span class="hljs-attr">dataDiskImages</span>: [
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet"</span>,
                  },
                ],
              },
            },
          ],
        },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">osDiskImage</span>: {
            <span class="hljs-attr">source</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/snapshots/{osSnapshotName}"</span>,
            },
            <span class="hljs-attr">hostCaching</span>: <span class="hljs-string">"ReadOnly"</span>,
          },
          <span class="hljs-attr">dataDiskImages</span>: [
            {
              <span class="hljs-attr">source</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/disks/{dataDiskName}"</span>,
              },
              <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">hostCaching</span>: <span class="hljs-string">"None"</span>,
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
      <span class="hljs-attr">gallery</span>: <span class="hljs-string">"myGallery"</span>,
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-or-update-a-simple-gallery-image-version-using-vhd-as-a-source">Create or update a simple Gallery Image Version using vhd as a source.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GalleryImageVersion&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGalleryImageVersion&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        publishingProfile: {
          targetRegions: [
            {
              name: &quot;West US&quot;,
              regionalReplicaCount: 1,
              encryption: {
                osDiskImage: {
                  diskEncryptionSetId:
                    &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myDiskEncryptionSet&quot;,
                },
                dataDiskImages: [
                  {
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherDiskEncryptionSet&quot;,
                    lun: 1,
                  },
                ],
              },
            },
            {
              name: &quot;East US&quot;,
              regionalReplicaCount: 2,
              storageAccountType: &quot;Standard_ZRS&quot;,
            },
          ],
        },
        storageProfile: {
          osDiskImage: {
            source: {
              id: &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Storage/storageAccounts/{storageAccount}&quot;,
              uri: &quot;https://gallerysourcencus.blob.core.windows.net/myvhds/Windows-Server-2012-R2-20171216-en.us-128GB.vhd&quot;,
            },
            hostCaching: &quot;ReadOnly&quot;,
          },
          dataDiskImages: [
            {
              source: {
                id: &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Storage/storageAccounts/{storageAccount}&quot;,
                uri: &quot;https://gallerysourcencus.blob.core.windows.net/myvhds/Windows-Server-2012-R2-20171216-en.us-128GB.vhd&quot;,
              },
              lun: 1,
              hostCaching: &quot;None&quot;,
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
      gallery: &quot;myGallery&quot;,
      galleryImage: &quot;myGalleryImage&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GalleryImageVersion"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGalleryImageVersion"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">publishingProfile</span>: {
          <span class="hljs-attr">targetRegions</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"West US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">encryption</span>: {
                <span class="hljs-attr">osDiskImage</span>: {
                  <span class="hljs-attr">diskEncryptionSetId</span>:
                    <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myDiskEncryptionSet"</span>,
                },
                <span class="hljs-attr">dataDiskImages</span>: [
                  {
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherDiskEncryptionSet"</span>,
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
                  },
                ],
              },
            },
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"East US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">2</span>,
              <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_ZRS"</span>,
            },
          ],
        },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">osDiskImage</span>: {
            <span class="hljs-attr">source</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Storage/storageAccounts/{storageAccount}"</span>,
              <span class="hljs-attr">uri</span>: <span class="hljs-string">"https://gallerysourcencus.blob.core.windows.net/myvhds/Windows-Server-2012-R2-20171216-en.us-128GB.vhd"</span>,
            },
            <span class="hljs-attr">hostCaching</span>: <span class="hljs-string">"ReadOnly"</span>,
          },
          <span class="hljs-attr">dataDiskImages</span>: [
            {
              <span class="hljs-attr">source</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Storage/storageAccounts/{storageAccount}"</span>,
                <span class="hljs-attr">uri</span>: <span class="hljs-string">"https://gallerysourcencus.blob.core.windows.net/myvhds/Windows-Server-2012-R2-20171216-en.us-128GB.vhd"</span>,
              },
              <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">hostCaching</span>: <span class="hljs-string">"None"</span>,
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
      <span class="hljs-attr">gallery</span>: <span class="hljs-string">"myGallery"</span>,
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-or-update-a-simple-gallery-image-version-using-shallow-replication-mode">Create or update a simple Gallery Image Version using shallow replication mode.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GalleryImageVersion&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGalleryImageVersion&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        publishingProfile: {
          targetRegions: [{ name: &quot;West US&quot;, regionalReplicaCount: 1 }],
          replicationMode: &quot;Shallow&quot;,
        },
        storageProfile: {
          source: {
            id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/images/{imageName}&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
      gallery: &quot;myGallery&quot;,
      galleryImage: &quot;myGalleryImage&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GalleryImageVersion"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGalleryImageVersion"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">publishingProfile</span>: {
          <span class="hljs-attr">targetRegions</span>: [{ <span class="hljs-attr">name</span>: <span class="hljs-string">"West US"</span>, <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">1</span> }],
          <span class="hljs-attr">replicationMode</span>: <span class="hljs-string">"Shallow"</span>,
        },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">source</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/images/{imageName}"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
      <span class="hljs-attr">gallery</span>: <span class="hljs-string">"myGallery"</span>,
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-or-update-a-simple-gallery-image-version-with-target-extended-locations-specified">Create or update a simple gallery image version with target extended locations specified.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GalleryImageVersion&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGalleryImageVersion&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        publishingProfile: {
          targetRegions: [
            {
              name: &quot;West US&quot;,
              regionalReplicaCount: 1,
              encryption: {
                osDiskImage: {
                  diskEncryptionSetId:
                    &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet&quot;,
                },
                dataDiskImages: [
                  {
                    lun: 0,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherWestUSDiskEncryptionSet&quot;,
                  },
                  {
                    lun: 1,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet&quot;,
                  },
                ],
              },
            },
            {
              name: &quot;East US&quot;,
              regionalReplicaCount: 2,
              storageAccountType: &quot;Standard_ZRS&quot;,
              encryption: {
                osDiskImage: {
                  diskEncryptionSetId:
                    &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet&quot;,
                },
                dataDiskImages: [
                  {
                    lun: 0,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherEastUSDiskEncryptionSet&quot;,
                  },
                  {
                    lun: 1,
                    diskEncryptionSetId:
                      &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet&quot;,
                  },
                ],
              },
            },
          ],
        },
        storageProfile: {
          source: {
            id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/images/{imageName}&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
      gallery: &quot;myGallery&quot;,
      galleryImage: &quot;myGalleryImage&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GalleryImageVersion"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGalleryImageVersion"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">publishingProfile</span>: {
          <span class="hljs-attr">targetRegions</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"West US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">encryption</span>: {
                <span class="hljs-attr">osDiskImage</span>: {
                  <span class="hljs-attr">diskEncryptionSetId</span>:
                    <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet"</span>,
                },
                <span class="hljs-attr">dataDiskImages</span>: [
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">0</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherWestUSDiskEncryptionSet"</span>,
                  },
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myWestUSDiskEncryptionSet"</span>,
                  },
                ],
              },
            },
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"East US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">2</span>,
              <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_ZRS"</span>,
              <span class="hljs-attr">encryption</span>: {
                <span class="hljs-attr">osDiskImage</span>: {
                  <span class="hljs-attr">diskEncryptionSetId</span>:
                    <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet"</span>,
                },
                <span class="hljs-attr">dataDiskImages</span>: [
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">0</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myOtherEastUSDiskEncryptionSet"</span>,
                  },
                  {
                    <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
                    <span class="hljs-attr">diskEncryptionSetId</span>:
                      <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSet/myEastUSDiskEncryptionSet"</span>,
                  },
                ],
              },
            },
          ],
        },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">source</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/images/{imageName}"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
      <span class="hljs-attr">gallery</span>: <span class="hljs-string">"myGallery"</span>,
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Compute/DiskEncryptionSet.md">DiskEncryptionSet</a></li>
<li><a href="../Compute/Gallery.md">Gallery</a></li>
<li><a href="../Compute/GalleryImage.md">GalleryImage</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        publishingProfile: {
          allOf: [
            {
              properties: {
                targetRegions: {
                  type: 'array',
                  items: {
                    properties: {
                      name: {
                        type: 'string',
                        description: 'The name of the region.'
                      },
                      regionalReplicaCount: {
                        type: 'integer',
                        format: 'int32',
                        description: 'The number of replicas of the Image Version to be created per region. This property is updatable.'
                      },
                      storageAccountType: {
                        type: 'string',
                        description: 'Specifies the storage account type to be used to store the image. This property is not updatable.',
                        enum: [
                          'Standard_LRS',
                          'Standard_ZRS',
                          'Premium_LRS'
                        ],
                        'x-ms-enum': {
                          name: 'StorageAccountType',
                          modelAsString: true
                        }
                      },
                      encryption: {
                        properties: {
                          osDiskImage: {
                            type: 'object',
                            properties: {
                              securityProfile: {
                                type: 'object',
                                description: 'This property specifies the security profile of an OS disk image.',
                                properties: {
                                  confidentialVMEncryptionType: {
                                    type: 'string',
                                    description: 'confidential VM encryption types',
                                    enum: [
                                      'EncryptedVMGuestStateOnlyWithPmk',
                                      'EncryptedWithPmk',
                                      'EncryptedWithCmk'
                                    ],
                                    'x-ms-enum': {
                                      name: 'ConfidentialVMEncryptionType',
                                      modelAsString: true
                                    }
                                  },
                                  secureVMDiskEncryptionSetId: {
                                    type: 'string',
                                    description: 'secure VM disk encryption set id'
                                  }
                                }
                              }
                            },
                            allOf: [
                              {
                                properties: {
                                  diskEncryptionSetId: {
                                    type: 'string',
                                    description: 'A relative URI containing the resource ID of the disk encryption set.'
                                  }
                                },
                                description: 'This is the disk image encryption base class.'
                              }
                            ],
                            description: 'Contains encryption settings for an OS disk image.'
                          },
                          dataDiskImages: {
                            type: 'array',
                            items: {
                              properties: {
                                lun: {
                                  type: 'integer',
                                  format: 'int32',
                                  description: 'This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    diskEncryptionSetId: {
                                      type: 'string',
                                      description: 'A relative URI containing the resource ID of the disk encryption set.'
                                    }
                                  },
                                  description: 'This is the disk image encryption base class.'
                                }
                              ],
                              required: [ 'lun' ],
                              description: 'Contains encryption settings for a data disk image.'
                            },
                            'x-ms-identifiers': [ 'lun' ],
                            description: 'A list of encryption specifications for data disk images.'
                          }
                        },
                        description: 'Optional. Allows users to provide customer managed keys for encrypting the OS and data disks in the gallery artifact.'
                      }
                    },
                    required: [ 'name' ],
                    description: 'Describes the target region information.'
                  },
                  'x-ms-identifiers': [ 'name' ],
                  description: 'The target regions where the Image Version is going to be replicated to. This property is updatable.'
                },
                replicaCount: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The number of replicas of the Image Version to be created per region. This property would take effect for a region when regionalReplicaCount is not specified. This property is updatable.'
                },
                excludeFromLatest: {
                  type: 'boolean',
                  description: &quot;If set to true, Virtual Machines deployed from the latest version of the Image Definition won't use this Image Version.&quot;
                },
                publishedDate: {
                  readOnly: true,
                  type: 'string',
                  format: 'date-time',
                  description: 'The timestamp for when the gallery image version is published.'
                },
                endOfLifeDate: {
                  type: 'string',
                  format: 'date-time',
                  description: 'The end of life date of the gallery image version. This property can be used for decommissioning purposes. This property is updatable.'
                },
                storageAccountType: {
                  type: 'string',
                  description: 'Specifies the storage account type to be used to store the image. This property is not updatable.',
                  enum: [ 'Standard_LRS', 'Standard_ZRS', 'Premium_LRS' ],
                  'x-ms-enum': { name: 'StorageAccountType', modelAsString: true }
                },
                replicationMode: {
                  type: 'string',
                  description: 'Optional parameter which specifies the mode to be used for replication. This property is not updatable.',
                  enum: [ 'Full', 'Shallow' ],
                  'x-ms-enum': { name: 'ReplicationMode', modelAsString: true }
                },
                targetExtendedLocations: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'The name of the region.'
                      },
                      extendedLocation: {
                        type: 'object',
                        properties: {
                          name: { type: 'string' },
                          type: {
                            type: 'string',
                            enum: [ 'EdgeZone', 'Unknown' ],
                            'x-ms-enum': {
                              name: 'GalleryExtendedLocationType',
                              modelAsString: true
                            },
                            description: 'It is type of the extended location.'
                          }
                        },
                        description: 'The name of the extended location.'
                      },
                      extendedLocationReplicaCount: {
                        type: 'integer',
                        format: 'int32',
                        description: 'The number of replicas of the Image Version to be created per extended location. This property is updatable.'
                      },
                      storageAccountType: {
                        type: 'string',
                        description: 'Specifies the storage account type to be used to store the image. This property is not updatable.',
                        enum: [
                          'Standard_LRS',
                          'Standard_ZRS',
                          'Premium_LRS'
                        ],
                        'x-ms-enum': {
                          name: 'StorageAccountType',
                          modelAsString: true
                        }
                      },
                      encryption: {
                        properties: {
                          osDiskImage: {
                            type: 'object',
                            properties: {
                              securityProfile: {
                                type: 'object',
                                description: 'This property specifies the security profile of an OS disk image.',
                                properties: {
                                  confidentialVMEncryptionType: {
                                    type: 'string',
                                    description: 'confidential VM encryption types',
                                    enum: [
                                      'EncryptedVMGuestStateOnlyWithPmk',
                                      'EncryptedWithPmk',
                                      'EncryptedWithCmk'
                                    ],
                                    'x-ms-enum': {
                                      name: 'ConfidentialVMEncryptionType',
                                      modelAsString: true
                                    }
                                  },
                                  secureVMDiskEncryptionSetId: {
                                    type: 'string',
                                    description: 'secure VM disk encryption set id'
                                  }
                                }
                              }
                            },
                            allOf: [
                              {
                                properties: {
                                  diskEncryptionSetId: {
                                    type: 'string',
                                    description: 'A relative URI containing the resource ID of the disk encryption set.'
                                  }
                                },
                                description: 'This is the disk image encryption base class.'
                              }
                            ],
                            description: 'Contains encryption settings for an OS disk image.'
                          },
                          dataDiskImages: {
                            type: 'array',
                            items: {
                              properties: {
                                lun: {
                                  type: 'integer',
                                  format: 'int32',
                                  description: 'This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    diskEncryptionSetId: {
                                      type: 'string',
                                      description: 'A relative URI containing the resource ID of the disk encryption set.'
                                    }
                                  },
                                  description: 'This is the disk image encryption base class.'
                                }
                              ],
                              required: [ 'lun' ],
                              description: 'Contains encryption settings for a data disk image.'
                            },
                            'x-ms-identifiers': [ 'lun' ],
                            description: 'A list of encryption specifications for data disk images.'
                          }
                        },
                        description: 'Optional. Allows users to provide customer managed keys for encrypting the OS and data disks in the gallery artifact.'
                      }
                    }
                  },
                  'x-ms-identifiers': [ 'name', 'extendedLocation/name' ],
                  description: 'The target extended locations where the Image Version is going to be replicated to. This property is updatable.'
                }
              },
              description: 'Describes the basic gallery artifact publishing profile.'
            }
          ],
          description: 'The publishing profile of a gallery image Version.'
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
        storageProfile: {
          properties: {
            source: {
              properties: {
                id: {
                  type: 'string',
                  description: 'The id of the gallery artifact version source. Can specify a disk uri, snapshot uri, user image or storage account resource.'
                },
                uri: {
                  type: 'string',
                  description: 'The uri of the gallery artifact version source. Currently used to specify vhd/blob source.'
                }
              },
              description: 'The gallery artifact version source.'
            },
            osDiskImage: {
              allOf: [
                {
                  properties: {
                    sizeInGB: {
                      readOnly: true,
                      type: 'integer',
                      format: 'int32',
                      description: 'This property indicates the size of the VHD to be created.'
                    },
                    hostCaching: {
                      type: 'string',
                      description: &quot;The host caching of the disk. Valid values are 'None', 'ReadOnly', and 'ReadWrite'&quot;,
                      enum: [ 'None', 'ReadOnly', 'ReadWrite' ],
                      'x-ms-enum': { name: 'HostCaching', modelAsString: false }
                    },
                    source: {
                      properties: {
                        id: {
                          type: 'string',
                          description: 'The id of the gallery artifact version source. Can specify a disk uri, snapshot uri, user image or storage account resource.'
                        },
                        uri: {
                          type: 'string',
                          description: 'The uri of the gallery artifact version source. Currently used to specify vhd/blob source.'
                        }
                      },
                      description: 'The gallery artifact version source.'
                    }
                  },
                  description: 'This is the disk image base class.'
                }
              ],
              description: 'This is the OS disk image.'
            },
            dataDiskImages: {
              type: 'array',
              items: {
                properties: {
                  lun: {
                    type: 'integer',
                    format: 'int32',
                    description: 'This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.'
                  }
                },
                allOf: [
                  {
                    properties: {
                      sizeInGB: {
                        readOnly: true,
                        type: 'integer',
                        format: 'int32',
                        description: 'This property indicates the size of the VHD to be created.'
                      },
                      hostCaching: {
                        type: 'string',
                        description: &quot;The host caching of the disk. Valid values are 'None', 'ReadOnly', and 'ReadWrite'&quot;,
                        enum: [ 'None', 'ReadOnly', 'ReadWrite' ],
                        'x-ms-enum': { name: 'HostCaching', modelAsString: false }
                      },
                      source: {
                        properties: {
                          id: {
                            type: 'string',
                            description: 'The id of the gallery artifact version source. Can specify a disk uri, snapshot uri, user image or storage account resource.'
                          },
                          uri: {
                            type: 'string',
                            description: 'The uri of the gallery artifact version source. Currently used to specify vhd/blob source.'
                          }
                        },
                        description: 'The gallery artifact version source.'
                      }
                    },
                    description: 'This is the disk image base class.'
                  }
                ],
                required: [ 'lun' ],
                description: 'This is the data disk image.'
              },
              'x-ms-identifiers': [ 'lun' ],
              description: 'A list of data disk images.'
            }
          },
          description: 'This is the storage profile of a Gallery Image Version.'
        },
        replicationStatus: {
          readOnly: true,
          properties: {
            aggregatedState: {
              readOnly: true,
              type: 'string',
              description: 'This is the aggregated replication status based on all the regional replication status flags.',
              enum: [ 'Unknown', 'InProgress', 'Completed', 'Failed' ],
              'x-ms-enum': {
                name: 'AggregatedReplicationState',
                modelAsString: true
              }
            },
            summary: {
              readOnly: true,
              type: 'array',
              items: {
                properties: {
                  region: {
                    readOnly: true,
                    type: 'string',
                    description: 'The region to which the gallery image version is being replicated to.'
                  },
                  state: {
                    readOnly: true,
                    type: 'string',
                    description: 'This is the regional replication state.',
                    enum: [ 'Unknown', 'Replicating', 'Completed', 'Failed' ],
                    'x-ms-enum': { name: 'ReplicationState', modelAsString: true }
                  },
                  details: {
                    readOnly: true,
                    type: 'string',
                    description: 'The details of the replication status.'
                  },
                  progress: {
                    readOnly: true,
                    type: 'integer',
                    format: 'int32',
                    description: 'It indicates progress of the replication job.'
                  }
                },
                description: 'This is the regional replication status.'
              },
              'x-ms-identifiers': [ 'region' ],
              description: 'This is a summary of replication status for each region.'
            }
          },
          description: 'This is the replication status of the gallery image version.'
        }
      },
      required: [ 'storageProfile' ],
      description: 'Describes the properties of a gallery image version.'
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
  description: 'Specifies information about the gallery image version that you want to create or update.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        publishingProfile: {
          allOf: [
            {
              properties: {
                targetRegions: {
                  type: 'array',
                  items: {
                    properties: {
                      name: {
                        type: 'string',
                        description: 'The name of the region.'
                      },
                      regionalReplicaCount: {
                        type: 'integer',
                        format: 'int32',
                        description: 'The number of replicas of the Image Version to be created per region. This property is updatable.'
                      },
                      storageAccountType: {
                        type: 'string',
                        description: 'Specifies the storage account type to be used to store the image. This property is not updatable.',
                        enum: [
                          'Standard_LRS',
                          'Standard_ZRS',
                          'Premium_LRS'
                        ],
                        'x-ms-enum': {
                          name: 'StorageAccountType',
                          modelAsString: true
                        }
                      },
                      encryption: {
                        properties: {
                          osDiskImage: {
                            type: 'object',
                            properties: {
                              securityProfile: {
                                type: 'object',
                                description: 'This property specifies the security profile of an OS disk image.',
                                properties: {
                                  confidentialVMEncryptionType: {
                                    type: 'string',
                                    description: 'confidential VM encryption types',
                                    enum: [
                                      'EncryptedVMGuestStateOnlyWithPmk',
                                      'EncryptedWithPmk',
                                      'EncryptedWithCmk'
                                    ],
                                    'x-ms-enum': {
                                      name: 'ConfidentialVMEncryptionType',
                                      modelAsString: true
                                    }
                                  },
                                  secureVMDiskEncryptionSetId: {
                                    type: 'string',
                                    description: 'secure VM disk encryption set id'
                                  }
                                }
                              }
                            },
                            allOf: [
                              {
                                properties: {
                                  diskEncryptionSetId: {
                                    type: 'string',
                                    description: 'A relative URI containing the resource ID of the disk encryption set.'
                                  }
                                },
                                description: 'This is the disk image encryption base class.'
                              }
                            ],
                            description: 'Contains encryption settings for an OS disk image.'
                          },
                          dataDiskImages: {
                            type: 'array',
                            items: {
                              properties: {
                                lun: {
                                  type: 'integer',
                                  format: 'int32',
                                  description: 'This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    diskEncryptionSetId: {
                                      type: 'string',
                                      description: 'A relative URI containing the resource ID of the disk encryption set.'
                                    }
                                  },
                                  description: 'This is the disk image encryption base class.'
                                }
                              ],
                              required: [ 'lun' ],
                              description: 'Contains encryption settings for a data disk image.'
                            },
                            'x-ms-identifiers': [ 'lun' ],
                            description: 'A list of encryption specifications for data disk images.'
                          }
                        },
                        description: 'Optional. Allows users to provide customer managed keys for encrypting the OS and data disks in the gallery artifact.'
                      }
                    },
                    required: [ 'name' ],
                    description: 'Describes the target region information.'
                  },
                  'x-ms-identifiers': [ 'name' ],
                  description: 'The target regions where the Image Version is going to be replicated to. This property is updatable.'
                },
                replicaCount: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The number of replicas of the Image Version to be created per region. This property would take effect for a region when regionalReplicaCount is not specified. This property is updatable.'
                },
                excludeFromLatest: {
                  type: 'boolean',
                  description: "If set to true, Virtual Machines deployed from the latest version of the Image Definition won't use this Image Version."
                },
                publishedDate: {
                  readOnly: true,
                  type: 'string',
                  format: 'date-time',
                  description: 'The timestamp for when the gallery image version is published.'
                },
                endOfLifeDate: {
                  type: 'string',
                  format: 'date-time',
                  description: 'The end of life date of the gallery image version. This property can be used for decommissioning purposes. This property is updatable.'
                },
                storageAccountType: {
                  type: 'string',
                  description: 'Specifies the storage account type to be used to store the image. This property is not updatable.',
                  enum: [ 'Standard_LRS', 'Standard_ZRS', 'Premium_LRS' ],
                  'x-ms-enum': { name: 'StorageAccountType', modelAsString: true }
                },
                replicationMode: {
                  type: 'string',
                  description: 'Optional parameter which specifies the mode to be used for replication. This property is not updatable.',
                  enum: [ 'Full', 'Shallow' ],
                  'x-ms-enum': { name: 'ReplicationMode', modelAsString: true }
                },
                targetExtendedLocations: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'The name of the region.'
                      },
                      extendedLocation: {
                        type: 'object',
                        properties: {
                          name: { type: 'string' },
                          type: {
                            type: 'string',
                            enum: [ 'EdgeZone', 'Unknown' ],
                            'x-ms-enum': {
                              name: 'GalleryExtendedLocationType',
                              modelAsString: true
                            },
                            description: 'It is type of the extended location.'
                          }
                        },
                        description: 'The name of the extended location.'
                      },
                      extendedLocationReplicaCount: {
                        type: 'integer',
                        format: 'int32',
                        description: 'The number of replicas of the Image Version to be created per extended location. This property is updatable.'
                      },
                      storageAccountType: {
                        type: 'string',
                        description: 'Specifies the storage account type to be used to store the image. This property is not updatable.',
                        enum: [
                          'Standard_LRS',
                          'Standard_ZRS',
                          'Premium_LRS'
                        ],
                        'x-ms-enum': {
                          name: 'StorageAccountType',
                          modelAsString: true
                        }
                      },
                      encryption: {
                        properties: {
                          osDiskImage: {
                            type: 'object',
                            properties: {
                              securityProfile: {
                                type: 'object',
                                description: 'This property specifies the security profile of an OS disk image.',
                                properties: {
                                  confidentialVMEncryptionType: {
                                    type: 'string',
                                    description: 'confidential VM encryption types',
                                    enum: [
                                      'EncryptedVMGuestStateOnlyWithPmk',
                                      'EncryptedWithPmk',
                                      'EncryptedWithCmk'
                                    ],
                                    'x-ms-enum': {
                                      name: 'ConfidentialVMEncryptionType',
                                      modelAsString: true
                                    }
                                  },
                                  secureVMDiskEncryptionSetId: {
                                    type: 'string',
                                    description: 'secure VM disk encryption set id'
                                  }
                                }
                              }
                            },
                            allOf: [
                              {
                                properties: {
                                  diskEncryptionSetId: {
                                    type: 'string',
                                    description: 'A relative URI containing the resource ID of the disk encryption set.'
                                  }
                                },
                                description: 'This is the disk image encryption base class.'
                              }
                            ],
                            description: 'Contains encryption settings for an OS disk image.'
                          },
                          dataDiskImages: {
                            type: 'array',
                            items: {
                              properties: {
                                lun: {
                                  type: 'integer',
                                  format: 'int32',
                                  description: 'This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    diskEncryptionSetId: {
                                      type: 'string',
                                      description: 'A relative URI containing the resource ID of the disk encryption set.'
                                    }
                                  },
                                  description: 'This is the disk image encryption base class.'
                                }
                              ],
                              required: [ 'lun' ],
                              description: 'Contains encryption settings for a data disk image.'
                            },
                            'x-ms-identifiers': [ 'lun' ],
                            description: 'A list of encryption specifications for data disk images.'
                          }
                        },
                        description: 'Optional. Allows users to provide customer managed keys for encrypting the OS and data disks in the gallery artifact.'
                      }
                    }
                  },
                  'x-ms-identifiers': [ 'name', 'extendedLocation/name' ],
                  description: 'The target extended locations where the Image Version is going to be replicated to. This property is updatable.'
                }
              },
              description: 'Describes the basic gallery artifact publishing profile.'
            }
          ],
          description: 'The publishing profile of a gallery image Version.'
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
        storageProfile: {
          properties: {
            source: {
              properties: {
                id: {
                  type: 'string',
                  description: 'The id of the gallery artifact version source. Can specify a disk uri, snapshot uri, user image or storage account resource.'
                },
                uri: {
                  type: 'string',
                  description: 'The uri of the gallery artifact version source. Currently used to specify vhd/blob source.'
                }
              },
              description: 'The gallery artifact version source.'
            },
            osDiskImage: {
              allOf: [
                {
                  properties: {
                    sizeInGB: {
                      readOnly: true,
                      type: 'integer',
                      format: 'int32',
                      description: 'This property indicates the size of the VHD to be created.'
                    },
                    hostCaching: {
                      type: 'string',
                      description: "The host caching of the disk. Valid values are 'None', 'ReadOnly', and 'ReadWrite'",
                      enum: [ 'None', 'ReadOnly', 'ReadWrite' ],
                      'x-ms-enum': { name: 'HostCaching', modelAsString: false }
                    },
                    source: {
                      properties: {
                        id: {
                          type: 'string',
                          description: 'The id of the gallery artifact version source. Can specify a disk uri, snapshot uri, user image or storage account resource.'
                        },
                        uri: {
                          type: 'string',
                          description: 'The uri of the gallery artifact version source. Currently used to specify vhd/blob source.'
                        }
                      },
                      description: 'The gallery artifact version source.'
                    }
                  },
                  description: 'This is the disk image base class.'
                }
              ],
              description: 'This is the OS disk image.'
            },
            dataDiskImages: {
              type: 'array',
              items: {
                properties: {
                  lun: {
                    type: 'integer',
                    format: 'int32',
                    description: 'This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.'
                  }
                },
                allOf: [
                  {
                    properties: {
                      sizeInGB: {
                        readOnly: true,
                        type: 'integer',
                        format: 'int32',
                        description: 'This property indicates the size of the VHD to be created.'
                      },
                      hostCaching: {
                        type: 'string',
                        description: "The host caching of the disk. Valid values are 'None', 'ReadOnly', and 'ReadWrite'",
                        enum: [ 'None', 'ReadOnly', 'ReadWrite' ],
                        'x-ms-enum': { name: 'HostCaching', modelAsString: false }
                      },
                      source: {
                        properties: {
                          id: {
                            type: 'string',
                            description: 'The id of the gallery artifact version source. Can specify a disk uri, snapshot uri, user image or storage account resource.'
                          },
                          uri: {
                            type: 'string',
                            description: 'The uri of the gallery artifact version source. Currently used to specify vhd/blob source.'
                          }
                        },
                        description: 'The gallery artifact version source.'
                      }
                    },
                    description: 'This is the disk image base class.'
                  }
                ],
                required: [ 'lun' ],
                description: 'This is the data disk image.'
              },
              'x-ms-identifiers': [ 'lun' ],
              description: 'A list of data disk images.'
            }
          },
          description: 'This is the storage profile of a Gallery Image Version.'
        },
        replicationStatus: {
          readOnly: true,
          properties: {
            aggregatedState: {
              readOnly: true,
              type: 'string',
              description: 'This is the aggregated replication status based on all the regional replication status flags.',
              enum: [ 'Unknown', 'InProgress', 'Completed', 'Failed' ],
              'x-ms-enum': {
                name: 'AggregatedReplicationState',
                modelAsString: true
              }
            },
            summary: {
              readOnly: true,
              type: 'array',
              items: {
                properties: {
                  region: {
                    readOnly: true,
                    type: 'string',
                    description: 'The region to which the gallery image version is being replicated to.'
                  },
                  state: {
                    readOnly: true,
                    type: 'string',
                    description: 'This is the regional replication state.',
                    enum: [ 'Unknown', 'Replicating', 'Completed', 'Failed' ],
                    'x-ms-enum': { name: 'ReplicationState', modelAsString: true }
                  },
                  details: {
                    readOnly: true,
                    type: 'string',
                    description: 'The details of the replication status.'
                  },
                  progress: {
                    readOnly: true,
                    type: 'integer',
                    format: 'int32',
                    description: 'It indicates progress of the replication job.'
                  }
                },
                description: 'This is the regional replication status.'
              },
              'x-ms-identifiers': [ 'region' ],
              description: 'This is a summary of replication status for each region.'
            }
          },
          description: 'This is the replication status of the gallery image version.'
        }
      },
      required: [ 'storageProfile' ],
      description: 'Describes the properties of a gallery image version.'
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
  description: 'Specifies information about the gallery image version that you want to create or update.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-03</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/GalleryRP/stable/2022-01-03/gallery.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
