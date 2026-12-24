// docs/Providers/Azure/resources/Compute/Image.md
var frontmatter = {
	"id": "Image",
	"title": "Image"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Create a virtual machine image from a blob.",
				"id": "create-a-virtual-machine-image-from-a-blob",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a virtual machine image from a snapshot.",
				"id": "create-a-virtual-machine-image-from-a-snapshot",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a virtual machine image from a managed disk.",
				"id": "create-a-virtual-machine-image-from-a-managed-disk",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a virtual machine image from an existing virtual machine.",
				"id": "create-a-virtual-machine-image-from-an-existing-virtual-machine",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a virtual machine image that includes a data disk from a blob.",
				"id": "create-a-virtual-machine-image-that-includes-a-data-disk-from-a-blob",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a virtual machine image that includes a data disk from a snapshot.",
				"id": "create-a-virtual-machine-image-that-includes-a-data-disk-from-a-snapshot",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a virtual machine image that includes a data disk from a managed disk.",
				"id": "create-a-virtual-machine-image-that-includes-a-data-disk-from-a-managed-disk",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a virtual machine image from a blob with DiskEncryptionSet resource.",
				"id": "create-a-virtual-machine-image-from-a-blob-with-disk-encryption-set-resource",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a virtual machine image from a snapshot with DiskEncryptionSet resource.",
				"id": "create-a-virtual-machine-image-from-a-snapshot-with-disk-encryption-set-resource",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a virtual machine image from a managed disk with DiskEncryptionSet resource.",
				"id": "create-a-virtual-machine-image-from-a-managed-disk-with-disk-encryption-set-resource",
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
var contentHtml = `<h1 id="image">Image</h1>
<p>Provides a <strong>Image</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-virtual-machine-image-from-a-blob">Create a virtual machine image from a blob.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Image&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myImage&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        storageProfile: {
          osDisk: {
            osType: &quot;Linux&quot;,
            blobUri:
              &quot;https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd&quot;,
            osState: &quot;Generalized&quot;,
          },
          zoneResilient: true,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualMachine: &quot;myVirtualMachine&quot;,
      snapshot: &quot;mySnapshot&quot;,
      disk: &quot;myDisk&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      snapshots: [&quot;mySnapshot&quot;],
      disks: [&quot;myDisk&quot;],
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Image"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myImage"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">osType</span>: <span class="hljs-string">"Linux"</span>,
            <span class="hljs-attr">blobUri</span>:
              <span class="hljs-string">"https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd"</span>,
            <span class="hljs-attr">osState</span>: <span class="hljs-string">"Generalized"</span>,
          },
          <span class="hljs-attr">zoneResilient</span>: <span class="hljs-literal">true</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
      <span class="hljs-attr">snapshot</span>: <span class="hljs-string">"mySnapshot"</span>,
      <span class="hljs-attr">disk</span>: <span class="hljs-string">"myDisk"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">snapshots</span>: [<span class="hljs-string">"mySnapshot"</span>],
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-virtual-machine-image-from-a-snapshot">Create a virtual machine image from a snapshot.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Image&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myImage&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        storageProfile: {
          osDisk: {
            osType: &quot;Linux&quot;,
            snapshot: {
              id: &quot;subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/snapshots/mySnapshot&quot;,
            },
            osState: &quot;Generalized&quot;,
          },
          zoneResilient: false,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualMachine: &quot;myVirtualMachine&quot;,
      snapshot: &quot;mySnapshot&quot;,
      disk: &quot;myDisk&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      snapshots: [&quot;mySnapshot&quot;],
      disks: [&quot;myDisk&quot;],
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Image"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myImage"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">osType</span>: <span class="hljs-string">"Linux"</span>,
            <span class="hljs-attr">snapshot</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/snapshots/mySnapshot"</span>,
            },
            <span class="hljs-attr">osState</span>: <span class="hljs-string">"Generalized"</span>,
          },
          <span class="hljs-attr">zoneResilient</span>: <span class="hljs-literal">false</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
      <span class="hljs-attr">snapshot</span>: <span class="hljs-string">"mySnapshot"</span>,
      <span class="hljs-attr">disk</span>: <span class="hljs-string">"myDisk"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">snapshots</span>: [<span class="hljs-string">"mySnapshot"</span>],
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-virtual-machine-image-from-a-managed-disk">Create a virtual machine image from a managed disk.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Image&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myImage&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        storageProfile: {
          osDisk: {
            osType: &quot;Linux&quot;,
            managedDisk: {
              id: &quot;subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/myManagedDisk&quot;,
            },
            osState: &quot;Generalized&quot;,
          },
          zoneResilient: true,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualMachine: &quot;myVirtualMachine&quot;,
      snapshot: &quot;mySnapshot&quot;,
      disk: &quot;myDisk&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      snapshots: [&quot;mySnapshot&quot;],
      disks: [&quot;myDisk&quot;],
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Image"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myImage"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">osType</span>: <span class="hljs-string">"Linux"</span>,
            <span class="hljs-attr">managedDisk</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/myManagedDisk"</span>,
            },
            <span class="hljs-attr">osState</span>: <span class="hljs-string">"Generalized"</span>,
          },
          <span class="hljs-attr">zoneResilient</span>: <span class="hljs-literal">true</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
      <span class="hljs-attr">snapshot</span>: <span class="hljs-string">"mySnapshot"</span>,
      <span class="hljs-attr">disk</span>: <span class="hljs-string">"myDisk"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">snapshots</span>: [<span class="hljs-string">"mySnapshot"</span>],
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-virtual-machine-image-from-an-existing-virtual-machine">Create a virtual machine image from an existing virtual machine.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Image&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myImage&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        sourceVirtualMachine: {
          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/virtualMachines/myVM&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualMachine: &quot;myVirtualMachine&quot;,
      snapshot: &quot;mySnapshot&quot;,
      disk: &quot;myDisk&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      snapshots: [&quot;mySnapshot&quot;],
      disks: [&quot;myDisk&quot;],
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Image"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myImage"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">sourceVirtualMachine</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/virtualMachines/myVM"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
      <span class="hljs-attr">snapshot</span>: <span class="hljs-string">"mySnapshot"</span>,
      <span class="hljs-attr">disk</span>: <span class="hljs-string">"myDisk"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">snapshots</span>: [<span class="hljs-string">"mySnapshot"</span>],
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-virtual-machine-image-that-includes-a-data-disk-from-a-blob">Create a virtual machine image that includes a data disk from a blob.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Image&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myImage&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        storageProfile: {
          osDisk: {
            osType: &quot;Linux&quot;,
            blobUri:
              &quot;https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd&quot;,
            osState: &quot;Generalized&quot;,
          },
          dataDisks: [
            {
              lun: 1,
              blobUri:
                &quot;https://mystorageaccount.blob.core.windows.net/dataimages/dataimage.vhd&quot;,
            },
          ],
          zoneResilient: false,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualMachine: &quot;myVirtualMachine&quot;,
      snapshot: &quot;mySnapshot&quot;,
      disk: &quot;myDisk&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      snapshots: [&quot;mySnapshot&quot;],
      disks: [&quot;myDisk&quot;],
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Image"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myImage"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">osType</span>: <span class="hljs-string">"Linux"</span>,
            <span class="hljs-attr">blobUri</span>:
              <span class="hljs-string">"https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd"</span>,
            <span class="hljs-attr">osState</span>: <span class="hljs-string">"Generalized"</span>,
          },
          <span class="hljs-attr">dataDisks</span>: [
            {
              <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">blobUri</span>:
                <span class="hljs-string">"https://mystorageaccount.blob.core.windows.net/dataimages/dataimage.vhd"</span>,
            },
          ],
          <span class="hljs-attr">zoneResilient</span>: <span class="hljs-literal">false</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
      <span class="hljs-attr">snapshot</span>: <span class="hljs-string">"mySnapshot"</span>,
      <span class="hljs-attr">disk</span>: <span class="hljs-string">"myDisk"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">snapshots</span>: [<span class="hljs-string">"mySnapshot"</span>],
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-virtual-machine-image-that-includes-a-data-disk-from-a-snapshot">Create a virtual machine image that includes a data disk from a snapshot.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Image&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myImage&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        storageProfile: {
          osDisk: {
            osType: &quot;Linux&quot;,
            snapshot: {
              id: &quot;subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/snapshots/mySnapshot&quot;,
            },
            osState: &quot;Generalized&quot;,
          },
          dataDisks: [
            {
              lun: 1,
              snapshot: {
                id: &quot;subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/snapshots/mySnapshot2&quot;,
              },
            },
          ],
          zoneResilient: true,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualMachine: &quot;myVirtualMachine&quot;,
      snapshot: &quot;mySnapshot&quot;,
      disk: &quot;myDisk&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      snapshots: [&quot;mySnapshot&quot;],
      disks: [&quot;myDisk&quot;],
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Image"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myImage"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">osType</span>: <span class="hljs-string">"Linux"</span>,
            <span class="hljs-attr">snapshot</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/snapshots/mySnapshot"</span>,
            },
            <span class="hljs-attr">osState</span>: <span class="hljs-string">"Generalized"</span>,
          },
          <span class="hljs-attr">dataDisks</span>: [
            {
              <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">snapshot</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/snapshots/mySnapshot2"</span>,
              },
            },
          ],
          <span class="hljs-attr">zoneResilient</span>: <span class="hljs-literal">true</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
      <span class="hljs-attr">snapshot</span>: <span class="hljs-string">"mySnapshot"</span>,
      <span class="hljs-attr">disk</span>: <span class="hljs-string">"myDisk"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">snapshots</span>: [<span class="hljs-string">"mySnapshot"</span>],
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-virtual-machine-image-that-includes-a-data-disk-from-a-managed-disk">Create a virtual machine image that includes a data disk from a managed disk.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Image&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myImage&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        storageProfile: {
          osDisk: {
            osType: &quot;Linux&quot;,
            managedDisk: {
              id: &quot;subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/myManagedDisk&quot;,
            },
            osState: &quot;Generalized&quot;,
          },
          dataDisks: [
            {
              lun: 1,
              managedDisk: {
                id: &quot;subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/myManagedDisk2&quot;,
              },
            },
          ],
          zoneResilient: false,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualMachine: &quot;myVirtualMachine&quot;,
      snapshot: &quot;mySnapshot&quot;,
      disk: &quot;myDisk&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      snapshots: [&quot;mySnapshot&quot;],
      disks: [&quot;myDisk&quot;],
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Image"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myImage"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">osType</span>: <span class="hljs-string">"Linux"</span>,
            <span class="hljs-attr">managedDisk</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/myManagedDisk"</span>,
            },
            <span class="hljs-attr">osState</span>: <span class="hljs-string">"Generalized"</span>,
          },
          <span class="hljs-attr">dataDisks</span>: [
            {
              <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">managedDisk</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/myManagedDisk2"</span>,
              },
            },
          ],
          <span class="hljs-attr">zoneResilient</span>: <span class="hljs-literal">false</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
      <span class="hljs-attr">snapshot</span>: <span class="hljs-string">"mySnapshot"</span>,
      <span class="hljs-attr">disk</span>: <span class="hljs-string">"myDisk"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">snapshots</span>: [<span class="hljs-string">"mySnapshot"</span>],
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-virtual-machine-image-from-a-blob-with-disk-encryption-set-resource">Create a virtual machine image from a blob with DiskEncryptionSet resource.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Image&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myImage&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        storageProfile: {
          osDisk: {
            osType: &quot;Linux&quot;,
            blobUri:
              &quot;https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd&quot;,
            diskEncryptionSet: {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}&quot;,
            },
            osState: &quot;Generalized&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualMachine: &quot;myVirtualMachine&quot;,
      snapshot: &quot;mySnapshot&quot;,
      disk: &quot;myDisk&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      snapshots: [&quot;mySnapshot&quot;],
      disks: [&quot;myDisk&quot;],
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Image"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myImage"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">osType</span>: <span class="hljs-string">"Linux"</span>,
            <span class="hljs-attr">blobUri</span>:
              <span class="hljs-string">"https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd"</span>,
            <span class="hljs-attr">diskEncryptionSet</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}"</span>,
            },
            <span class="hljs-attr">osState</span>: <span class="hljs-string">"Generalized"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
      <span class="hljs-attr">snapshot</span>: <span class="hljs-string">"mySnapshot"</span>,
      <span class="hljs-attr">disk</span>: <span class="hljs-string">"myDisk"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">snapshots</span>: [<span class="hljs-string">"mySnapshot"</span>],
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-virtual-machine-image-from-a-snapshot-with-disk-encryption-set-resource">Create a virtual machine image from a snapshot with DiskEncryptionSet resource.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Image&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myImage&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        storageProfile: {
          osDisk: {
            osType: &quot;Linux&quot;,
            managedDisk: {
              id: &quot;subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/myManagedDisk&quot;,
            },
            diskEncryptionSet: {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}&quot;,
            },
            osState: &quot;Generalized&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualMachine: &quot;myVirtualMachine&quot;,
      snapshot: &quot;mySnapshot&quot;,
      disk: &quot;myDisk&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      snapshots: [&quot;mySnapshot&quot;],
      disks: [&quot;myDisk&quot;],
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Image"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myImage"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">osType</span>: <span class="hljs-string">"Linux"</span>,
            <span class="hljs-attr">managedDisk</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/myManagedDisk"</span>,
            },
            <span class="hljs-attr">diskEncryptionSet</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}"</span>,
            },
            <span class="hljs-attr">osState</span>: <span class="hljs-string">"Generalized"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
      <span class="hljs-attr">snapshot</span>: <span class="hljs-string">"mySnapshot"</span>,
      <span class="hljs-attr">disk</span>: <span class="hljs-string">"myDisk"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">snapshots</span>: [<span class="hljs-string">"mySnapshot"</span>],
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-virtual-machine-image-from-a-managed-disk-with-disk-encryption-set-resource">Create a virtual machine image from a managed disk with DiskEncryptionSet resource.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Image&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myImage&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        storageProfile: {
          osDisk: {
            osType: &quot;Linux&quot;,
            snapshot: {
              id: &quot;subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/snapshots/mySnapshot&quot;,
            },
            diskEncryptionSet: {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}&quot;,
            },
            osState: &quot;Generalized&quot;,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualMachine: &quot;myVirtualMachine&quot;,
      snapshot: &quot;mySnapshot&quot;,
      disk: &quot;myDisk&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      snapshots: [&quot;mySnapshot&quot;],
      disks: [&quot;myDisk&quot;],
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Image"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myImage"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">osType</span>: <span class="hljs-string">"Linux"</span>,
            <span class="hljs-attr">snapshot</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/snapshots/mySnapshot"</span>,
            },
            <span class="hljs-attr">diskEncryptionSet</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}"</span>,
            },
            <span class="hljs-attr">osState</span>: <span class="hljs-string">"Generalized"</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualMachine</span>: <span class="hljs-string">"myVirtualMachine"</span>,
      <span class="hljs-attr">snapshot</span>: <span class="hljs-string">"mySnapshot"</span>,
      <span class="hljs-attr">disk</span>: <span class="hljs-string">"myDisk"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">snapshots</span>: [<span class="hljs-string">"mySnapshot"</span>],
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Compute/VirtualMachine.md">VirtualMachine</a></li>
<li><a href="../Compute/Snapshot.md">Snapshot</a></li>
<li><a href="../Compute/Disk.md">Disk</a></li>
<li><a href="../Compute/DiskEncryptionSet.md">DiskEncryptionSet</a></li>
<li><a href="../Compute/Snapshot.md">Snapshot</a></li>
<li><a href="../Compute/Disk.md">Disk</a></li>
<li><a href="../Compute/DiskEncryptionSet.md">DiskEncryptionSet</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        sourceVirtualMachine: {
          description: 'The source virtual machine from which Image is created.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        storageProfile: {
          description: 'Specifies the storage settings for the virtual machine disks.',
          properties: {
            osDisk: {
              description: 'Specifies information about the operating system disk used by the virtual machine. <br><br> For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).',
              properties: {
                osType: {
                  type: 'string',
                  description: 'This property allows you to specify the type of the OS that is included in the disk if creating a VM from a custom image. <br><br> Possible values are: <br><br> **Windows** <br><br> **Linux**',
                  enum: [ 'Windows', 'Linux' ],
                  'x-ms-enum': {
                    name: 'OperatingSystemTypes',
                    modelAsString: false
                  }
                },
                osState: {
                  type: 'string',
                  description: 'The OS State. For managed images, use Generalized.',
                  enum: [ 'Generalized', 'Specialized' ],
                  'x-ms-enum': {
                    name: 'OperatingSystemStateTypes',
                    modelAsString: false,
                    values: [
                      {
                        value: 'Generalized',
                        description: 'Generalized image. Needs to be provisioned during deployment time.'
                      },
                      {
                        value: 'Specialized',
                        description: 'Specialized image. Contains already provisioned OS Disk.'
                      }
                    ]
                  }
                }
              },
              allOf: [
                {
                  properties: {
                    snapshot: {
                      description: 'The snapshot.',
                      properties: {
                        id: { type: 'string', description: 'Resource Id' }
                      },
                      'x-ms-azure-resource': true
                    },
                    managedDisk: {
                      description: 'The managedDisk.',
                      properties: {
                        id: { type: 'string', description: 'Resource Id' }
                      },
                      'x-ms-azure-resource': true
                    },
                    blobUri: {
                      type: 'string',
                      description: 'The Virtual Hard Disk.'
                    },
                    caching: {
                      type: 'string',
                      description: 'Specifies the caching requirements. <br><br> Possible values are: <br><br> **None** <br><br> **ReadOnly** <br><br> **ReadWrite** <br><br> Default: **None for Standard storage. ReadOnly for Premium storage**',
                      enum: [ 'None', 'ReadOnly', 'ReadWrite' ],
                      'x-ms-enum': { name: 'CachingTypes', modelAsString: false }
                    },
                    diskSizeGB: {
                      type: 'integer',
                      format: 'int32',
                      description: 'Specifies the size of empty data disks in gigabytes. This element can be used to overwrite the name of the disk in a virtual machine image. <br><br> This value cannot be larger than 1023 GB'
                    },
                    storageAccountType: {
                      description: 'Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk.',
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
                        name: 'StorageAccountTypes',
                        modelAsString: true
                      }
                    },
                    diskEncryptionSet: {
                      description: 'Specifies the customer managed disk encryption set resource id for the managed image disk.',
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource Id'
                            }
                          },
                          'x-ms-azure-resource': true
                        }
                      ]
                    }
                  },
                  description: 'Describes a image disk.'
                }
              ],
              required: [ 'osType', 'osState' ]
            },
            dataDisks: {
              type: 'array',
              items: {
                properties: {
                  lun: {
                    type: 'integer',
                    format: 'int32',
                    description: 'Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.'
                  }
                },
                allOf: [
                  {
                    properties: {
                      snapshot: {
                        description: 'The snapshot.',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        },
                        'x-ms-azure-resource': true
                      },
                      managedDisk: {
                        description: 'The managedDisk.',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        },
                        'x-ms-azure-resource': true
                      },
                      blobUri: {
                        type: 'string',
                        description: 'The Virtual Hard Disk.'
                      },
                      caching: {
                        type: 'string',
                        description: 'Specifies the caching requirements. <br><br> Possible values are: <br><br> **None** <br><br> **ReadOnly** <br><br> **ReadWrite** <br><br> Default: **None for Standard storage. ReadOnly for Premium storage**',
                        enum: [ 'None', 'ReadOnly', 'ReadWrite' ],
                        'x-ms-enum': { name: 'CachingTypes', modelAsString: false }
                      },
                      diskSizeGB: {
                        type: 'integer',
                        format: 'int32',
                        description: 'Specifies the size of empty data disks in gigabytes. This element can be used to overwrite the name of the disk in a virtual machine image. <br><br> This value cannot be larger than 1023 GB'
                      },
                      storageAccountType: {
                        description: 'Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk.',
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
                          name: 'StorageAccountTypes',
                          modelAsString: true
                        }
                      },
                      diskEncryptionSet: {
                        description: 'Specifies the customer managed disk encryption set resource id for the managed image disk.',
                        allOf: [
                          {
                            properties: {
                              id: {
                                type: 'string',
                                description: 'Resource Id'
                              }
                            },
                            'x-ms-azure-resource': true
                          }
                        ]
                      }
                    },
                    description: 'Describes a image disk.'
                  }
                ],
                required: [ 'lun' ],
                description: 'Describes a data disk.'
              },
              'x-ms-identifiers': [ 'lun' ],
              description: 'Specifies the parameters that are used to add a data disk to a virtual machine. <br><br> For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).'
            },
            zoneResilient: {
              type: 'boolean',
              description: 'Specifies whether an image is zone resilient or not. Default is false. Zone resilient images can be created only in regions that provide Zone Redundant Storage (ZRS).'
            }
          }
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The provisioning state.'
        },
        hyperVGeneration: {
          description: 'Specifies the HyperVGenerationType of the VirtualMachine created from the image. From API Version 2019-03-01 if the image source is a blob, then we need the user to specify the value, if the source is managed resource like disk or snapshot, we may require the user to specify the property if we cannot deduce it from the source managed resource.',
          type: 'string',
          enum: [ 'V1', 'V2' ],
          'x-ms-enum': { name: 'HyperVGenerationTypes', modelAsString: true }
        }
      },
      description: 'Describes the properties of an Image.'
    },
    extendedLocation: {
      description: 'The extended location of the Image.',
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
  description: 'The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        sourceVirtualMachine: {
          description: 'The source virtual machine from which Image is created.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        storageProfile: {
          description: 'Specifies the storage settings for the virtual machine disks.',
          properties: {
            osDisk: {
              description: 'Specifies information about the operating system disk used by the virtual machine. &lt;br&gt;&lt;br&gt; For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).',
              properties: {
                osType: {
                  type: 'string',
                  description: 'This property allows you to specify the type of the OS that is included in the disk if creating a VM from a custom image. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; **Windows** &lt;br&gt;&lt;br&gt; **Linux**',
                  enum: [ 'Windows', 'Linux' ],
                  'x-ms-enum': {
                    name: 'OperatingSystemTypes',
                    modelAsString: false
                  }
                },
                osState: {
                  type: 'string',
                  description: 'The OS State. For managed images, use Generalized.',
                  enum: [ 'Generalized', 'Specialized' ],
                  'x-ms-enum': {
                    name: 'OperatingSystemStateTypes',
                    modelAsString: false,
                    values: [
                      {
                        value: 'Generalized',
                        description: 'Generalized image. Needs to be provisioned during deployment time.'
                      },
                      {
                        value: 'Specialized',
                        description: 'Specialized image. Contains already provisioned OS Disk.'
                      }
                    ]
                  }
                }
              },
              allOf: [
                {
                  properties: {
                    snapshot: {
                      description: 'The snapshot.',
                      properties: {
                        id: { type: 'string', description: 'Resource Id' }
                      },
                      'x-ms-azure-resource': true
                    },
                    managedDisk: {
                      description: 'The managedDisk.',
                      properties: {
                        id: { type: 'string', description: 'Resource Id' }
                      },
                      'x-ms-azure-resource': true
                    },
                    blobUri: {
                      type: 'string',
                      description: 'The Virtual Hard Disk.'
                    },
                    caching: {
                      type: 'string',
                      description: 'Specifies the caching requirements. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; **None** &lt;br&gt;&lt;br&gt; **ReadOnly** &lt;br&gt;&lt;br&gt; **ReadWrite** &lt;br&gt;&lt;br&gt; Default: **None for Standard storage. ReadOnly for Premium storage**',
                      enum: [ 'None', 'ReadOnly', 'ReadWrite' ],
                      'x-ms-enum': { name: 'CachingTypes', modelAsString: false }
                    },
                    diskSizeGB: {
                      type: 'integer',
                      format: 'int32',
                      description: 'Specifies the size of empty data disks in gigabytes. This element can be used to overwrite the name of the disk in a virtual machine image. &lt;br&gt;&lt;br&gt; This value cannot be larger than 1023 GB'
                    },
                    storageAccountType: {
                      description: 'Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk.',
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
                        name: 'StorageAccountTypes',
                        modelAsString: true
                      }
                    },
                    diskEncryptionSet: {
                      description: 'Specifies the customer managed disk encryption set resource id for the managed image disk.',
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource Id'
                            }
                          },
                          'x-ms-azure-resource': true
                        }
                      ]
                    }
                  },
                  description: 'Describes a image disk.'
                }
              ],
              required: [ 'osType', 'osState' ]
            },
            dataDisks: {
              type: 'array',
              items: {
                properties: {
                  lun: {
                    type: 'integer',
                    format: 'int32',
                    description: 'Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.'
                  }
                },
                allOf: [
                  {
                    properties: {
                      snapshot: {
                        description: 'The snapshot.',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        },
                        'x-ms-azure-resource': true
                      },
                      managedDisk: {
                        description: 'The managedDisk.',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        },
                        'x-ms-azure-resource': true
                      },
                      blobUri: {
                        type: 'string',
                        description: 'The Virtual Hard Disk.'
                      },
                      caching: {
                        type: 'string',
                        description: 'Specifies the caching requirements. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; **None** &lt;br&gt;&lt;br&gt; **ReadOnly** &lt;br&gt;&lt;br&gt; **ReadWrite** &lt;br&gt;&lt;br&gt; Default: **None for Standard storage. ReadOnly for Premium storage**',
                        enum: [ 'None', 'ReadOnly', 'ReadWrite' ],
                        'x-ms-enum': { name: 'CachingTypes', modelAsString: false }
                      },
                      diskSizeGB: {
                        type: 'integer',
                        format: 'int32',
                        description: 'Specifies the size of empty data disks in gigabytes. This element can be used to overwrite the name of the disk in a virtual machine image. &lt;br&gt;&lt;br&gt; This value cannot be larger than 1023 GB'
                      },
                      storageAccountType: {
                        description: 'Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk.',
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
                          name: 'StorageAccountTypes',
                          modelAsString: true
                        }
                      },
                      diskEncryptionSet: {
                        description: 'Specifies the customer managed disk encryption set resource id for the managed image disk.',
                        allOf: [
                          {
                            properties: {
                              id: {
                                type: 'string',
                                description: 'Resource Id'
                              }
                            },
                            'x-ms-azure-resource': true
                          }
                        ]
                      }
                    },
                    description: 'Describes a image disk.'
                  }
                ],
                required: [ 'lun' ],
                description: 'Describes a data disk.'
              },
              'x-ms-identifiers': [ 'lun' ],
              description: 'Specifies the parameters that are used to add a data disk to a virtual machine. &lt;br&gt;&lt;br&gt; For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).'
            },
            zoneResilient: {
              type: 'boolean',
              description: 'Specifies whether an image is zone resilient or not. Default is false. Zone resilient images can be created only in regions that provide Zone Redundant Storage (ZRS).'
            }
          }
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The provisioning state.'
        },
        hyperVGeneration: {
          description: 'Specifies the HyperVGenerationType of the VirtualMachine created from the image. From API Version 2019-03-01 if the image source is a blob, then we need the user to specify the value, if the source is managed resource like disk or snapshot, we may require the user to specify the property if we cannot deduce it from the source managed resource.',
          type: 'string',
          enum: [ 'V1', 'V2' ],
          'x-ms-enum': { name: 'HyperVGenerationTypes', modelAsString: true }
        }
      },
      description: 'Describes the properties of an Image.'
    },
    extendedLocation: {
      description: 'The extended location of the Image.',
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
  description: 'The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/2022-03-01/image.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
