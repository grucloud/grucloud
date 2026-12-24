// docs/Providers/Azure/resources/Compute/VirtualMachine.md
var frontmatter = {
	"id": "VirtualMachine",
	"title": "VirtualMachine"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Create a vm with password authentication.",
				"id": "create-a-vm-with-password-authentication",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm with ssh authentication.",
				"id": "create-a-vm-with-ssh-authentication",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm with premium storage.",
				"id": "create-a-vm-with-premium-storage",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm in a Virtual Machine Scale Set with customer assigned platformFaultDomain.",
				"id": "create-a-vm-in-a-virtual-machine-scale-set-with-customer-assigned-platform-fault-domain",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm in an availability set.",
				"id": "create-a-vm-in-an-availability-set",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm with Scheduled Events Profile",
				"id": "create-a-vm-with-scheduled-events-profile",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm with boot diagnostics.",
				"id": "create-a-vm-with-boot-diagnostics",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm with managed boot diagnostics.",
				"id": "create-a-vm-with-managed-boot-diagnostics",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm with empty data disks.",
				"id": "create-a-vm-with-empty-data-disks",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm with a marketplace image plan.",
				"id": "create-a-vm-with-a-marketplace-image-plan",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm from a custom image.",
				"id": "create-a-vm-from-a-custom-image",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a platform-image vm with unmanaged os and data disks.",
				"id": "create-a-platform-image-vm-with-unmanaged-os-and-data-disks",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a custom-image vm from an unmanaged generalized os image.",
				"id": "create-a-custom-image-vm-from-an-unmanaged-generalized-os-image",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm with ephemeral os disk.",
				"id": "create-a-vm-with-ephemeral-os-disk",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm with DiskEncryptionSet resource id in the os disk and data disk.",
				"id": "create-a-vm-with-disk-encryption-set-resource-id-in-the-os-disk-and-data-disk",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm with ephemeral os disk provisioning in Resource disk using placement property.",
				"id": "create-a-vm-with-ephemeral-os-disk-provisioning-in-resource-disk-using-placement-property",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm with ephemeral os disk provisioning in Cache disk using placement property.",
				"id": "create-a-vm-with-ephemeral-os-disk-provisioning-in-cache-disk-using-placement-property",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm with Host Encryption using encryptionAtHost property.",
				"id": "create-a-vm-with-host-encryption-using-encryption-at-host-property",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a Windows vm with a patch setting patchMode of AutomaticByOS.",
				"id": "create-a-windows-vm-with-a-patch-setting-patch-mode-of-automatic-by-os",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a Windows vm with a patch setting patchMode of AutomaticByPlatform and AutomaticByPlatformSettings.",
				"id": "create-a-windows-vm-with-a-patch-setting-patch-mode-of-automatic-by-platform-and-automatic-by-platform-settings",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a Windows vm with patch settings patchMode and assessmentMode set to AutomaticByPlatform.",
				"id": "create-a-windows-vm-with-patch-settings-patch-mode-and-assessment-mode-set-to-automatic-by-platform",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a Windows vm with a patch setting patchMode of Manual.",
				"id": "create-a-windows-vm-with-a-patch-setting-patch-mode-of-manual",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a Windows vm with a patch setting assessmentMode of ImageDefault.",
				"id": "create-a-windows-vm-with-a-patch-setting-assessment-mode-of-image-default",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a Windows vm with a patch setting patchMode of AutomaticByPlatform and enableHotpatching set to true.",
				"id": "create-a-windows-vm-with-a-patch-setting-patch-mode-of-automatic-by-platform-and-enable-hotpatching-set-to-true",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a Linux vm with a patch settings patchMode and assessmentMode set to AutomaticByPlatform.",
				"id": "create-a-linux-vm-with-a-patch-settings-patch-mode-and-assessment-mode-set-to-automatic-by-platform",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a Linux vm with a patch setting patchMode of ImageDefault.",
				"id": "create-a-linux-vm-with-a-patch-setting-patch-mode-of-image-default",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a Linux vm with a patch setting patchMode of AutomaticByPlatform and AutomaticByPlatformSettings.",
				"id": "create-a-linux-vm-with-a-patch-setting-patch-mode-of-automatic-by-platform-and-automatic-by-platform-settings",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a Linux vm with a patch setting assessmentMode of ImageDefault.",
				"id": "create-a-linux-vm-with-a-patch-setting-assessment-mode-of-image-default",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm with an extensions time budget.",
				"id": "create-a-vm-with-an-extensions-time-budget",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a VM with Uefi Settings of secureBoot and vTPM.",
				"id": "create-a-vm-with-uefi-settings-of-secure-boot-and-v-tpm",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm from a generalized shared image.",
				"id": "create-a-vm-from-a-generalized-shared-image",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm from a specialized shared image.",
				"id": "create-a-vm-from-a-specialized-shared-image",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a VM with network interface configuration",
				"id": "create-a-vm-with-network-interface-configuration",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a VM with UserData",
				"id": "create-a-vm-with-user-data",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a vm with Application Profile.",
				"id": "create-a-vm-with-application-profile",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a VM with HibernationEnabled",
				"id": "create-a-vm-with-hibernation-enabled",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a VM with VM Size Properties",
				"id": "create-a-vm-with-vm-size-properties",
				"level": 3,
				"children": []
			},
			{
				"value": "Create or update a VM with capacity reservation",
				"id": "create-or-update-a-vm-with-capacity-reservation",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a VM from a shared gallery image",
				"id": "create-a-vm-from-a-shared-gallery-image",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a VM from a community gallery image",
				"id": "create-a-vm-from-a-community-gallery-image",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a VM with securityType ConfidentialVM with Platform Managed Keys",
				"id": "create-a-vm-with-security-type-confidential-vm-with-platform-managed-keys",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a VM with securityType ConfidentialVM with Customer Managed Keys",
				"id": "create-a-vm-with-security-type-confidential-vm-with-customer-managed-keys",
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
var contentHtml = `<h1 id="virtual-machine">VirtualMachine</h1>
<p>Provides a <strong>VirtualMachine</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-vm-with-password-authentication">Create a vm with password authentication.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-ssh-authentication">Create a vm with ssh authentication.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;{image_sku}&quot;,
            publisher: &quot;{image_publisher}&quot;,
            version: &quot;latest&quot;,
            offer: &quot;{image_offer}&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          linuxConfiguration: {
            ssh: {
              publicKeys: [
                {
                  path: &quot;/home/{your-username}/.ssh/authorized_keys&quot;,
                  keyData:
                    &quot;ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQCeClRAk2ipUs/l5voIsDC5q9RI+YSRd1Bvd/O+axgY4WiBzG+4FwJWZm/mLLe5DoOdHQwmU2FrKXZSW4w2sYE70KeWnrFViCOX5MTVvJgPE8ClugNl8RWth/tU849DvM9sT7vFgfVSHcAS2yDRyDlueii+8nF2ym8XWAPltFVCyLHRsyBp5YPqK8JFYIa1eybKsY3hEAxRCA+/7bq8et+Gj3coOsuRmrehav7rE6N12Pb80I6ofa6SM5XNYq4Xk0iYNx7R3kdz0Jj9XgZYWjAHjJmT0gTRoOnt6upOuxK7xI/ykWrllgpXrCPu3Ymz+c+ujaqcxDopnAl2lmf69/J1&quot;,
                },
              ],
            },
            disablePasswordAuthentication: true,
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"{image_sku}"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"{image_publisher}"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"{image_offer}"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">linuxConfiguration</span>: {
            <span class="hljs-attr">ssh</span>: {
              <span class="hljs-attr">publicKeys</span>: [
                {
                  <span class="hljs-attr">path</span>: <span class="hljs-string">"/home/{your-username}/.ssh/authorized_keys"</span>,
                  <span class="hljs-attr">keyData</span>:
                    <span class="hljs-string">"ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQCeClRAk2ipUs/l5voIsDC5q9RI+YSRd1Bvd/O+axgY4WiBzG+4FwJWZm/mLLe5DoOdHQwmU2FrKXZSW4w2sYE70KeWnrFViCOX5MTVvJgPE8ClugNl8RWth/tU849DvM9sT7vFgfVSHcAS2yDRyDlueii+8nF2ym8XWAPltFVCyLHRsyBp5YPqK8JFYIa1eybKsY3hEAxRCA+/7bq8et+Gj3coOsuRmrehav7rE6N12Pb80I6ofa6SM5XNYq4Xk0iYNx7R3kdz0Jj9XgZYWjAHjJmT0gTRoOnt6upOuxK7xI/ykWrllgpXrCPu3Ymz+c+ujaqcxDopnAl2lmf69/J1"</span>,
                },
              ],
            },
            <span class="hljs-attr">disablePasswordAuthentication</span>: <span class="hljs-literal">true</span>,
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-premium-storage">Create a vm with premium storage.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Premium_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Premium_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-in-a-virtual-machine-scale-set-with-customer-assigned-platform-fault-domain">Create a vm in a Virtual Machine Scale Set with customer assigned platformFaultDomain.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        virtualMachineScaleSet: {
          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/virtualMachineScaleSets/{existing-flex-vmss-name-with-platformFaultDomainCount-greater-than-1}&quot;,
        },
        platformFaultDomain: 1,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">virtualMachineScaleSet</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/virtualMachineScaleSets/{existing-flex-vmss-name-with-platformFaultDomainCount-greater-than-1}"</span>,
        },
        <span class="hljs-attr">platformFaultDomain</span>: <span class="hljs-number">1</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-in-an-availability-set">Create a vm in an availability set.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        availabilitySet: {
          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/availabilitySets/{existing-availability-set-name}&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">availabilitySet</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/availabilitySets/{existing-availability-set-name}"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-scheduled-events-profile">Create a vm with Scheduled Events Profile</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        diagnosticsProfile: {
          bootDiagnostics: {
            storageUri:
              &quot;http://{existing-storage-account-name}.blob.core.windows.net&quot;,
            enabled: true,
          },
        },
        scheduledEventsProfile: {
          terminateNotificationProfile: {
            notBeforeTimeout: &quot;PT10M&quot;,
            enable: true,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">diagnosticsProfile</span>: {
          <span class="hljs-attr">bootDiagnostics</span>: {
            <span class="hljs-attr">storageUri</span>:
              <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net"</span>,
            <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
          },
        },
        <span class="hljs-attr">scheduledEventsProfile</span>: {
          <span class="hljs-attr">terminateNotificationProfile</span>: {
            <span class="hljs-attr">notBeforeTimeout</span>: <span class="hljs-string">"PT10M"</span>,
            <span class="hljs-attr">enable</span>: <span class="hljs-literal">true</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-boot-diagnostics">Create a vm with boot diagnostics.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        diagnosticsProfile: {
          bootDiagnostics: {
            storageUri:
              &quot;http://{existing-storage-account-name}.blob.core.windows.net&quot;,
            enabled: true,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">diagnosticsProfile</span>: {
          <span class="hljs-attr">bootDiagnostics</span>: {
            <span class="hljs-attr">storageUri</span>:
              <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net"</span>,
            <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-managed-boot-diagnostics">Create a vm with managed boot diagnostics.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        diagnosticsProfile: { bootDiagnostics: { enabled: true } },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">diagnosticsProfile</span>: { <span class="hljs-attr">bootDiagnostics</span>: { <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span> } },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-empty-data-disks">Create a vm with empty data disks.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D2_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
          dataDisks: [
            { diskSizeGB: 1023, createOption: &quot;Empty&quot;, lun: 0 },
            { diskSizeGB: 1023, createOption: &quot;Empty&quot;, lun: 1 },
          ],
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D2_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
          <span class="hljs-attr">dataDisks</span>: [
            { <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">1023</span>, <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span>, <span class="hljs-attr">lun</span>: <span class="hljs-number">0</span> },
            { <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">1023</span>, <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span>, <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span> },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-a-marketplace-image-plan">Create a vm with a marketplace image plan.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      plan: {
        publisher: &quot;microsoft-ads&quot;,
        product: &quot;windows-data-science-vm&quot;,
        name: &quot;windows2016&quot;,
      },
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;windows2016&quot;,
            publisher: &quot;microsoft-ads&quot;,
            version: &quot;latest&quot;,
            offer: &quot;windows-data-science-vm&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">plan</span>: {
        <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
        <span class="hljs-attr">product</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
        <span class="hljs-attr">name</span>: <span class="hljs-string">"windows2016"</span>,
      },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"windows2016"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-from-a-custom-image">Create a vm from a custom image.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/images/{existing-custom-image-name}&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/images/{existing-custom-image-name}"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-platform-image-vm-with-unmanaged-os-and-data-disks">Create a platform-image vm with unmanaged os and data disks.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D2_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            vhd: {
              uri: &quot;http://{existing-storage-account-name}.blob.core.windows.net/{existing-container-name}/myDisk.vhd&quot;,
            },
            createOption: &quot;FromImage&quot;,
            name: &quot;myVMosdisk&quot;,
          },
          dataDisks: [
            {
              diskSizeGB: 1023,
              createOption: &quot;Empty&quot;,
              lun: 0,
              vhd: {
                uri: &quot;http://{existing-storage-account-name}.blob.core.windows.net/{existing-container-name}/myDisk0.vhd&quot;,
              },
            },
            {
              diskSizeGB: 1023,
              createOption: &quot;Empty&quot;,
              lun: 1,
              vhd: {
                uri: &quot;http://{existing-storage-account-name}.blob.core.windows.net/{existing-container-name}/myDisk1.vhd&quot;,
              },
            },
          ],
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D2_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">vhd</span>: {
              <span class="hljs-attr">uri</span>: <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net/{existing-container-name}/myDisk.vhd"</span>,
            },
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
          },
          <span class="hljs-attr">dataDisks</span>: [
            {
              <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">1023</span>,
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span>,
              <span class="hljs-attr">lun</span>: <span class="hljs-number">0</span>,
              <span class="hljs-attr">vhd</span>: {
                <span class="hljs-attr">uri</span>: <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net/{existing-container-name}/myDisk0.vhd"</span>,
              },
            },
            {
              <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">1023</span>,
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span>,
              <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">vhd</span>: {
                <span class="hljs-attr">uri</span>: <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net/{existing-container-name}/myDisk1.vhd"</span>,
              },
            },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-custom-image-vm-from-an-unmanaged-generalized-os-image">Create a custom-image vm from an unmanaged generalized os image.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          osDisk: {
            name: &quot;myVMosdisk&quot;,
            image: {
              uri: &quot;http://{existing-storage-account-name}.blob.core.windows.net/{existing-container-name}/{existing-generalized-os-image-blob-name}.vhd&quot;,
            },
            osType: &quot;Windows&quot;,
            createOption: &quot;FromImage&quot;,
            caching: &quot;ReadWrite&quot;,
            vhd: {
              uri: &quot;http://{existing-storage-account-name}.blob.core.windows.net/{existing-container-name}/myDisk.vhd&quot;,
            },
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">image</span>: {
              <span class="hljs-attr">uri</span>: <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net/{existing-container-name}/{existing-generalized-os-image-blob-name}.vhd"</span>,
            },
            <span class="hljs-attr">osType</span>: <span class="hljs-string">"Windows"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">vhd</span>: {
              <span class="hljs-attr">uri</span>: <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net/{existing-container-name}/myDisk.vhd"</span>,
            },
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-ephemeral-os-disk">Create a vm with ephemeral os disk.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      plan: {
        publisher: &quot;microsoft-ads&quot;,
        product: &quot;windows-data-science-vm&quot;,
        name: &quot;windows2016&quot;,
      },
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_DS1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;windows2016&quot;,
            publisher: &quot;microsoft-ads&quot;,
            version: &quot;latest&quot;,
            offer: &quot;windows-data-science-vm&quot;,
          },
          osDisk: {
            caching: &quot;ReadOnly&quot;,
            diffDiskSettings: { option: &quot;Local&quot; },
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            createOption: &quot;FromImage&quot;,
            name: &quot;myVMosdisk&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">plan</span>: {
        <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
        <span class="hljs-attr">product</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
        <span class="hljs-attr">name</span>: <span class="hljs-string">"windows2016"</span>,
      },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_DS1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"windows2016"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadOnly"</span>,
            <span class="hljs-attr">diffDiskSettings</span>: { <span class="hljs-attr">option</span>: <span class="hljs-string">"Local"</span> },
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-disk-encryption-set-resource-id-in-the-os-disk-and-data-disk">Create a vm with DiskEncryptionSet resource id in the os disk and data disk.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/images/{existing-custom-image-name}&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: {
              storageAccountType: &quot;Standard_LRS&quot;,
              diskEncryptionSet: {
                id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}&quot;,
              },
            },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
          dataDisks: [
            {
              caching: &quot;ReadWrite&quot;,
              managedDisk: {
                storageAccountType: &quot;Standard_LRS&quot;,
                diskEncryptionSet: {
                  id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}&quot;,
                },
              },
              diskSizeGB: 1023,
              createOption: &quot;Empty&quot;,
              lun: 0,
            },
            {
              caching: &quot;ReadWrite&quot;,
              managedDisk: {
                id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/{existing-managed-disk-name}&quot;,
                storageAccountType: &quot;Standard_LRS&quot;,
                diskEncryptionSet: {
                  id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}&quot;,
                },
              },
              diskSizeGB: 1023,
              createOption: &quot;Attach&quot;,
              lun: 1,
            },
          ],
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/images/{existing-custom-image-name}"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: {
              <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span>,
              <span class="hljs-attr">diskEncryptionSet</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}"</span>,
              },
            },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
          <span class="hljs-attr">dataDisks</span>: [
            {
              <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
              <span class="hljs-attr">managedDisk</span>: {
                <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span>,
                <span class="hljs-attr">diskEncryptionSet</span>: {
                  <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}"</span>,
                },
              },
              <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">1023</span>,
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span>,
              <span class="hljs-attr">lun</span>: <span class="hljs-number">0</span>,
            },
            {
              <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
              <span class="hljs-attr">managedDisk</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/{existing-managed-disk-name}"</span>,
                <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span>,
                <span class="hljs-attr">diskEncryptionSet</span>: {
                  <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}"</span>,
                },
              },
              <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">1023</span>,
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Attach"</span>,
              <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
            },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-ephemeral-os-disk-provisioning-in-resource-disk-using-placement-property">Create a vm with ephemeral os disk provisioning in Resource disk using placement property.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      plan: {
        publisher: &quot;microsoft-ads&quot;,
        product: &quot;windows-data-science-vm&quot;,
        name: &quot;windows2016&quot;,
      },
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_DS1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;windows2016&quot;,
            publisher: &quot;microsoft-ads&quot;,
            version: &quot;latest&quot;,
            offer: &quot;windows-data-science-vm&quot;,
          },
          osDisk: {
            caching: &quot;ReadOnly&quot;,
            diffDiskSettings: { option: &quot;Local&quot;, placement: &quot;ResourceDisk&quot; },
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            createOption: &quot;FromImage&quot;,
            name: &quot;myVMosdisk&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">plan</span>: {
        <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
        <span class="hljs-attr">product</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
        <span class="hljs-attr">name</span>: <span class="hljs-string">"windows2016"</span>,
      },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_DS1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"windows2016"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadOnly"</span>,
            <span class="hljs-attr">diffDiskSettings</span>: { <span class="hljs-attr">option</span>: <span class="hljs-string">"Local"</span>, <span class="hljs-attr">placement</span>: <span class="hljs-string">"ResourceDisk"</span> },
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-ephemeral-os-disk-provisioning-in-cache-disk-using-placement-property">Create a vm with ephemeral os disk provisioning in Cache disk using placement property.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      plan: {
        publisher: &quot;microsoft-ads&quot;,
        product: &quot;windows-data-science-vm&quot;,
        name: &quot;windows2016&quot;,
      },
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_DS1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;windows2016&quot;,
            publisher: &quot;microsoft-ads&quot;,
            version: &quot;latest&quot;,
            offer: &quot;windows-data-science-vm&quot;,
          },
          osDisk: {
            caching: &quot;ReadOnly&quot;,
            diffDiskSettings: { option: &quot;Local&quot;, placement: &quot;CacheDisk&quot; },
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            createOption: &quot;FromImage&quot;,
            name: &quot;myVMosdisk&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">plan</span>: {
        <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
        <span class="hljs-attr">product</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
        <span class="hljs-attr">name</span>: <span class="hljs-string">"windows2016"</span>,
      },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_DS1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"windows2016"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadOnly"</span>,
            <span class="hljs-attr">diffDiskSettings</span>: { <span class="hljs-attr">option</span>: <span class="hljs-string">"Local"</span>, <span class="hljs-attr">placement</span>: <span class="hljs-string">"CacheDisk"</span> },
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-host-encryption-using-encryption-at-host-property">Create a vm with Host Encryption using encryptionAtHost property.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      plan: {
        publisher: &quot;microsoft-ads&quot;,
        product: &quot;windows-data-science-vm&quot;,
        name: &quot;windows2016&quot;,
      },
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_DS1_v2&quot; },
        securityProfile: { encryptionAtHost: true },
        storageProfile: {
          imageReference: {
            sku: &quot;windows2016&quot;,
            publisher: &quot;microsoft-ads&quot;,
            version: &quot;latest&quot;,
            offer: &quot;windows-data-science-vm&quot;,
          },
          osDisk: {
            caching: &quot;ReadOnly&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            createOption: &quot;FromImage&quot;,
            name: &quot;myVMosdisk&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">plan</span>: {
        <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
        <span class="hljs-attr">product</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
        <span class="hljs-attr">name</span>: <span class="hljs-string">"windows2016"</span>,
      },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_DS1_v2"</span> },
        <span class="hljs-attr">securityProfile</span>: { <span class="hljs-attr">encryptionAtHost</span>: <span class="hljs-literal">true</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"windows2016"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadOnly"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-windows-vm-with-a-patch-setting-patch-mode-of-automatic-by-os">Create a Windows vm with a patch setting patchMode of AutomaticByOS.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Premium_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
          windowsConfiguration: {
            provisionVMAgent: true,
            enableAutomaticUpdates: true,
            patchSettings: { patchMode: &quot;AutomaticByOS&quot; },
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/nsgExistingNic&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Premium_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          <span class="hljs-attr">windowsConfiguration</span>: {
            <span class="hljs-attr">provisionVMAgent</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">enableAutomaticUpdates</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">patchSettings</span>: { <span class="hljs-attr">patchMode</span>: <span class="hljs-string">"AutomaticByOS"</span> },
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/nsgExistingNic"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-windows-vm-with-a-patch-setting-patch-mode-of-automatic-by-platform-and-automatic-by-platform-settings">Create a Windows vm with a patch setting patchMode of AutomaticByPlatform and AutomaticByPlatformSettings.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Premium_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
          windowsConfiguration: {
            provisionVMAgent: true,
            enableAutomaticUpdates: true,
            patchSettings: {
              patchMode: &quot;AutomaticByPlatform&quot;,
              assessmentMode: &quot;AutomaticByPlatform&quot;,
              automaticByPlatformSettings: { rebootSetting: &quot;Never&quot; },
            },
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Premium_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          <span class="hljs-attr">windowsConfiguration</span>: {
            <span class="hljs-attr">provisionVMAgent</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">enableAutomaticUpdates</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">patchSettings</span>: {
              <span class="hljs-attr">patchMode</span>: <span class="hljs-string">"AutomaticByPlatform"</span>,
              <span class="hljs-attr">assessmentMode</span>: <span class="hljs-string">"AutomaticByPlatform"</span>,
              <span class="hljs-attr">automaticByPlatformSettings</span>: { <span class="hljs-attr">rebootSetting</span>: <span class="hljs-string">"Never"</span> },
            },
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-windows-vm-with-patch-settings-patch-mode-and-assessment-mode-set-to-automatic-by-platform">Create a Windows vm with patch settings patchMode and assessmentMode set to AutomaticByPlatform.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Premium_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
          windowsConfiguration: {
            provisionVMAgent: true,
            enableAutomaticUpdates: true,
            patchSettings: {
              patchMode: &quot;AutomaticByPlatform&quot;,
              assessmentMode: &quot;AutomaticByPlatform&quot;,
            },
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Premium_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          <span class="hljs-attr">windowsConfiguration</span>: {
            <span class="hljs-attr">provisionVMAgent</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">enableAutomaticUpdates</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">patchSettings</span>: {
              <span class="hljs-attr">patchMode</span>: <span class="hljs-string">"AutomaticByPlatform"</span>,
              <span class="hljs-attr">assessmentMode</span>: <span class="hljs-string">"AutomaticByPlatform"</span>,
            },
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-windows-vm-with-a-patch-setting-patch-mode-of-manual">Create a Windows vm with a patch setting patchMode of Manual.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Premium_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
          windowsConfiguration: {
            provisionVMAgent: true,
            enableAutomaticUpdates: true,
            patchSettings: { patchMode: &quot;Manual&quot; },
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Premium_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          <span class="hljs-attr">windowsConfiguration</span>: {
            <span class="hljs-attr">provisionVMAgent</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">enableAutomaticUpdates</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">patchSettings</span>: { <span class="hljs-attr">patchMode</span>: <span class="hljs-string">"Manual"</span> },
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-windows-vm-with-a-patch-setting-assessment-mode-of-image-default">Create a Windows vm with a patch setting assessmentMode of ImageDefault.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Premium_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
          windowsConfiguration: {
            provisionVMAgent: true,
            enableAutomaticUpdates: true,
            patchSettings: { assessmentMode: &quot;ImageDefault&quot; },
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Premium_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          <span class="hljs-attr">windowsConfiguration</span>: {
            <span class="hljs-attr">provisionVMAgent</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">enableAutomaticUpdates</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">patchSettings</span>: { <span class="hljs-attr">assessmentMode</span>: <span class="hljs-string">"ImageDefault"</span> },
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-windows-vm-with-a-patch-setting-patch-mode-of-automatic-by-platform-and-enable-hotpatching-set-to-true">Create a Windows vm with a patch setting patchMode of AutomaticByPlatform and enableHotpatching set to true.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Premium_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
          windowsConfiguration: {
            provisionVMAgent: true,
            enableAutomaticUpdates: true,
            patchSettings: {
              patchMode: &quot;AutomaticByPlatform&quot;,
              enableHotpatching: true,
            },
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Premium_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          <span class="hljs-attr">windowsConfiguration</span>: {
            <span class="hljs-attr">provisionVMAgent</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">enableAutomaticUpdates</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">patchSettings</span>: {
              <span class="hljs-attr">patchMode</span>: <span class="hljs-string">"AutomaticByPlatform"</span>,
              <span class="hljs-attr">enableHotpatching</span>: <span class="hljs-literal">true</span>,
            },
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-linux-vm-with-a-patch-settings-patch-mode-and-assessment-mode-set-to-automatic-by-platform">Create a Linux vm with a patch settings patchMode and assessmentMode set to AutomaticByPlatform.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D2s_v3&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;16.04-LTS&quot;,
            publisher: &quot;Canonical&quot;,
            version: &quot;latest&quot;,
            offer: &quot;UbuntuServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Premium_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
          linuxConfiguration: {
            provisionVMAgent: true,
            patchSettings: {
              patchMode: &quot;AutomaticByPlatform&quot;,
              assessmentMode: &quot;AutomaticByPlatform&quot;,
            },
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D2s_v3"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"16.04-LTS"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"Canonical"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"UbuntuServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Premium_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          <span class="hljs-attr">linuxConfiguration</span>: {
            <span class="hljs-attr">provisionVMAgent</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">patchSettings</span>: {
              <span class="hljs-attr">patchMode</span>: <span class="hljs-string">"AutomaticByPlatform"</span>,
              <span class="hljs-attr">assessmentMode</span>: <span class="hljs-string">"AutomaticByPlatform"</span>,
            },
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-linux-vm-with-a-patch-setting-patch-mode-of-image-default">Create a Linux vm with a patch setting patchMode of ImageDefault.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D2s_v3&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;16.04-LTS&quot;,
            publisher: &quot;Canonical&quot;,
            version: &quot;latest&quot;,
            offer: &quot;UbuntuServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Premium_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
          linuxConfiguration: {
            provisionVMAgent: true,
            patchSettings: { patchMode: &quot;ImageDefault&quot; },
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D2s_v3"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"16.04-LTS"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"Canonical"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"UbuntuServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Premium_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          <span class="hljs-attr">linuxConfiguration</span>: {
            <span class="hljs-attr">provisionVMAgent</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">patchSettings</span>: { <span class="hljs-attr">patchMode</span>: <span class="hljs-string">"ImageDefault"</span> },
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-linux-vm-with-a-patch-setting-patch-mode-of-automatic-by-platform-and-automatic-by-platform-settings">Create a Linux vm with a patch setting patchMode of AutomaticByPlatform and AutomaticByPlatformSettings.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D2s_v3&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;16.04-LTS&quot;,
            publisher: &quot;Canonical&quot;,
            version: &quot;latest&quot;,
            offer: &quot;UbuntuServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Premium_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
          linuxConfiguration: {
            provisionVMAgent: true,
            patchSettings: {
              patchMode: &quot;AutomaticByPlatform&quot;,
              assessmentMode: &quot;AutomaticByPlatform&quot;,
              automaticByPlatformSettings: { rebootSetting: &quot;Never&quot; },
            },
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D2s_v3"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"16.04-LTS"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"Canonical"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"UbuntuServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Premium_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          <span class="hljs-attr">linuxConfiguration</span>: {
            <span class="hljs-attr">provisionVMAgent</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">patchSettings</span>: {
              <span class="hljs-attr">patchMode</span>: <span class="hljs-string">"AutomaticByPlatform"</span>,
              <span class="hljs-attr">assessmentMode</span>: <span class="hljs-string">"AutomaticByPlatform"</span>,
              <span class="hljs-attr">automaticByPlatformSettings</span>: { <span class="hljs-attr">rebootSetting</span>: <span class="hljs-string">"Never"</span> },
            },
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-linux-vm-with-a-patch-setting-assessment-mode-of-image-default">Create a Linux vm with a patch setting assessmentMode of ImageDefault.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D2s_v3&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;16.04-LTS&quot;,
            publisher: &quot;Canonical&quot;,
            version: &quot;latest&quot;,
            offer: &quot;UbuntuServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Premium_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
          linuxConfiguration: {
            provisionVMAgent: true,
            patchSettings: { assessmentMode: &quot;ImageDefault&quot; },
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D2s_v3"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"16.04-LTS"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"Canonical"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"UbuntuServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Premium_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          <span class="hljs-attr">linuxConfiguration</span>: {
            <span class="hljs-attr">provisionVMAgent</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">patchSettings</span>: { <span class="hljs-attr">assessmentMode</span>: <span class="hljs-string">"ImageDefault"</span> },
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-an-extensions-time-budget">Create a vm with an extensions time budget.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        diagnosticsProfile: {
          bootDiagnostics: {
            storageUri:
              &quot;http://{existing-storage-account-name}.blob.core.windows.net&quot;,
            enabled: true,
          },
        },
        extensionsTimeBudget: &quot;PT30M&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">diagnosticsProfile</span>: {
          <span class="hljs-attr">bootDiagnostics</span>: {
            <span class="hljs-attr">storageUri</span>:
              <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net"</span>,
            <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
          },
        },
        <span class="hljs-attr">extensionsTimeBudget</span>: <span class="hljs-string">"PT30M"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-uefi-settings-of-secure-boot-and-v-tpm">Create a VM with Uefi Settings of secureBoot and vTPM.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D2s_v3&quot; },
        securityProfile: {
          uefiSettings: { secureBootEnabled: true, vTpmEnabled: true },
          securityType: &quot;TrustedLaunch&quot;,
        },
        storageProfile: {
          imageReference: {
            sku: &quot;windows10-tvm&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;18363.592.2001092016&quot;,
            offer: &quot;windowsserver-gen2preview-preview&quot;,
          },
          osDisk: {
            caching: &quot;ReadOnly&quot;,
            managedDisk: { storageAccountType: &quot;StandardSSD_LRS&quot; },
            createOption: &quot;FromImage&quot;,
            name: &quot;myVMosdisk&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D2s_v3"</span> },
        <span class="hljs-attr">securityProfile</span>: {
          <span class="hljs-attr">uefiSettings</span>: { <span class="hljs-attr">secureBootEnabled</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">vTpmEnabled</span>: <span class="hljs-literal">true</span> },
          <span class="hljs-attr">securityType</span>: <span class="hljs-string">"TrustedLaunch"</span>,
        },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"windows10-tvm"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"18363.592.2001092016"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"windowsserver-gen2preview-preview"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadOnly"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"StandardSSD_LRS"</span> },
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-from-a-generalized-shared-image">Create a vm from a generalized shared image.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/galleries/mySharedGallery/images/mySharedImage&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/galleries/mySharedGallery/images/mySharedImage"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-from-a-specialized-shared-image">Create a vm from a specialized shared image.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/galleries/mySharedGallery/images/mySharedImage&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/galleries/mySharedGallery/images/mySharedImage"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-network-interface-configuration">Create a VM with network interface configuration</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        networkProfile: {
          networkApiVersion: &quot;2020-11-01&quot;,
          networkInterfaceConfigurations: [
            {
              name: &quot;{nic-config-name}&quot;,
              properties: {
                primary: true,
                deleteOption: &quot;Delete&quot;,
                ipConfigurations: [
                  {
                    name: &quot;{ip-config-name}&quot;,
                    properties: {
                      primary: true,
                      publicIPAddressConfiguration: {
                        name: &quot;{publicIP-config-name}&quot;,
                        sku: { name: &quot;Basic&quot;, tier: &quot;Global&quot; },
                        properties: {
                          deleteOption: &quot;Detach&quot;,
                          publicIPAllocationMethod: &quot;Static&quot;,
                        },
                      },
                    },
                  },
                ],
              },
            },
          ],
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkApiVersion</span>: <span class="hljs-string">"2020-11-01"</span>,
          <span class="hljs-attr">networkInterfaceConfigurations</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"{nic-config-name}"</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                <span class="hljs-attr">deleteOption</span>: <span class="hljs-string">"Delete"</span>,
                <span class="hljs-attr">ipConfigurations</span>: [
                  {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">"{ip-config-name}"</span>,
                    <span class="hljs-attr">properties</span>: {
                      <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                      <span class="hljs-attr">publicIPAddressConfiguration</span>: {
                        <span class="hljs-attr">name</span>: <span class="hljs-string">"{publicIP-config-name}"</span>,
                        <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"Basic"</span>, <span class="hljs-attr">tier</span>: <span class="hljs-string">"Global"</span> },
                        <span class="hljs-attr">properties</span>: {
                          <span class="hljs-attr">deleteOption</span>: <span class="hljs-string">"Detach"</span>,
                          <span class="hljs-attr">publicIPAllocationMethod</span>: <span class="hljs-string">"Static"</span>,
                        },
                      },
                    },
                  },
                ],
              },
            },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-user-data">Create a VM with UserData</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;vmOSdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;{vm-name}&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        diagnosticsProfile: {
          bootDiagnostics: {
            storageUri:
              &quot;http://{existing-storage-account-name}.blob.core.windows.net&quot;,
            enabled: true,
          },
        },
        userData: &quot;RXhhbXBsZSBVc2VyRGF0YQ==&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"vmOSdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"{vm-name}"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">diagnosticsProfile</span>: {
          <span class="hljs-attr">bootDiagnostics</span>: {
            <span class="hljs-attr">storageUri</span>:
              <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net"</span>,
            <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
          },
        },
        <span class="hljs-attr">userData</span>: <span class="hljs-string">"RXhhbXBsZSBVc2VyRGF0YQ=="</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-application-profile">Create a vm with Application Profile.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;{image_sku}&quot;,
            publisher: &quot;{image_publisher}&quot;,
            version: &quot;latest&quot;,
            offer: &quot;{image_offer}&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        applicationProfile: {
          galleryApplications: [
            {
              tags: &quot;myTag1&quot;,
              order: 1,
              packageReferenceId:
                &quot;/subscriptions/32c17a9e-aa7b-4ba5-a45b-e324116b6fdb/resourceGroups/myresourceGroupName2/providers/Microsoft.Compute/galleries/myGallery1/applications/MyApplication1/versions/1.0&quot;,
              configurationReference:
                &quot;https://mystorageaccount.blob.core.windows.net/configurations/settings.config&quot;,
              treatFailureAsDeploymentFailure: false,
              enableAutomaticUpgrade: false,
            },
            {
              packageReferenceId:
                &quot;/subscriptions/32c17a9e-aa7b-4ba5-a45b-e324116b6fdg/resourceGroups/myresourceGroupName3/providers/Microsoft.Compute/galleries/myGallery2/applications/MyApplication2/versions/1.1&quot;,
            },
          ],
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"{image_sku}"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"{image_publisher}"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"{image_offer}"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">applicationProfile</span>: {
          <span class="hljs-attr">galleryApplications</span>: [
            {
              <span class="hljs-attr">tags</span>: <span class="hljs-string">"myTag1"</span>,
              <span class="hljs-attr">order</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">packageReferenceId</span>:
                <span class="hljs-string">"/subscriptions/32c17a9e-aa7b-4ba5-a45b-e324116b6fdb/resourceGroups/myresourceGroupName2/providers/Microsoft.Compute/galleries/myGallery1/applications/MyApplication1/versions/1.0"</span>,
              <span class="hljs-attr">configurationReference</span>:
                <span class="hljs-string">"https://mystorageaccount.blob.core.windows.net/configurations/settings.config"</span>,
              <span class="hljs-attr">treatFailureAsDeploymentFailure</span>: <span class="hljs-literal">false</span>,
              <span class="hljs-attr">enableAutomaticUpgrade</span>: <span class="hljs-literal">false</span>,
            },
            {
              <span class="hljs-attr">packageReferenceId</span>:
                <span class="hljs-string">"/subscriptions/32c17a9e-aa7b-4ba5-a45b-e324116b6fdg/resourceGroups/myresourceGroupName3/providers/Microsoft.Compute/galleries/myGallery2/applications/MyApplication2/versions/1.1"</span>,
            },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-hibernation-enabled">Create a VM with HibernationEnabled</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;eastus2euap&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D2s_v3&quot; },
        additionalCapabilities: { hibernationEnabled: true },
        storageProfile: {
          imageReference: {
            publisher: &quot;MicrosoftWindowsServer&quot;,
            offer: &quot;WindowsServer&quot;,
            sku: &quot;2019-Datacenter&quot;,
            version: &quot;latest&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;vmOSdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;{vm-name}&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        diagnosticsProfile: {
          bootDiagnostics: {
            storageUri:
              &quot;http://{existing-storage-account-name}.blob.core.windows.net&quot;,
            enabled: true,
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus2euap"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D2s_v3"</span> },
        <span class="hljs-attr">additionalCapabilities</span>: { <span class="hljs-attr">hibernationEnabled</span>: <span class="hljs-literal">true</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2019-Datacenter"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"vmOSdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"{vm-name}"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">diagnosticsProfile</span>: {
          <span class="hljs-attr">bootDiagnostics</span>: {
            <span class="hljs-attr">storageUri</span>:
              <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net"</span>,
            <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-vm-size-properties">Create a VM with VM Size Properties</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: {
          vmSize: &quot;Standard_D4_v3&quot;,
          vmSizeProperties: { vCPUsAvailable: 1, vCPUsPerCore: 1 },
        },
        storageProfile: {
          imageReference: {
            sku: &quot;2016-Datacenter&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;latest&quot;,
            offer: &quot;WindowsServer&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        diagnosticsProfile: {
          bootDiagnostics: {
            storageUri:
              &quot;http://{existing-storage-account-name}.blob.core.windows.net&quot;,
            enabled: true,
          },
        },
        userData: &quot;U29tZSBDdXN0b20gRGF0YQ==&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: {
          <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D4_v3"</span>,
          <span class="hljs-attr">vmSizeProperties</span>: { <span class="hljs-attr">vCPUsAvailable</span>: <span class="hljs-number">1</span>, <span class="hljs-attr">vCPUsPerCore</span>: <span class="hljs-number">1</span> },
        },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">diagnosticsProfile</span>: {
          <span class="hljs-attr">bootDiagnostics</span>: {
            <span class="hljs-attr">storageUri</span>:
              <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net"</span>,
            <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
          },
        },
        <span class="hljs-attr">userData</span>: <span class="hljs-string">"U29tZSBDdXN0b20gRGF0YQ=="</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-or-update-a-vm-with-capacity-reservation">Create or update a VM with capacity reservation</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      plan: {
        publisher: &quot;microsoft-ads&quot;,
        product: &quot;windows-data-science-vm&quot;,
        name: &quot;windows2016&quot;,
      },
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_DS1_v2&quot; },
        storageProfile: {
          imageReference: {
            sku: &quot;windows2016&quot;,
            publisher: &quot;microsoft-ads&quot;,
            version: &quot;latest&quot;,
            offer: &quot;windows-data-science-vm&quot;,
          },
          osDisk: {
            caching: &quot;ReadOnly&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            createOption: &quot;FromImage&quot;,
            name: &quot;myVMosdisk&quot;,
          },
        },
        capacityReservation: {
          capacityReservationGroup: {
            id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/CapacityReservationGroups/{crgName}&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">plan</span>: {
        <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
        <span class="hljs-attr">product</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
        <span class="hljs-attr">name</span>: <span class="hljs-string">"windows2016"</span>,
      },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_DS1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"windows2016"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadOnly"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
          },
        },
        <span class="hljs-attr">capacityReservation</span>: {
          <span class="hljs-attr">capacityReservationGroup</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/CapacityReservationGroups/{crgName}"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-from-a-shared-gallery-image">Create a VM from a shared gallery image</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            sharedGalleryImageId:
              &quot;/SharedGalleries/sharedGalleryName/Images/sharedGalleryImageName/Versions/sharedGalleryImageVersionName&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sharedGalleryImageId</span>:
              <span class="hljs-string">"/SharedGalleries/sharedGalleryName/Images/sharedGalleryImageName/Versions/sharedGalleryImageVersionName"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-from-a-community-gallery-image">Create a VM from a community gallery image</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_D1_v2&quot; },
        storageProfile: {
          imageReference: {
            communityGalleryImageId:
              &quot;/CommunityGalleries/galleryPublicName/Images/communityGalleryImageName/Versions/communityGalleryImageVersionName&quot;,
          },
          osDisk: {
            caching: &quot;ReadWrite&quot;,
            managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
            name: &quot;myVMosdisk&quot;,
            createOption: &quot;FromImage&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">communityGalleryImageId</span>:
              <span class="hljs-string">"/CommunityGalleries/galleryPublicName/Images/communityGalleryImageName/Versions/communityGalleryImageVersionName"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
            <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-security-type-confidential-vm-with-platform-managed-keys">Create a VM with securityType ConfidentialVM with Platform Managed Keys</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_DC2as_v5&quot; },
        securityProfile: {
          uefiSettings: { secureBootEnabled: true, vTpmEnabled: true },
          securityType: &quot;ConfidentialVM&quot;,
        },
        storageProfile: {
          imageReference: {
            sku: &quot;windows-cvm&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;17763.2183.2109130127&quot;,
            offer: &quot;2019-datacenter-cvm&quot;,
          },
          osDisk: {
            caching: &quot;ReadOnly&quot;,
            managedDisk: {
              storageAccountType: &quot;StandardSSD_LRS&quot;,
              securityProfile: {
                securityEncryptionType: &quot;DiskWithVMGuestState&quot;,
              },
            },
            createOption: &quot;FromImage&quot;,
            name: &quot;myVMosdisk&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_DC2as_v5"</span> },
        <span class="hljs-attr">securityProfile</span>: {
          <span class="hljs-attr">uefiSettings</span>: { <span class="hljs-attr">secureBootEnabled</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">vTpmEnabled</span>: <span class="hljs-literal">true</span> },
          <span class="hljs-attr">securityType</span>: <span class="hljs-string">"ConfidentialVM"</span>,
        },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"windows-cvm"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"17763.2183.2109130127"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"2019-datacenter-cvm"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadOnly"</span>,
            <span class="hljs-attr">managedDisk</span>: {
              <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"StandardSSD_LRS"</span>,
              <span class="hljs-attr">securityProfile</span>: {
                <span class="hljs-attr">securityEncryptionType</span>: <span class="hljs-string">"DiskWithVMGuestState"</span>,
              },
            },
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-vm-with-security-type-confidential-vm-with-customer-managed-keys">Create a VM with securityType ConfidentialVM with Customer Managed Keys</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachine&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachine&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        hardwareProfile: { vmSize: &quot;Standard_DC2as_v5&quot; },
        securityProfile: {
          uefiSettings: { secureBootEnabled: true, vTpmEnabled: true },
          securityType: &quot;ConfidentialVM&quot;,
        },
        storageProfile: {
          imageReference: {
            sku: &quot;windows-cvm&quot;,
            publisher: &quot;MicrosoftWindowsServer&quot;,
            version: &quot;17763.2183.2109130127&quot;,
            offer: &quot;2019-datacenter-cvm&quot;,
          },
          osDisk: {
            caching: &quot;ReadOnly&quot;,
            managedDisk: {
              storageAccountType: &quot;StandardSSD_LRS&quot;,
              securityProfile: {
                securityEncryptionType: &quot;DiskWithVMGuestState&quot;,
                diskEncryptionSet: {
                  id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}&quot;,
                },
              },
            },
            createOption: &quot;FromImage&quot;,
            name: &quot;myVMosdisk&quot;,
          },
        },
        osProfile: {
          adminUsername: &quot;{your-username}&quot;,
          computerName: &quot;myVM&quot;,
          adminPassword: &quot;{your-password}&quot;,
        },
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}&quot;,
              properties: { primary: true },
            },
          ],
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      disks: [&quot;myDisk&quot;],
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      galleryImage: &quot;myGalleryImage&quot;,
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      proximityPlacementGroup: &quot;myProximityPlacementGroup&quot;,
      dedicatedHostGroup: &quot;myDedicatedHostGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      virtualMachineScaleSet: &quot;myVirtualMachineScaleSet&quot;,
      virtualMachineScaleSetVm: &quot;myVirtualMachineScaleSetVM&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachine"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachine"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">hardwareProfile</span>: { <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Standard_DC2as_v5"</span> },
        <span class="hljs-attr">securityProfile</span>: {
          <span class="hljs-attr">uefiSettings</span>: { <span class="hljs-attr">secureBootEnabled</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">vTpmEnabled</span>: <span class="hljs-literal">true</span> },
          <span class="hljs-attr">securityType</span>: <span class="hljs-string">"ConfidentialVM"</span>,
        },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"windows-cvm"</span>,
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"17763.2183.2109130127"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"2019-datacenter-cvm"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadOnly"</span>,
            <span class="hljs-attr">managedDisk</span>: {
              <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"StandardSSD_LRS"</span>,
              <span class="hljs-attr">securityProfile</span>: {
                <span class="hljs-attr">securityEncryptionType</span>: <span class="hljs-string">"DiskWithVMGuestState"</span>,
                <span class="hljs-attr">diskEncryptionSet</span>: {
                  <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/diskEncryptionSets/{existing-diskEncryptionSet-name}"</span>,
                },
              },
            },
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"myVMosdisk"</span>,
          },
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"myVM"</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
        },
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/networkInterfaces/{existing-nic-name}"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span> },
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">galleryImage</span>: <span class="hljs-string">"myGalleryImage"</span>,
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">proximityPlacementGroup</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
      <span class="hljs-attr">dedicatedHostGroup</span>: <span class="hljs-string">"myDedicatedHostGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">virtualMachineScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
      <span class="hljs-attr">virtualMachineScaleSetVm</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Compute/Disk.md">Disk</a></li>
<li><a href="../ManagedIdentity/UserAssignedIdentity.md">UserAssignedIdentity</a></li>
<li><a href="../Compute/SshPublicKey.md">SshPublicKey</a></li>
<li><a href="../Compute/GalleryImage.md">GalleryImage</a></li>
<li><a href="../Network/NetworkSecurityGroup.md">NetworkSecurityGroup</a></li>
<li><a href="../Compute/ProximityPlacementGroup.md">ProximityPlacementGroup</a></li>
<li><a href="../Compute/DedicatedHostGroup.md">DedicatedHostGroup</a></li>
<li><a href="../Compute/CapacityReservationGroup.md">CapacityReservationGroup</a></li>
<li><a href="../Network/NetworkInterface.md">NetworkInterface</a></li>
<li><a href="../Compute/AvailabilitySet.md">AvailabilitySet</a></li>
<li><a href="../Compute/VirtualMachineScaleSet.md">VirtualMachineScaleSet</a></li>
<li><a href="../Compute/VirtualMachineScaleSetVM.md">VirtualMachineScaleSetVM</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    plan: {
      description: 'Specifies information about the marketplace image used to create the virtual machine. This element is only used for marketplace images. Before you can use a marketplace image from an API, you must enable the image for programmatic use.  In the Azure portal, find the marketplace image that you want to use and then click **Want to deploy programmatically, Get Started ->**. Enter any required information and then click **Save**.',
      properties: {
        name: { type: 'string', description: 'The plan ID.' },
        publisher: { type: 'string', description: 'The publisher ID.' },
        product: {
          type: 'string',
          description: 'Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.'
        },
        promotionCode: { type: 'string', description: 'The promotion code.' }
      }
    },
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        hardwareProfile: {
          description: 'Specifies the hardware settings for the virtual machine.',
          properties: {
            vmSize: {
              type: 'string',
              description: 'Specifies the size of the virtual machine. <br><br> The enum data type is currently deprecated and will be removed by December 23rd 2023. <br><br> Recommended way to get the list of available sizes is using these APIs: <br><br> [List all available virtual machine sizes in an availability set](https://docs.microsoft.com/rest/api/compute/availabilitysets/listavailablesizes) <br><br> [List all available virtual machine sizes in a region]( https://docs.microsoft.com/rest/api/compute/resourceskus/list) <br><br> [List all available virtual machine sizes for resizing](https://docs.microsoft.com/rest/api/compute/virtualmachines/listavailablesizes). For more information about virtual machine sizes, see [Sizes for virtual machines](https://docs.microsoft.com/azure/virtual-machines/sizes). <br><br> The available VM sizes depend on region and availability set.',
              enum: [
                'Basic_A0',
                'Basic_A1',
                'Basic_A2',
                'Basic_A3',
                'Basic_A4',
                'Standard_A0',
                'Standard_A1',
                'Standard_A2',
                'Standard_A3',
                'Standard_A4',
                'Standard_A5',
                'Standard_A6',
                'Standard_A7',
                'Standard_A8',
                'Standard_A9',
                'Standard_A10',
                'Standard_A11',
                'Standard_A1_v2',
                'Standard_A2_v2',
                'Standard_A4_v2',
                'Standard_A8_v2',
                'Standard_A2m_v2',
                'Standard_A4m_v2',
                'Standard_A8m_v2',
                'Standard_B1s',
                'Standard_B1ms',
                'Standard_B2s',
                'Standard_B2ms',
                'Standard_B4ms',
                'Standard_B8ms',
                'Standard_D1',
                'Standard_D2',
                'Standard_D3',
                'Standard_D4',
                'Standard_D11',
                'Standard_D12',
                'Standard_D13',
                'Standard_D14',
                'Standard_D1_v2',
                'Standard_D2_v2',
                'Standard_D3_v2',
                'Standard_D4_v2',
                'Standard_D5_v2',
                'Standard_D2_v3',
                'Standard_D4_v3',
                'Standard_D8_v3',
                'Standard_D16_v3',
                'Standard_D32_v3',
                'Standard_D64_v3',
                'Standard_D2s_v3',
                'Standard_D4s_v3',
                'Standard_D8s_v3',
                'Standard_D16s_v3',
                'Standard_D32s_v3',
                'Standard_D64s_v3',
                'Standard_D11_v2',
                'Standard_D12_v2',
                'Standard_D13_v2',
                'Standard_D14_v2',
                'Standard_D15_v2',
                'Standard_DS1',
                'Standard_DS2',
                'Standard_DS3',
                'Standard_DS4',
                'Standard_DS11',
                'Standard_DS12',
                'Standard_DS13',
                'Standard_DS14',
                'Standard_DS1_v2',
                'Standard_DS2_v2',
                'Standard_DS3_v2',
                'Standard_DS4_v2',
                'Standard_DS5_v2',
                'Standard_DS11_v2',
                'Standard_DS12_v2',
                'Standard_DS13_v2',
                'Standard_DS14_v2',
                'Standard_DS15_v2',
                'Standard_DS13-4_v2',
                'Standard_DS13-2_v2',
                'Standard_DS14-8_v2',
                'Standard_DS14-4_v2',
                'Standard_E2_v3',
                'Standard_E4_v3',
                'Standard_E8_v3',
                'Standard_E16_v3',
                'Standard_E32_v3',
                'Standard_E64_v3',
                'Standard_E2s_v3',
                'Standard_E4s_v3',
                'Standard_E8s_v3',
                'Standard_E16s_v3',
                'Standard_E32s_v3',
                'Standard_E64s_v3',
                'Standard_E32-16_v3',
                'Standard_E32-8s_v3',
                'Standard_E64-32s_v3',
                'Standard_E64-16s_v3',
                'Standard_F1',
                'Standard_F2',
                ... 66 more items
              ],
              'x-ms-enum': { name: 'VirtualMachineSizeTypes', modelAsString: true }
            },
            vmSizeProperties: {
              description: 'Specifies the properties for customizing the size of the virtual machine. Minimum api-version: 2021-07-01. <br><br> This feature is still in preview mode and is not supported for VirtualMachineScaleSet. <br><br> Please follow the instructions in [VM Customization](https://aka.ms/vmcustomization) for more details.',
              type: 'object',
              properties: {
                vCPUsAvailable: {
                  type: 'integer',
                  format: 'int32',
                  description: 'Specifies the number of vCPUs available for the VM. <br><br> When this property is not specified in the request body the default behavior is to set it to the value of vCPUs available for that VM size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list) .'
                },
                vCPUsPerCore: {
                  type: 'integer',
                  format: 'int32',
                  description: 'Specifies the vCPU to physical core ratio. <br><br> When this property is not specified in the request body the default behavior is set to the value of vCPUsPerCore for the VM Size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list) <br><br> Setting this property to 1 also means that hyper-threading is disabled.'
                }
              }
            }
          }
        },
        storageProfile: {
          description: 'Specifies the storage settings for the virtual machine disks.',
          properties: {
            imageReference: {
              description: 'Specifies information about the image to use. You can specify information about platform images, marketplace images, or virtual machine images. This element is required when you want to use a platform image, marketplace image, or virtual machine image, but is not used in other creation operations.',
              properties: {
                publisher: { type: 'string', description: 'The image publisher.' },
                offer: {
                  type: 'string',
                  description: 'Specifies the offer of the platform image or marketplace image used to create the virtual machine.'
                },
                sku: { type: 'string', description: 'The image SKU.' },
                version: {
                  type: 'string',
                  description: &quot;Specifies the version of the platform image or marketplace image used to create the virtual machine. The allowed formats are Major.Minor.Build or 'latest'. Major, Minor, and Build are decimal numbers. Specify 'latest' to use the latest version of an image available at deploy time. Even if you use 'latest', the VM image will not automatically update after deploy time even if a new version becomes available. Please do not use field 'version' for gallery image deployment, gallery image should always use 'id' field for deployment, to use 'latest' version of gallery image, just set '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{imageName}' in the 'id' field without version input.&quot;
                },
                exactVersion: {
                  type: 'string',
                  readOnly: true,
                  description: &quot;Specifies in decimal numbers, the version of platform image or marketplace image used to create the virtual machine. This readonly field differs from 'version', only if the value specified in 'version' field is 'latest'.&quot;
                },
                sharedGalleryImageId: {
                  type: 'string',
                  description: 'Specified the shared gallery image unique id for vm deployment. This can be fetched from shared gallery image GET call.'
                },
                communityGalleryImageId: {
                  type: 'string',
                  description: 'Specified the community gallery image unique id for vm deployment. This can be fetched from community gallery image GET call.'
                }
              },
              allOf: [
                {
                  properties: {
                    id: { type: 'string', description: 'Resource Id' }
                  },
                  'x-ms-azure-resource': true
                }
              ]
            },
            osDisk: {
              description: 'Specifies information about the operating system disk used by the virtual machine. <br><br> For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).',
              properties: {
                osType: {
                  type: 'string',
                  description: 'This property allows you to specify the type of the OS that is included in the disk if creating a VM from user-image or a specialized VHD. <br><br> Possible values are: <br><br> **Windows** <br><br> **Linux**',
                  enum: [ 'Windows', 'Linux' ],
                  'x-ms-enum': {
                    name: 'OperatingSystemTypes',
                    modelAsString: false
                  }
                },
                encryptionSettings: {
                  description: 'Specifies the encryption settings for the OS Disk. <br><br> Minimum api-version: 2015-06-15',
                  properties: {
                    diskEncryptionKey: {
                      description: 'Specifies the location of the disk encryption key, which is a Key Vault Secret.',
                      properties: {
                        secretUrl: {
                          type: 'string',
                          description: 'The URL referencing a secret in a Key Vault.'
                        },
                        sourceVault: {
                          description: 'The relative URL of the Key Vault containing the secret.',
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource Id'
                            }
                          },
                          'x-ms-azure-resource': true
                        }
                      },
                      required: [ 'secretUrl', 'sourceVault' ]
                    },
                    keyEncryptionKey: {
                      description: 'Specifies the location of the key encryption key in Key Vault.',
                      properties: {
                        keyUrl: {
                          type: 'string',
                          description: 'The URL referencing a key encryption key in Key Vault.'
                        },
                        sourceVault: {
                          description: 'The relative URL of the Key Vault containing the key.',
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource Id'
                            }
                          },
                          'x-ms-azure-resource': true
                        }
                      },
                      required: [ 'keyUrl', 'sourceVault' ]
                    },
                    enabled: {
                      type: 'boolean',
                      description: 'Specifies whether disk encryption should be enabled on the virtual machine.'
                    }
                  }
                },
                name: { type: 'string', description: 'The disk name.' },
                vhd: {
                  description: 'The virtual hard disk.',
                  properties: {
                    uri: {
                      type: 'string',
                      description: &quot;Specifies the virtual hard disk's uri.&quot;
                    }
                  }
                },
                image: {
                  description: 'The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.',
                  properties: {
                    uri: {
                      type: 'string',
                      description: &quot;Specifies the virtual hard disk's uri.&quot;
                    }
                  }
                },
                caching: {
                  description: 'Specifies the caching requirements. <br><br> Possible values are: <br><br> **None** <br><br> **ReadOnly** <br><br> **ReadWrite** <br><br> Default: **None** for Standard storage. **ReadOnly** for Premium storage.',
                  type: 'string',
                  enum: [ 'None', 'ReadOnly', 'ReadWrite' ],
                  'x-ms-enum': { name: 'CachingTypes', modelAsString: false }
                },
                writeAcceleratorEnabled: {
                  type: 'boolean',
                  description: 'Specifies whether writeAccelerator should be enabled or disabled on the disk.'
                },
                diffDiskSettings: {
                  description: 'Specifies the ephemeral Disk Settings for the operating system disk used by the virtual machine.',
                  properties: {
                    option: {
                      description: 'Specifies the ephemeral disk settings for operating system disk.',
                      type: 'string',
                      enum: [ 'Local' ],
                      'x-ms-enum': { name: 'DiffDiskOptions', modelAsString: true }
                    },
                    placement: {
                      description: 'Specifies the ephemeral disk placement for operating system disk.<br><br> Possible values are: <br><br> **CacheDisk** <br><br> **ResourceDisk** <br><br> Default: **CacheDisk** if one is configured for the VM size otherwise **ResourceDisk** is used.<br><br> Refer to VM size documentation for Windows VM at https://docs.microsoft.com/azure/virtual-machines/windows/sizes and Linux VM at https://docs.microsoft.com/azure/virtual-machines/linux/sizes to check which VM sizes exposes a cache disk.',
                      type: 'string',
                      enum: [ 'CacheDisk', 'ResourceDisk' ],
                      'x-ms-enum': {
                        name: 'DiffDiskPlacement',
                        modelAsString: true
                      }
                    }
                  }
                },
                createOption: {
                  description: 'Specifies how the virtual machine should be created.<br><br> Possible values are:<br><br> **Attach** \\\\u2013 This value is used when you are using a specialized disk to create the virtual machine.<br><br> **FromImage** \\\\u2013 This value is used when you are using an image to create the virtual machine. If you are using a platform image, you also use the imageReference element described above. If you are using a marketplace image, you  also use the plan element previously described.',
                  type: 'string',
                  enum: [ 'FromImage', 'Empty', 'Attach' ],
                  'x-ms-enum': {
                    name: 'DiskCreateOptionTypes',
                    modelAsString: true
                  }
                },
                diskSizeGB: {
                  type: 'integer',
                  format: 'int32',
                  description: 'Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. <br><br> This value cannot be larger than 1023 GB'
                },
                managedDisk: {
                  description: 'The managed disk parameters.',
                  properties: {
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
                      description: 'Specifies the customer managed disk encryption set resource id for the managed disk.',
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
                    },
                    securityProfile: {
                      description: 'Specifies the security profile for the managed disk.',
                      type: 'object',
                      properties: {
                        securityEncryptionType: {
                          type: 'string',
                          description: 'Specifies the EncryptionType of the managed disk. <br> It is set to DiskWithVMGuestState for encryption of the managed disk along with VMGuestState blob, and VMGuestStateOnly for encryption of just the VMGuestState blob. <br><br> NOTE: It can be set for only Confidential VMs.',
                          enum: [
                            'VMGuestStateOnly',
                            'DiskWithVMGuestState'
                          ],
                          'x-ms-enum': {
                            name: 'securityEncryptionTypes',
                            modelAsString: true
                          }
                        },
                        diskEncryptionSet: {
                          description: 'Specifies the customer managed disk encryption set resource id for the managed disk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and VMGuest blob.',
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
                      }
                    }
                  },
                  allOf: [
                    {
                      properties: {
                        id: { type: 'string', description: 'Resource Id' }
                      },
                      'x-ms-azure-resource': true
                    }
                  ]
                },
                deleteOption: {
                  description: 'Specifies whether OS Disk should be deleted or detached upon VM deletion. <br><br> Possible values: <br><br> **Delete** If this value is used, the OS disk is deleted when VM is deleted.<br><br> **Detach** If this value is used, the os disk is retained after VM is deleted. <br><br> The default value is set to **detach**. For an ephemeral OS Disk, the default value is set to **Delete**. User cannot change the delete option for ephemeral OS Disk.',
                  type: 'string',
                  enum: [ 'Delete', 'Detach' ],
                  'x-ms-enum': {
                    name: 'DiskDeleteOptionTypes',
                    modelAsString: true
                  }
                }
              },
              required: [ 'createOption' ]
            },
            dataDisks: {
              type: 'array',
              items: {
                properties: {
                  lun: {
                    type: 'integer',
                    format: 'int32',
                    description: 'Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.'
                  },
                  name: { type: 'string', description: 'The disk name.' },
                  vhd: {
                    description: 'The virtual hard disk.',
                    properties: {
                      uri: {
                        type: 'string',
                        description: &quot;Specifies the virtual hard disk's uri.&quot;
                      }
                    }
                  },
                  image: {
                    description: 'The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.',
                    properties: {
                      uri: {
                        type: 'string',
                        description: &quot;Specifies the virtual hard disk's uri.&quot;
                      }
                    }
                  },
                  caching: {
                    description: 'Specifies the caching requirements. <br><br> Possible values are: <br><br> **None** <br><br> **ReadOnly** <br><br> **ReadWrite** <br><br> Default: **None for Standard storage. ReadOnly for Premium storage**',
                    type: 'string',
                    enum: [ 'None', 'ReadOnly', 'ReadWrite' ],
                    'x-ms-enum': { name: 'CachingTypes', modelAsString: false }
                  },
                  writeAcceleratorEnabled: {
                    type: 'boolean',
                    description: 'Specifies whether writeAccelerator should be enabled or disabled on the disk.'
                  },
                  createOption: {
                    description: 'Specifies how the virtual machine should be created.<br><br> Possible values are:<br><br> **Attach** \\\\u2013 This value is used when you are using a specialized disk to create the virtual machine.<br><br> **FromImage** \\\\u2013 This value is used when you are using an image to create the virtual machine. If you are using a platform image, you also use the imageReference element described above. If you are using a marketplace image, you  also use the plan element previously described.',
                    type: 'string',
                    enum: [ 'FromImage', 'Empty', 'Attach' ],
                    'x-ms-enum': {
                      name: 'DiskCreateOptionTypes',
                      modelAsString: true
                    }
                  },
                  diskSizeGB: {
                    type: 'integer',
                    format: 'int32',
                    description: 'Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. <br><br> This value cannot be larger than 1023 GB'
                  },
                  managedDisk: {
                    description: 'The managed disk parameters.',
                    properties: {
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
                        description: 'Specifies the customer managed disk encryption set resource id for the managed disk.',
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
                      },
                      securityProfile: {
                        description: 'Specifies the security profile for the managed disk.',
                        type: 'object',
                        properties: {
                          securityEncryptionType: {
                            type: 'string',
                            description: 'Specifies the EncryptionType of the managed disk. <br> It is set to DiskWithVMGuestState for encryption of the managed disk along with VMGuestState blob, and VMGuestStateOnly for encryption of just the VMGuestState blob. <br><br> NOTE: It can be set for only Confidential VMs.',
                            enum: [
                              'VMGuestStateOnly',
                              'DiskWithVMGuestState'
                            ],
                            'x-ms-enum': {
                              name: 'securityEncryptionTypes',
                              modelAsString: true
                            }
                          },
                          diskEncryptionSet: {
                            description: 'Specifies the customer managed disk encryption set resource id for the managed disk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and VMGuest blob.',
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
                        }
                      }
                    },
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
                  },
                  toBeDetached: {
                    type: 'boolean',
                    description: 'Specifies whether the data disk is in process of detachment from the VirtualMachine/VirtualMachineScaleset'
                  },
                  diskIOPSReadWrite: {
                    type: 'integer',
                    readOnly: true,
                    format: 'int64',
                    description: 'Specifies the Read-Write IOPS for the managed disk when StorageAccountType is UltraSSD_LRS. Returned only for VirtualMachine ScaleSet VM disks. Can be updated only via updates to the VirtualMachine Scale Set.'
                  },
                  diskMBpsReadWrite: {
                    type: 'integer',
                    readOnly: true,
                    format: 'int64',
                    description: 'Specifies the bandwidth in MB per second for the managed disk when StorageAccountType is UltraSSD_LRS. Returned only for VirtualMachine ScaleSet VM disks. Can be updated only via updates to the VirtualMachine Scale Set.'
                  },
                  detachOption: {
                    description: &quot;Specifies the detach behavior to be used while detaching a disk or which is already in the process of detachment from the virtual machine. Supported values: **ForceDetach**. <br><br> detachOption: **ForceDetach** is applicable only for managed data disks. If a previous detachment attempt of the data disk did not complete due to an unexpected failure from the virtual machine and the disk is still not released then use force-detach as a last resort option to detach the disk forcibly from the VM. All writes might not have been flushed when using this detach behavior. <br><br> This feature is still in preview mode and is not supported for VirtualMachineScaleSet. To force-detach a data disk update toBeDetached to 'true' along with setting detachOption: 'ForceDetach'.&quot;,
                    type: 'string',
                    enum: [ 'ForceDetach' ],
                    'x-ms-enum': {
                      name: 'DiskDetachOptionTypes',
                      modelAsString: true
                    }
                  },
                  deleteOption: {
                    description: 'Specifies whether data disk should be deleted or detached upon VM deletion.<br><br> Possible values: <br><br> **Delete** If this value is used, the data disk is deleted when VM is deleted.<br><br> **Detach** If this value is used, the data disk is retained after VM is deleted.<br><br> The default value is set to **detach**',
                    type: 'string',
                    enum: [ 'Delete', 'Detach' ],
                    'x-ms-enum': {
                      name: 'DiskDeleteOptionTypes',
                      modelAsString: true
                    }
                  }
                },
                required: [ 'lun', 'createOption' ],
                description: 'Describes a data disk.'
              },
              'x-ms-identifiers': [ 'lun' ],
              description: 'Specifies the parameters that are used to add a data disk to a virtual machine. <br><br> For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).'
            }
          }
        },
        additionalCapabilities: {
          description: 'Specifies additional capabilities enabled or disabled on the virtual machine.',
          properties: {
            ultraSSDEnabled: {
              type: 'boolean',
              description: 'The flag that enables or disables a capability to have one or more managed data disks with UltraSSD_LRS storage account type on the VM or VMSS. Managed disks with storage account type UltraSSD_LRS can be added to a virtual machine or virtual machine scale set only if this property is enabled.'
            },
            hibernationEnabled: {
              type: 'boolean',
              description: 'The flag that enables or disables hibernation capability on the VM.'
            }
          }
        },
        osProfile: {
          description: 'Specifies the operating system settings used while creating the virtual machine. Some of the settings cannot be changed once VM is provisioned.',
          properties: {
            computerName: {
              type: 'string',
              description: 'Specifies the host OS name of the virtual machine. <br><br> This name cannot be updated after the VM is created. <br><br> **Max-length (Windows):** 15 characters <br><br> **Max-length (Linux):** 64 characters. <br><br> For naming conventions and restrictions see [Azure infrastructure services implementation guidelines](https://docs.microsoft.com/azure/azure-resource-manager/management/resource-name-rules).'
            },
            adminUsername: {
              type: 'string',
              description: 'Specifies the name of the administrator account. <br><br> This property cannot be updated after the VM is created. <br><br> **Windows-only restriction:** Cannot end in &quot;.&quot; <br><br> **Disallowed values:** &quot;administrator&quot;, &quot;admin&quot;, &quot;user&quot;, &quot;user1&quot;, &quot;test&quot;, &quot;user2&quot;, &quot;test1&quot;, &quot;user3&quot;, &quot;admin1&quot;, &quot;1&quot;, &quot;123&quot;, &quot;a&quot;, &quot;actuser&quot;, &quot;adm&quot;, &quot;admin2&quot;, &quot;aspnet&quot;, &quot;backup&quot;, &quot;console&quot;, &quot;david&quot;, &quot;guest&quot;, &quot;john&quot;, &quot;owner&quot;, &quot;root&quot;, &quot;server&quot;, &quot;sql&quot;, &quot;support&quot;, &quot;support_388945a0&quot;, &quot;sys&quot;, &quot;test2&quot;, &quot;test3&quot;, &quot;user4&quot;, &quot;user5&quot;. <br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length (Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters.'
            },
            adminPassword: {
              type: 'string',
              description: 'Specifies the password of the administrator account. <br><br> **Minimum-length (Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters <br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length (Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\\\W_]) <br><br> **Disallowed values:** &quot;abc@123&quot;, &quot;P@\$\$w0rd&quot;, &quot;P@ssw0rd&quot;, &quot;P@ssword123&quot;, &quot;Pa\$\$word&quot;, &quot;pass@word1&quot;, &quot;Password!&quot;, &quot;Password1&quot;, &quot;Password22&quot;, &quot;iloveyou!&quot; <br><br> For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) <br><br> For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
              'x-ms-secret': true
            },
            customData: {
              type: 'string',
              description: 'Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the Virtual Machine. The maximum length of the binary array is 65535 bytes. <br><br> **Note: Do not pass any secrets or passwords in customData property** <br><br> This property cannot be updated after the VM is created. <br><br> customData is passed to the VM to be saved as a file, for more information see [Custom Data on Azure VMs](https://azure.microsoft.com/blog/custom-data-and-cloud-init-on-windows-azure/) <br><br> For using cloud-init for your Linux VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/linux/using-cloud-init)'
            },
            windowsConfiguration: {
              description: 'Specifies Windows operating system settings on the virtual machine.',
              properties: {
                provisionVMAgent: {
                  type: 'boolean',
                  description: 'Indicates whether virtual machine agent should be provisioned on the virtual machine. <br><br> When this property is not specified in the request body, default behavior is to set it to true.  This will ensure that VM Agent is installed on the VM so that extensions can be added to the VM later.'
                },
                enableAutomaticUpdates: {
                  type: 'boolean',
                  description: 'Indicates whether Automatic Updates is enabled for the Windows virtual machine. Default value is true. <br><br> For virtual machine scale sets, this property can be updated and updates will take effect on OS reprovisioning.'
                },
                timeZone: {
                  type: 'string',
                  description: 'Specifies the time zone of the virtual machine. e.g. &quot;Pacific Standard Time&quot;. <br><br> Possible values can be [TimeZoneInfo.Id](https://docs.microsoft.com/dotnet/api/system.timezoneinfo.id?#System_TimeZoneInfo_Id) value from time zones returned by [TimeZoneInfo.GetSystemTimeZones](https://docs.microsoft.com/dotnet/api/system.timezoneinfo.getsystemtimezones).'
                },
                additionalUnattendContent: {
                  type: 'array',
                  items: {
                    properties: {
                      passName: {
                        type: 'string',
                        description: 'The pass name. Currently, the only allowable value is OobeSystem.',
                        enum: [ 'OobeSystem' ],
                        'x-ms-enum': { name: 'PassNames', modelAsString: false }
                      },
                      componentName: {
                        type: 'string',
                        description: 'The component name. Currently, the only allowable value is Microsoft-Windows-Shell-Setup.',
                        enum: [ 'Microsoft-Windows-Shell-Setup' ],
                        'x-ms-enum': {
                          name: 'ComponentNames',
                          modelAsString: false
                        }
                      },
                      settingName: {
                        type: 'string',
                        description: 'Specifies the name of the setting to which the content applies. Possible values are: FirstLogonCommands and AutoLogon.',
                        enum: [ 'AutoLogon', 'FirstLogonCommands' ],
                        'x-ms-enum': { name: 'SettingNames', modelAsString: false }
                      },
                      content: {
                        type: 'string',
                        description: 'Specifies the XML formatted content that is added to the unattend.xml file for the specified path and component. The XML must be less than 4KB and must include the root element for the setting or feature that is being inserted.'
                      }
                    },
                    description: 'Specifies additional XML formatted information that can be included in the Unattend.xml file, which is used by Windows Setup. Contents are defined by setting name, component name, and the pass in which the content is applied.'
                  },
                  'x-ms-identifiers': [],
                  description: 'Specifies additional base-64 encoded XML formatted information that can be included in the Unattend.xml file, which is used by Windows Setup.'
                },
                patchSettings: {
                  description: '[Preview Feature] Specifies settings related to VM Guest Patching on Windows.',
                  properties: {
                    patchMode: {
                      type: 'string',
                      description: 'Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual machines associated to virtual machine scale set with OrchestrationMode as Flexible.<br /><br /> Possible values are:<br /><br /> **Manual** - You  control the application of patches to a virtual machine. You do this by applying patches manually inside the VM. In this mode, automatic updates are disabled; the property WindowsConfiguration.enableAutomaticUpdates must be false<br /><br /> **AutomaticByOS** - The virtual machine will automatically be updated by the OS. The property WindowsConfiguration.enableAutomaticUpdates must be true. <br /><br /> **AutomaticByPlatform** - the virtual machine will automatically updated by the platform. The properties provisionVMAgent and WindowsConfiguration.enableAutomaticUpdates must be true ',
                      enum: [
                        'Manual',
                        'AutomaticByOS',
                        'AutomaticByPlatform'
                      ],
                      'x-ms-enum': {
                        name: 'WindowsVMGuestPatchMode',
                        modelAsString: true
                      }
                    },
                    enableHotpatching: {
                      type: 'boolean',
                      description: &quot;Enables customers to patch their Azure VMs without requiring a reboot. For enableHotpatching, the 'provisionVMAgent' must be set to true and 'patchMode' must be set to 'AutomaticByPlatform'.&quot;
                    },
                    assessmentMode: {
                      type: 'string',
                      description: 'Specifies the mode of VM Guest patch assessment for the IaaS virtual machine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You control the timing of patch assessments on a virtual machine.<br /><br /> **AutomaticByPlatform** - The platform will trigger periodic patch assessments. The property provisionVMAgent must be true. ',
                      enum: [ 'ImageDefault', 'AutomaticByPlatform' ],
                      'x-ms-enum': {
                        name: 'WindowsPatchAssessmentMode',
                        modelAsString: true
                      }
                    },
                    automaticByPlatformSettings: {
                      description: 'Specifies additional settings for patch mode AutomaticByPlatform in VM Guest Patching on Windows.',
                      type: 'object',
                      properties: {
                        rebootSetting: {
                          type: 'string',
                          description: 'Specifies the reboot setting for all AutomaticByPlatform patch installation operations.',
                          enum: [
                            'Unknown',
                            'IfRequired',
                            'Never',
                            'Always'
                          ],
                          'x-ms-enum': {
                            name: 'WindowsVMGuestPatchAutomaticByPlatformRebootSetting',
                            modelAsString: true
                          }
                        }
                      }
                    }
                  }
                },
                winRM: {
                  description: 'Specifies the Windows Remote Management listeners. This enables remote Windows PowerShell.',
                  properties: {
                    listeners: {
                      type: 'array',
                      items: {
                        properties: {
                          protocol: {
                            type: 'string',
                            description: 'Specifies the protocol of WinRM listener. <br><br> Possible values are: <br>**http** <br><br> **https**',
                            enum: [ 'Http', 'Https' ],
                            'x-ms-enum': {
                              name: 'ProtocolTypes',
                              modelAsString: false
                            }
                          },
                          certificateUrl: {
                            type: 'string',
                            description: 'This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be It is the Base64 encoding of the following JSON Object which is encoded in UTF-8: <br><br> {<br>  &quot;data&quot;:&quot;<Base64-encoded-certificate>&quot;,<br>  &quot;dataType&quot;:&quot;pfx&quot;,<br>  &quot;password&quot;:&quot;<pfx-file-password>&quot;<br>} <br> To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).'
                          }
                        },
                        description: 'Describes Protocol and thumbprint of Windows Remote Management listener'
                      },
                      'x-ms-identifiers': [],
                      description: 'The list of Windows Remote Management listeners'
                    }
                  }
                }
              }
            },
            linuxConfiguration: {
              description: 'Specifies the Linux operating system settings on the virtual machine. <br><br>For a list of supported Linux distributions, see [Linux on Azure-Endorsed Distributions](https://docs.microsoft.com/azure/virtual-machines/linux/endorsed-distros).',
              properties: {
                disablePasswordAuthentication: {
                  type: 'boolean',
                  description: 'Specifies whether password authentication should be disabled.'
                },
                ssh: {
                  description: 'Specifies the ssh key configuration for a Linux OS.',
                  properties: {
                    publicKeys: {
                      type: 'array',
                      items: {
                        properties: {
                          path: {
                            type: 'string',
                            description: 'Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys'
                          },
                          keyData: {
                            type: 'string',
                            description: 'SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. <br><br> For creating ssh keys, see [Create SSH keys on Linux and Mac for Linux VMs in Azure]https://docs.microsoft.com/azure/virtual-machines/linux/create-ssh-keys-detailed).'
                          }
                        },
                        description: 'Contains information about SSH certificate public key and the path on the Linux VM where the public key is placed.'
                      },
                      'x-ms-identifiers': [ 'path' ],
                      description: 'The list of SSH public keys used to authenticate with linux based VMs.'
                    }
                  }
                },
                provisionVMAgent: {
                  type: 'boolean',
                  description: 'Indicates whether virtual machine agent should be provisioned on the virtual machine. <br><br> When this property is not specified in the request body, default behavior is to set it to true.  This will ensure that VM Agent is installed on the VM so that extensions can be added to the VM later.'
                },
                patchSettings: {
                  description: '[Preview Feature] Specifies settings related to VM Guest Patching on Linux.',
                  properties: {
                    patchMode: {
                      type: 'string',
                      description: &quot;Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual machines associated to virtual machine scale set with OrchestrationMode as Flexible.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - The virtual machine's default patching configuration is used. <br /><br /> **AutomaticByPlatform** - The virtual machine will be automatically updated by the platform. The property provisionVMAgent must be true&quot;,
                      enum: [ 'ImageDefault', 'AutomaticByPlatform' ],
                      'x-ms-enum': {
                        name: 'LinuxVMGuestPatchMode',
                        modelAsString: true
                      }
                    },
                    assessmentMode: {
                      type: 'string',
                      description: 'Specifies the mode of VM Guest Patch Assessment for the IaaS virtual machine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You control the timing of patch assessments on a virtual machine. <br /><br /> **AutomaticByPlatform** - The platform will trigger periodic patch assessments. The property provisionVMAgent must be true.',
                      enum: [ 'ImageDefault', 'AutomaticByPlatform' ],
                      'x-ms-enum': {
                        name: 'LinuxPatchAssessmentMode',
                        modelAsString: true
                      }
                    },
                    automaticByPlatformSettings: {
                      description: 'Specifies additional settings for patch mode AutomaticByPlatform in VM Guest Patching on Linux.',
                      type: 'object',
                      properties: {
                        rebootSetting: {
                          type: 'string',
                          description: 'Specifies the reboot setting for all AutomaticByPlatform patch installation operations.',
                          enum: [
                            'Unknown',
                            'IfRequired',
                            'Never',
                            'Always'
                          ],
                          'x-ms-enum': {
                            name: 'LinuxVMGuestPatchAutomaticByPlatformRebootSetting',
                            modelAsString: true
                          }
                        }
                      }
                    }
                  }
                }
              }
            },
            secrets: {
              type: 'array',
              items: {
                properties: {
                  sourceVault: {
                    description: 'The relative URL of the Key Vault containing all of the certificates in VaultCertificates.',
                    properties: {
                      id: { type: 'string', description: 'Resource Id' }
                    },
                    'x-ms-azure-resource': true
                  },
                  vaultCertificates: {
                    type: 'array',
                    items: {
                      properties: {
                        certificateUrl: {
                          type: 'string',
                          description: 'This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be It is the Base64 encoding of the following JSON Object which is encoded in UTF-8: <br><br> {<br>  &quot;data&quot;:&quot;<Base64-encoded-certificate>&quot;,<br>  &quot;dataType&quot;:&quot;pfx&quot;,<br>  &quot;password&quot;:&quot;<pfx-file-password>&quot;<br>} <br> To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).'
                        },
                        certificateStore: {
                          type: 'string',
                          description: 'For Windows VMs, specifies the certificate store on the Virtual Machine to which the certificate should be added. The specified certificate store is implicitly in the LocalMachine account. <br><br>For Linux VMs, the certificate file is placed under the /var/lib/waagent directory, with the file name &amp;lt;UppercaseThumbprint&amp;gt;.crt for the X509 certificate file and &amp;lt;UppercaseThumbprint&amp;gt;.prv for private key. Both of these files are .pem formatted.'
                        }
                      },
                      description: 'Describes a single certificate reference in a Key Vault, and where the certificate should reside on the VM.'
                    },
                    'x-ms-identifiers': [ 'certificateUrl' ],
                    description: 'The list of key vault references in SourceVault which contain certificates.'
                  }
                },
                description: 'Describes a set of certificates which are all in the same Key Vault.'
              },
              'x-ms-identifiers': [ 'sourceVault/id' ],
              description: 'Specifies set of certificates that should be installed onto the virtual machine. To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).'
            },
            allowExtensionOperations: {
              type: 'boolean',
              description: 'Specifies whether extension operations should be allowed on the virtual machine. <br><br>This may only be set to False when no extensions are present on the virtual machine.'
            },
            requireGuestProvisionSignal: {
              type: 'boolean',
              description: 'Optional property which must either be set to True or omitted.'
            }
          }
        },
        networkProfile: {
          description: 'Specifies the network interfaces of the virtual machine.',
          properties: {
            networkInterfaces: {
              type: 'array',
              items: {
                properties: {
                  properties: {
                    'x-ms-client-flatten': true,
                    properties: {
                      primary: {
                        type: 'boolean',
                        description: 'Specifies the primary network interface in case the virtual machine has more than 1 network interface.'
                      },
                      deleteOption: {
                        type: 'string',
                        description: 'Specify what happens to the network interface when the VM is deleted',
                        enum: [ 'Delete', 'Detach' ],
                        'x-ms-enum': { name: 'DeleteOptions', modelAsString: true }
                      }
                    },
                    description: 'Describes a network interface reference properties.'
                  }
                },
                allOf: [
                  {
                    properties: {
                      id: { type: 'string', description: 'Resource Id' }
                    },
                    'x-ms-azure-resource': true
                  }
                ],
                description: 'Describes a network interface reference.'
              },
              description: 'Specifies the list of resource Ids for the network interfaces associated with the virtual machine.'
            },
            networkApiVersion: {
              type: 'string',
              description: 'specifies the Microsoft.Network API version used when creating networking resources in the Network Interface Configurations',
              enum: [ '2020-11-01' ],
              'x-ms-enum': { name: 'NetworkApiVersion', modelAsString: true }
            },
            networkInterfaceConfigurations: {
              type: 'array',
              items: {
                properties: {
                  name: {
                    type: 'string',
                    description: 'The network interface configuration name.'
                  },
                  properties: {
                    'x-ms-client-flatten': true,
                    properties: {
                      primary: {
                        type: 'boolean',
                        description: 'Specifies the primary network interface in case the virtual machine has more than 1 network interface.'
                      },
                      deleteOption: {
                        type: 'string',
                        description: 'Specify what happens to the network interface when the VM is deleted',
                        enum: [ 'Delete', 'Detach' ],
                        'x-ms-enum': { name: 'DeleteOptions', modelAsString: true }
                      },
                      enableAcceleratedNetworking: {
                        type: 'boolean',
                        description: 'Specifies whether the network interface is accelerated networking-enabled.'
                      },
                      enableFpga: {
                        type: 'boolean',
                        description: 'Specifies whether the network interface is FPGA networking-enabled.'
                      },
                      enableIPForwarding: {
                        type: 'boolean',
                        description: 'Whether IP forwarding enabled on this NIC.'
                      },
                      networkSecurityGroup: {
                        description: 'The network security group.',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        },
                        'x-ms-azure-resource': true
                      },
                      dnsSettings: {
                        description: 'The dns settings to be applied on the network interfaces.',
                        properties: {
                          dnsServers: {
                            type: 'array',
                            items: { type: 'string' },
                            description: 'List of DNS servers IP addresses'
                          }
                        }
                      },
                      ipConfigurations: {
                        type: 'array',
                        items: {
                          properties: {
                            name: {
                              type: 'string',
                              description: 'The IP configuration name.'
                            },
                            properties: {
                              'x-ms-client-flatten': true,
                              properties: {
                                subnet: {
                                  description: 'Specifies the identifier of the subnet.',
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource Id'
                                    }
                                  },
                                  'x-ms-azure-resource': true
                                },
                                primary: {
                                  type: 'boolean',
                                  description: 'Specifies the primary network interface in case the virtual machine has more than 1 network interface.'
                                },
                                publicIPAddressConfiguration: {
                                  description: 'The publicIPAddressConfiguration.',
                                  properties: {
                                    name: {
                                      type: 'string',
                                      description: 'The publicIP address configuration name.'
                                    },
                                    properties: {
                                      'x-ms-client-flatten': true,
                                      properties: {
                                        idleTimeoutInMinutes: {
                                          type: 'integer',
                                          format: 'int32',
                                          description: 'The idle timeout of the public IP address.'
                                        },
                                        deleteOption: {
                                          type: 'string',
                                          description: 'Specify what happens to the public IP address when the VM is deleted',
                                          enum: [ 'Delete', 'Detach' ],
                                          'x-ms-enum': {
                                            name: 'DeleteOptions',
                                            modelAsString: true
                                          }
                                        },
                                        dnsSettings: {
                                          description: 'The dns settings to be applied on the publicIP addresses .',
                                          properties: {
                                            domainNameLabel: {
                                              type: 'string',
                                              description: 'The Domain name label prefix of the PublicIPAddress resources that will be created. The generated name label is the concatenation of the domain name label and vm network profile unique ID.'
                                            }
                                          },
                                          required: [ 'domainNameLabel' ]
                                        },
                                        ipTags: {
                                          type: 'array',
                                          items: {
                                            properties: {
                                              ipTagType: {
                                                type: 'string',
                                                description: 'IP tag type. Example: FirstPartyUsage.'
                                              },
                                              tag: {
                                                type: 'string',
                                                description: 'IP tag associated with the public IP. Example: SQL, Storage etc.'
                                              }
                                            },
                                            description: 'Contains the IP tag associated with the public IP address.'
                                          },
                                          'x-ms-identifiers': [],
                                          description: 'The list of IP tags associated with the public IP address.'
                                        },
                                        publicIPPrefix: {
                                          description: 'The PublicIPPrefix from which to allocate publicIP addresses.',
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource Id'
                                            }
                                          },
                                          'x-ms-azure-resource': true
                                        },
                                        publicIPAddressVersion: {
                                          type: 'string',
                                          description: &quot;Available from Api-Version 2019-07-01 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4. Possible values are: 'IPv4' and 'IPv6'.&quot;,
                                          enum: [ 'IPv4', 'IPv6' ],
                                          'x-ms-enum': {
                                            name: 'IPVersions',
                                            modelAsString: true
                                          }
                                        },
                                        publicIPAllocationMethod: {
                                          type: 'string',
                                          description: 'Specify the public IP allocation type',
                                          enum: [ 'Dynamic', 'Static' ],
                                          'x-ms-enum': {
                                            name: 'PublicIPAllocationMethod',
                                            modelAsString: true
                                          }
                                        }
                                      },
                                      description: &quot;Describes a virtual machines IP Configuration's PublicIPAddress configuration&quot;
                                    },
                                    sku: {
                                      properties: {
                                        name: {
                                          type: 'string',
                                          description: 'Specify public IP sku name',
                                          enum: [ 'Basic', 'Standard' ],
                                          'x-ms-enum': {
                                            name: 'PublicIPAddressSkuName',
                                            modelAsString: true
                                          }
                                        },
                                        tier: {
                                          type: 'string',
                                          description: 'Specify public IP sku tier',
                                          enum: [ 'Regional', 'Global' ],
                                          'x-ms-enum': {
                                            name: 'PublicIPAddressSkuTier',
                                            modelAsString: true
                                          }
                                        }
                                      },
                                      description: 'Describes the public IP Sku. It can only be set with OrchestrationMode as Flexible.'
                                    }
                                  },
                                  required: [ 'name' ]
                                },
                                privateIPAddressVersion: {
                                  type: 'string',
                                  description: &quot;Available from Api-Version 2017-03-30 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.  Possible values are: 'IPv4' and 'IPv6'.&quot;,
                                  enum: [ 'IPv4', 'IPv6' ],
                                  'x-ms-enum': {
                                    name: 'IPVersions',
                                    modelAsString: true
                                  }
                                },
                                applicationSecurityGroups: {
                                  type: 'array',
                                  items: {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource Id'
                                      }
                                    },
                                    'x-ms-azure-resource': true
                                  },
                                  description: 'Specifies an array of references to application security group.'
                                },
                                applicationGatewayBackendAddressPools: {
                                  type: 'array',
                                  items: {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource Id'
                                      }
                                    },
                                    'x-ms-azure-resource': true
                                  },
                                  description: 'Specifies an array of references to backend address pools of application gateways. A virtual machine can reference backend address pools of multiple application gateways. Multiple virtual machines cannot use the same application gateway.'
                                },
                                loadBalancerBackendAddressPools: {
                                  type: 'array',
                                  items: {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource Id'
                                      }
                                    },
                                    'x-ms-azure-resource': true
                                  },
                                  description: 'Specifies an array of references to backend address pools of load balancers. A virtual machine can reference backend address pools of one public and one internal load balancer. [Multiple virtual machines cannot use the same basic sku load balancer].'
                                }
                              },
                              description: 'Describes a virtual machine network interface IP configuration properties.'
                            }
                          },
                          required: [ 'name' ],
                          description: &quot;Describes a virtual machine network profile's IP configuration.&quot;
                        },
                        'x-ms-identifiers': [ 'name' ],
                        description: 'Specifies the IP configurations of the network interface.'
                      },
                      dscpConfiguration: {
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        },
                        'x-ms-azure-resource': true
                      }
                    },
                    required: [ 'ipConfigurations' ],
                    description: &quot;Describes a virtual machine network profile's IP configuration.&quot;
                  }
                },
                required: [ 'name' ],
                description: 'Describes a virtual machine network interface configurations.'
              },
              'x-ms-identifiers': [ 'name' ],
              description: 'Specifies the networking configurations that will be used to create the virtual machine networking resources.'
            }
          }
        },
        securityProfile: {
          description: 'Specifies the Security related profile settings for the virtual machine.',
          properties: {
            uefiSettings: {
              description: 'Specifies the security settings like secure boot and vTPM used while creating the virtual machine. <br><br>Minimum api-version: 2020-12-01',
              properties: {
                secureBootEnabled: {
                  type: 'boolean',
                  description: 'Specifies whether secure boot should be enabled on the virtual machine. <br><br>Minimum api-version: 2020-12-01'
                },
                vTpmEnabled: {
                  type: 'boolean',
                  description: 'Specifies whether vTPM should be enabled on the virtual machine. <br><br>Minimum api-version: 2020-12-01'
                }
              }
            },
            encryptionAtHost: {
              type: 'boolean',
              description: 'This property can be used by user in the request to enable or disable the Host Encryption for the virtual machine or virtual machine scale set. This will enable the encryption for all the disks including Resource/Temp disk at host itself. <br><br> Default: The Encryption at host will be disabled unless this property is set to true for the resource.'
            },
            securityType: {
              type: 'string',
              description: 'Specifies the SecurityType of the virtual machine. It has to be set to any specified value to enable UefiSettings. <br><br> Default: UefiSettings will not be enabled unless this property is set.',
              enum: [ 'TrustedLaunch', 'ConfidentialVM' ],
              'x-ms-enum': { name: 'SecurityTypes', modelAsString: true }
            }
          }
        },
        diagnosticsProfile: {
          description: 'Specifies the boot diagnostic settings state. <br><br>Minimum api-version: 2015-06-15.',
          properties: {
            bootDiagnostics: {
              description: 'Boot Diagnostics is a debugging feature which allows you to view Console Output and Screenshot to diagnose VM status. <br>**NOTE**: If storageUri is being specified then ensure that the storage account is in the same region and subscription as the VM. <br><br> You can easily view the output of your console log. <br><br> Azure also enables you to see a screenshot of the VM from the hypervisor.',
              properties: {
                enabled: {
                  type: 'boolean',
                  description: 'Whether boot diagnostics should be enabled on the Virtual Machine.'
                },
                storageUri: {
                  type: 'string',
                  description: 'Uri of the storage account to use for placing the console output and screenshot. <br><br>If storageUri is not specified while enabling boot diagnostics, managed storage will be used.'
                }
              }
            }
          }
        },
        availabilitySet: {
          description: 'Specifies information about the availability set that the virtual machine should be assigned to. Virtual machines specified in the same availability set are allocated to different nodes to maximize availability. For more information about availability sets, see [Availability sets overview](https://docs.microsoft.com/azure/virtual-machines/availability-set-overview). <br><br> For more information on Azure planned maintenance, see [Maintenance and updates for Virtual Machines in Azure](https://docs.microsoft.com/azure/virtual-machines/maintenance-and-updates) <br><br> Currently, a VM can only be added to availability set at creation time. The availability set to which the VM is being added should be under the same resource group as the availability set resource. An existing VM cannot be added to an availability set. <br><br>This property cannot exist along with a non-null properties.virtualMachineScaleSet reference.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        virtualMachineScaleSet: {
          description: 'Specifies information about the virtual machine scale set that the virtual machine should be assigned to. Virtual machines specified in the same virtual machine scale set are allocated to different nodes to maximize availability. Currently, a VM can only be added to virtual machine scale set at creation time. An existing VM cannot be added to a virtual machine scale set. <br><br>This property cannot exist along with a non-null properties.availabilitySet reference. <br><br>Minimum api‐version: 2019‐03‐01',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        proximityPlacementGroup: {
          description: 'Specifies information about the proximity placement group that the virtual machine should be assigned to. <br><br>Minimum api-version: 2018-04-01.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        priority: {
          description: 'Specifies the priority for the virtual machine. <br><br>Minimum api-version: 2019-03-01',
          type: 'string',
          enum: [ 'Regular', 'Low', 'Spot' ],
          'x-ms-enum': { name: 'VirtualMachinePriorityTypes', modelAsString: true }
        },
        evictionPolicy: {
          description: &quot;Specifies the eviction policy for the Azure Spot virtual machine and Azure Spot scale set. <br><br>For Azure Spot virtual machines, both 'Deallocate' and 'Delete' are supported and the minimum api-version is 2019-03-01. <br><br>For Azure Spot scale sets, both 'Deallocate' and 'Delete' are supported and the minimum api-version is 2017-10-30-preview.&quot;,
          type: 'string',
          enum: [ 'Deallocate', 'Delete' ],
          'x-ms-enum': {
            name: 'VirtualMachineEvictionPolicyTypes',
            modelAsString: true
          }
        },
        billingProfile: {
          description: 'Specifies the billing related details of a Azure Spot virtual machine. <br><br>Minimum api-version: 2019-03-01.',
          properties: {
            maxPrice: {
              type: 'number',
              format: 'double',
              description: 'Specifies the maximum price you are willing to pay for a Azure Spot VM/VMSS. This price is in US Dollars. <br><br> This price will be compared with the current Azure Spot price for the VM size. Also, the prices are compared at the time of create/update of Azure Spot VM/VMSS and the operation will only succeed if  the maxPrice is greater than the current Azure Spot price. <br><br> The maxPrice will also be used for evicting a Azure Spot VM/VMSS if the current Azure Spot price goes beyond the maxPrice after creation of VM/VMSS. <br><br> Possible values are: <br><br> - Any decimal value greater than zero. Example: 0.01538 <br><br> -1 – indicates default price to be up-to on-demand. <br><br> You can set the maxPrice to -1 to indicate that the Azure Spot VM/VMSS should not be evicted for price reasons. Also, the default max price is -1 if it is not provided by you. <br><br>Minimum api-version: 2019-03-01.'
            }
          }
        },
        host: {
          description: 'Specifies information about the dedicated host that the virtual machine resides in. <br><br>Minimum api-version: 2018-10-01.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        hostGroup: {
          description: 'Specifies information about the dedicated host group that the virtual machine resides in. <br><br>Minimum api-version: 2020-06-01. <br><br>NOTE: User cannot specify both host and hostGroup properties.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The provisioning state, which only appears in the response.'
        },
        instanceView: {
          readOnly: true,
          description: 'The virtual machine instance view.',
          properties: {
            platformUpdateDomain: {
              type: 'integer',
              format: 'int32',
              description: 'Specifies the update domain of the virtual machine.'
            },
            platformFaultDomain: {
              type: 'integer',
              format: 'int32',
              description: 'Specifies the fault domain of the virtual machine.'
            },
            computerName: {
              type: 'string',
              description: 'The computer name assigned to the virtual machine.'
            },
            osName: {
              type: 'string',
              description: 'The Operating System running on the virtual machine.'
            },
            osVersion: {
              type: 'string',
              description: 'The version of Operating System running on the virtual machine.'
            },
            hyperVGeneration: {
              type: 'string',
              description: 'Specifies the HyperVGeneration Type associated with a resource',
              enum: [ 'V1', 'V2' ],
              'x-ms-enum': { name: 'HyperVGenerationType', modelAsString: true }
            },
            rdpThumbPrint: {
              type: 'string',
              description: 'The Remote desktop certificate thumbprint.'
            },
            vmAgent: {
              description: 'The VM Agent running on the virtual machine.',
              properties: {
                vmAgentVersion: {
                  type: 'string',
                  description: 'The VM Agent full version.'
                },
                extensionHandlers: {
                  type: 'array',
                  items: {
                    properties: {
                      type: {
                        type: 'string',
                        description: 'Specifies the type of the extension; an example is &quot;CustomScriptExtension&quot;.'
                      },
                      typeHandlerVersion: {
                        type: 'string',
                        description: 'Specifies the version of the script handler.'
                      },
                      status: {
                        description: 'The extension handler status.',
                        properties: {
                          code: {
                            type: 'string',
                            description: 'The status code.'
                          },
                          level: {
                            type: 'string',
                            description: 'The level code.',
                            enum: [ 'Info', 'Warning', 'Error' ],
                            'x-ms-enum': {
                              name: 'StatusLevelTypes',
                              modelAsString: false
                            }
                          },
                          displayStatus: {
                            type: 'string',
                            description: 'The short localizable label for the status.'
                          },
                          message: {
                            type: 'string',
                            description: 'The detailed status message, including for alerts and error messages.'
                          },
                          time: {
                            type: 'string',
                            format: 'date-time',
                            description: 'The time of the status.'
                          }
                        }
                      }
                    },
                    description: 'The instance view of a virtual machine extension handler.'
                  },
                  'x-ms-identifiers': [],
                  description: 'The virtual machine extension handler instance view.'
                },
                statuses: {
                  type: 'array',
                  items: {
                    properties: {
                      code: {
                        type: 'string',
                        description: 'The status code.'
                      },
                      level: {
                        type: 'string',
                        description: 'The level code.',
                        enum: [ 'Info', 'Warning', 'Error' ],
                        'x-ms-enum': {
                          name: 'StatusLevelTypes',
                          modelAsString: false
                        }
                      },
                      displayStatus: {
                        type: 'string',
                        description: 'The short localizable label for the status.'
                      },
                      message: {
                        type: 'string',
                        description: 'The detailed status message, including for alerts and error messages.'
                      },
                      time: {
                        type: 'string',
                        format: 'date-time',
                        description: 'The time of the status.'
                      }
                    },
                    description: 'Instance view status.'
                  },
                  'x-ms-identifiers': [],
                  description: 'The resource status information.'
                }
              }
            },
            maintenanceRedeployStatus: {
              description: 'The Maintenance Operation status on the virtual machine.',
              properties: {
                isCustomerInitiatedMaintenanceAllowed: {
                  type: 'boolean',
                  description: 'True, if customer is allowed to perform Maintenance.'
                },
                preMaintenanceWindowStartTime: {
                  type: 'string',
                  format: 'date-time',
                  description: 'Start Time for the Pre Maintenance Window.'
                },
                preMaintenanceWindowEndTime: {
                  type: 'string',
                  format: 'date-time',
                  description: 'End Time for the Pre Maintenance Window.'
                },
                maintenanceWindowStartTime: {
                  type: 'string',
                  format: 'date-time',
                  description: 'Start Time for the Maintenance Window.'
                },
                maintenanceWindowEndTime: {
                  type: 'string',
                  format: 'date-time',
                  description: 'End Time for the Maintenance Window.'
                },
                lastOperationResultCode: {
                  type: 'string',
                  description: 'The Last Maintenance Operation Result Code.',
                  enum: [
                    'None',
                    'RetryLater',
                    'MaintenanceAborted',
                    'MaintenanceCompleted'
                  ],
                  'x-ms-enum': {
                    name: 'MaintenanceOperationResultCodeTypes',
                    modelAsString: false
                  }
                },
                lastOperationMessage: {
                  type: 'string',
                  description: 'Message returned for the last Maintenance Operation.'
                }
              }
            },
            disks: {
              type: 'array',
              items: {
                properties: {
                  name: { type: 'string', description: 'The disk name.' },
                  encryptionSettings: {
                    type: 'array',
                    items: {
                      properties: {
                        diskEncryptionKey: {
                          description: 'Specifies the location of the disk encryption key, which is a Key Vault Secret.',
                          properties: {
                            secretUrl: {
                              type: 'string',
                              description: 'The URL referencing a secret in a Key Vault.'
                            },
                            sourceVault: {
                              description: 'The relative URL of the Key Vault containing the secret.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource Id'
                                }
                              },
                              'x-ms-azure-resource': true
                            }
                          },
                          required: [ 'secretUrl', 'sourceVault' ]
                        },
                        keyEncryptionKey: {
                          description: 'Specifies the location of the key encryption key in Key Vault.',
                          properties: {
                            keyUrl: {
                              type: 'string',
                              description: 'The URL referencing a key encryption key in Key Vault.'
                            },
                            sourceVault: {
                              description: 'The relative URL of the Key Vault containing the key.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource Id'
                                }
                              },
                              'x-ms-azure-resource': true
                            }
                          },
                          required: [ 'keyUrl', 'sourceVault' ]
                        },
                        enabled: {
                          type: 'boolean',
                          description: 'Specifies whether disk encryption should be enabled on the virtual machine.'
                        }
                      },
                      description: 'Describes a Encryption Settings for a Disk'
                    },
                    'x-ms-identifiers': [ 'diskEncryptionKey/sourceVault/id' ],
                    description: 'Specifies the encryption settings for the OS Disk. <br><br> Minimum api-version: 2015-06-15'
                  },
                  statuses: {
                    type: 'array',
                    items: {
                      properties: {
                        code: {
                          type: 'string',
                          description: 'The status code.'
                        },
                        level: {
                          type: 'string',
                          description: 'The level code.',
                          enum: [ 'Info', 'Warning', 'Error' ],
                          'x-ms-enum': {
                            name: 'StatusLevelTypes',
                            modelAsString: false
                          }
                        },
                        displayStatus: {
                          type: 'string',
                          description: 'The short localizable label for the status.'
                        },
                        message: {
                          type: 'string',
                          description: 'The detailed status message, including for alerts and error messages.'
                        },
                        time: {
                          type: 'string',
                          format: 'date-time',
                          description: 'The time of the status.'
                        }
                      },
                      description: 'Instance view status.'
                    },
                    'x-ms-identifiers': [],
                    description: 'The resource status information.'
                  }
                },
                description: 'The instance view of the disk.'
              },
              'x-ms-identifiers': [ 'name' ],
              description: 'The virtual machine disk information.'
            },
            extensions: {
              type: 'array',
              items: {
                properties: {
                  name: {
                    type: 'string',
                    description: 'The virtual machine extension name.'
                  },
                  type: {
                    type: 'string',
                    description: 'Specifies the type of the extension; an example is &quot;CustomScriptExtension&quot;.'
                  },
                  typeHandlerVersion: {
                    type: 'string',
                    description: 'Specifies the version of the script handler.'
                  },
                  substatuses: {
                    type: 'array',
                    items: {
                      properties: {
                        code: {
                          type: 'string',
                          description: 'The status code.'
                        },
                        level: {
                          type: 'string',
                          description: 'The level code.',
                          enum: [ 'Info', 'Warning', 'Error' ],
                          'x-ms-enum': {
                            name: 'StatusLevelTypes',
                            modelAsString: false
                          }
                        },
                        displayStatus: {
                          type: 'string',
                          description: 'The short localizable label for the status.'
                        },
                        message: {
                          type: 'string',
                          description: 'The detailed status message, including for alerts and error messages.'
                        },
                        time: {
                          type: 'string',
                          format: 'date-time',
                          description: 'The time of the status.'
                        }
                      },
                      description: 'Instance view status.'
                    },
                    'x-ms-identifiers': [],
                    description: 'The resource status information.'
                  },
                  statuses: {
                    type: 'array',
                    items: {
                      properties: {
                        code: {
                          type: 'string',
                          description: 'The status code.'
                        },
                        level: {
                          type: 'string',
                          description: 'The level code.',
                          enum: [ 'Info', 'Warning', 'Error' ],
                          'x-ms-enum': {
                            name: 'StatusLevelTypes',
                            modelAsString: false
                          }
                        },
                        displayStatus: {
                          type: 'string',
                          description: 'The short localizable label for the status.'
                        },
                        message: {
                          type: 'string',
                          description: 'The detailed status message, including for alerts and error messages.'
                        },
                        time: {
                          type: 'string',
                          format: 'date-time',
                          description: 'The time of the status.'
                        }
                      },
                      description: 'Instance view status.'
                    },
                    'x-ms-identifiers': [],
                    description: 'The resource status information.'
                  }
                },
                description: 'The instance view of a virtual machine extension.'
              },
              'x-ms-identifiers': [ 'name', 'type' ],
              description: 'The extensions information.'
            },
            vmHealth: {
              readOnly: true,
              description: 'The health status for the VM.',
              properties: {
                status: {
                  readOnly: true,
                  description: 'The health status information for the VM.',
                  properties: {
                    code: { type: 'string', description: 'The status code.' },
                    level: {
                      type: 'string',
                      description: 'The level code.',
                      enum: [ 'Info', 'Warning', 'Error' ],
                      'x-ms-enum': {
                        name: 'StatusLevelTypes',
                        modelAsString: false
                      }
                    },
                    displayStatus: {
                      type: 'string',
                      description: 'The short localizable label for the status.'
                    },
                    message: {
                      type: 'string',
                      description: 'The detailed status message, including for alerts and error messages.'
                    },
                    time: {
                      type: 'string',
                      format: 'date-time',
                      description: 'The time of the status.'
                    }
                  }
                }
              }
            },
            bootDiagnostics: {
              description: 'Boot Diagnostics is a debugging feature which allows you to view Console Output and Screenshot to diagnose VM status. <br><br> You can easily view the output of your console log. <br><br> Azure also enables you to see a screenshot of the VM from the hypervisor.',
              properties: {
                consoleScreenshotBlobUri: {
                  readOnly: true,
                  type: 'string',
                  description: 'The console screenshot blob URI. <br><br>NOTE: This will **not** be set if boot diagnostics is currently enabled with managed storage.'
                },
                serialConsoleLogBlobUri: {
                  readOnly: true,
                  type: 'string',
                  description: 'The serial console log blob Uri. <br><br>NOTE: This will **not** be set if boot diagnostics is currently enabled with managed storage.'
                },
                status: {
                  readOnly: true,
                  description: 'The boot diagnostics status information for the VM. <br><br> NOTE: It will be set only if there are errors encountered in enabling boot diagnostics.',
                  properties: {
                    code: { type: 'string', description: 'The status code.' },
                    level: {
                      type: 'string',
                      description: 'The level code.',
                      enum: [ 'Info', 'Warning', 'Error' ],
                      'x-ms-enum': {
                        name: 'StatusLevelTypes',
                        modelAsString: false
                      }
                    },
                    displayStatus: {
                      type: 'string',
                      description: 'The short localizable label for the status.'
                    },
                    message: {
                      type: 'string',
                      description: 'The detailed status message, including for alerts and error messages.'
                    },
                    time: {
                      type: 'string',
                      format: 'date-time',
                      description: 'The time of the status.'
                    }
                  }
                }
              }
            },
            assignedHost: {
              type: 'string',
              readOnly: true,
              description: 'Resource id of the dedicated host, on which the virtual machine is allocated through automatic placement, when the virtual machine is associated with a dedicated host group that has automatic placement enabled. <br><br>Minimum api-version: 2020-06-01.'
            },
            statuses: {
              type: 'array',
              items: {
                properties: {
                  code: { type: 'string', description: 'The status code.' },
                  level: {
                    type: 'string',
                    description: 'The level code.',
                    enum: [ 'Info', 'Warning', 'Error' ],
                    'x-ms-enum': { name: 'StatusLevelTypes', modelAsString: false }
                  },
                  displayStatus: {
                    type: 'string',
                    description: 'The short localizable label for the status.'
                  },
                  message: {
                    type: 'string',
                    description: 'The detailed status message, including for alerts and error messages.'
                  },
                  time: {
                    type: 'string',
                    format: 'date-time',
                    description: 'The time of the status.'
                  }
                },
                description: 'Instance view status.'
              },
              'x-ms-identifiers': [],
              description: 'The resource status information.'
            },
            patchStatus: {
              description: '[Preview Feature] The status of virtual machine patch operations.',
              properties: {
                availablePatchSummary: {
                  description: 'The available patch summary of the latest assessment operation for the virtual machine.',
                  properties: {
                    status: {
                      type: 'string',
                      readOnly: true,
                      description: 'The overall success or failure status of the operation. It remains &quot;InProgress&quot; until the operation completes. At that point it will become &quot;Unknown&quot;, &quot;Failed&quot;, &quot;Succeeded&quot;, or &quot;CompletedWithWarnings.&quot;',
                      enum: [
                        'Unknown',
                        'InProgress',
                        'Failed',
                        'Succeeded',
                        'CompletedWithWarnings'
                      ],
                      'x-ms-enum': {
                        name: 'PatchOperationStatus',
                        modelAsString: true
                      }
                    },
                    assessmentActivityId: {
                      type: 'string',
                      readOnly: true,
                      description: 'The activity ID of the operation that produced this result. It is used to correlate across CRP and extension logs.'
                    },
                    rebootPending: {
                      type: 'boolean',
                      readOnly: true,
                      description: 'The overall reboot status of the VM. It will be true when partially installed patches require a reboot to complete installation but the reboot has not yet occurred.'
                    },
                    criticalAndSecurityPatchCount: {
                      type: 'integer',
                      readOnly: true,
                      format: 'int32',
                      description: 'The number of critical or security patches that have been detected as available and not yet installed.'
                    },
                    otherPatchCount: {
                      type: 'integer',
                      readOnly: true,
                      format: 'int32',
                      description: 'The number of all available patches excluding critical and security.'
                    },
                    startTime: {
                      type: 'string',
                      readOnly: true,
                      format: 'date-time',
                      description: 'The UTC timestamp when the operation began.'
                    },
                    lastModifiedTime: {
                      type: 'string',
                      readOnly: true,
                      format: 'date-time',
                      description: 'The UTC timestamp when the operation began.'
                    },
                    error: {
                      readOnly: true,
                      description: 'The errors that were encountered during execution of the operation. The details array contains the list of them.',
                      properties: {
                        details: {
                          type: 'array',
                          items: {
                            properties: {
                              code: {
                                type: 'string',
                                description: 'The error code.'
                              },
                              target: {
                                type: 'string',
                                description: 'The target of the particular error.'
                              },
                              message: {
                                type: 'string',
                                description: 'The error message.'
                              }
                            },
                            description: 'Api error base.'
                          },
                          'x-ms-identifiers': [ 'message', 'target' ],
                          description: 'The Api error details'
                        },
                        innererror: {
                          description: 'The Api inner error',
                          properties: {
                            exceptiontype: {
                              type: 'string',
                              description: 'The exception type.'
                            },
                            errordetail: {
                              type: 'string',
                              description: 'The internal error message or exception dump.'
                            }
                          }
                        },
                        code: {
                          type: 'string',
                          description: 'The error code.'
                        },
                        target: {
                          type: 'string',
                          description: 'The target of the particular error.'
                        },
                        message: {
                          type: 'string',
                          description: 'The error message.'
                        }
                      }
                    }
                  }
                },
                lastPatchInstallationSummary: {
                  description: 'The installation summary of the latest installation operation for the virtual machine.',
                  properties: {
                    status: {
                      type: 'string',
                      readOnly: true,
                      description: 'The overall success or failure status of the operation. It remains &quot;InProgress&quot; until the operation completes. At that point it will become &quot;Unknown&quot;, &quot;Failed&quot;, &quot;Succeeded&quot;, or &quot;CompletedWithWarnings.&quot;',
                      enum: [
                        'Unknown',
                        'InProgress',
                        'Failed',
                        'Succeeded',
                        'CompletedWithWarnings'
                      ],
                      'x-ms-enum': {
                        name: 'PatchOperationStatus',
                        modelAsString: true
                      }
                    },
                    installationActivityId: {
                      type: 'string',
                      readOnly: true,
                      description: 'The activity ID of the operation that produced this result. It is used to correlate across CRP and extension logs.'
                    },
                    maintenanceWindowExceeded: {
                      type: 'boolean',
                      readOnly: true,
                      description: 'Describes whether the operation ran out of time before it completed all its intended actions'
                    },
                    notSelectedPatchCount: {
                      type: 'integer',
                      readOnly: true,
                      format: 'int32',
                      description: &quot;The number of all available patches but not going to be installed because it didn't match a classification or inclusion list entry.&quot;
                    },
                    excludedPatchCount: {
                      type: 'integer',
                      readOnly: true,
                      format: 'int32',
                      description: 'The number of all available patches but excluded explicitly by a customer-specified exclusion list match.'
                    },
                    pendingPatchCount: {
                      type: 'integer',
                      readOnly: true,
                      format: 'int32',
                      description: 'The number of all available patches expected to be installed over the course of the patch installation operation.'
                    },
                    installedPatchCount: {
                      type: 'integer',
                      readOnly: true,
                      format: 'int32',
                      description: 'The count of patches that successfully installed.'
                    },
                    failedPatchCount: {
                      type: 'integer',
                      readOnly: true,
                      format: 'int32',
                      description: 'The count of patches that failed installation.'
                    },
                    startTime: {
                      type: 'string',
                      readOnly: true,
                      format: 'date-time',
                      description: 'The UTC timestamp when the operation began.'
                    },
                    lastModifiedTime: {
                      type: 'string',
                      readOnly: true,
                      format: 'date-time',
                      description: 'The UTC timestamp when the operation began.'
                    },
                    error: {
                      readOnly: true,
                      description: 'The errors that were encountered during execution of the operation. The details array contains the list of them.',
                      properties: {
                        details: {
                          type: 'array',
                          items: {
                            properties: {
                              code: {
                                type: 'string',
                                description: 'The error code.'
                              },
                              target: {
                                type: 'string',
                                description: 'The target of the particular error.'
                              },
                              message: {
                                type: 'string',
                                description: 'The error message.'
                              }
                            },
                            description: 'Api error base.'
                          },
                          'x-ms-identifiers': [ 'message', 'target' ],
                          description: 'The Api error details'
                        },
                        innererror: {
                          description: 'The Api inner error',
                          properties: {
                            exceptiontype: {
                              type: 'string',
                              description: 'The exception type.'
                            },
                            errordetail: {
                              type: 'string',
                              description: 'The internal error message or exception dump.'
                            }
                          }
                        },
                        code: {
                          type: 'string',
                          description: 'The error code.'
                        },
                        target: {
                          type: 'string',
                          description: 'The target of the particular error.'
                        },
                        message: {
                          type: 'string',
                          description: 'The error message.'
                        }
                      }
                    }
                  }
                },
                configurationStatuses: {
                  description: 'The enablement status of the specified patchMode',
                  readOnly: true,
                  type: 'array',
                  items: {
                    properties: {
                      code: {
                        type: 'string',
                        description: 'The status code.'
                      },
                      level: {
                        type: 'string',
                        description: 'The level code.',
                        enum: [ 'Info', 'Warning', 'Error' ],
                        'x-ms-enum': {
                          name: 'StatusLevelTypes',
                          modelAsString: false
                        }
                      },
                      displayStatus: {
                        type: 'string',
                        description: 'The short localizable label for the status.'
                      },
                      message: {
                        type: 'string',
                        description: 'The detailed status message, including for alerts and error messages.'
                      },
                      time: {
                        type: 'string',
                        format: 'date-time',
                        description: 'The time of the status.'
                      }
                    },
                    description: 'Instance view status.'
                  },
                  'x-ms-identifiers': []
                }
              }
            }
          }
        },
        licenseType: {
          type: 'string',
          description: 'Specifies that the image or disk that is being used was licensed on-premises. <br><br> Possible values for Windows Server operating system are: <br><br> Windows_Client <br><br> Windows_Server <br><br> Possible values for Linux Server operating system are: <br><br> RHEL_BYOS (for RHEL) <br><br> SLES_BYOS (for SUSE) <br><br> For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing) <br><br> [Azure Hybrid Use Benefit for Linux Server](https://docs.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux) <br><br> Minimum api-version: 2015-06-15'
        },
        vmId: {
          readOnly: true,
          type: 'string',
          description: 'Specifies the VM unique ID which is a 128-bits identifier that is encoded and stored in all Azure IaaS VMs SMBIOS and can be read using platform BIOS commands.'
        },
        extensionsTimeBudget: {
          type: 'string',
          description: 'Specifies the time alloted for all extensions to start. The time duration should be between 15 minutes and 120 minutes (inclusive) and should be specified in ISO 8601 format. The default value is 90 minutes (PT1H30M). <br><br> Minimum api-version: 2020-06-01'
        },
        platformFaultDomain: {
          type: 'integer',
          format: 'int32',
          description: &quot;Specifies the scale set logical fault domain into which the Virtual Machine will be created. By default, the Virtual Machine will by automatically assigned to a fault domain that best maintains balance across available fault domains.<br><li>This is applicable only if the 'virtualMachineScaleSet' property of this Virtual Machine is set.<li>The Virtual Machine Scale Set that is referenced, must have 'platformFaultDomainCount' &amp;gt; 1.<li>This property cannot be updated once the Virtual Machine is created.<li>Fault domain assignment can be viewed in the Virtual Machine Instance View.<br><br>Minimum api‐version: 2020‐12‐01&quot;
        },
        scheduledEventsProfile: {
          description: 'Specifies Scheduled Event related configurations.',
          type: 'object',
          properties: {
            terminateNotificationProfile: {
              description: 'Specifies Terminate Scheduled Event related configurations.',
              type: 'object',
              properties: {
                notBeforeTimeout: {
                  type: 'string',
                  description: 'Configurable length of time a Virtual Machine being deleted will have to potentially approve the Terminate Scheduled Event before the event is auto approved (timed out). The configuration must be specified in ISO 8601 format, the default value is 5 minutes (PT5M)'
                },
                enable: {
                  type: 'boolean',
                  description: 'Specifies whether the Terminate Scheduled event is enabled or disabled.'
                }
              }
            }
          }
        },
        userData: {
          type: 'string',
          description: 'UserData for the VM, which must be base-64 encoded. Customer should not pass any secrets in here. <br><br>Minimum api-version: 2021-03-01'
        },
        capacityReservation: {
          description: 'Specifies information about the capacity reservation that is used to allocate virtual machine. <br><br>Minimum api-version: 2021-04-01.',
          type: 'object',
          properties: {
            capacityReservationGroup: {
              description: 'Specifies the capacity reservation group resource id that should be used for allocating the virtual machine or scaleset vm instances provided enough capacity has been reserved. Please refer to https://aka.ms/CapacityReservation for more details.',
              properties: { id: { type: 'string', description: 'Resource Id' } },
              'x-ms-azure-resource': true
            }
          }
        },
        applicationProfile: {
          description: 'Specifies the gallery applications that should be made available to the VM/VMSS',
          type: 'object',
          properties: {
            galleryApplications: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  tags: {
                    type: 'string',
                    description: 'Optional, Specifies a passthrough value for more generic context.'
                  },
                  order: {
                    type: 'integer',
                    format: 'int32',
                    description: 'Optional, Specifies the order in which the packages have to be installed'
                  },
                  packageReferenceId: {
                    type: 'string',
                    description: 'Specifies the GalleryApplicationVersion resource id on the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{application}/versions/{version}'
                  },
                  configurationReference: {
                    type: 'string',
                    description: 'Optional, Specifies the uri to an azure blob that will replace the default configuration for the package if provided'
                  },
                  treatFailureAsDeploymentFailure: {
                    type: 'boolean',
                    description: 'Optional, If true, any failure for any operation in the VmApplication will fail the deployment'
                  },
                  enableAutomaticUpgrade: {
                    type: 'boolean',
                    description: 'If set to true, when a new Gallery Application version is available in PIR/SIG, it will be automatically updated for the VM/VMSS'
                  }
                },
                required: [ 'packageReferenceId' ],
                description: 'Specifies the required information to reference a compute gallery application version'
              },
              'x-ms-identifiers': [ 'packageReferenceId' ],
              description: 'Specifies the gallery applications that should be made available to the VM/VMSS'
            }
          }
        },
        timeCreated: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'Specifies the time at which the Virtual Machine resource was created.<br><br>Minimum api-version: 2022-03-01.'
        }
      },
      description: 'Describes the properties of a Virtual Machine.'
    },
    resources: {
      readOnly: true,
      type: 'array',
      items: {
        properties: {
          properties: {
            'x-ms-client-flatten': true,
            properties: {
              forceUpdateTag: {
                type: 'string',
                description: 'How the extension handler should be forced to update even if the extension configuration has not changed.'
              },
              publisher: {
                type: 'string',
                description: 'The name of the extension handler publisher.'
              },
              type: {
                type: 'string',
                description: 'Specifies the type of the extension; an example is &quot;CustomScriptExtension&quot;.'
              },
              typeHandlerVersion: {
                type: 'string',
                description: 'Specifies the version of the script handler.'
              },
              autoUpgradeMinorVersion: {
                type: 'boolean',
                description: 'Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.'
              },
              enableAutomaticUpgrade: {
                type: 'boolean',
                description: 'Indicates whether the extension should be automatically upgraded by the platform if there is a newer version of the extension available.'
              },
              settings: {
                type: 'object',
                description: 'Json formatted public settings for the extension.'
              },
              protectedSettings: {
                type: 'object',
                description: 'The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.'
              },
              provisioningState: {
                readOnly: true,
                type: 'string',
                description: 'The provisioning state, which only appears in the response.'
              },
              instanceView: {
                description: 'The virtual machine extension instance view.',
                properties: {
                  name: {
                    type: 'string',
                    description: 'The virtual machine extension name.'
                  },
                  type: {
                    type: 'string',
                    description: 'Specifies the type of the extension; an example is &quot;CustomScriptExtension&quot;.'
                  },
                  typeHandlerVersion: {
                    type: 'string',
                    description: 'Specifies the version of the script handler.'
                  },
                  substatuses: {
                    type: 'array',
                    items: {
                      properties: {
                        code: {
                          type: 'string',
                          description: 'The status code.'
                        },
                        level: {
                          type: 'string',
                          description: 'The level code.',
                          enum: [ 'Info', 'Warning', 'Error' ],
                          'x-ms-enum': {
                            name: 'StatusLevelTypes',
                            modelAsString: false
                          }
                        },
                        displayStatus: {
                          type: 'string',
                          description: 'The short localizable label for the status.'
                        },
                        message: {
                          type: 'string',
                          description: 'The detailed status message, including for alerts and error messages.'
                        },
                        time: {
                          type: 'string',
                          format: 'date-time',
                          description: 'The time of the status.'
                        }
                      },
                      description: 'Instance view status.'
                    },
                    'x-ms-identifiers': [],
                    description: 'The resource status information.'
                  },
                  statuses: {
                    type: 'array',
                    items: {
                      properties: {
                        code: {
                          type: 'string',
                          description: 'The status code.'
                        },
                        level: {
                          type: 'string',
                          description: 'The level code.',
                          enum: [ 'Info', 'Warning', 'Error' ],
                          'x-ms-enum': {
                            name: 'StatusLevelTypes',
                            modelAsString: false
                          }
                        },
                        displayStatus: {
                          type: 'string',
                          description: 'The short localizable label for the status.'
                        },
                        message: {
                          type: 'string',
                          description: 'The detailed status message, including for alerts and error messages.'
                        },
                        time: {
                          type: 'string',
                          format: 'date-time',
                          description: 'The time of the status.'
                        }
                      },
                      description: 'Instance view status.'
                    },
                    'x-ms-identifiers': [],
                    description: 'The resource status information.'
                  }
                }
              },
              suppressFailures: {
                type: 'boolean',
                description: 'Indicates whether failures stemming from the extension will be suppressed (Operational failures such as not connecting to the VM will not be suppressed regardless of this value). The default is false.'
              },
              protectedSettingsFromKeyVault: {
                type: 'object',
                description: 'The extensions protected settings that are passed by reference, and consumed from key vault'
              }
            },
            description: 'Describes the properties of a Virtual Machine Extension.'
          }
        },
        allOf: [
          {
            type: 'object',
            description: 'The Resource model definition with location property as optional.',
            properties: {
              location: { type: 'string', description: 'Resource location' },
              id: {
                readOnly: true,
                type: 'string',
                description: 'Resource Id'
              },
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
              tags: {
                type: 'object',
                additionalProperties: { type: 'string' },
                description: 'Resource tags'
              }
            },
            'x-ms-azure-resource': true
          }
        ],
        description: 'Describes a Virtual Machine Extension.'
      },
      description: 'The virtual machine child extension resources.'
    },
    identity: {
      description: 'The identity of the virtual machine, if configured.',
      properties: {
        principalId: {
          readOnly: true,
          type: 'string',
          description: 'The principal id of virtual machine identity. This property will only be provided for a system assigned identity.'
        },
        tenantId: {
          readOnly: true,
          type: 'string',
          description: 'The tenant id associated with the virtual machine. This property will only be provided for a system assigned identity.'
        },
        type: {
          type: 'string',
          description: &quot;The type of identity used for the virtual machine. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.&quot;,
          enum: [
            'SystemAssigned',
            'UserAssigned',
            'SystemAssigned, UserAssigned',
            'None'
          ],
          'x-ms-enum': { name: 'ResourceIdentityType', modelAsString: false }
        },
        userAssignedIdentities: {
          description: &quot;The list of user identities associated with the Virtual Machine. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.&quot;,
          type: 'object',
          additionalProperties: {
            type: 'object',
            'x-ms-client-name': 'userAssignedIdentitiesValue',
            properties: {
              principalId: {
                readOnly: true,
                type: 'string',
                description: 'The principal id of user assigned identity.'
              },
              clientId: {
                readOnly: true,
                type: 'string',
                description: 'The client id of user assigned identity.'
              }
            }
          }
        }
      }
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'The virtual machine zones.'
    },
    extendedLocation: {
      description: 'The extended location of the Virtual Machine.',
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
  description: 'Describes a Virtual Machine.'
}
" style="position: relative;">{
  properties: {
    plan: {
      description: 'Specifies information about the marketplace image used to create the virtual machine. This element is only used for marketplace images. Before you can use a marketplace image from an API, you must enable the image for programmatic use.  In the Azure portal, find the marketplace image that you want to use and then click **Want to deploy programmatically, Get Started -&gt;**. Enter any required information and then click **Save**.',
      properties: {
        name: { type: 'string', description: 'The plan ID.' },
        publisher: { type: 'string', description: 'The publisher ID.' },
        product: {
          type: 'string',
          description: 'Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.'
        },
        promotionCode: { type: 'string', description: 'The promotion code.' }
      }
    },
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        hardwareProfile: {
          description: 'Specifies the hardware settings for the virtual machine.',
          properties: {
            vmSize: {
              type: 'string',
              description: 'Specifies the size of the virtual machine. &lt;br&gt;&lt;br&gt; The enum data type is currently deprecated and will be removed by December 23rd 2023. &lt;br&gt;&lt;br&gt; Recommended way to get the list of available sizes is using these APIs: &lt;br&gt;&lt;br&gt; [List all available virtual machine sizes in an availability set](https://docs.microsoft.com/rest/api/compute/availabilitysets/listavailablesizes) &lt;br&gt;&lt;br&gt; [List all available virtual machine sizes in a region]( https://docs.microsoft.com/rest/api/compute/resourceskus/list) &lt;br&gt;&lt;br&gt; [List all available virtual machine sizes for resizing](https://docs.microsoft.com/rest/api/compute/virtualmachines/listavailablesizes). For more information about virtual machine sizes, see [Sizes for virtual machines](https://docs.microsoft.com/azure/virtual-machines/sizes). &lt;br&gt;&lt;br&gt; The available VM sizes depend on region and availability set.',
              enum: [
                'Basic_A0',
                'Basic_A1',
                'Basic_A2',
                'Basic_A3',
                'Basic_A4',
                'Standard_A0',
                'Standard_A1',
                'Standard_A2',
                'Standard_A3',
                'Standard_A4',
                'Standard_A5',
                'Standard_A6',
                'Standard_A7',
                'Standard_A8',
                'Standard_A9',
                'Standard_A10',
                'Standard_A11',
                'Standard_A1_v2',
                'Standard_A2_v2',
                'Standard_A4_v2',
                'Standard_A8_v2',
                'Standard_A2m_v2',
                'Standard_A4m_v2',
                'Standard_A8m_v2',
                'Standard_B1s',
                'Standard_B1ms',
                'Standard_B2s',
                'Standard_B2ms',
                'Standard_B4ms',
                'Standard_B8ms',
                'Standard_D1',
                'Standard_D2',
                'Standard_D3',
                'Standard_D4',
                'Standard_D11',
                'Standard_D12',
                'Standard_D13',
                'Standard_D14',
                'Standard_D1_v2',
                'Standard_D2_v2',
                'Standard_D3_v2',
                'Standard_D4_v2',
                'Standard_D5_v2',
                'Standard_D2_v3',
                'Standard_D4_v3',
                'Standard_D8_v3',
                'Standard_D16_v3',
                'Standard_D32_v3',
                'Standard_D64_v3',
                'Standard_D2s_v3',
                'Standard_D4s_v3',
                'Standard_D8s_v3',
                'Standard_D16s_v3',
                'Standard_D32s_v3',
                'Standard_D64s_v3',
                'Standard_D11_v2',
                'Standard_D12_v2',
                'Standard_D13_v2',
                'Standard_D14_v2',
                'Standard_D15_v2',
                'Standard_DS1',
                'Standard_DS2',
                'Standard_DS3',
                'Standard_DS4',
                'Standard_DS11',
                'Standard_DS12',
                'Standard_DS13',
                'Standard_DS14',
                'Standard_DS1_v2',
                'Standard_DS2_v2',
                'Standard_DS3_v2',
                'Standard_DS4_v2',
                'Standard_DS5_v2',
                'Standard_DS11_v2',
                'Standard_DS12_v2',
                'Standard_DS13_v2',
                'Standard_DS14_v2',
                'Standard_DS15_v2',
                'Standard_DS13-4_v2',
                'Standard_DS13-2_v2',
                'Standard_DS14-8_v2',
                'Standard_DS14-4_v2',
                'Standard_E2_v3',
                'Standard_E4_v3',
                'Standard_E8_v3',
                'Standard_E16_v3',
                'Standard_E32_v3',
                'Standard_E64_v3',
                'Standard_E2s_v3',
                'Standard_E4s_v3',
                'Standard_E8s_v3',
                'Standard_E16s_v3',
                'Standard_E32s_v3',
                'Standard_E64s_v3',
                'Standard_E32-16_v3',
                'Standard_E32-8s_v3',
                'Standard_E64-32s_v3',
                'Standard_E64-16s_v3',
                'Standard_F1',
                'Standard_F2',
                ... 66 more items
              ],
              'x-ms-enum': { name: 'VirtualMachineSizeTypes', modelAsString: true }
            },
            vmSizeProperties: {
              description: 'Specifies the properties for customizing the size of the virtual machine. Minimum api-version: 2021-07-01. &lt;br&gt;&lt;br&gt; This feature is still in preview mode and is not supported for VirtualMachineScaleSet. &lt;br&gt;&lt;br&gt; Please follow the instructions in [VM Customization](https://aka.ms/vmcustomization) for more details.',
              type: 'object',
              properties: {
                vCPUsAvailable: {
                  type: 'integer',
                  format: 'int32',
                  description: 'Specifies the number of vCPUs available for the VM. &lt;br&gt;&lt;br&gt; When this property is not specified in the request body the default behavior is to set it to the value of vCPUs available for that VM size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list) .'
                },
                vCPUsPerCore: {
                  type: 'integer',
                  format: 'int32',
                  description: 'Specifies the vCPU to physical core ratio. &lt;br&gt;&lt;br&gt; When this property is not specified in the request body the default behavior is set to the value of vCPUsPerCore for the VM Size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list) &lt;br&gt;&lt;br&gt; Setting this property to 1 also means that hyper-threading is disabled.'
                }
              }
            }
          }
        },
        storageProfile: {
          description: 'Specifies the storage settings for the virtual machine disks.',
          properties: {
            imageReference: {
              description: 'Specifies information about the image to use. You can specify information about platform images, marketplace images, or virtual machine images. This element is required when you want to use a platform image, marketplace image, or virtual machine image, but is not used in other creation operations.',
              properties: {
                publisher: { type: 'string', description: 'The image publisher.' },
                offer: {
                  type: 'string',
                  description: 'Specifies the offer of the platform image or marketplace image used to create the virtual machine.'
                },
                sku: { type: 'string', description: 'The image SKU.' },
                version: {
                  type: 'string',
                  description: "Specifies the version of the platform image or marketplace image used to create the virtual machine. The allowed formats are Major.Minor.Build or 'latest'. Major, Minor, and Build are decimal numbers. Specify 'latest' to use the latest version of an image available at deploy time. Even if you use 'latest', the VM image will not automatically update after deploy time even if a new version becomes available. Please do not use field 'version' for gallery image deployment, gallery image should always use 'id' field for deployment, to use 'latest' version of gallery image, just set '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{imageName}' in the 'id' field without version input."
                },
                exactVersion: {
                  type: 'string',
                  readOnly: true,
                  description: "Specifies in decimal numbers, the version of platform image or marketplace image used to create the virtual machine. This readonly field differs from 'version', only if the value specified in 'version' field is 'latest'."
                },
                sharedGalleryImageId: {
                  type: 'string',
                  description: 'Specified the shared gallery image unique id for vm deployment. This can be fetched from shared gallery image GET call.'
                },
                communityGalleryImageId: {
                  type: 'string',
                  description: 'Specified the community gallery image unique id for vm deployment. This can be fetched from community gallery image GET call.'
                }
              },
              allOf: [
                {
                  properties: {
                    id: { type: 'string', description: 'Resource Id' }
                  },
                  'x-ms-azure-resource': true
                }
              ]
            },
            osDisk: {
              description: 'Specifies information about the operating system disk used by the virtual machine. &lt;br&gt;&lt;br&gt; For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).',
              properties: {
                osType: {
                  type: 'string',
                  description: 'This property allows you to specify the type of the OS that is included in the disk if creating a VM from user-image or a specialized VHD. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; **Windows** &lt;br&gt;&lt;br&gt; **Linux**',
                  enum: [ 'Windows', 'Linux' ],
                  'x-ms-enum': {
                    name: 'OperatingSystemTypes',
                    modelAsString: false
                  }
                },
                encryptionSettings: {
                  description: 'Specifies the encryption settings for the OS Disk. &lt;br&gt;&lt;br&gt; Minimum api-version: 2015-06-15',
                  properties: {
                    diskEncryptionKey: {
                      description: 'Specifies the location of the disk encryption key, which is a Key Vault Secret.',
                      properties: {
                        secretUrl: {
                          type: 'string',
                          description: 'The URL referencing a secret in a Key Vault.'
                        },
                        sourceVault: {
                          description: 'The relative URL of the Key Vault containing the secret.',
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource Id'
                            }
                          },
                          'x-ms-azure-resource': true
                        }
                      },
                      required: [ 'secretUrl', 'sourceVault' ]
                    },
                    keyEncryptionKey: {
                      description: 'Specifies the location of the key encryption key in Key Vault.',
                      properties: {
                        keyUrl: {
                          type: 'string',
                          description: 'The URL referencing a key encryption key in Key Vault.'
                        },
                        sourceVault: {
                          description: 'The relative URL of the Key Vault containing the key.',
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource Id'
                            }
                          },
                          'x-ms-azure-resource': true
                        }
                      },
                      required: [ 'keyUrl', 'sourceVault' ]
                    },
                    enabled: {
                      type: 'boolean',
                      description: 'Specifies whether disk encryption should be enabled on the virtual machine.'
                    }
                  }
                },
                name: { type: 'string', description: 'The disk name.' },
                vhd: {
                  description: 'The virtual hard disk.',
                  properties: {
                    uri: {
                      type: 'string',
                      description: "Specifies the virtual hard disk's uri."
                    }
                  }
                },
                image: {
                  description: 'The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.',
                  properties: {
                    uri: {
                      type: 'string',
                      description: "Specifies the virtual hard disk's uri."
                    }
                  }
                },
                caching: {
                  description: 'Specifies the caching requirements. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; **None** &lt;br&gt;&lt;br&gt; **ReadOnly** &lt;br&gt;&lt;br&gt; **ReadWrite** &lt;br&gt;&lt;br&gt; Default: **None** for Standard storage. **ReadOnly** for Premium storage.',
                  type: 'string',
                  enum: [ 'None', 'ReadOnly', 'ReadWrite' ],
                  'x-ms-enum': { name: 'CachingTypes', modelAsString: false }
                },
                writeAcceleratorEnabled: {
                  type: 'boolean',
                  description: 'Specifies whether writeAccelerator should be enabled or disabled on the disk.'
                },
                diffDiskSettings: {
                  description: 'Specifies the ephemeral Disk Settings for the operating system disk used by the virtual machine.',
                  properties: {
                    option: {
                      description: 'Specifies the ephemeral disk settings for operating system disk.',
                      type: 'string',
                      enum: [ 'Local' ],
                      'x-ms-enum': { name: 'DiffDiskOptions', modelAsString: true }
                    },
                    placement: {
                      description: 'Specifies the ephemeral disk placement for operating system disk.&lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; **CacheDisk** &lt;br&gt;&lt;br&gt; **ResourceDisk** &lt;br&gt;&lt;br&gt; Default: **CacheDisk** if one is configured for the VM size otherwise **ResourceDisk** is used.&lt;br&gt;&lt;br&gt; Refer to VM size documentation for Windows VM at https://docs.microsoft.com/azure/virtual-machines/windows/sizes and Linux VM at https://docs.microsoft.com/azure/virtual-machines/linux/sizes to check which VM sizes exposes a cache disk.',
                      type: 'string',
                      enum: [ 'CacheDisk', 'ResourceDisk' ],
                      'x-ms-enum': {
                        name: 'DiffDiskPlacement',
                        modelAsString: true
                      }
                    }
                  }
                },
                createOption: {
                  description: 'Specifies how the virtual machine should be created.&lt;br&gt;&lt;br&gt; Possible values are:&lt;br&gt;&lt;br&gt; **Attach** \\\\u2013 This value is used when you are using a specialized disk to create the virtual machine.&lt;br&gt;&lt;br&gt; **FromImage** \\\\u2013 This value is used when you are using an image to create the virtual machine. If you are using a platform image, you also use the imageReference element described above. If you are using a marketplace image, you  also use the plan element previously described.',
                  type: 'string',
                  enum: [ 'FromImage', 'Empty', 'Attach' ],
                  'x-ms-enum': {
                    name: 'DiskCreateOptionTypes',
                    modelAsString: true
                  }
                },
                diskSizeGB: {
                  type: 'integer',
                  format: 'int32',
                  description: 'Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. &lt;br&gt;&lt;br&gt; This value cannot be larger than 1023 GB'
                },
                managedDisk: {
                  description: 'The managed disk parameters.',
                  properties: {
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
                      description: 'Specifies the customer managed disk encryption set resource id for the managed disk.',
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
                    },
                    securityProfile: {
                      description: 'Specifies the security profile for the managed disk.',
                      type: 'object',
                      properties: {
                        securityEncryptionType: {
                          type: 'string',
                          description: 'Specifies the EncryptionType of the managed disk. &lt;br&gt; It is set to DiskWithVMGuestState for encryption of the managed disk along with VMGuestState blob, and VMGuestStateOnly for encryption of just the VMGuestState blob. &lt;br&gt;&lt;br&gt; NOTE: It can be set for only Confidential VMs.',
                          enum: [
                            'VMGuestStateOnly',
                            'DiskWithVMGuestState'
                          ],
                          'x-ms-enum': {
                            name: 'securityEncryptionTypes',
                            modelAsString: true
                          }
                        },
                        diskEncryptionSet: {
                          description: 'Specifies the customer managed disk encryption set resource id for the managed disk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and VMGuest blob.',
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
                      }
                    }
                  },
                  allOf: [
                    {
                      properties: {
                        id: { type: 'string', description: 'Resource Id' }
                      },
                      'x-ms-azure-resource': true
                    }
                  ]
                },
                deleteOption: {
                  description: 'Specifies whether OS Disk should be deleted or detached upon VM deletion. &lt;br&gt;&lt;br&gt; Possible values: &lt;br&gt;&lt;br&gt; **Delete** If this value is used, the OS disk is deleted when VM is deleted.&lt;br&gt;&lt;br&gt; **Detach** If this value is used, the os disk is retained after VM is deleted. &lt;br&gt;&lt;br&gt; The default value is set to **detach**. For an ephemeral OS Disk, the default value is set to **Delete**. User cannot change the delete option for ephemeral OS Disk.',
                  type: 'string',
                  enum: [ 'Delete', 'Detach' ],
                  'x-ms-enum': {
                    name: 'DiskDeleteOptionTypes',
                    modelAsString: true
                  }
                }
              },
              required: [ 'createOption' ]
            },
            dataDisks: {
              type: 'array',
              items: {
                properties: {
                  lun: {
                    type: 'integer',
                    format: 'int32',
                    description: 'Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.'
                  },
                  name: { type: 'string', description: 'The disk name.' },
                  vhd: {
                    description: 'The virtual hard disk.',
                    properties: {
                      uri: {
                        type: 'string',
                        description: "Specifies the virtual hard disk's uri."
                      }
                    }
                  },
                  image: {
                    description: 'The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.',
                    properties: {
                      uri: {
                        type: 'string',
                        description: "Specifies the virtual hard disk's uri."
                      }
                    }
                  },
                  caching: {
                    description: 'Specifies the caching requirements. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; **None** &lt;br&gt;&lt;br&gt; **ReadOnly** &lt;br&gt;&lt;br&gt; **ReadWrite** &lt;br&gt;&lt;br&gt; Default: **None for Standard storage. ReadOnly for Premium storage**',
                    type: 'string',
                    enum: [ 'None', 'ReadOnly', 'ReadWrite' ],
                    'x-ms-enum': { name: 'CachingTypes', modelAsString: false }
                  },
                  writeAcceleratorEnabled: {
                    type: 'boolean',
                    description: 'Specifies whether writeAccelerator should be enabled or disabled on the disk.'
                  },
                  createOption: {
                    description: 'Specifies how the virtual machine should be created.&lt;br&gt;&lt;br&gt; Possible values are:&lt;br&gt;&lt;br&gt; **Attach** \\\\u2013 This value is used when you are using a specialized disk to create the virtual machine.&lt;br&gt;&lt;br&gt; **FromImage** \\\\u2013 This value is used when you are using an image to create the virtual machine. If you are using a platform image, you also use the imageReference element described above. If you are using a marketplace image, you  also use the plan element previously described.',
                    type: 'string',
                    enum: [ 'FromImage', 'Empty', 'Attach' ],
                    'x-ms-enum': {
                      name: 'DiskCreateOptionTypes',
                      modelAsString: true
                    }
                  },
                  diskSizeGB: {
                    type: 'integer',
                    format: 'int32',
                    description: 'Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. &lt;br&gt;&lt;br&gt; This value cannot be larger than 1023 GB'
                  },
                  managedDisk: {
                    description: 'The managed disk parameters.',
                    properties: {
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
                        description: 'Specifies the customer managed disk encryption set resource id for the managed disk.',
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
                      },
                      securityProfile: {
                        description: 'Specifies the security profile for the managed disk.',
                        type: 'object',
                        properties: {
                          securityEncryptionType: {
                            type: 'string',
                            description: 'Specifies the EncryptionType of the managed disk. &lt;br&gt; It is set to DiskWithVMGuestState for encryption of the managed disk along with VMGuestState blob, and VMGuestStateOnly for encryption of just the VMGuestState blob. &lt;br&gt;&lt;br&gt; NOTE: It can be set for only Confidential VMs.',
                            enum: [
                              'VMGuestStateOnly',
                              'DiskWithVMGuestState'
                            ],
                            'x-ms-enum': {
                              name: 'securityEncryptionTypes',
                              modelAsString: true
                            }
                          },
                          diskEncryptionSet: {
                            description: 'Specifies the customer managed disk encryption set resource id for the managed disk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and VMGuest blob.',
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
                        }
                      }
                    },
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
                  },
                  toBeDetached: {
                    type: 'boolean',
                    description: 'Specifies whether the data disk is in process of detachment from the VirtualMachine/VirtualMachineScaleset'
                  },
                  diskIOPSReadWrite: {
                    type: 'integer',
                    readOnly: true,
                    format: 'int64',
                    description: 'Specifies the Read-Write IOPS for the managed disk when StorageAccountType is UltraSSD_LRS. Returned only for VirtualMachine ScaleSet VM disks. Can be updated only via updates to the VirtualMachine Scale Set.'
                  },
                  diskMBpsReadWrite: {
                    type: 'integer',
                    readOnly: true,
                    format: 'int64',
                    description: 'Specifies the bandwidth in MB per second for the managed disk when StorageAccountType is UltraSSD_LRS. Returned only for VirtualMachine ScaleSet VM disks. Can be updated only via updates to the VirtualMachine Scale Set.'
                  },
                  detachOption: {
                    description: "Specifies the detach behavior to be used while detaching a disk or which is already in the process of detachment from the virtual machine. Supported values: **ForceDetach**. &lt;br&gt;&lt;br&gt; detachOption: **ForceDetach** is applicable only for managed data disks. If a previous detachment attempt of the data disk did not complete due to an unexpected failure from the virtual machine and the disk is still not released then use force-detach as a last resort option to detach the disk forcibly from the VM. All writes might not have been flushed when using this detach behavior. &lt;br&gt;&lt;br&gt; This feature is still in preview mode and is not supported for VirtualMachineScaleSet. To force-detach a data disk update toBeDetached to 'true' along with setting detachOption: 'ForceDetach'.",
                    type: 'string',
                    enum: [ 'ForceDetach' ],
                    'x-ms-enum': {
                      name: 'DiskDetachOptionTypes',
                      modelAsString: true
                    }
                  },
                  deleteOption: {
                    description: 'Specifies whether data disk should be deleted or detached upon VM deletion.&lt;br&gt;&lt;br&gt; Possible values: &lt;br&gt;&lt;br&gt; **Delete** If this value is used, the data disk is deleted when VM is deleted.&lt;br&gt;&lt;br&gt; **Detach** If this value is used, the data disk is retained after VM is deleted.&lt;br&gt;&lt;br&gt; The default value is set to **detach**',
                    type: 'string',
                    enum: [ 'Delete', 'Detach' ],
                    'x-ms-enum': {
                      name: 'DiskDeleteOptionTypes',
                      modelAsString: true
                    }
                  }
                },
                required: [ 'lun', 'createOption' ],
                description: 'Describes a data disk.'
              },
              'x-ms-identifiers': [ 'lun' ],
              description: 'Specifies the parameters that are used to add a data disk to a virtual machine. &lt;br&gt;&lt;br&gt; For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).'
            }
          }
        },
        additionalCapabilities: {
          description: 'Specifies additional capabilities enabled or disabled on the virtual machine.',
          properties: {
            ultraSSDEnabled: {
              type: 'boolean',
              description: 'The flag that enables or disables a capability to have one or more managed data disks with UltraSSD_LRS storage account type on the VM or VMSS. Managed disks with storage account type UltraSSD_LRS can be added to a virtual machine or virtual machine scale set only if this property is enabled.'
            },
            hibernationEnabled: {
              type: 'boolean',
              description: 'The flag that enables or disables hibernation capability on the VM.'
            }
          }
        },
        osProfile: {
          description: 'Specifies the operating system settings used while creating the virtual machine. Some of the settings cannot be changed once VM is provisioned.',
          properties: {
            computerName: {
              type: 'string',
              description: 'Specifies the host OS name of the virtual machine. &lt;br&gt;&lt;br&gt; This name cannot be updated after the VM is created. &lt;br&gt;&lt;br&gt; **Max-length (Windows):** 15 characters &lt;br&gt;&lt;br&gt; **Max-length (Linux):** 64 characters. &lt;br&gt;&lt;br&gt; For naming conventions and restrictions see [Azure infrastructure services implementation guidelines](https://docs.microsoft.com/azure/azure-resource-manager/management/resource-name-rules).'
            },
            adminUsername: {
              type: 'string',
              description: 'Specifies the name of the administrator account. &lt;br&gt;&lt;br&gt; This property cannot be updated after the VM is created. &lt;br&gt;&lt;br&gt; **Windows-only restriction:** Cannot end in "." &lt;br&gt;&lt;br&gt; **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". &lt;br&gt;&lt;br&gt; **Minimum-length (Linux):** 1  character &lt;br&gt;&lt;br&gt; **Max-length (Linux):** 64 characters &lt;br&gt;&lt;br&gt; **Max-length (Windows):** 20 characters.'
            },
            adminPassword: {
              type: 'string',
              description: 'Specifies the password of the administrator account. &lt;br&gt;&lt;br&gt; **Minimum-length (Windows):** 8 characters &lt;br&gt;&lt;br&gt; **Minimum-length (Linux):** 6 characters &lt;br&gt;&lt;br&gt; **Max-length (Windows):** 123 characters &lt;br&gt;&lt;br&gt; **Max-length (Linux):** 72 characters &lt;br&gt;&lt;br&gt; **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled &lt;br&gt; Has lower characters &lt;br&gt;Has upper characters &lt;br&gt; Has a digit &lt;br&gt; Has a special character (Regex match [\\\\W_]) &lt;br&gt;&lt;br&gt; **Disallowed values:** "abc@123", "P@\$\$w0rd", "P@ssw0rd", "P@ssword123", "Pa\$\$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!" &lt;br&gt;&lt;br&gt; For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) &lt;br&gt;&lt;br&gt; For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
              'x-ms-secret': true
            },
            customData: {
              type: 'string',
              description: 'Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the Virtual Machine. The maximum length of the binary array is 65535 bytes. &lt;br&gt;&lt;br&gt; **Note: Do not pass any secrets or passwords in customData property** &lt;br&gt;&lt;br&gt; This property cannot be updated after the VM is created. &lt;br&gt;&lt;br&gt; customData is passed to the VM to be saved as a file, for more information see [Custom Data on Azure VMs](https://azure.microsoft.com/blog/custom-data-and-cloud-init-on-windows-azure/) &lt;br&gt;&lt;br&gt; For using cloud-init for your Linux VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/linux/using-cloud-init)'
            },
            windowsConfiguration: {
              description: 'Specifies Windows operating system settings on the virtual machine.',
              properties: {
                provisionVMAgent: {
                  type: 'boolean',
                  description: 'Indicates whether virtual machine agent should be provisioned on the virtual machine. &lt;br&gt;&lt;br&gt; When this property is not specified in the request body, default behavior is to set it to true.  This will ensure that VM Agent is installed on the VM so that extensions can be added to the VM later.'
                },
                enableAutomaticUpdates: {
                  type: 'boolean',
                  description: 'Indicates whether Automatic Updates is enabled for the Windows virtual machine. Default value is true. &lt;br&gt;&lt;br&gt; For virtual machine scale sets, this property can be updated and updates will take effect on OS reprovisioning.'
                },
                timeZone: {
                  type: 'string',
                  description: 'Specifies the time zone of the virtual machine. e.g. "Pacific Standard Time". &lt;br&gt;&lt;br&gt; Possible values can be [TimeZoneInfo.Id](https://docs.microsoft.com/dotnet/api/system.timezoneinfo.id?#System_TimeZoneInfo_Id) value from time zones returned by [TimeZoneInfo.GetSystemTimeZones](https://docs.microsoft.com/dotnet/api/system.timezoneinfo.getsystemtimezones).'
                },
                additionalUnattendContent: {
                  type: 'array',
                  items: {
                    properties: {
                      passName: {
                        type: 'string',
                        description: 'The pass name. Currently, the only allowable value is OobeSystem.',
                        enum: [ 'OobeSystem' ],
                        'x-ms-enum': { name: 'PassNames', modelAsString: false }
                      },
                      componentName: {
                        type: 'string',
                        description: 'The component name. Currently, the only allowable value is Microsoft-Windows-Shell-Setup.',
                        enum: [ 'Microsoft-Windows-Shell-Setup' ],
                        'x-ms-enum': {
                          name: 'ComponentNames',
                          modelAsString: false
                        }
                      },
                      settingName: {
                        type: 'string',
                        description: 'Specifies the name of the setting to which the content applies. Possible values are: FirstLogonCommands and AutoLogon.',
                        enum: [ 'AutoLogon', 'FirstLogonCommands' ],
                        'x-ms-enum': { name: 'SettingNames', modelAsString: false }
                      },
                      content: {
                        type: 'string',
                        description: 'Specifies the XML formatted content that is added to the unattend.xml file for the specified path and component. The XML must be less than 4KB and must include the root element for the setting or feature that is being inserted.'
                      }
                    },
                    description: 'Specifies additional XML formatted information that can be included in the Unattend.xml file, which is used by Windows Setup. Contents are defined by setting name, component name, and the pass in which the content is applied.'
                  },
                  'x-ms-identifiers': [],
                  description: 'Specifies additional base-64 encoded XML formatted information that can be included in the Unattend.xml file, which is used by Windows Setup.'
                },
                patchSettings: {
                  description: '[Preview Feature] Specifies settings related to VM Guest Patching on Windows.',
                  properties: {
                    patchMode: {
                      type: 'string',
                      description: 'Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual machines associated to virtual machine scale set with OrchestrationMode as Flexible.&lt;br /&gt;&lt;br /&gt; Possible values are:&lt;br /&gt;&lt;br /&gt; **Manual** - You  control the application of patches to a virtual machine. You do this by applying patches manually inside the VM. In this mode, automatic updates are disabled; the property WindowsConfiguration.enableAutomaticUpdates must be false&lt;br /&gt;&lt;br /&gt; **AutomaticByOS** - The virtual machine will automatically be updated by the OS. The property WindowsConfiguration.enableAutomaticUpdates must be true. &lt;br /&gt;&lt;br /&gt; **AutomaticByPlatform** - the virtual machine will automatically updated by the platform. The properties provisionVMAgent and WindowsConfiguration.enableAutomaticUpdates must be true ',
                      enum: [
                        'Manual',
                        'AutomaticByOS',
                        'AutomaticByPlatform'
                      ],
                      'x-ms-enum': {
                        name: 'WindowsVMGuestPatchMode',
                        modelAsString: true
                      }
                    },
                    enableHotpatching: {
                      type: 'boolean',
                      description: "Enables customers to patch their Azure VMs without requiring a reboot. For enableHotpatching, the 'provisionVMAgent' must be set to true and 'patchMode' must be set to 'AutomaticByPlatform'."
                    },
                    assessmentMode: {
                      type: 'string',
                      description: 'Specifies the mode of VM Guest patch assessment for the IaaS virtual machine.&lt;br /&gt;&lt;br /&gt; Possible values are:&lt;br /&gt;&lt;br /&gt; **ImageDefault** - You control the timing of patch assessments on a virtual machine.&lt;br /&gt;&lt;br /&gt; **AutomaticByPlatform** - The platform will trigger periodic patch assessments. The property provisionVMAgent must be true. ',
                      enum: [ 'ImageDefault', 'AutomaticByPlatform' ],
                      'x-ms-enum': {
                        name: 'WindowsPatchAssessmentMode',
                        modelAsString: true
                      }
                    },
                    automaticByPlatformSettings: {
                      description: 'Specifies additional settings for patch mode AutomaticByPlatform in VM Guest Patching on Windows.',
                      type: 'object',
                      properties: {
                        rebootSetting: {
                          type: 'string',
                          description: 'Specifies the reboot setting for all AutomaticByPlatform patch installation operations.',
                          enum: [
                            'Unknown',
                            'IfRequired',
                            'Never',
                            'Always'
                          ],
                          'x-ms-enum': {
                            name: 'WindowsVMGuestPatchAutomaticByPlatformRebootSetting',
                            modelAsString: true
                          }
                        }
                      }
                    }
                  }
                },
                winRM: {
                  description: 'Specifies the Windows Remote Management listeners. This enables remote Windows PowerShell.',
                  properties: {
                    listeners: {
                      type: 'array',
                      items: {
                        properties: {
                          protocol: {
                            type: 'string',
                            description: 'Specifies the protocol of WinRM listener. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;**http** &lt;br&gt;&lt;br&gt; **https**',
                            enum: [ 'Http', 'Https' ],
                            'x-ms-enum': {
                              name: 'ProtocolTypes',
                              modelAsString: false
                            }
                          },
                          certificateUrl: {
                            type: 'string',
                            description: 'This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be It is the Base64 encoding of the following JSON Object which is encoded in UTF-8: &lt;br&gt;&lt;br&gt; {&lt;br&gt;  "data":"&lt;Base64-encoded-certificate&gt;",&lt;br&gt;  "dataType":"pfx",&lt;br&gt;  "password":"&lt;pfx-file-password&gt;"&lt;br&gt;} &lt;br&gt; To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).'
                          }
                        },
                        description: 'Describes Protocol and thumbprint of Windows Remote Management listener'
                      },
                      'x-ms-identifiers': [],
                      description: 'The list of Windows Remote Management listeners'
                    }
                  }
                }
              }
            },
            linuxConfiguration: {
              description: 'Specifies the Linux operating system settings on the virtual machine. &lt;br&gt;&lt;br&gt;For a list of supported Linux distributions, see [Linux on Azure-Endorsed Distributions](https://docs.microsoft.com/azure/virtual-machines/linux/endorsed-distros).',
              properties: {
                disablePasswordAuthentication: {
                  type: 'boolean',
                  description: 'Specifies whether password authentication should be disabled.'
                },
                ssh: {
                  description: 'Specifies the ssh key configuration for a Linux OS.',
                  properties: {
                    publicKeys: {
                      type: 'array',
                      items: {
                        properties: {
                          path: {
                            type: 'string',
                            description: 'Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys'
                          },
                          keyData: {
                            type: 'string',
                            description: 'SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. &lt;br&gt;&lt;br&gt; For creating ssh keys, see [Create SSH keys on Linux and Mac for Linux VMs in Azure]https://docs.microsoft.com/azure/virtual-machines/linux/create-ssh-keys-detailed).'
                          }
                        },
                        description: 'Contains information about SSH certificate public key and the path on the Linux VM where the public key is placed.'
                      },
                      'x-ms-identifiers': [ 'path' ],
                      description: 'The list of SSH public keys used to authenticate with linux based VMs.'
                    }
                  }
                },
                provisionVMAgent: {
                  type: 'boolean',
                  description: 'Indicates whether virtual machine agent should be provisioned on the virtual machine. &lt;br&gt;&lt;br&gt; When this property is not specified in the request body, default behavior is to set it to true.  This will ensure that VM Agent is installed on the VM so that extensions can be added to the VM later.'
                },
                patchSettings: {
                  description: '[Preview Feature] Specifies settings related to VM Guest Patching on Linux.',
                  properties: {
                    patchMode: {
                      type: 'string',
                      description: "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual machines associated to virtual machine scale set with OrchestrationMode as Flexible.&lt;br /&gt;&lt;br /&gt; Possible values are:&lt;br /&gt;&lt;br /&gt; **ImageDefault** - The virtual machine's default patching configuration is used. &lt;br /&gt;&lt;br /&gt; **AutomaticByPlatform** - The virtual machine will be automatically updated by the platform. The property provisionVMAgent must be true",
                      enum: [ 'ImageDefault', 'AutomaticByPlatform' ],
                      'x-ms-enum': {
                        name: 'LinuxVMGuestPatchMode',
                        modelAsString: true
                      }
                    },
                    assessmentMode: {
                      type: 'string',
                      description: 'Specifies the mode of VM Guest Patch Assessment for the IaaS virtual machine.&lt;br /&gt;&lt;br /&gt; Possible values are:&lt;br /&gt;&lt;br /&gt; **ImageDefault** - You control the timing of patch assessments on a virtual machine. &lt;br /&gt;&lt;br /&gt; **AutomaticByPlatform** - The platform will trigger periodic patch assessments. The property provisionVMAgent must be true.',
                      enum: [ 'ImageDefault', 'AutomaticByPlatform' ],
                      'x-ms-enum': {
                        name: 'LinuxPatchAssessmentMode',
                        modelAsString: true
                      }
                    },
                    automaticByPlatformSettings: {
                      description: 'Specifies additional settings for patch mode AutomaticByPlatform in VM Guest Patching on Linux.',
                      type: 'object',
                      properties: {
                        rebootSetting: {
                          type: 'string',
                          description: 'Specifies the reboot setting for all AutomaticByPlatform patch installation operations.',
                          enum: [
                            'Unknown',
                            'IfRequired',
                            'Never',
                            'Always'
                          ],
                          'x-ms-enum': {
                            name: 'LinuxVMGuestPatchAutomaticByPlatformRebootSetting',
                            modelAsString: true
                          }
                        }
                      }
                    }
                  }
                }
              }
            },
            secrets: {
              type: 'array',
              items: {
                properties: {
                  sourceVault: {
                    description: 'The relative URL of the Key Vault containing all of the certificates in VaultCertificates.',
                    properties: {
                      id: { type: 'string', description: 'Resource Id' }
                    },
                    'x-ms-azure-resource': true
                  },
                  vaultCertificates: {
                    type: 'array',
                    items: {
                      properties: {
                        certificateUrl: {
                          type: 'string',
                          description: 'This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be It is the Base64 encoding of the following JSON Object which is encoded in UTF-8: &lt;br&gt;&lt;br&gt; {&lt;br&gt;  "data":"&lt;Base64-encoded-certificate&gt;",&lt;br&gt;  "dataType":"pfx",&lt;br&gt;  "password":"&lt;pfx-file-password&gt;"&lt;br&gt;} &lt;br&gt; To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).'
                        },
                        certificateStore: {
                          type: 'string',
                          description: 'For Windows VMs, specifies the certificate store on the Virtual Machine to which the certificate should be added. The specified certificate store is implicitly in the LocalMachine account. &lt;br&gt;&lt;br&gt;For Linux VMs, the certificate file is placed under the /var/lib/waagent directory, with the file name &amp;lt;UppercaseThumbprint&amp;gt;.crt for the X509 certificate file and &amp;lt;UppercaseThumbprint&amp;gt;.prv for private key. Both of these files are .pem formatted.'
                        }
                      },
                      description: 'Describes a single certificate reference in a Key Vault, and where the certificate should reside on the VM.'
                    },
                    'x-ms-identifiers': [ 'certificateUrl' ],
                    description: 'The list of key vault references in SourceVault which contain certificates.'
                  }
                },
                description: 'Describes a set of certificates which are all in the same Key Vault.'
              },
              'x-ms-identifiers': [ 'sourceVault/id' ],
              description: 'Specifies set of certificates that should be installed onto the virtual machine. To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).'
            },
            allowExtensionOperations: {
              type: 'boolean',
              description: 'Specifies whether extension operations should be allowed on the virtual machine. &lt;br&gt;&lt;br&gt;This may only be set to False when no extensions are present on the virtual machine.'
            },
            requireGuestProvisionSignal: {
              type: 'boolean',
              description: 'Optional property which must either be set to True or omitted.'
            }
          }
        },
        networkProfile: {
          description: 'Specifies the network interfaces of the virtual machine.',
          properties: {
            networkInterfaces: {
              type: 'array',
              items: {
                properties: {
                  properties: {
                    'x-ms-client-flatten': true,
                    properties: {
                      primary: {
                        type: 'boolean',
                        description: 'Specifies the primary network interface in case the virtual machine has more than 1 network interface.'
                      },
                      deleteOption: {
                        type: 'string',
                        description: 'Specify what happens to the network interface when the VM is deleted',
                        enum: [ 'Delete', 'Detach' ],
                        'x-ms-enum': { name: 'DeleteOptions', modelAsString: true }
                      }
                    },
                    description: 'Describes a network interface reference properties.'
                  }
                },
                allOf: [
                  {
                    properties: {
                      id: { type: 'string', description: 'Resource Id' }
                    },
                    'x-ms-azure-resource': true
                  }
                ],
                description: 'Describes a network interface reference.'
              },
              description: 'Specifies the list of resource Ids for the network interfaces associated with the virtual machine.'
            },
            networkApiVersion: {
              type: 'string',
              description: 'specifies the Microsoft.Network API version used when creating networking resources in the Network Interface Configurations',
              enum: [ '2020-11-01' ],
              'x-ms-enum': { name: 'NetworkApiVersion', modelAsString: true }
            },
            networkInterfaceConfigurations: {
              type: 'array',
              items: {
                properties: {
                  name: {
                    type: 'string',
                    description: 'The network interface configuration name.'
                  },
                  properties: {
                    'x-ms-client-flatten': true,
                    properties: {
                      primary: {
                        type: 'boolean',
                        description: 'Specifies the primary network interface in case the virtual machine has more than 1 network interface.'
                      },
                      deleteOption: {
                        type: 'string',
                        description: 'Specify what happens to the network interface when the VM is deleted',
                        enum: [ 'Delete', 'Detach' ],
                        'x-ms-enum': { name: 'DeleteOptions', modelAsString: true }
                      },
                      enableAcceleratedNetworking: {
                        type: 'boolean',
                        description: 'Specifies whether the network interface is accelerated networking-enabled.'
                      },
                      enableFpga: {
                        type: 'boolean',
                        description: 'Specifies whether the network interface is FPGA networking-enabled.'
                      },
                      enableIPForwarding: {
                        type: 'boolean',
                        description: 'Whether IP forwarding enabled on this NIC.'
                      },
                      networkSecurityGroup: {
                        description: 'The network security group.',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        },
                        'x-ms-azure-resource': true
                      },
                      dnsSettings: {
                        description: 'The dns settings to be applied on the network interfaces.',
                        properties: {
                          dnsServers: {
                            type: 'array',
                            items: { type: 'string' },
                            description: 'List of DNS servers IP addresses'
                          }
                        }
                      },
                      ipConfigurations: {
                        type: 'array',
                        items: {
                          properties: {
                            name: {
                              type: 'string',
                              description: 'The IP configuration name.'
                            },
                            properties: {
                              'x-ms-client-flatten': true,
                              properties: {
                                subnet: {
                                  description: 'Specifies the identifier of the subnet.',
                                  properties: {
                                    id: {
                                      type: 'string',
                                      description: 'Resource Id'
                                    }
                                  },
                                  'x-ms-azure-resource': true
                                },
                                primary: {
                                  type: 'boolean',
                                  description: 'Specifies the primary network interface in case the virtual machine has more than 1 network interface.'
                                },
                                publicIPAddressConfiguration: {
                                  description: 'The publicIPAddressConfiguration.',
                                  properties: {
                                    name: {
                                      type: 'string',
                                      description: 'The publicIP address configuration name.'
                                    },
                                    properties: {
                                      'x-ms-client-flatten': true,
                                      properties: {
                                        idleTimeoutInMinutes: {
                                          type: 'integer',
                                          format: 'int32',
                                          description: 'The idle timeout of the public IP address.'
                                        },
                                        deleteOption: {
                                          type: 'string',
                                          description: 'Specify what happens to the public IP address when the VM is deleted',
                                          enum: [ 'Delete', 'Detach' ],
                                          'x-ms-enum': {
                                            name: 'DeleteOptions',
                                            modelAsString: true
                                          }
                                        },
                                        dnsSettings: {
                                          description: 'The dns settings to be applied on the publicIP addresses .',
                                          properties: {
                                            domainNameLabel: {
                                              type: 'string',
                                              description: 'The Domain name label prefix of the PublicIPAddress resources that will be created. The generated name label is the concatenation of the domain name label and vm network profile unique ID.'
                                            }
                                          },
                                          required: [ 'domainNameLabel' ]
                                        },
                                        ipTags: {
                                          type: 'array',
                                          items: {
                                            properties: {
                                              ipTagType: {
                                                type: 'string',
                                                description: 'IP tag type. Example: FirstPartyUsage.'
                                              },
                                              tag: {
                                                type: 'string',
                                                description: 'IP tag associated with the public IP. Example: SQL, Storage etc.'
                                              }
                                            },
                                            description: 'Contains the IP tag associated with the public IP address.'
                                          },
                                          'x-ms-identifiers': [],
                                          description: 'The list of IP tags associated with the public IP address.'
                                        },
                                        publicIPPrefix: {
                                          description: 'The PublicIPPrefix from which to allocate publicIP addresses.',
                                          properties: {
                                            id: {
                                              type: 'string',
                                              description: 'Resource Id'
                                            }
                                          },
                                          'x-ms-azure-resource': true
                                        },
                                        publicIPAddressVersion: {
                                          type: 'string',
                                          description: "Available from Api-Version 2019-07-01 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4. Possible values are: 'IPv4' and 'IPv6'.",
                                          enum: [ 'IPv4', 'IPv6' ],
                                          'x-ms-enum': {
                                            name: 'IPVersions',
                                            modelAsString: true
                                          }
                                        },
                                        publicIPAllocationMethod: {
                                          type: 'string',
                                          description: 'Specify the public IP allocation type',
                                          enum: [ 'Dynamic', 'Static' ],
                                          'x-ms-enum': {
                                            name: 'PublicIPAllocationMethod',
                                            modelAsString: true
                                          }
                                        }
                                      },
                                      description: "Describes a virtual machines IP Configuration's PublicIPAddress configuration"
                                    },
                                    sku: {
                                      properties: {
                                        name: {
                                          type: 'string',
                                          description: 'Specify public IP sku name',
                                          enum: [ 'Basic', 'Standard' ],
                                          'x-ms-enum': {
                                            name: 'PublicIPAddressSkuName',
                                            modelAsString: true
                                          }
                                        },
                                        tier: {
                                          type: 'string',
                                          description: 'Specify public IP sku tier',
                                          enum: [ 'Regional', 'Global' ],
                                          'x-ms-enum': {
                                            name: 'PublicIPAddressSkuTier',
                                            modelAsString: true
                                          }
                                        }
                                      },
                                      description: 'Describes the public IP Sku. It can only be set with OrchestrationMode as Flexible.'
                                    }
                                  },
                                  required: [ 'name' ]
                                },
                                privateIPAddressVersion: {
                                  type: 'string',
                                  description: "Available from Api-Version 2017-03-30 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.  Possible values are: 'IPv4' and 'IPv6'.",
                                  enum: [ 'IPv4', 'IPv6' ],
                                  'x-ms-enum': {
                                    name: 'IPVersions',
                                    modelAsString: true
                                  }
                                },
                                applicationSecurityGroups: {
                                  type: 'array',
                                  items: {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource Id'
                                      }
                                    },
                                    'x-ms-azure-resource': true
                                  },
                                  description: 'Specifies an array of references to application security group.'
                                },
                                applicationGatewayBackendAddressPools: {
                                  type: 'array',
                                  items: {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource Id'
                                      }
                                    },
                                    'x-ms-azure-resource': true
                                  },
                                  description: 'Specifies an array of references to backend address pools of application gateways. A virtual machine can reference backend address pools of multiple application gateways. Multiple virtual machines cannot use the same application gateway.'
                                },
                                loadBalancerBackendAddressPools: {
                                  type: 'array',
                                  items: {
                                    properties: {
                                      id: {
                                        type: 'string',
                                        description: 'Resource Id'
                                      }
                                    },
                                    'x-ms-azure-resource': true
                                  },
                                  description: 'Specifies an array of references to backend address pools of load balancers. A virtual machine can reference backend address pools of one public and one internal load balancer. [Multiple virtual machines cannot use the same basic sku load balancer].'
                                }
                              },
                              description: 'Describes a virtual machine network interface IP configuration properties.'
                            }
                          },
                          required: [ 'name' ],
                          description: "Describes a virtual machine network profile's IP configuration."
                        },
                        'x-ms-identifiers': [ 'name' ],
                        description: 'Specifies the IP configurations of the network interface.'
                      },
                      dscpConfiguration: {
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        },
                        'x-ms-azure-resource': true
                      }
                    },
                    required: [ 'ipConfigurations' ],
                    description: "Describes a virtual machine network profile's IP configuration."
                  }
                },
                required: [ 'name' ],
                description: 'Describes a virtual machine network interface configurations.'
              },
              'x-ms-identifiers': [ 'name' ],
              description: 'Specifies the networking configurations that will be used to create the virtual machine networking resources.'
            }
          }
        },
        securityProfile: {
          description: 'Specifies the Security related profile settings for the virtual machine.',
          properties: {
            uefiSettings: {
              description: 'Specifies the security settings like secure boot and vTPM used while creating the virtual machine. &lt;br&gt;&lt;br&gt;Minimum api-version: 2020-12-01',
              properties: {
                secureBootEnabled: {
                  type: 'boolean',
                  description: 'Specifies whether secure boot should be enabled on the virtual machine. &lt;br&gt;&lt;br&gt;Minimum api-version: 2020-12-01'
                },
                vTpmEnabled: {
                  type: 'boolean',
                  description: 'Specifies whether vTPM should be enabled on the virtual machine. &lt;br&gt;&lt;br&gt;Minimum api-version: 2020-12-01'
                }
              }
            },
            encryptionAtHost: {
              type: 'boolean',
              description: 'This property can be used by user in the request to enable or disable the Host Encryption for the virtual machine or virtual machine scale set. This will enable the encryption for all the disks including Resource/Temp disk at host itself. &lt;br&gt;&lt;br&gt; Default: The Encryption at host will be disabled unless this property is set to true for the resource.'
            },
            securityType: {
              type: 'string',
              description: 'Specifies the SecurityType of the virtual machine. It has to be set to any specified value to enable UefiSettings. &lt;br&gt;&lt;br&gt; Default: UefiSettings will not be enabled unless this property is set.',
              enum: [ 'TrustedLaunch', 'ConfidentialVM' ],
              'x-ms-enum': { name: 'SecurityTypes', modelAsString: true }
            }
          }
        },
        diagnosticsProfile: {
          description: 'Specifies the boot diagnostic settings state. &lt;br&gt;&lt;br&gt;Minimum api-version: 2015-06-15.',
          properties: {
            bootDiagnostics: {
              description: 'Boot Diagnostics is a debugging feature which allows you to view Console Output and Screenshot to diagnose VM status. &lt;br&gt;**NOTE**: If storageUri is being specified then ensure that the storage account is in the same region and subscription as the VM. &lt;br&gt;&lt;br&gt; You can easily view the output of your console log. &lt;br&gt;&lt;br&gt; Azure also enables you to see a screenshot of the VM from the hypervisor.',
              properties: {
                enabled: {
                  type: 'boolean',
                  description: 'Whether boot diagnostics should be enabled on the Virtual Machine.'
                },
                storageUri: {
                  type: 'string',
                  description: 'Uri of the storage account to use for placing the console output and screenshot. &lt;br&gt;&lt;br&gt;If storageUri is not specified while enabling boot diagnostics, managed storage will be used.'
                }
              }
            }
          }
        },
        availabilitySet: {
          description: 'Specifies information about the availability set that the virtual machine should be assigned to. Virtual machines specified in the same availability set are allocated to different nodes to maximize availability. For more information about availability sets, see [Availability sets overview](https://docs.microsoft.com/azure/virtual-machines/availability-set-overview). &lt;br&gt;&lt;br&gt; For more information on Azure planned maintenance, see [Maintenance and updates for Virtual Machines in Azure](https://docs.microsoft.com/azure/virtual-machines/maintenance-and-updates) &lt;br&gt;&lt;br&gt; Currently, a VM can only be added to availability set at creation time. The availability set to which the VM is being added should be under the same resource group as the availability set resource. An existing VM cannot be added to an availability set. &lt;br&gt;&lt;br&gt;This property cannot exist along with a non-null properties.virtualMachineScaleSet reference.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        virtualMachineScaleSet: {
          description: 'Specifies information about the virtual machine scale set that the virtual machine should be assigned to. Virtual machines specified in the same virtual machine scale set are allocated to different nodes to maximize availability. Currently, a VM can only be added to virtual machine scale set at creation time. An existing VM cannot be added to a virtual machine scale set. &lt;br&gt;&lt;br&gt;This property cannot exist along with a non-null properties.availabilitySet reference. &lt;br&gt;&lt;br&gt;Minimum api‐version: 2019‐03‐01',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        proximityPlacementGroup: {
          description: 'Specifies information about the proximity placement group that the virtual machine should be assigned to. &lt;br&gt;&lt;br&gt;Minimum api-version: 2018-04-01.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        priority: {
          description: 'Specifies the priority for the virtual machine. &lt;br&gt;&lt;br&gt;Minimum api-version: 2019-03-01',
          type: 'string',
          enum: [ 'Regular', 'Low', 'Spot' ],
          'x-ms-enum': { name: 'VirtualMachinePriorityTypes', modelAsString: true }
        },
        evictionPolicy: {
          description: "Specifies the eviction policy for the Azure Spot virtual machine and Azure Spot scale set. &lt;br&gt;&lt;br&gt;For Azure Spot virtual machines, both 'Deallocate' and 'Delete' are supported and the minimum api-version is 2019-03-01. &lt;br&gt;&lt;br&gt;For Azure Spot scale sets, both 'Deallocate' and 'Delete' are supported and the minimum api-version is 2017-10-30-preview.",
          type: 'string',
          enum: [ 'Deallocate', 'Delete' ],
          'x-ms-enum': {
            name: 'VirtualMachineEvictionPolicyTypes',
            modelAsString: true
          }
        },
        billingProfile: {
          description: 'Specifies the billing related details of a Azure Spot virtual machine. &lt;br&gt;&lt;br&gt;Minimum api-version: 2019-03-01.',
          properties: {
            maxPrice: {
              type: 'number',
              format: 'double',
              description: 'Specifies the maximum price you are willing to pay for a Azure Spot VM/VMSS. This price is in US Dollars. &lt;br&gt;&lt;br&gt; This price will be compared with the current Azure Spot price for the VM size. Also, the prices are compared at the time of create/update of Azure Spot VM/VMSS and the operation will only succeed if  the maxPrice is greater than the current Azure Spot price. &lt;br&gt;&lt;br&gt; The maxPrice will also be used for evicting a Azure Spot VM/VMSS if the current Azure Spot price goes beyond the maxPrice after creation of VM/VMSS. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; - Any decimal value greater than zero. Example: 0.01538 &lt;br&gt;&lt;br&gt; -1 – indicates default price to be up-to on-demand. &lt;br&gt;&lt;br&gt; You can set the maxPrice to -1 to indicate that the Azure Spot VM/VMSS should not be evicted for price reasons. Also, the default max price is -1 if it is not provided by you. &lt;br&gt;&lt;br&gt;Minimum api-version: 2019-03-01.'
            }
          }
        },
        host: {
          description: 'Specifies information about the dedicated host that the virtual machine resides in. &lt;br&gt;&lt;br&gt;Minimum api-version: 2018-10-01.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        hostGroup: {
          description: 'Specifies information about the dedicated host group that the virtual machine resides in. &lt;br&gt;&lt;br&gt;Minimum api-version: 2020-06-01. &lt;br&gt;&lt;br&gt;NOTE: User cannot specify both host and hostGroup properties.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The provisioning state, which only appears in the response.'
        },
        instanceView: {
          readOnly: true,
          description: 'The virtual machine instance view.',
          properties: {
            platformUpdateDomain: {
              type: 'integer',
              format: 'int32',
              description: 'Specifies the update domain of the virtual machine.'
            },
            platformFaultDomain: {
              type: 'integer',
              format: 'int32',
              description: 'Specifies the fault domain of the virtual machine.'
            },
            computerName: {
              type: 'string',
              description: 'The computer name assigned to the virtual machine.'
            },
            osName: {
              type: 'string',
              description: 'The Operating System running on the virtual machine.'
            },
            osVersion: {
              type: 'string',
              description: 'The version of Operating System running on the virtual machine.'
            },
            hyperVGeneration: {
              type: 'string',
              description: 'Specifies the HyperVGeneration Type associated with a resource',
              enum: [ 'V1', 'V2' ],
              'x-ms-enum': { name: 'HyperVGenerationType', modelAsString: true }
            },
            rdpThumbPrint: {
              type: 'string',
              description: 'The Remote desktop certificate thumbprint.'
            },
            vmAgent: {
              description: 'The VM Agent running on the virtual machine.',
              properties: {
                vmAgentVersion: {
                  type: 'string',
                  description: 'The VM Agent full version.'
                },
                extensionHandlers: {
                  type: 'array',
                  items: {
                    properties: {
                      type: {
                        type: 'string',
                        description: 'Specifies the type of the extension; an example is "CustomScriptExtension".'
                      },
                      typeHandlerVersion: {
                        type: 'string',
                        description: 'Specifies the version of the script handler.'
                      },
                      status: {
                        description: 'The extension handler status.',
                        properties: {
                          code: {
                            type: 'string',
                            description: 'The status code.'
                          },
                          level: {
                            type: 'string',
                            description: 'The level code.',
                            enum: [ 'Info', 'Warning', 'Error' ],
                            'x-ms-enum': {
                              name: 'StatusLevelTypes',
                              modelAsString: false
                            }
                          },
                          displayStatus: {
                            type: 'string',
                            description: 'The short localizable label for the status.'
                          },
                          message: {
                            type: 'string',
                            description: 'The detailed status message, including for alerts and error messages.'
                          },
                          time: {
                            type: 'string',
                            format: 'date-time',
                            description: 'The time of the status.'
                          }
                        }
                      }
                    },
                    description: 'The instance view of a virtual machine extension handler.'
                  },
                  'x-ms-identifiers': [],
                  description: 'The virtual machine extension handler instance view.'
                },
                statuses: {
                  type: 'array',
                  items: {
                    properties: {
                      code: {
                        type: 'string',
                        description: 'The status code.'
                      },
                      level: {
                        type: 'string',
                        description: 'The level code.',
                        enum: [ 'Info', 'Warning', 'Error' ],
                        'x-ms-enum': {
                          name: 'StatusLevelTypes',
                          modelAsString: false
                        }
                      },
                      displayStatus: {
                        type: 'string',
                        description: 'The short localizable label for the status.'
                      },
                      message: {
                        type: 'string',
                        description: 'The detailed status message, including for alerts and error messages.'
                      },
                      time: {
                        type: 'string',
                        format: 'date-time',
                        description: 'The time of the status.'
                      }
                    },
                    description: 'Instance view status.'
                  },
                  'x-ms-identifiers': [],
                  description: 'The resource status information.'
                }
              }
            },
            maintenanceRedeployStatus: {
              description: 'The Maintenance Operation status on the virtual machine.',
              properties: {
                isCustomerInitiatedMaintenanceAllowed: {
                  type: 'boolean',
                  description: 'True, if customer is allowed to perform Maintenance.'
                },
                preMaintenanceWindowStartTime: {
                  type: 'string',
                  format: 'date-time',
                  description: 'Start Time for the Pre Maintenance Window.'
                },
                preMaintenanceWindowEndTime: {
                  type: 'string',
                  format: 'date-time',
                  description: 'End Time for the Pre Maintenance Window.'
                },
                maintenanceWindowStartTime: {
                  type: 'string',
                  format: 'date-time',
                  description: 'Start Time for the Maintenance Window.'
                },
                maintenanceWindowEndTime: {
                  type: 'string',
                  format: 'date-time',
                  description: 'End Time for the Maintenance Window.'
                },
                lastOperationResultCode: {
                  type: 'string',
                  description: 'The Last Maintenance Operation Result Code.',
                  enum: [
                    'None',
                    'RetryLater',
                    'MaintenanceAborted',
                    'MaintenanceCompleted'
                  ],
                  'x-ms-enum': {
                    name: 'MaintenanceOperationResultCodeTypes',
                    modelAsString: false
                  }
                },
                lastOperationMessage: {
                  type: 'string',
                  description: 'Message returned for the last Maintenance Operation.'
                }
              }
            },
            disks: {
              type: 'array',
              items: {
                properties: {
                  name: { type: 'string', description: 'The disk name.' },
                  encryptionSettings: {
                    type: 'array',
                    items: {
                      properties: {
                        diskEncryptionKey: {
                          description: 'Specifies the location of the disk encryption key, which is a Key Vault Secret.',
                          properties: {
                            secretUrl: {
                              type: 'string',
                              description: 'The URL referencing a secret in a Key Vault.'
                            },
                            sourceVault: {
                              description: 'The relative URL of the Key Vault containing the secret.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource Id'
                                }
                              },
                              'x-ms-azure-resource': true
                            }
                          },
                          required: [ 'secretUrl', 'sourceVault' ]
                        },
                        keyEncryptionKey: {
                          description: 'Specifies the location of the key encryption key in Key Vault.',
                          properties: {
                            keyUrl: {
                              type: 'string',
                              description: 'The URL referencing a key encryption key in Key Vault.'
                            },
                            sourceVault: {
                              description: 'The relative URL of the Key Vault containing the key.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource Id'
                                }
                              },
                              'x-ms-azure-resource': true
                            }
                          },
                          required: [ 'keyUrl', 'sourceVault' ]
                        },
                        enabled: {
                          type: 'boolean',
                          description: 'Specifies whether disk encryption should be enabled on the virtual machine.'
                        }
                      },
                      description: 'Describes a Encryption Settings for a Disk'
                    },
                    'x-ms-identifiers': [ 'diskEncryptionKey/sourceVault/id' ],
                    description: 'Specifies the encryption settings for the OS Disk. &lt;br&gt;&lt;br&gt; Minimum api-version: 2015-06-15'
                  },
                  statuses: {
                    type: 'array',
                    items: {
                      properties: {
                        code: {
                          type: 'string',
                          description: 'The status code.'
                        },
                        level: {
                          type: 'string',
                          description: 'The level code.',
                          enum: [ 'Info', 'Warning', 'Error' ],
                          'x-ms-enum': {
                            name: 'StatusLevelTypes',
                            modelAsString: false
                          }
                        },
                        displayStatus: {
                          type: 'string',
                          description: 'The short localizable label for the status.'
                        },
                        message: {
                          type: 'string',
                          description: 'The detailed status message, including for alerts and error messages.'
                        },
                        time: {
                          type: 'string',
                          format: 'date-time',
                          description: 'The time of the status.'
                        }
                      },
                      description: 'Instance view status.'
                    },
                    'x-ms-identifiers': [],
                    description: 'The resource status information.'
                  }
                },
                description: 'The instance view of the disk.'
              },
              'x-ms-identifiers': [ 'name' ],
              description: 'The virtual machine disk information.'
            },
            extensions: {
              type: 'array',
              items: {
                properties: {
                  name: {
                    type: 'string',
                    description: 'The virtual machine extension name.'
                  },
                  type: {
                    type: 'string',
                    description: 'Specifies the type of the extension; an example is "CustomScriptExtension".'
                  },
                  typeHandlerVersion: {
                    type: 'string',
                    description: 'Specifies the version of the script handler.'
                  },
                  substatuses: {
                    type: 'array',
                    items: {
                      properties: {
                        code: {
                          type: 'string',
                          description: 'The status code.'
                        },
                        level: {
                          type: 'string',
                          description: 'The level code.',
                          enum: [ 'Info', 'Warning', 'Error' ],
                          'x-ms-enum': {
                            name: 'StatusLevelTypes',
                            modelAsString: false
                          }
                        },
                        displayStatus: {
                          type: 'string',
                          description: 'The short localizable label for the status.'
                        },
                        message: {
                          type: 'string',
                          description: 'The detailed status message, including for alerts and error messages.'
                        },
                        time: {
                          type: 'string',
                          format: 'date-time',
                          description: 'The time of the status.'
                        }
                      },
                      description: 'Instance view status.'
                    },
                    'x-ms-identifiers': [],
                    description: 'The resource status information.'
                  },
                  statuses: {
                    type: 'array',
                    items: {
                      properties: {
                        code: {
                          type: 'string',
                          description: 'The status code.'
                        },
                        level: {
                          type: 'string',
                          description: 'The level code.',
                          enum: [ 'Info', 'Warning', 'Error' ],
                          'x-ms-enum': {
                            name: 'StatusLevelTypes',
                            modelAsString: false
                          }
                        },
                        displayStatus: {
                          type: 'string',
                          description: 'The short localizable label for the status.'
                        },
                        message: {
                          type: 'string',
                          description: 'The detailed status message, including for alerts and error messages.'
                        },
                        time: {
                          type: 'string',
                          format: 'date-time',
                          description: 'The time of the status.'
                        }
                      },
                      description: 'Instance view status.'
                    },
                    'x-ms-identifiers': [],
                    description: 'The resource status information.'
                  }
                },
                description: 'The instance view of a virtual machine extension.'
              },
              'x-ms-identifiers': [ 'name', 'type' ],
              description: 'The extensions information.'
            },
            vmHealth: {
              readOnly: true,
              description: 'The health status for the VM.',
              properties: {
                status: {
                  readOnly: true,
                  description: 'The health status information for the VM.',
                  properties: {
                    code: { type: 'string', description: 'The status code.' },
                    level: {
                      type: 'string',
                      description: 'The level code.',
                      enum: [ 'Info', 'Warning', 'Error' ],
                      'x-ms-enum': {
                        name: 'StatusLevelTypes',
                        modelAsString: false
                      }
                    },
                    displayStatus: {
                      type: 'string',
                      description: 'The short localizable label for the status.'
                    },
                    message: {
                      type: 'string',
                      description: 'The detailed status message, including for alerts and error messages.'
                    },
                    time: {
                      type: 'string',
                      format: 'date-time',
                      description: 'The time of the status.'
                    }
                  }
                }
              }
            },
            bootDiagnostics: {
              description: 'Boot Diagnostics is a debugging feature which allows you to view Console Output and Screenshot to diagnose VM status. &lt;br&gt;&lt;br&gt; You can easily view the output of your console log. &lt;br&gt;&lt;br&gt; Azure also enables you to see a screenshot of the VM from the hypervisor.',
              properties: {
                consoleScreenshotBlobUri: {
                  readOnly: true,
                  type: 'string',
                  description: 'The console screenshot blob URI. &lt;br&gt;&lt;br&gt;NOTE: This will **not** be set if boot diagnostics is currently enabled with managed storage.'
                },
                serialConsoleLogBlobUri: {
                  readOnly: true,
                  type: 'string',
                  description: 'The serial console log blob Uri. &lt;br&gt;&lt;br&gt;NOTE: This will **not** be set if boot diagnostics is currently enabled with managed storage.'
                },
                status: {
                  readOnly: true,
                  description: 'The boot diagnostics status information for the VM. &lt;br&gt;&lt;br&gt; NOTE: It will be set only if there are errors encountered in enabling boot diagnostics.',
                  properties: {
                    code: { type: 'string', description: 'The status code.' },
                    level: {
                      type: 'string',
                      description: 'The level code.',
                      enum: [ 'Info', 'Warning', 'Error' ],
                      'x-ms-enum': {
                        name: 'StatusLevelTypes',
                        modelAsString: false
                      }
                    },
                    displayStatus: {
                      type: 'string',
                      description: 'The short localizable label for the status.'
                    },
                    message: {
                      type: 'string',
                      description: 'The detailed status message, including for alerts and error messages.'
                    },
                    time: {
                      type: 'string',
                      format: 'date-time',
                      description: 'The time of the status.'
                    }
                  }
                }
              }
            },
            assignedHost: {
              type: 'string',
              readOnly: true,
              description: 'Resource id of the dedicated host, on which the virtual machine is allocated through automatic placement, when the virtual machine is associated with a dedicated host group that has automatic placement enabled. &lt;br&gt;&lt;br&gt;Minimum api-version: 2020-06-01.'
            },
            statuses: {
              type: 'array',
              items: {
                properties: {
                  code: { type: 'string', description: 'The status code.' },
                  level: {
                    type: 'string',
                    description: 'The level code.',
                    enum: [ 'Info', 'Warning', 'Error' ],
                    'x-ms-enum': { name: 'StatusLevelTypes', modelAsString: false }
                  },
                  displayStatus: {
                    type: 'string',
                    description: 'The short localizable label for the status.'
                  },
                  message: {
                    type: 'string',
                    description: 'The detailed status message, including for alerts and error messages.'
                  },
                  time: {
                    type: 'string',
                    format: 'date-time',
                    description: 'The time of the status.'
                  }
                },
                description: 'Instance view status.'
              },
              'x-ms-identifiers': [],
              description: 'The resource status information.'
            },
            patchStatus: {
              description: '[Preview Feature] The status of virtual machine patch operations.',
              properties: {
                availablePatchSummary: {
                  description: 'The available patch summary of the latest assessment operation for the virtual machine.',
                  properties: {
                    status: {
                      type: 'string',
                      readOnly: true,
                      description: 'The overall success or failure status of the operation. It remains "InProgress" until the operation completes. At that point it will become "Unknown", "Failed", "Succeeded", or "CompletedWithWarnings."',
                      enum: [
                        'Unknown',
                        'InProgress',
                        'Failed',
                        'Succeeded',
                        'CompletedWithWarnings'
                      ],
                      'x-ms-enum': {
                        name: 'PatchOperationStatus',
                        modelAsString: true
                      }
                    },
                    assessmentActivityId: {
                      type: 'string',
                      readOnly: true,
                      description: 'The activity ID of the operation that produced this result. It is used to correlate across CRP and extension logs.'
                    },
                    rebootPending: {
                      type: 'boolean',
                      readOnly: true,
                      description: 'The overall reboot status of the VM. It will be true when partially installed patches require a reboot to complete installation but the reboot has not yet occurred.'
                    },
                    criticalAndSecurityPatchCount: {
                      type: 'integer',
                      readOnly: true,
                      format: 'int32',
                      description: 'The number of critical or security patches that have been detected as available and not yet installed.'
                    },
                    otherPatchCount: {
                      type: 'integer',
                      readOnly: true,
                      format: 'int32',
                      description: 'The number of all available patches excluding critical and security.'
                    },
                    startTime: {
                      type: 'string',
                      readOnly: true,
                      format: 'date-time',
                      description: 'The UTC timestamp when the operation began.'
                    },
                    lastModifiedTime: {
                      type: 'string',
                      readOnly: true,
                      format: 'date-time',
                      description: 'The UTC timestamp when the operation began.'
                    },
                    error: {
                      readOnly: true,
                      description: 'The errors that were encountered during execution of the operation. The details array contains the list of them.',
                      properties: {
                        details: {
                          type: 'array',
                          items: {
                            properties: {
                              code: {
                                type: 'string',
                                description: 'The error code.'
                              },
                              target: {
                                type: 'string',
                                description: 'The target of the particular error.'
                              },
                              message: {
                                type: 'string',
                                description: 'The error message.'
                              }
                            },
                            description: 'Api error base.'
                          },
                          'x-ms-identifiers': [ 'message', 'target' ],
                          description: 'The Api error details'
                        },
                        innererror: {
                          description: 'The Api inner error',
                          properties: {
                            exceptiontype: {
                              type: 'string',
                              description: 'The exception type.'
                            },
                            errordetail: {
                              type: 'string',
                              description: 'The internal error message or exception dump.'
                            }
                          }
                        },
                        code: {
                          type: 'string',
                          description: 'The error code.'
                        },
                        target: {
                          type: 'string',
                          description: 'The target of the particular error.'
                        },
                        message: {
                          type: 'string',
                          description: 'The error message.'
                        }
                      }
                    }
                  }
                },
                lastPatchInstallationSummary: {
                  description: 'The installation summary of the latest installation operation for the virtual machine.',
                  properties: {
                    status: {
                      type: 'string',
                      readOnly: true,
                      description: 'The overall success or failure status of the operation. It remains "InProgress" until the operation completes. At that point it will become "Unknown", "Failed", "Succeeded", or "CompletedWithWarnings."',
                      enum: [
                        'Unknown',
                        'InProgress',
                        'Failed',
                        'Succeeded',
                        'CompletedWithWarnings'
                      ],
                      'x-ms-enum': {
                        name: 'PatchOperationStatus',
                        modelAsString: true
                      }
                    },
                    installationActivityId: {
                      type: 'string',
                      readOnly: true,
                      description: 'The activity ID of the operation that produced this result. It is used to correlate across CRP and extension logs.'
                    },
                    maintenanceWindowExceeded: {
                      type: 'boolean',
                      readOnly: true,
                      description: 'Describes whether the operation ran out of time before it completed all its intended actions'
                    },
                    notSelectedPatchCount: {
                      type: 'integer',
                      readOnly: true,
                      format: 'int32',
                      description: "The number of all available patches but not going to be installed because it didn't match a classification or inclusion list entry."
                    },
                    excludedPatchCount: {
                      type: 'integer',
                      readOnly: true,
                      format: 'int32',
                      description: 'The number of all available patches but excluded explicitly by a customer-specified exclusion list match.'
                    },
                    pendingPatchCount: {
                      type: 'integer',
                      readOnly: true,
                      format: 'int32',
                      description: 'The number of all available patches expected to be installed over the course of the patch installation operation.'
                    },
                    installedPatchCount: {
                      type: 'integer',
                      readOnly: true,
                      format: 'int32',
                      description: 'The count of patches that successfully installed.'
                    },
                    failedPatchCount: {
                      type: 'integer',
                      readOnly: true,
                      format: 'int32',
                      description: 'The count of patches that failed installation.'
                    },
                    startTime: {
                      type: 'string',
                      readOnly: true,
                      format: 'date-time',
                      description: 'The UTC timestamp when the operation began.'
                    },
                    lastModifiedTime: {
                      type: 'string',
                      readOnly: true,
                      format: 'date-time',
                      description: 'The UTC timestamp when the operation began.'
                    },
                    error: {
                      readOnly: true,
                      description: 'The errors that were encountered during execution of the operation. The details array contains the list of them.',
                      properties: {
                        details: {
                          type: 'array',
                          items: {
                            properties: {
                              code: {
                                type: 'string',
                                description: 'The error code.'
                              },
                              target: {
                                type: 'string',
                                description: 'The target of the particular error.'
                              },
                              message: {
                                type: 'string',
                                description: 'The error message.'
                              }
                            },
                            description: 'Api error base.'
                          },
                          'x-ms-identifiers': [ 'message', 'target' ],
                          description: 'The Api error details'
                        },
                        innererror: {
                          description: 'The Api inner error',
                          properties: {
                            exceptiontype: {
                              type: 'string',
                              description: 'The exception type.'
                            },
                            errordetail: {
                              type: 'string',
                              description: 'The internal error message or exception dump.'
                            }
                          }
                        },
                        code: {
                          type: 'string',
                          description: 'The error code.'
                        },
                        target: {
                          type: 'string',
                          description: 'The target of the particular error.'
                        },
                        message: {
                          type: 'string',
                          description: 'The error message.'
                        }
                      }
                    }
                  }
                },
                configurationStatuses: {
                  description: 'The enablement status of the specified patchMode',
                  readOnly: true,
                  type: 'array',
                  items: {
                    properties: {
                      code: {
                        type: 'string',
                        description: 'The status code.'
                      },
                      level: {
                        type: 'string',
                        description: 'The level code.',
                        enum: [ 'Info', 'Warning', 'Error' ],
                        'x-ms-enum': {
                          name: 'StatusLevelTypes',
                          modelAsString: false
                        }
                      },
                      displayStatus: {
                        type: 'string',
                        description: 'The short localizable label for the status.'
                      },
                      message: {
                        type: 'string',
                        description: 'The detailed status message, including for alerts and error messages.'
                      },
                      time: {
                        type: 'string',
                        format: 'date-time',
                        description: 'The time of the status.'
                      }
                    },
                    description: 'Instance view status.'
                  },
                  'x-ms-identifiers': []
                }
              }
            }
          }
        },
        licenseType: {
          type: 'string',
          description: 'Specifies that the image or disk that is being used was licensed on-premises. &lt;br&gt;&lt;br&gt; Possible values for Windows Server operating system are: &lt;br&gt;&lt;br&gt; Windows_Client &lt;br&gt;&lt;br&gt; Windows_Server &lt;br&gt;&lt;br&gt; Possible values for Linux Server operating system are: &lt;br&gt;&lt;br&gt; RHEL_BYOS (for RHEL) &lt;br&gt;&lt;br&gt; SLES_BYOS (for SUSE) &lt;br&gt;&lt;br&gt; For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing) &lt;br&gt;&lt;br&gt; [Azure Hybrid Use Benefit for Linux Server](https://docs.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux) &lt;br&gt;&lt;br&gt; Minimum api-version: 2015-06-15'
        },
        vmId: {
          readOnly: true,
          type: 'string',
          description: 'Specifies the VM unique ID which is a 128-bits identifier that is encoded and stored in all Azure IaaS VMs SMBIOS and can be read using platform BIOS commands.'
        },
        extensionsTimeBudget: {
          type: 'string',
          description: 'Specifies the time alloted for all extensions to start. The time duration should be between 15 minutes and 120 minutes (inclusive) and should be specified in ISO 8601 format. The default value is 90 minutes (PT1H30M). &lt;br&gt;&lt;br&gt; Minimum api-version: 2020-06-01'
        },
        platformFaultDomain: {
          type: 'integer',
          format: 'int32',
          description: "Specifies the scale set logical fault domain into which the Virtual Machine will be created. By default, the Virtual Machine will by automatically assigned to a fault domain that best maintains balance across available fault domains.&lt;br&gt;&lt;li&gt;This is applicable only if the 'virtualMachineScaleSet' property of this Virtual Machine is set.&lt;li&gt;The Virtual Machine Scale Set that is referenced, must have 'platformFaultDomainCount' &amp;gt; 1.&lt;li&gt;This property cannot be updated once the Virtual Machine is created.&lt;li&gt;Fault domain assignment can be viewed in the Virtual Machine Instance View.&lt;br&gt;&lt;br&gt;Minimum api‐version: 2020‐12‐01"
        },
        scheduledEventsProfile: {
          description: 'Specifies Scheduled Event related configurations.',
          type: 'object',
          properties: {
            terminateNotificationProfile: {
              description: 'Specifies Terminate Scheduled Event related configurations.',
              type: 'object',
              properties: {
                notBeforeTimeout: {
                  type: 'string',
                  description: 'Configurable length of time a Virtual Machine being deleted will have to potentially approve the Terminate Scheduled Event before the event is auto approved (timed out). The configuration must be specified in ISO 8601 format, the default value is 5 minutes (PT5M)'
                },
                enable: {
                  type: 'boolean',
                  description: 'Specifies whether the Terminate Scheduled event is enabled or disabled.'
                }
              }
            }
          }
        },
        userData: {
          type: 'string',
          description: 'UserData for the VM, which must be base-64 encoded. Customer should not pass any secrets in here. &lt;br&gt;&lt;br&gt;Minimum api-version: 2021-03-01'
        },
        capacityReservation: {
          description: 'Specifies information about the capacity reservation that is used to allocate virtual machine. &lt;br&gt;&lt;br&gt;Minimum api-version: 2021-04-01.',
          type: 'object',
          properties: {
            capacityReservationGroup: {
              description: 'Specifies the capacity reservation group resource id that should be used for allocating the virtual machine or scaleset vm instances provided enough capacity has been reserved. Please refer to https://aka.ms/CapacityReservation for more details.',
              properties: { id: { type: 'string', description: 'Resource Id' } },
              'x-ms-azure-resource': true
            }
          }
        },
        applicationProfile: {
          description: 'Specifies the gallery applications that should be made available to the VM/VMSS',
          type: 'object',
          properties: {
            galleryApplications: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  tags: {
                    type: 'string',
                    description: 'Optional, Specifies a passthrough value for more generic context.'
                  },
                  order: {
                    type: 'integer',
                    format: 'int32',
                    description: 'Optional, Specifies the order in which the packages have to be installed'
                  },
                  packageReferenceId: {
                    type: 'string',
                    description: 'Specifies the GalleryApplicationVersion resource id on the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{application}/versions/{version}'
                  },
                  configurationReference: {
                    type: 'string',
                    description: 'Optional, Specifies the uri to an azure blob that will replace the default configuration for the package if provided'
                  },
                  treatFailureAsDeploymentFailure: {
                    type: 'boolean',
                    description: 'Optional, If true, any failure for any operation in the VmApplication will fail the deployment'
                  },
                  enableAutomaticUpgrade: {
                    type: 'boolean',
                    description: 'If set to true, when a new Gallery Application version is available in PIR/SIG, it will be automatically updated for the VM/VMSS'
                  }
                },
                required: [ 'packageReferenceId' ],
                description: 'Specifies the required information to reference a compute gallery application version'
              },
              'x-ms-identifiers': [ 'packageReferenceId' ],
              description: 'Specifies the gallery applications that should be made available to the VM/VMSS'
            }
          }
        },
        timeCreated: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'Specifies the time at which the Virtual Machine resource was created.&lt;br&gt;&lt;br&gt;Minimum api-version: 2022-03-01.'
        }
      },
      description: 'Describes the properties of a Virtual Machine.'
    },
    resources: {
      readOnly: true,
      type: 'array',
      items: {
        properties: {
          properties: {
            'x-ms-client-flatten': true,
            properties: {
              forceUpdateTag: {
                type: 'string',
                description: 'How the extension handler should be forced to update even if the extension configuration has not changed.'
              },
              publisher: {
                type: 'string',
                description: 'The name of the extension handler publisher.'
              },
              type: {
                type: 'string',
                description: 'Specifies the type of the extension; an example is "CustomScriptExtension".'
              },
              typeHandlerVersion: {
                type: 'string',
                description: 'Specifies the version of the script handler.'
              },
              autoUpgradeMinorVersion: {
                type: 'boolean',
                description: 'Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.'
              },
              enableAutomaticUpgrade: {
                type: 'boolean',
                description: 'Indicates whether the extension should be automatically upgraded by the platform if there is a newer version of the extension available.'
              },
              settings: {
                type: 'object',
                description: 'Json formatted public settings for the extension.'
              },
              protectedSettings: {
                type: 'object',
                description: 'The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.'
              },
              provisioningState: {
                readOnly: true,
                type: 'string',
                description: 'The provisioning state, which only appears in the response.'
              },
              instanceView: {
                description: 'The virtual machine extension instance view.',
                properties: {
                  name: {
                    type: 'string',
                    description: 'The virtual machine extension name.'
                  },
                  type: {
                    type: 'string',
                    description: 'Specifies the type of the extension; an example is "CustomScriptExtension".'
                  },
                  typeHandlerVersion: {
                    type: 'string',
                    description: 'Specifies the version of the script handler.'
                  },
                  substatuses: {
                    type: 'array',
                    items: {
                      properties: {
                        code: {
                          type: 'string',
                          description: 'The status code.'
                        },
                        level: {
                          type: 'string',
                          description: 'The level code.',
                          enum: [ 'Info', 'Warning', 'Error' ],
                          'x-ms-enum': {
                            name: 'StatusLevelTypes',
                            modelAsString: false
                          }
                        },
                        displayStatus: {
                          type: 'string',
                          description: 'The short localizable label for the status.'
                        },
                        message: {
                          type: 'string',
                          description: 'The detailed status message, including for alerts and error messages.'
                        },
                        time: {
                          type: 'string',
                          format: 'date-time',
                          description: 'The time of the status.'
                        }
                      },
                      description: 'Instance view status.'
                    },
                    'x-ms-identifiers': [],
                    description: 'The resource status information.'
                  },
                  statuses: {
                    type: 'array',
                    items: {
                      properties: {
                        code: {
                          type: 'string',
                          description: 'The status code.'
                        },
                        level: {
                          type: 'string',
                          description: 'The level code.',
                          enum: [ 'Info', 'Warning', 'Error' ],
                          'x-ms-enum': {
                            name: 'StatusLevelTypes',
                            modelAsString: false
                          }
                        },
                        displayStatus: {
                          type: 'string',
                          description: 'The short localizable label for the status.'
                        },
                        message: {
                          type: 'string',
                          description: 'The detailed status message, including for alerts and error messages.'
                        },
                        time: {
                          type: 'string',
                          format: 'date-time',
                          description: 'The time of the status.'
                        }
                      },
                      description: 'Instance view status.'
                    },
                    'x-ms-identifiers': [],
                    description: 'The resource status information.'
                  }
                }
              },
              suppressFailures: {
                type: 'boolean',
                description: 'Indicates whether failures stemming from the extension will be suppressed (Operational failures such as not connecting to the VM will not be suppressed regardless of this value). The default is false.'
              },
              protectedSettingsFromKeyVault: {
                type: 'object',
                description: 'The extensions protected settings that are passed by reference, and consumed from key vault'
              }
            },
            description: 'Describes the properties of a Virtual Machine Extension.'
          }
        },
        allOf: [
          {
            type: 'object',
            description: 'The Resource model definition with location property as optional.',
            properties: {
              location: { type: 'string', description: 'Resource location' },
              id: {
                readOnly: true,
                type: 'string',
                description: 'Resource Id'
              },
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
              tags: {
                type: 'object',
                additionalProperties: { type: 'string' },
                description: 'Resource tags'
              }
            },
            'x-ms-azure-resource': true
          }
        ],
        description: 'Describes a Virtual Machine Extension.'
      },
      description: 'The virtual machine child extension resources.'
    },
    identity: {
      description: 'The identity of the virtual machine, if configured.',
      properties: {
        principalId: {
          readOnly: true,
          type: 'string',
          description: 'The principal id of virtual machine identity. This property will only be provided for a system assigned identity.'
        },
        tenantId: {
          readOnly: true,
          type: 'string',
          description: 'The tenant id associated with the virtual machine. This property will only be provided for a system assigned identity.'
        },
        type: {
          type: 'string',
          description: "The type of identity used for the virtual machine. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
          enum: [
            'SystemAssigned',
            'UserAssigned',
            'SystemAssigned, UserAssigned',
            'None'
          ],
          'x-ms-enum': { name: 'ResourceIdentityType', modelAsString: false }
        },
        userAssignedIdentities: {
          description: "The list of user identities associated with the Virtual Machine. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
          type: 'object',
          additionalProperties: {
            type: 'object',
            'x-ms-client-name': 'userAssignedIdentitiesValue',
            properties: {
              principalId: {
                readOnly: true,
                type: 'string',
                description: 'The principal id of user assigned identity.'
              },
              clientId: {
                readOnly: true,
                type: 'string',
                description: 'The client id of user assigned identity.'
              }
            }
          }
        }
      }
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'The virtual machine zones.'
    },
    extendedLocation: {
      description: 'The extended location of the Virtual Machine.',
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
  description: 'Describes a Virtual Machine.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/2022-03-01/virtualMachine.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
