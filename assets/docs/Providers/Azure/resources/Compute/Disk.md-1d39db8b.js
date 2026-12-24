// docs/Providers/Azure/resources/Compute/Disk.md
var frontmatter = {
	"id": "Disk",
	"title": "Disk"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Create an empty managed disk.",
				"id": "create-an-empty-managed-disk",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk from a platform image.",
				"id": "create-a-managed-disk-from-a-platform-image",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk from an existing managed disk in the same or different subscription.",
				"id": "create-a-managed-disk-from-an-existing-managed-disk-in-the-same-or-different-subscription",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk by importing an unmanaged blob from the same subscription.",
				"id": "create-a-managed-disk-by-importing-an-unmanaged-blob-from-the-same-subscription",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk by importing an unmanaged blob from a different subscription.",
				"id": "create-a-managed-disk-by-importing-an-unmanaged-blob-from-a-different-subscription",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk by copying a snapshot.",
				"id": "create-a-managed-disk-by-copying-a-snapshot",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed upload disk.",
				"id": "create-a-managed-upload-disk",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk and associate with disk access resource.",
				"id": "create-a-managed-disk-and-associate-with-disk-access-resource",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk with dataAccessAuthMode",
				"id": "create-a-managed-disk-with-data-access-auth-mode",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk and associate with disk encryption set.",
				"id": "create-a-managed-disk-and-associate-with-disk-encryption-set",
				"level": 3,
				"children": []
			},
			{
				"value": "Create an ultra managed disk with logicalSectorSize 512E",
				"id": "create-an-ultra-managed-disk-with-logical-sector-size-512-e",
				"level": 3,
				"children": []
			},
			{
				"value": "Create an empty managed disk in extended location.",
				"id": "create-an-empty-managed-disk-in-extended-location",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk with ssd zrs account type.",
				"id": "create-a-managed-disk-with-ssd-zrs-account-type",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk with premium v2 account type.",
				"id": "create-a-managed-disk-with-premium-v2-account-type",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk with security profile",
				"id": "create-a-managed-disk-with-security-profile",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk from ImportSecure create option",
				"id": "create-a-managed-disk-from-import-secure-create-option",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk from UploadPreparedSecure create option",
				"id": "create-a-managed-disk-from-upload-prepared-secure-create-option",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a confidential VM supported disk encrypted with customer managed key",
				"id": "create-a-confidential-vm-supported-disk-encrypted-with-customer-managed-key",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk from an Azure Compute Gallery image.",
				"id": "create-a-managed-disk-from-an-azure-compute-gallery-image",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk from an Azure Compute Gallery direct shared image.",
				"id": "create-a-managed-disk-from-an-azure-compute-gallery-direct-shared-image",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a managed disk from an Azure Compute Gallery community image.",
				"id": "create-a-managed-disk-from-an-azure-compute-gallery-community-image",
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
var contentHtml = `<h1 id="disk">Disk</h1>
<p>Provides a <strong>Disk</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-an-empty-managed-disk">Create an empty managed disk.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: { creationData: { createOption: &quot;Empty&quot; }, diskSizeGB: 200 },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">creationData</span>: { <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span> }, <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">200</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-from-a-platform-image">Create a managed disk from a platform image.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        osType: &quot;Windows&quot;,
        creationData: {
          createOption: &quot;FromImage&quot;,
          imageReference: {
            id: &quot;/Subscriptions/{subscriptionId}/Providers/Microsoft.Compute/Locations/westus/Publishers/{publisher}/ArtifactTypes/VMImage/Offers/{offer}/Skus/{sku}/Versions/1.0.0&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">osType</span>: <span class="hljs-string">"Windows"</span>,
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/Subscriptions/{subscriptionId}/Providers/Microsoft.Compute/Locations/westus/Publishers/{publisher}/ArtifactTypes/VMImage/Offers/{offer}/Skus/{sku}/Versions/1.0.0"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-from-an-existing-managed-disk-in-the-same-or-different-subscription">Create a managed disk from an existing managed disk in the same or different subscription.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        creationData: {
          createOption: &quot;Copy&quot;,
          sourceResourceId:
            &quot;subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/myDisk1&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Copy"</span>,
          <span class="hljs-attr">sourceResourceId</span>:
            <span class="hljs-string">"subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/myDisk1"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-by-importing-an-unmanaged-blob-from-the-same-subscription">Create a managed disk by importing an unmanaged blob from the same subscription.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        creationData: {
          createOption: &quot;Import&quot;,
          sourceUri:
            &quot;https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Import"</span>,
          <span class="hljs-attr">sourceUri</span>:
            <span class="hljs-string">"https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-by-importing-an-unmanaged-blob-from-a-different-subscription">Create a managed disk by importing an unmanaged blob from a different subscription.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        creationData: {
          createOption: &quot;Import&quot;,
          storageAccountId:
            &quot;subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Storage/storageAccounts/myStorageAccount&quot;,
          sourceUri:
            &quot;https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Import"</span>,
          <span class="hljs-attr">storageAccountId</span>:
            <span class="hljs-string">"subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Storage/storageAccounts/myStorageAccount"</span>,
          <span class="hljs-attr">sourceUri</span>:
            <span class="hljs-string">"https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-by-copying-a-snapshot">Create a managed disk by copying a snapshot.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        creationData: {
          createOption: &quot;Copy&quot;,
          sourceResourceId:
            &quot;subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/snapshots/mySnapshot&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Copy"</span>,
          <span class="hljs-attr">sourceResourceId</span>:
            <span class="hljs-string">"subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/snapshots/mySnapshot"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-upload-disk">Create a managed upload disk.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        creationData: { createOption: &quot;Upload&quot;, uploadSizeBytes: 10737418752 },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: { <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Upload"</span>, <span class="hljs-attr">uploadSizeBytes</span>: <span class="hljs-number">10737418752</span> },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-and-associate-with-disk-access-resource">Create a managed disk and associate with disk access resource.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        creationData: { createOption: &quot;Empty&quot; },
        diskSizeGB: 200,
        networkAccessPolicy: &quot;AllowPrivate&quot;,
        diskAccessId:
          &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskAccesses/{existing-diskAccess-name}&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: { <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span> },
        <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">200</span>,
        <span class="hljs-attr">networkAccessPolicy</span>: <span class="hljs-string">"AllowPrivate"</span>,
        <span class="hljs-attr">diskAccessId</span>:
          <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskAccesses/{existing-diskAccess-name}"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-with-data-access-auth-mode">Create a managed disk with dataAccessAuthMode</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        creationData: { createOption: &quot;Empty&quot; },
        diskSizeGB: 200,
        dataAccessAuthMode: &quot;AzureActiveDirectory&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: { <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span> },
        <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">200</span>,
        <span class="hljs-attr">dataAccessAuthMode</span>: <span class="hljs-string">"AzureActiveDirectory"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-and-associate-with-disk-encryption-set">Create a managed disk and associate with disk encryption set.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        creationData: { createOption: &quot;Empty&quot; },
        diskSizeGB: 200,
        encryption: {
          diskEncryptionSetId:
            &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: { <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span> },
        <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">200</span>,
        <span class="hljs-attr">encryption</span>: {
          <span class="hljs-attr">diskEncryptionSetId</span>:
            <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-an-ultra-managed-disk-with-logical-sector-size-512-e">Create an ultra managed disk with logicalSectorSize 512E</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      sku: { name: &quot;UltraSSD_LRS&quot; },
      properties: {
        creationData: { createOption: &quot;Empty&quot;, logicalSectorSize: 512 },
        diskSizeGB: 200,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"UltraSSD_LRS"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: { <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span>, <span class="hljs-attr">logicalSectorSize</span>: <span class="hljs-number">512</span> },
        <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">200</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-an-empty-managed-disk-in-extended-location">Create an empty managed disk in extended location.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      extendedLocation: { type: &quot;EdgeZone&quot;, name: &quot;{edge-zone-id}&quot; },
      properties: { creationData: { createOption: &quot;Empty&quot; }, diskSizeGB: 200 },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">extendedLocation</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"EdgeZone"</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"{edge-zone-id}"</span> },
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">creationData</span>: { <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span> }, <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">200</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-with-ssd-zrs-account-type">Create a managed disk with ssd zrs account type.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      sku: { name: &quot;Premium_ZRS&quot; },
      properties: { creationData: { createOption: &quot;Empty&quot; }, diskSizeGB: 200 },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"Premium_ZRS"</span> },
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">creationData</span>: { <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span> }, <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">200</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-with-premium-v2-account-type">Create a managed disk with premium v2 account type.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      sku: { name: &quot;PremiumV2_LRS&quot; },
      properties: {
        creationData: { createOption: &quot;Empty&quot; },
        diskSizeGB: 200,
        diskIOPSReadWrite: 125,
        diskMBpsReadWrite: 3000,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"PremiumV2_LRS"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: { <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span> },
        <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">200</span>,
        <span class="hljs-attr">diskIOPSReadWrite</span>: <span class="hljs-number">125</span>,
        <span class="hljs-attr">diskMBpsReadWrite</span>: <span class="hljs-number">3000</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-with-security-profile">Create a managed disk with security profile</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;North Central US&quot;,
      properties: {
        osType: &quot;Windows&quot;,
        securityProfile: { securityType: &quot;TrustedLaunch&quot; },
        creationData: {
          createOption: &quot;FromImage&quot;,
          imageReference: {
            id: &quot;/Subscriptions/{subscriptionId}/Providers/Microsoft.Compute/Locations/uswest/Publishers/Microsoft/ArtifactTypes/VMImage/Offers/{offer}&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"North Central US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">osType</span>: <span class="hljs-string">"Windows"</span>,
        <span class="hljs-attr">securityProfile</span>: { <span class="hljs-attr">securityType</span>: <span class="hljs-string">"TrustedLaunch"</span> },
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/Subscriptions/{subscriptionId}/Providers/Microsoft.Compute/Locations/uswest/Publishers/Microsoft/ArtifactTypes/VMImage/Offers/{offer}"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-from-import-secure-create-option">Create a managed disk from ImportSecure create option</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        osType: &quot;Windows&quot;,
        securityProfile: {
          securityType:
            &quot;ConfidentialVM_VMGuestStateOnlyEncryptedWithPlatformKey&quot;,
        },
        creationData: {
          createOption: &quot;ImportSecure&quot;,
          storageAccountId:
            &quot;subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Storage/storageAccounts/myStorageAccount&quot;,
          sourceUri:
            &quot;https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd&quot;,
          securityDataUri:
            &quot;https://mystorageaccount.blob.core.windows.net/osimages/vmgs.vhd&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">osType</span>: <span class="hljs-string">"Windows"</span>,
        <span class="hljs-attr">securityProfile</span>: {
          <span class="hljs-attr">securityType</span>:
            <span class="hljs-string">"ConfidentialVM_VMGuestStateOnlyEncryptedWithPlatformKey"</span>,
        },
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"ImportSecure"</span>,
          <span class="hljs-attr">storageAccountId</span>:
            <span class="hljs-string">"subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Storage/storageAccounts/myStorageAccount"</span>,
          <span class="hljs-attr">sourceUri</span>:
            <span class="hljs-string">"https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd"</span>,
          <span class="hljs-attr">securityDataUri</span>:
            <span class="hljs-string">"https://mystorageaccount.blob.core.windows.net/osimages/vmgs.vhd"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-from-upload-prepared-secure-create-option">Create a managed disk from UploadPreparedSecure create option</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        osType: &quot;Windows&quot;,
        securityProfile: { securityType: &quot;TrustedLaunch&quot; },
        creationData: {
          createOption: &quot;UploadPreparedSecure&quot;,
          uploadSizeBytes: 10737418752,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">osType</span>: <span class="hljs-string">"Windows"</span>,
        <span class="hljs-attr">securityProfile</span>: { <span class="hljs-attr">securityType</span>: <span class="hljs-string">"TrustedLaunch"</span> },
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"UploadPreparedSecure"</span>,
          <span class="hljs-attr">uploadSizeBytes</span>: <span class="hljs-number">10737418752</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-confidential-vm-supported-disk-encrypted-with-customer-managed-key">Create a confidential VM supported disk encrypted with customer managed key</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        osType: &quot;Windows&quot;,
        securityProfile: {
          securityType: &quot;ConfidentialVM_DiskEncryptedWithCustomerKey&quot;,
          secureVMDiskEncryptionSetId:
            &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{diskEncryptionSetName}&quot;,
        },
        creationData: {
          createOption: &quot;FromImage&quot;,
          imageReference: {
            id: &quot;/Subscriptions/{subscriptionId}/Providers/Microsoft.Compute/Locations/westus/Publishers/{publisher}/ArtifactTypes/VMImage/Offers/{offer}/Skus/{sku}/Versions/1.0.0&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">osType</span>: <span class="hljs-string">"Windows"</span>,
        <span class="hljs-attr">securityProfile</span>: {
          <span class="hljs-attr">securityType</span>: <span class="hljs-string">"ConfidentialVM_DiskEncryptedWithCustomerKey"</span>,
          <span class="hljs-attr">secureVMDiskEncryptionSetId</span>:
            <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{diskEncryptionSetName}"</span>,
        },
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/Subscriptions/{subscriptionId}/Providers/Microsoft.Compute/Locations/westus/Publishers/{publisher}/ArtifactTypes/VMImage/Offers/{offer}/Skus/{sku}/Versions/1.0.0"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-from-an-azure-compute-gallery-image">Create a managed disk from an Azure Compute Gallery image.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        osType: &quot;Windows&quot;,
        creationData: {
          createOption: &quot;FromImage&quot;,
          galleryImageReference: {
            id: &quot;/Subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/Providers/Microsoft.Compute/Galleries/{galleryName}/Images/{imageName}/Versions/1.0.0&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">osType</span>: <span class="hljs-string">"Windows"</span>,
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          <span class="hljs-attr">galleryImageReference</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/Subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/Providers/Microsoft.Compute/Galleries/{galleryName}/Images/{imageName}/Versions/1.0.0"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-from-an-azure-compute-gallery-direct-shared-image">Create a managed disk from an Azure Compute Gallery direct shared image.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        osType: &quot;Windows&quot;,
        creationData: {
          createOption: &quot;FromImage&quot;,
          galleryImageReference: {
            sharedGalleryImageId:
              &quot;/SharedGalleries/{sharedGalleryUniqueName}/Images/{imageName}/Versions/1.0.0&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">osType</span>: <span class="hljs-string">"Windows"</span>,
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          <span class="hljs-attr">galleryImageReference</span>: {
            <span class="hljs-attr">sharedGalleryImageId</span>:
              <span class="hljs-string">"/SharedGalleries/{sharedGalleryUniqueName}/Images/{imageName}/Versions/1.0.0"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-managed-disk-from-an-azure-compute-gallery-community-image">Create a managed disk from an Azure Compute Gallery community image.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Disk&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDisk&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        osType: &quot;Windows&quot;,
        creationData: {
          createOption: &quot;FromImage&quot;,
          galleryImageReference: {
            communityGalleryImageId:
              &quot;/CommunityGalleries/{communityGalleryPublicGalleryName}/Images/{imageName}/Versions/1.0.0&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Disk"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDisk"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">osType</span>: <span class="hljs-string">"Windows"</span>,
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          <span class="hljs-attr">galleryImageReference</span>: {
            <span class="hljs-attr">communityGalleryImageId</span>:
              <span class="hljs-string">"/CommunityGalleries/{communityGalleryPublicGalleryName}/Images/{imageName}/Versions/1.0.0"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Storage/StorageAccount.md">StorageAccount</a></li>
<li><a href="../Compute/Image.md">Image</a></li>
<li><a href="../Compute/DiskEncryptionSet.md">DiskEncryptionSet</a></li>
<li><a href="../Compute/DiskAccess.md">DiskAccess</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    managedBy: {
      readOnly: true,
      type: 'string',
      description: 'A relative URI containing the ID of the VM that has the disk attached.'
    },
    managedByExtended: {
      readOnly: true,
      type: 'array',
      items: { type: 'string' },
      description: 'List of relative URIs containing the IDs of the VMs that have the disk attached. maxShares should be set to a value greater than one for disks to allow attaching them to multiple VMs.'
    },
    sku: {
      properties: {
        name: {
          type: 'string',
          enum: [
            'Standard_LRS',
            'Premium_LRS',
            'StandardSSD_LRS',
            'UltraSSD_LRS',
            'Premium_ZRS',
            'StandardSSD_ZRS',
            'PremiumV2_LRS'
          ],
          'x-ms-enum': {
            name: 'DiskStorageAccountTypes',
            modelAsString: true,
            values: [
              {
                value: 'Standard_LRS',
                description: 'Standard HDD locally redundant storage. Best for backup, non-critical, and infrequent access.'
              },
              {
                value: 'Premium_LRS',
                description: 'Premium SSD locally redundant storage. Best for production and performance sensitive workloads.'
              },
              {
                value: 'StandardSSD_LRS',
                description: 'Standard SSD locally redundant storage. Best for web servers, lightly used enterprise applications and dev/test.'
              },
              {
                value: 'UltraSSD_LRS',
                description: 'Ultra SSD locally redundant storage. Best for IO-intensive workloads such as SAP HANA, top tier databases (for example, SQL, Oracle), and other transaction-heavy workloads.'
              },
              {
                value: 'Premium_ZRS',
                description: 'Premium SSD zone redundant storage. Best for the production workloads that need storage resiliency against zone failures.'
              },
              {
                value: 'StandardSSD_ZRS',
                description: 'Standard SSD zone redundant storage. Best for web servers, lightly used enterprise applications and dev/test that need storage resiliency against zone failures.'
              },
              {
                value: 'PremiumV2_LRS',
                description: 'Premium SSD v2 locally redundant storage. Best for production and performance-sensitive workloads that consistently require low latency and high IOPS and throughput.'
              }
            ]
          },
          description: 'The sku name.'
        },
        tier: {
          type: 'string',
          readOnly: true,
          description: 'The sku tier.'
        }
      },
      description: 'The disks sku name. Can be Standard_LRS, Premium_LRS, StandardSSD_LRS, UltraSSD_LRS, Premium_ZRS, StandardSSD_ZRS, or PremiumV2_LRS.'
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'The Logical zone list for Disk.'
    },
    extendedLocation: {
      description: 'The extended location where the disk will be created. Extended location cannot be changed.',
      properties: {
        name: {
          type: 'string',
          description: 'The name of the extended location.'
        },
        type: {
          description: 'The type of the extended location.',
          type: 'string',
          enum: [ 'EdgeZone' ],
          'x-ms-enum': { name: 'ExtendedLocationTypes', modelAsString: true }
        }
      }
    },
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        timeCreated: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'The time when the disk was created.'
        },
        osType: {
          type: 'string',
          description: 'The Operating System type.',
          enum: [ 'Windows', 'Linux' ],
          'x-ms-enum': { name: 'OperatingSystemTypes', modelAsString: false }
        },
        hyperVGeneration: {
          type: 'string',
          description: 'The hypervisor generation of the Virtual Machine. Applicable to OS disks only.',
          enum: [ 'V1', 'V2' ],
          'x-ms-enum': { name: 'HyperVGeneration', modelAsString: true }
        },
        purchasePlan: {
          description: 'Purchase plan information for the the image from which the OS disk was created. E.g. - {name: 2019-Datacenter, publisher: MicrosoftWindowsServer, product: WindowsServer}',
          properties: {
            name: { type: 'string', description: 'The plan ID.' },
            publisher: { type: 'string', description: 'The publisher ID.' },
            product: {
              type: 'string',
              description: 'Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.'
            },
            promotionCode: {
              type: 'string',
              description: 'The Offer Promotion Code.'
            }
          },
          required: [ 'publisher', 'name', 'product' ]
        },
        supportedCapabilities: {
          description: 'List of supported capabilities for the image from which the OS disk was created.',
          type: 'object',
          properties: {
            acceleratedNetwork: {
              type: 'boolean',
              description: 'True if the image from which the OS disk is created supports accelerated networking.'
            },
            architecture: {
              type: 'string',
              description: 'CPU architecture supported by an OS disk.',
              enum: [ 'x64', 'Arm64' ],
              'x-ms-enum': { name: 'Architecture', modelAsString: true }
            }
          }
        },
        creationData: {
          description: 'Disk source information. CreationData information cannot be changed after the disk has been created.',
          properties: {
            createOption: {
              type: 'string',
              enum: [
                'Empty',
                'Attach',
                'FromImage',
                'Import',
                'Copy',
                'Restore',
                'Upload',
                'CopyStart',
                'ImportSecure',
                'UploadPreparedSecure'
              ],
              'x-ms-enum': {
                name: 'DiskCreateOption',
                modelAsString: true,
                values: [
                  {
                    value: 'Empty',
                    description: 'Create an empty data disk of a size given by diskSizeGB.'
                  },
                  {
                    value: 'Attach',
                    description: 'Disk will be attached to a VM.'
                  },
                  {
                    value: 'FromImage',
                    description: 'Create a new disk from a platform image specified by the given imageReference or galleryImageReference.'
                  },
                  {
                    value: 'Import',
                    description: 'Create a disk by importing from a blob specified by a sourceUri in a storage account specified by storageAccountId.'
                  },
                  {
                    value: 'Copy',
                    description: 'Create a new disk or snapshot by copying from a disk or snapshot specified by the given sourceResourceId.'
                  },
                  {
                    value: 'Restore',
                    description: 'Create a new disk by copying from a backup recovery point.'
                  },
                  {
                    value: 'Upload',
                    description: 'Create a new disk by obtaining a write token and using it to directly upload the contents of the disk.'
                  },
                  {
                    value: 'CopyStart',
                    description: 'Create a new disk by using a deep copy process, where the resource creation is considered complete only after all data has been copied from the source.'
                  },
                  {
                    value: 'ImportSecure',
                    description: 'Similar to Import create option. Create a new Trusted Launch VM or Confidential VM supported disk by importing additional blob for VM guest state specified by securityDataUri in storage account specified by storageAccountId'
                  },
                  {
                    value: 'UploadPreparedSecure',
                    description: 'Similar to Upload create option. Create a new Trusted Launch VM or Confidential VM supported disk and upload using write token in both disk and VM guest state'
                  }
                ]
              },
              description: &quot;This enumerates the possible sources of a disk's creation.&quot;
            },
            storageAccountId: {
              type: 'string',
              description: 'Required if createOption is Import. The Azure Resource Manager identifier of the storage account containing the blob to import as a disk.'
            },
            imageReference: {
              description: 'Disk source information for PIR or user images.',
              properties: {
                id: {
                  type: 'string',
                  description: 'A relative uri containing either a Platform Image Repository, user image, or Azure Compute Gallery image reference.'
                },
                sharedGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a direct shared Azure Compute Gallery image reference.'
                },
                communityGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a community Azure Compute Gallery image reference.'
                },
                lun: {
                  type: 'integer',
                  format: 'int32',
                  description: &quot;If the disk is created from an image's data disk, this is an index that indicates which of the data disks in the image to use. For OS disks, this field is null.&quot;
                }
              }
            },
            galleryImageReference: {
              description: 'Required if creating from a Gallery Image. The id/sharedGalleryImageId/communityGalleryImageId of the ImageDiskReference will be the ARM id of the shared galley image version from which to create a disk.',
              properties: {
                id: {
                  type: 'string',
                  description: 'A relative uri containing either a Platform Image Repository, user image, or Azure Compute Gallery image reference.'
                },
                sharedGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a direct shared Azure Compute Gallery image reference.'
                },
                communityGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a community Azure Compute Gallery image reference.'
                },
                lun: {
                  type: 'integer',
                  format: 'int32',
                  description: &quot;If the disk is created from an image's data disk, this is an index that indicates which of the data disks in the image to use. For OS disks, this field is null.&quot;
                }
              }
            },
            sourceUri: {
              type: 'string',
              description: 'If createOption is Import, this is the URI of a blob to be imported into a managed disk.'
            },
            sourceResourceId: {
              type: 'string',
              description: 'If createOption is Copy, this is the ARM id of the source snapshot or disk.'
            },
            sourceUniqueId: {
              readOnly: true,
              type: 'string',
              description: 'If this field is set, this is the unique id identifying the source of this resource.'
            },
            uploadSizeBytes: {
              type: 'integer',
              format: 'int64',
              description: 'If createOption is Upload, this is the size of the contents of the upload including the VHD footer. This value should be between 20972032 (20 MiB + 512 bytes for the VHD footer) and 35183298347520 bytes (32 TiB + 512 bytes for the VHD footer).'
            },
            logicalSectorSize: {
              type: 'integer',
              format: 'int32',
              description: 'Logical sector size in bytes for Ultra disks. Supported values are 512 ad 4096. 4096 is the default.'
            },
            securityDataUri: {
              type: 'string',
              description: 'If createOption is ImportSecure, this is the URI of a blob to be imported into VM guest state.'
            }
          },
          required: [ 'createOption' ]
        },
        diskSizeGB: {
          type: 'integer',
          format: 'int32',
          description: &quot;If creationData.createOption is Empty, this field is mandatory and it indicates the size of the disk to create. If this field is present for updates or creation with other options, it indicates a resize. Resizes are only allowed if the disk is not attached to a running VM, and can only increase the disk's size.&quot;
        },
        diskSizeBytes: {
          type: 'integer',
          format: 'int64',
          readOnly: true,
          description: 'The size of the disk in bytes. This field is read only.'
        },
        uniqueId: {
          type: 'string',
          readOnly: true,
          description: 'Unique Guid identifying the resource.'
        },
        encryptionSettingsCollection: {
          description: 'Encryption settings collection used for Azure Disk Encryption, can contain multiple encryption settings per disk or snapshot.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Set this flag to true and provide DiskEncryptionKey and optional KeyEncryptionKey to enable encryption. Set this flag to false and remove DiskEncryptionKey and KeyEncryptionKey to disable encryption. If EncryptionSettings is null in the request object, the existing settings remain unchanged.'
            },
            encryptionSettings: {
              type: 'array',
              items: {
                properties: {
                  diskEncryptionKey: {
                    description: 'Key Vault Secret Url and vault id of the disk encryption key',
                    properties: {
                      sourceVault: {
                        description: 'Resource id of the KeyVault containing the key or secret',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        }
                      },
                      secretUrl: {
                        type: 'string',
                        description: 'Url pointing to a key or secret in KeyVault'
                      }
                    },
                    required: [ 'secretUrl', 'sourceVault' ]
                  },
                  keyEncryptionKey: {
                    description: 'Key Vault Key Url and vault id of the key encryption key. KeyEncryptionKey is optional and when provided is used to unwrap the disk encryption key.',
                    properties: {
                      sourceVault: {
                        description: 'Resource id of the KeyVault containing the key or secret',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        }
                      },
                      keyUrl: {
                        type: 'string',
                        description: 'Url pointing to a key or secret in KeyVault'
                      }
                    },
                    required: [ 'keyUrl', 'sourceVault' ]
                  }
                },
                description: 'Encryption settings for one disk volume.'
              },
              'x-ms-identifiers': [ 'diskEncryptionKey/sourceVault/id' ],
              description: 'A collection of encryption settings, one for each disk volume.'
            },
            encryptionSettingsVersion: {
              type: 'string',
              description: &quot;Describes what type of encryption is used for the disks. Once this field is set, it cannot be overwritten. '1.0' corresponds to Azure Disk Encryption with AAD app.'1.1' corresponds to Azure Disk Encryption.&quot;
            }
          },
          required: [ 'enabled' ]
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The disk provisioning state.'
        },
        diskIOPSReadWrite: {
          type: 'integer',
          format: 'int64',
          description: 'The number of IOPS allowed for this disk; only settable for UltraSSD disks. One operation can transfer between 4k and 256k bytes.'
        },
        diskMBpsReadWrite: {
          type: 'integer',
          format: 'int64',
          description: 'The bandwidth allowed for this disk; only settable for UltraSSD disks. MBps means millions of bytes per second - MB here uses the ISO notation, of powers of 10.'
        },
        diskIOPSReadOnly: {
          type: 'integer',
          format: 'int64',
          description: 'The total number of IOPS that will be allowed across all VMs mounting the shared disk as ReadOnly. One operation can transfer between 4k and 256k bytes.'
        },
        diskMBpsReadOnly: {
          type: 'integer',
          format: 'int64',
          description: 'The total throughput (MBps) that will be allowed across all VMs mounting the shared disk as ReadOnly. MBps means millions of bytes per second - MB here uses the ISO notation, of powers of 10.'
        },
        diskState: {
          description: 'The state of the disk.',
          type: 'string',
          readOnly: true,
          enum: [
            'Unattached',
            'Attached',
            'Reserved',
            'Frozen',
            'ActiveSAS',
            'ActiveSASFrozen',
            'ReadyToUpload',
            'ActiveUpload'
          ],
          'x-ms-enum': {
            name: 'DiskState',
            modelAsString: true,
            values: [
              {
                value: 'Unattached',
                description: 'The disk is not being used and can be attached to a VM.'
              },
              {
                value: 'Attached',
                description: 'The disk is currently attached to a running VM.'
              },
              {
                value: 'Reserved',
                description: 'The disk is attached to a stopped-deallocated VM.'
              },
              {
                value: 'Frozen',
                description: 'The disk is attached to a VM which is in hibernated state.'
              },
              {
                value: 'ActiveSAS',
                description: 'The disk currently has an Active SAS Uri associated with it.'
              },
              {
                value: 'ActiveSASFrozen',
                description: 'The disk is attached to a VM in hibernated state and has an active SAS URI associated with it.'
              },
              {
                value: 'ReadyToUpload',
                description: 'A disk is ready to be created by upload by requesting a write token.'
              },
              {
                value: 'ActiveUpload',
                description: 'A disk is created for upload and a write token has been issued for uploading to it.'
              }
            ]
          }
        },
        encryption: {
          description: 'Encryption property can be used to encrypt data at rest with customer managed keys or platform managed keys.',
          properties: {
            diskEncryptionSetId: {
              type: 'string',
              description: 'ResourceId of the disk encryption set to use for enabling encryption at rest.'
            },
            type: {
              type: 'string',
              description: 'The type of key used to encrypt the data of the disk.',
              enum: [
                'EncryptionAtRestWithPlatformKey',
                'EncryptionAtRestWithCustomerKey',
                'EncryptionAtRestWithPlatformAndCustomerKeys'
              ],
              'x-ms-enum': {
                name: 'EncryptionType',
                modelAsString: true,
                values: [
                  {
                    value: 'EncryptionAtRestWithPlatformKey',
                    description: 'Disk is encrypted at rest with Platform managed key. It is the default encryption type. This is not a valid encryption type for disk encryption sets.'
                  },
                  {
                    value: 'EncryptionAtRestWithCustomerKey',
                    description: 'Disk is encrypted at rest with Customer managed key that can be changed and revoked by a customer.'
                  },
                  {
                    value: 'EncryptionAtRestWithPlatformAndCustomerKeys',
                    description: 'Disk is encrypted at rest with 2 layers of encryption. One of the keys is Customer managed and the other key is Platform managed.'
                  }
                ]
              }
            }
          }
        },
        maxShares: {
          type: 'integer',
          format: 'int32',
          description: 'The maximum number of VMs that can attach to the disk at the same time. Value greater than one indicates a disk that can be mounted on multiple VMs at the same time.'
        },
        shareInfo: {
          readOnly: true,
          type: 'array',
          items: {
            properties: {
              vmUri: {
                readOnly: true,
                type: 'string',
                description: 'A relative URI containing the ID of the VM that has the disk attached.'
              }
            }
          },
          'x-ms-identifiers': [ 'vmUri' ],
          description: 'Details of the list of all VMs that have the disk attached. maxShares should be set to a value greater than one for disks to allow attaching them to multiple VMs.'
        },
        networkAccessPolicy: {
          type: 'string',
          description: 'Policy for accessing the disk via network.',
          enum: [ 'AllowAll', 'AllowPrivate', 'DenyAll' ],
          'x-ms-enum': {
            name: 'NetworkAccessPolicy',
            modelAsString: true,
            values: [
              {
                value: 'AllowAll',
                description: 'The disk can be exported or uploaded to from any network.'
              },
              {
                value: 'AllowPrivate',
                description: &quot;The disk can be exported or uploaded to using a DiskAccess resource's private endpoints.&quot;
              },
              {
                value: 'DenyAll',
                description: 'The disk cannot be exported.'
              }
            ]
          }
        },
        diskAccessId: {
          type: 'string',
          description: 'ARM id of the DiskAccess resource for using private endpoints on disks.'
        },
        tier: {
          type: 'string',
          description: 'Performance tier of the disk (e.g, P4, S10) as described here: https://azure.microsoft.com/en-us/pricing/details/managed-disks/. Does not apply to Ultra disks.'
        },
        burstingEnabled: {
          type: 'boolean',
          description: 'Set to true to enable bursting beyond the provisioned performance target of the disk. Bursting is disabled by default. Does not apply to Ultra disks.'
        },
        propertyUpdatesInProgress: {
          readOnly: true,
          description: 'Properties of the disk for which update is pending.',
          properties: {
            targetTier: {
              type: 'string',
              description: 'The target performance tier of the disk if a tier change operation is in progress.'
            }
          }
        },
        supportsHibernation: {
          type: 'boolean',
          description: 'Indicates the OS on a disk supports hibernation.'
        },
        securityProfile: {
          description: 'Contains the security related information for the resource.',
          properties: {
            securityType: {
              type: 'string',
              description: 'Specifies the SecurityType of the VM. Applicable for OS disks only.',
              enum: [
                'TrustedLaunch',
                'ConfidentialVM_VMGuestStateOnlyEncryptedWithPlatformKey',
                'ConfidentialVM_DiskEncryptedWithPlatformKey',
                'ConfidentialVM_DiskEncryptedWithCustomerKey'
              ],
              'x-ms-enum': {
                name: 'DiskSecurityTypes',
                modelAsString: true,
                values: [
                  {
                    value: 'TrustedLaunch',
                    description: 'Trusted Launch provides security features such as secure boot and virtual Trusted Platform Module (vTPM)'
                  },
                  {
                    value: 'ConfidentialVM_VMGuestStateOnlyEncryptedWithPlatformKey',
                    description: 'Indicates Confidential VM disk with only VM guest state encrypted'
                  },
                  {
                    value: 'ConfidentialVM_DiskEncryptedWithPlatformKey',
                    description: 'Indicates Confidential VM disk with both OS disk and VM guest state encrypted with a platform managed key'
                  },
                  {
                    value: 'ConfidentialVM_DiskEncryptedWithCustomerKey',
                    description: 'Indicates Confidential VM disk with both OS disk and VM guest state encrypted with a customer managed key'
                  }
                ]
              }
            },
            secureVMDiskEncryptionSetId: {
              type: 'string',
              description: 'ResourceId of the disk encryption set associated to Confidential VM supported disk encrypted with customer managed key'
            }
          }
        },
        completionPercent: {
          type: 'number',
          description: 'Percentage complete for the background copy when a resource is created via the CopyStart operation.'
        },
        publicNetworkAccess: {
          type: 'string',
          description: 'Policy for controlling export on the disk.',
          enum: [ 'Enabled', 'Disabled' ],
          'x-ms-enum': {
            name: 'PublicNetworkAccess',
            modelAsString: true,
            values: [
              {
                value: 'Enabled',
                description: 'You can generate a SAS URI to access the underlying data of the disk publicly on the internet when NetworkAccessPolicy is set to AllowAll. You can access the data via the SAS URI only from your trusted Azure VNET when NetworkAccessPolicy is set to AllowPrivate.'
              },
              {
                value: 'Disabled',
                description: 'You cannot access the underlying data of the disk publicly on the internet even when NetworkAccessPolicy is set to AllowAll. You can access the data via the SAS URI only from your trusted Azure VNET when NetworkAccessPolicy is set to AllowPrivate.'
              }
            ]
          }
        },
        dataAccessAuthMode: {
          type: 'string',
          description: 'Additional authentication requirements when exporting or uploading to a disk or snapshot.',
          enum: [ 'AzureActiveDirectory', 'None' ],
          'x-ms-enum': {
            name: 'DataAccessAuthMode',
            modelAsString: true,
            values: [
              {
                value: 'AzureActiveDirectory',
                description: 'When export/upload URL is used, the system checks if the user has an identity in Azure Active Directory and has necessary permissions to export/upload the data. Please refer to aka.ms/DisksAzureADAuth.'
              },
              {
                value: 'None',
                description: 'No additional authentication would be performed when accessing export/upload URL.'
              }
            ]
          }
        }
      },
      required: [ 'creationData' ],
      description: 'Disk resource properties.'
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
  description: 'Disk resource.'
}
" style="position: relative;">{
  properties: {
    managedBy: {
      readOnly: true,
      type: 'string',
      description: 'A relative URI containing the ID of the VM that has the disk attached.'
    },
    managedByExtended: {
      readOnly: true,
      type: 'array',
      items: { type: 'string' },
      description: 'List of relative URIs containing the IDs of the VMs that have the disk attached. maxShares should be set to a value greater than one for disks to allow attaching them to multiple VMs.'
    },
    sku: {
      properties: {
        name: {
          type: 'string',
          enum: [
            'Standard_LRS',
            'Premium_LRS',
            'StandardSSD_LRS',
            'UltraSSD_LRS',
            'Premium_ZRS',
            'StandardSSD_ZRS',
            'PremiumV2_LRS'
          ],
          'x-ms-enum': {
            name: 'DiskStorageAccountTypes',
            modelAsString: true,
            values: [
              {
                value: 'Standard_LRS',
                description: 'Standard HDD locally redundant storage. Best for backup, non-critical, and infrequent access.'
              },
              {
                value: 'Premium_LRS',
                description: 'Premium SSD locally redundant storage. Best for production and performance sensitive workloads.'
              },
              {
                value: 'StandardSSD_LRS',
                description: 'Standard SSD locally redundant storage. Best for web servers, lightly used enterprise applications and dev/test.'
              },
              {
                value: 'UltraSSD_LRS',
                description: 'Ultra SSD locally redundant storage. Best for IO-intensive workloads such as SAP HANA, top tier databases (for example, SQL, Oracle), and other transaction-heavy workloads.'
              },
              {
                value: 'Premium_ZRS',
                description: 'Premium SSD zone redundant storage. Best for the production workloads that need storage resiliency against zone failures.'
              },
              {
                value: 'StandardSSD_ZRS',
                description: 'Standard SSD zone redundant storage. Best for web servers, lightly used enterprise applications and dev/test that need storage resiliency against zone failures.'
              },
              {
                value: 'PremiumV2_LRS',
                description: 'Premium SSD v2 locally redundant storage. Best for production and performance-sensitive workloads that consistently require low latency and high IOPS and throughput.'
              }
            ]
          },
          description: 'The sku name.'
        },
        tier: {
          type: 'string',
          readOnly: true,
          description: 'The sku tier.'
        }
      },
      description: 'The disks sku name. Can be Standard_LRS, Premium_LRS, StandardSSD_LRS, UltraSSD_LRS, Premium_ZRS, StandardSSD_ZRS, or PremiumV2_LRS.'
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'The Logical zone list for Disk.'
    },
    extendedLocation: {
      description: 'The extended location where the disk will be created. Extended location cannot be changed.',
      properties: {
        name: {
          type: 'string',
          description: 'The name of the extended location.'
        },
        type: {
          description: 'The type of the extended location.',
          type: 'string',
          enum: [ 'EdgeZone' ],
          'x-ms-enum': { name: 'ExtendedLocationTypes', modelAsString: true }
        }
      }
    },
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        timeCreated: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'The time when the disk was created.'
        },
        osType: {
          type: 'string',
          description: 'The Operating System type.',
          enum: [ 'Windows', 'Linux' ],
          'x-ms-enum': { name: 'OperatingSystemTypes', modelAsString: false }
        },
        hyperVGeneration: {
          type: 'string',
          description: 'The hypervisor generation of the Virtual Machine. Applicable to OS disks only.',
          enum: [ 'V1', 'V2' ],
          'x-ms-enum': { name: 'HyperVGeneration', modelAsString: true }
        },
        purchasePlan: {
          description: 'Purchase plan information for the the image from which the OS disk was created. E.g. - {name: 2019-Datacenter, publisher: MicrosoftWindowsServer, product: WindowsServer}',
          properties: {
            name: { type: 'string', description: 'The plan ID.' },
            publisher: { type: 'string', description: 'The publisher ID.' },
            product: {
              type: 'string',
              description: 'Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.'
            },
            promotionCode: {
              type: 'string',
              description: 'The Offer Promotion Code.'
            }
          },
          required: [ 'publisher', 'name', 'product' ]
        },
        supportedCapabilities: {
          description: 'List of supported capabilities for the image from which the OS disk was created.',
          type: 'object',
          properties: {
            acceleratedNetwork: {
              type: 'boolean',
              description: 'True if the image from which the OS disk is created supports accelerated networking.'
            },
            architecture: {
              type: 'string',
              description: 'CPU architecture supported by an OS disk.',
              enum: [ 'x64', 'Arm64' ],
              'x-ms-enum': { name: 'Architecture', modelAsString: true }
            }
          }
        },
        creationData: {
          description: 'Disk source information. CreationData information cannot be changed after the disk has been created.',
          properties: {
            createOption: {
              type: 'string',
              enum: [
                'Empty',
                'Attach',
                'FromImage',
                'Import',
                'Copy',
                'Restore',
                'Upload',
                'CopyStart',
                'ImportSecure',
                'UploadPreparedSecure'
              ],
              'x-ms-enum': {
                name: 'DiskCreateOption',
                modelAsString: true,
                values: [
                  {
                    value: 'Empty',
                    description: 'Create an empty data disk of a size given by diskSizeGB.'
                  },
                  {
                    value: 'Attach',
                    description: 'Disk will be attached to a VM.'
                  },
                  {
                    value: 'FromImage',
                    description: 'Create a new disk from a platform image specified by the given imageReference or galleryImageReference.'
                  },
                  {
                    value: 'Import',
                    description: 'Create a disk by importing from a blob specified by a sourceUri in a storage account specified by storageAccountId.'
                  },
                  {
                    value: 'Copy',
                    description: 'Create a new disk or snapshot by copying from a disk or snapshot specified by the given sourceResourceId.'
                  },
                  {
                    value: 'Restore',
                    description: 'Create a new disk by copying from a backup recovery point.'
                  },
                  {
                    value: 'Upload',
                    description: 'Create a new disk by obtaining a write token and using it to directly upload the contents of the disk.'
                  },
                  {
                    value: 'CopyStart',
                    description: 'Create a new disk by using a deep copy process, where the resource creation is considered complete only after all data has been copied from the source.'
                  },
                  {
                    value: 'ImportSecure',
                    description: 'Similar to Import create option. Create a new Trusted Launch VM or Confidential VM supported disk by importing additional blob for VM guest state specified by securityDataUri in storage account specified by storageAccountId'
                  },
                  {
                    value: 'UploadPreparedSecure',
                    description: 'Similar to Upload create option. Create a new Trusted Launch VM or Confidential VM supported disk and upload using write token in both disk and VM guest state'
                  }
                ]
              },
              description: "This enumerates the possible sources of a disk's creation."
            },
            storageAccountId: {
              type: 'string',
              description: 'Required if createOption is Import. The Azure Resource Manager identifier of the storage account containing the blob to import as a disk.'
            },
            imageReference: {
              description: 'Disk source information for PIR or user images.',
              properties: {
                id: {
                  type: 'string',
                  description: 'A relative uri containing either a Platform Image Repository, user image, or Azure Compute Gallery image reference.'
                },
                sharedGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a direct shared Azure Compute Gallery image reference.'
                },
                communityGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a community Azure Compute Gallery image reference.'
                },
                lun: {
                  type: 'integer',
                  format: 'int32',
                  description: "If the disk is created from an image's data disk, this is an index that indicates which of the data disks in the image to use. For OS disks, this field is null."
                }
              }
            },
            galleryImageReference: {
              description: 'Required if creating from a Gallery Image. The id/sharedGalleryImageId/communityGalleryImageId of the ImageDiskReference will be the ARM id of the shared galley image version from which to create a disk.',
              properties: {
                id: {
                  type: 'string',
                  description: 'A relative uri containing either a Platform Image Repository, user image, or Azure Compute Gallery image reference.'
                },
                sharedGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a direct shared Azure Compute Gallery image reference.'
                },
                communityGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a community Azure Compute Gallery image reference.'
                },
                lun: {
                  type: 'integer',
                  format: 'int32',
                  description: "If the disk is created from an image's data disk, this is an index that indicates which of the data disks in the image to use. For OS disks, this field is null."
                }
              }
            },
            sourceUri: {
              type: 'string',
              description: 'If createOption is Import, this is the URI of a blob to be imported into a managed disk.'
            },
            sourceResourceId: {
              type: 'string',
              description: 'If createOption is Copy, this is the ARM id of the source snapshot or disk.'
            },
            sourceUniqueId: {
              readOnly: true,
              type: 'string',
              description: 'If this field is set, this is the unique id identifying the source of this resource.'
            },
            uploadSizeBytes: {
              type: 'integer',
              format: 'int64',
              description: 'If createOption is Upload, this is the size of the contents of the upload including the VHD footer. This value should be between 20972032 (20 MiB + 512 bytes for the VHD footer) and 35183298347520 bytes (32 TiB + 512 bytes for the VHD footer).'
            },
            logicalSectorSize: {
              type: 'integer',
              format: 'int32',
              description: 'Logical sector size in bytes for Ultra disks. Supported values are 512 ad 4096. 4096 is the default.'
            },
            securityDataUri: {
              type: 'string',
              description: 'If createOption is ImportSecure, this is the URI of a blob to be imported into VM guest state.'
            }
          },
          required: [ 'createOption' ]
        },
        diskSizeGB: {
          type: 'integer',
          format: 'int32',
          description: "If creationData.createOption is Empty, this field is mandatory and it indicates the size of the disk to create. If this field is present for updates or creation with other options, it indicates a resize. Resizes are only allowed if the disk is not attached to a running VM, and can only increase the disk's size."
        },
        diskSizeBytes: {
          type: 'integer',
          format: 'int64',
          readOnly: true,
          description: 'The size of the disk in bytes. This field is read only.'
        },
        uniqueId: {
          type: 'string',
          readOnly: true,
          description: 'Unique Guid identifying the resource.'
        },
        encryptionSettingsCollection: {
          description: 'Encryption settings collection used for Azure Disk Encryption, can contain multiple encryption settings per disk or snapshot.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Set this flag to true and provide DiskEncryptionKey and optional KeyEncryptionKey to enable encryption. Set this flag to false and remove DiskEncryptionKey and KeyEncryptionKey to disable encryption. If EncryptionSettings is null in the request object, the existing settings remain unchanged.'
            },
            encryptionSettings: {
              type: 'array',
              items: {
                properties: {
                  diskEncryptionKey: {
                    description: 'Key Vault Secret Url and vault id of the disk encryption key',
                    properties: {
                      sourceVault: {
                        description: 'Resource id of the KeyVault containing the key or secret',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        }
                      },
                      secretUrl: {
                        type: 'string',
                        description: 'Url pointing to a key or secret in KeyVault'
                      }
                    },
                    required: [ 'secretUrl', 'sourceVault' ]
                  },
                  keyEncryptionKey: {
                    description: 'Key Vault Key Url and vault id of the key encryption key. KeyEncryptionKey is optional and when provided is used to unwrap the disk encryption key.',
                    properties: {
                      sourceVault: {
                        description: 'Resource id of the KeyVault containing the key or secret',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        }
                      },
                      keyUrl: {
                        type: 'string',
                        description: 'Url pointing to a key or secret in KeyVault'
                      }
                    },
                    required: [ 'keyUrl', 'sourceVault' ]
                  }
                },
                description: 'Encryption settings for one disk volume.'
              },
              'x-ms-identifiers': [ 'diskEncryptionKey/sourceVault/id' ],
              description: 'A collection of encryption settings, one for each disk volume.'
            },
            encryptionSettingsVersion: {
              type: 'string',
              description: "Describes what type of encryption is used for the disks. Once this field is set, it cannot be overwritten. '1.0' corresponds to Azure Disk Encryption with AAD app.'1.1' corresponds to Azure Disk Encryption."
            }
          },
          required: [ 'enabled' ]
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The disk provisioning state.'
        },
        diskIOPSReadWrite: {
          type: 'integer',
          format: 'int64',
          description: 'The number of IOPS allowed for this disk; only settable for UltraSSD disks. One operation can transfer between 4k and 256k bytes.'
        },
        diskMBpsReadWrite: {
          type: 'integer',
          format: 'int64',
          description: 'The bandwidth allowed for this disk; only settable for UltraSSD disks. MBps means millions of bytes per second - MB here uses the ISO notation, of powers of 10.'
        },
        diskIOPSReadOnly: {
          type: 'integer',
          format: 'int64',
          description: 'The total number of IOPS that will be allowed across all VMs mounting the shared disk as ReadOnly. One operation can transfer between 4k and 256k bytes.'
        },
        diskMBpsReadOnly: {
          type: 'integer',
          format: 'int64',
          description: 'The total throughput (MBps) that will be allowed across all VMs mounting the shared disk as ReadOnly. MBps means millions of bytes per second - MB here uses the ISO notation, of powers of 10.'
        },
        diskState: {
          description: 'The state of the disk.',
          type: 'string',
          readOnly: true,
          enum: [
            'Unattached',
            'Attached',
            'Reserved',
            'Frozen',
            'ActiveSAS',
            'ActiveSASFrozen',
            'ReadyToUpload',
            'ActiveUpload'
          ],
          'x-ms-enum': {
            name: 'DiskState',
            modelAsString: true,
            values: [
              {
                value: 'Unattached',
                description: 'The disk is not being used and can be attached to a VM.'
              },
              {
                value: 'Attached',
                description: 'The disk is currently attached to a running VM.'
              },
              {
                value: 'Reserved',
                description: 'The disk is attached to a stopped-deallocated VM.'
              },
              {
                value: 'Frozen',
                description: 'The disk is attached to a VM which is in hibernated state.'
              },
              {
                value: 'ActiveSAS',
                description: 'The disk currently has an Active SAS Uri associated with it.'
              },
              {
                value: 'ActiveSASFrozen',
                description: 'The disk is attached to a VM in hibernated state and has an active SAS URI associated with it.'
              },
              {
                value: 'ReadyToUpload',
                description: 'A disk is ready to be created by upload by requesting a write token.'
              },
              {
                value: 'ActiveUpload',
                description: 'A disk is created for upload and a write token has been issued for uploading to it.'
              }
            ]
          }
        },
        encryption: {
          description: 'Encryption property can be used to encrypt data at rest with customer managed keys or platform managed keys.',
          properties: {
            diskEncryptionSetId: {
              type: 'string',
              description: 'ResourceId of the disk encryption set to use for enabling encryption at rest.'
            },
            type: {
              type: 'string',
              description: 'The type of key used to encrypt the data of the disk.',
              enum: [
                'EncryptionAtRestWithPlatformKey',
                'EncryptionAtRestWithCustomerKey',
                'EncryptionAtRestWithPlatformAndCustomerKeys'
              ],
              'x-ms-enum': {
                name: 'EncryptionType',
                modelAsString: true,
                values: [
                  {
                    value: 'EncryptionAtRestWithPlatformKey',
                    description: 'Disk is encrypted at rest with Platform managed key. It is the default encryption type. This is not a valid encryption type for disk encryption sets.'
                  },
                  {
                    value: 'EncryptionAtRestWithCustomerKey',
                    description: 'Disk is encrypted at rest with Customer managed key that can be changed and revoked by a customer.'
                  },
                  {
                    value: 'EncryptionAtRestWithPlatformAndCustomerKeys',
                    description: 'Disk is encrypted at rest with 2 layers of encryption. One of the keys is Customer managed and the other key is Platform managed.'
                  }
                ]
              }
            }
          }
        },
        maxShares: {
          type: 'integer',
          format: 'int32',
          description: 'The maximum number of VMs that can attach to the disk at the same time. Value greater than one indicates a disk that can be mounted on multiple VMs at the same time.'
        },
        shareInfo: {
          readOnly: true,
          type: 'array',
          items: {
            properties: {
              vmUri: {
                readOnly: true,
                type: 'string',
                description: 'A relative URI containing the ID of the VM that has the disk attached.'
              }
            }
          },
          'x-ms-identifiers': [ 'vmUri' ],
          description: 'Details of the list of all VMs that have the disk attached. maxShares should be set to a value greater than one for disks to allow attaching them to multiple VMs.'
        },
        networkAccessPolicy: {
          type: 'string',
          description: 'Policy for accessing the disk via network.',
          enum: [ 'AllowAll', 'AllowPrivate', 'DenyAll' ],
          'x-ms-enum': {
            name: 'NetworkAccessPolicy',
            modelAsString: true,
            values: [
              {
                value: 'AllowAll',
                description: 'The disk can be exported or uploaded to from any network.'
              },
              {
                value: 'AllowPrivate',
                description: "The disk can be exported or uploaded to using a DiskAccess resource's private endpoints."
              },
              {
                value: 'DenyAll',
                description: 'The disk cannot be exported.'
              }
            ]
          }
        },
        diskAccessId: {
          type: 'string',
          description: 'ARM id of the DiskAccess resource for using private endpoints on disks.'
        },
        tier: {
          type: 'string',
          description: 'Performance tier of the disk (e.g, P4, S10) as described here: https://azure.microsoft.com/en-us/pricing/details/managed-disks/. Does not apply to Ultra disks.'
        },
        burstingEnabled: {
          type: 'boolean',
          description: 'Set to true to enable bursting beyond the provisioned performance target of the disk. Bursting is disabled by default. Does not apply to Ultra disks.'
        },
        propertyUpdatesInProgress: {
          readOnly: true,
          description: 'Properties of the disk for which update is pending.',
          properties: {
            targetTier: {
              type: 'string',
              description: 'The target performance tier of the disk if a tier change operation is in progress.'
            }
          }
        },
        supportsHibernation: {
          type: 'boolean',
          description: 'Indicates the OS on a disk supports hibernation.'
        },
        securityProfile: {
          description: 'Contains the security related information for the resource.',
          properties: {
            securityType: {
              type: 'string',
              description: 'Specifies the SecurityType of the VM. Applicable for OS disks only.',
              enum: [
                'TrustedLaunch',
                'ConfidentialVM_VMGuestStateOnlyEncryptedWithPlatformKey',
                'ConfidentialVM_DiskEncryptedWithPlatformKey',
                'ConfidentialVM_DiskEncryptedWithCustomerKey'
              ],
              'x-ms-enum': {
                name: 'DiskSecurityTypes',
                modelAsString: true,
                values: [
                  {
                    value: 'TrustedLaunch',
                    description: 'Trusted Launch provides security features such as secure boot and virtual Trusted Platform Module (vTPM)'
                  },
                  {
                    value: 'ConfidentialVM_VMGuestStateOnlyEncryptedWithPlatformKey',
                    description: 'Indicates Confidential VM disk with only VM guest state encrypted'
                  },
                  {
                    value: 'ConfidentialVM_DiskEncryptedWithPlatformKey',
                    description: 'Indicates Confidential VM disk with both OS disk and VM guest state encrypted with a platform managed key'
                  },
                  {
                    value: 'ConfidentialVM_DiskEncryptedWithCustomerKey',
                    description: 'Indicates Confidential VM disk with both OS disk and VM guest state encrypted with a customer managed key'
                  }
                ]
              }
            },
            secureVMDiskEncryptionSetId: {
              type: 'string',
              description: 'ResourceId of the disk encryption set associated to Confidential VM supported disk encrypted with customer managed key'
            }
          }
        },
        completionPercent: {
          type: 'number',
          description: 'Percentage complete for the background copy when a resource is created via the CopyStart operation.'
        },
        publicNetworkAccess: {
          type: 'string',
          description: 'Policy for controlling export on the disk.',
          enum: [ 'Enabled', 'Disabled' ],
          'x-ms-enum': {
            name: 'PublicNetworkAccess',
            modelAsString: true,
            values: [
              {
                value: 'Enabled',
                description: 'You can generate a SAS URI to access the underlying data of the disk publicly on the internet when NetworkAccessPolicy is set to AllowAll. You can access the data via the SAS URI only from your trusted Azure VNET when NetworkAccessPolicy is set to AllowPrivate.'
              },
              {
                value: 'Disabled',
                description: 'You cannot access the underlying data of the disk publicly on the internet even when NetworkAccessPolicy is set to AllowAll. You can access the data via the SAS URI only from your trusted Azure VNET when NetworkAccessPolicy is set to AllowPrivate.'
              }
            ]
          }
        },
        dataAccessAuthMode: {
          type: 'string',
          description: 'Additional authentication requirements when exporting or uploading to a disk or snapshot.',
          enum: [ 'AzureActiveDirectory', 'None' ],
          'x-ms-enum': {
            name: 'DataAccessAuthMode',
            modelAsString: true,
            values: [
              {
                value: 'AzureActiveDirectory',
                description: 'When export/upload URL is used, the system checks if the user has an identity in Azure Active Directory and has necessary permissions to export/upload the data. Please refer to aka.ms/DisksAzureADAuth.'
              },
              {
                value: 'None',
                description: 'No additional authentication would be performed when accessing export/upload URL.'
              }
            ]
          }
        }
      },
      required: [ 'creationData' ],
      description: 'Disk resource properties.'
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
  description: 'Disk resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-02</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/DiskRP/stable/2022-03-02/disk.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
