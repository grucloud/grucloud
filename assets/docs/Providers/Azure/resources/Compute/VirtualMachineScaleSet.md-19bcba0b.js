// docs/Providers/Azure/resources/Compute/VirtualMachineScaleSet.md
var frontmatter = {
	"id": "VirtualMachineScaleSet",
	"title": "VirtualMachineScaleSet"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Create a scale set with password authentication.",
				"id": "create-a-scale-set-with-password-authentication",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with ssh authentication.",
				"id": "create-a-scale-set-with-ssh-authentication",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with premium storage.",
				"id": "create-a-scale-set-with-premium-storage",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with empty data disks on each vm.",
				"id": "create-a-scale-set-with-empty-data-disks-on-each-vm",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with an azure load balancer.",
				"id": "create-a-scale-set-with-an-azure-load-balancer",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with an azure application gateway.",
				"id": "create-a-scale-set-with-an-azure-application-gateway",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with boot diagnostics.",
				"id": "create-a-scale-set-with-boot-diagnostics",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with managed boot diagnostics.",
				"id": "create-a-scale-set-with-managed-boot-diagnostics",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with a marketplace image plan.",
				"id": "create-a-scale-set-with-a-marketplace-image-plan",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set from a custom image.",
				"id": "create-a-scale-set-from-a-custom-image",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a platform-image scale set with unmanaged os disks.",
				"id": "create-a-platform-image-scale-set-with-unmanaged-os-disks",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a custom-image scale set from an unmanaged generalized os image.",
				"id": "create-a-custom-image-scale-set-from-an-unmanaged-generalized-os-image",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with virtual machines in different zones.",
				"id": "create-a-scale-set-with-virtual-machines-in-different-zones",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with ephemeral os disks.",
				"id": "create-a-scale-set-with-ephemeral-os-disks",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with terminate scheduled events enabled.",
				"id": "create-a-scale-set-with-terminate-scheduled-events-enabled",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with automatic repairs enabled",
				"id": "create-a-scale-set-with-automatic-repairs-enabled",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with DiskEncryptionSet resource in os disk and data disk.",
				"id": "create-a-scale-set-with-disk-encryption-set-resource-in-os-disk-and-data-disk",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with ephemeral os disks using placement property.",
				"id": "create-a-scale-set-with-ephemeral-os-disks-using-placement-property",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with extension time budget.",
				"id": "create-a-scale-set-with-extension-time-budget",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with Host Encryption using encryptionAtHost property.",
				"id": "create-a-scale-set-with-host-encryption-using-encryption-at-host-property",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with Fpga Network Interfaces.",
				"id": "create-a-scale-set-with-fpga-network-interfaces",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with Uefi Settings of secureBoot and vTPM.",
				"id": "create-a-scale-set-with-uefi-settings-of-secure-boot-and-v-tpm",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set from a generalized shared image.",
				"id": "create-a-scale-set-from-a-generalized-shared-image",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set from a specialized shared image.",
				"id": "create-a-scale-set-from-a-specialized-shared-image",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with userData.",
				"id": "create-a-scale-set-with-user-data",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with Application Profile",
				"id": "create-a-scale-set-with-application-profile",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with scaleInPolicy.",
				"id": "create-a-scale-set-with-scale-in-policy",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a VMSS with an extension that has suppressFailures enabled",
				"id": "create-a-vmss-with-an-extension-that-has-suppress-failures-enabled",
				"level": 3,
				"children": []
			},
			{
				"value": "Create or update a scale set with capacity reservation.",
				"id": "create-or-update-a-scale-set-with-capacity-reservation",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with spot restore policy",
				"id": "create-a-scale-set-with-spot-restore-policy",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a VMSS with an extension with protectedSettingsFromKeyVault",
				"id": "create-a-vmss-with-an-extension-with-protected-settings-from-key-vault",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with vm size properties",
				"id": "create-a-scale-set-with-vm-size-properties",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a scale set with SecurityType as ConfidentialVM",
				"id": "create-a-scale-set-with-security-type-as-confidential-vm",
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
var contentHtml = `<h1 id="virtual-machine-scale-set">VirtualMachineScaleSet</h1>
<p>Provides a <strong>VirtualMachineScaleSet</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-scale-set-with-password-authentication">Create a scale set with password authentication.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-ssh-authentication">Create a scale set with ssh authentication.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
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
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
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
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-premium-storage">Create a scale set with premium storage.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-empty-data-disks-on-each-vm">Create a scale set with empty data disks on each vm.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D2_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
              diskSizeGB: 512,
            },
            dataDisks: [
              { diskSizeGB: 1023, createOption: &quot;Empty&quot;, lun: 0 },
              { diskSizeGB: 1023, createOption: &quot;Empty&quot;, lun: 1 },
            ],
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D2_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
              <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">512</span>,
            },
            <span class="hljs-attr">dataDisks</span>: [
              { <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">1023</span>, <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span>, <span class="hljs-attr">lun</span>: <span class="hljs-number">0</span> },
              { <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">1023</span>, <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span>, <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span> },
            ],
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-an-azure-load-balancer">Create a scale set with an azure load balancer.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                        publicIPAddressConfiguration: {
                          name: &quot;{vmss-name}&quot;,
                          properties: { publicIPAddressVersion: &quot;IPv4&quot; },
                        },
                        loadBalancerInboundNatPools: [
                          {
                            id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/loadBalancers/{existing-load-balancer-name}/inboundNatPools/{existing-nat-pool-name}&quot;,
                          },
                        ],
                        loadBalancerBackendAddressPools: [
                          {
                            id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/loadBalancers/{existing-load-balancer-name}/backendAddressPools/{existing-backend-address-pool-name}&quot;,
                          },
                        ],
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                        <span class="hljs-attr">publicIPAddressConfiguration</span>: {
                          <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                          <span class="hljs-attr">properties</span>: { <span class="hljs-attr">publicIPAddressVersion</span>: <span class="hljs-string">"IPv4"</span> },
                        },
                        <span class="hljs-attr">loadBalancerInboundNatPools</span>: [
                          {
                            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/loadBalancers/{existing-load-balancer-name}/inboundNatPools/{existing-nat-pool-name}"</span>,
                          },
                        ],
                        <span class="hljs-attr">loadBalancerBackendAddressPools</span>: [
                          {
                            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/loadBalancers/{existing-load-balancer-name}/backendAddressPools/{existing-backend-address-pool-name}"</span>,
                          },
                        ],
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-an-azure-application-gateway">Create a scale set with an azure application gateway.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        applicationGatewayBackendAddressPools: [
                          {
                            id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/applicationGateways/{existing-application-gateway-name}/backendAddressPools/{existing-backend-address-pool-name}&quot;,
                          },
                        ],
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">applicationGatewayBackendAddressPools</span>: [
                          {
                            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/applicationGateways/{existing-application-gateway-name}/backendAddressPools/{existing-backend-address-pool-name}"</span>,
                          },
                        ],
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-boot-diagnostics">Create a scale set with boot diagnostics.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          diagnosticsProfile: {
            bootDiagnostics: {
              storageUri:
                &quot;http://{existing-storage-account-name}.blob.core.windows.net&quot;,
              enabled: true,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">diagnosticsProfile</span>: {
            <span class="hljs-attr">bootDiagnostics</span>: {
              <span class="hljs-attr">storageUri</span>:
                <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net"</span>,
              <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-managed-boot-diagnostics">Create a scale set with managed boot diagnostics.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          diagnosticsProfile: { bootDiagnostics: { enabled: true } },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">diagnosticsProfile</span>: { <span class="hljs-attr">bootDiagnostics</span>: { <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span> } },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-a-marketplace-image-plan">Create a scale set with a marketplace image plan.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
      },
      plan: {
        publisher: &quot;microsoft-ads&quot;,
        product: &quot;windows-data-science-vm&quot;,
        name: &quot;windows2016&quot;,
      },
      location: &quot;westus&quot;,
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
      },
      <span class="hljs-attr">plan</span>: {
        <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
        <span class="hljs-attr">product</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
        <span class="hljs-attr">name</span>: <span class="hljs-string">"windows2016"</span>,
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-from-a-custom-image">Create a scale set from a custom image.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
          storageProfile: {
            imageReference: {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/images/{existing-custom-image-name}&quot;,
            },
            osDisk: {
              caching: &quot;ReadWrite&quot;,
              managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
              createOption: &quot;FromImage&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
          <span class="hljs-attr">storageProfile</span>: {
            <span class="hljs-attr">imageReference</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/images/{existing-custom-image-name}"</span>,
            },
            <span class="hljs-attr">osDisk</span>: {
              <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
              <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-platform-image-scale-set-with-unmanaged-os-disks">Create a platform-image scale set with unmanaged os disks.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
          storageProfile: {
            imageReference: {
              sku: &quot;2016-Datacenter&quot;,
              publisher: &quot;MicrosoftWindowsServer&quot;,
              version: &quot;latest&quot;,
              offer: &quot;WindowsServer&quot;,
            },
            osDisk: {
              caching: &quot;ReadWrite&quot;,
              createOption: &quot;FromImage&quot;,
              name: &quot;osDisk&quot;,
              vhdContainers: [
                &quot;http://{existing-storage-account-name-0}.blob.core.windows.net/vhdContainer&quot;,
                &quot;http://{existing-storage-account-name-1}.blob.core.windows.net/vhdContainer&quot;,
                &quot;http://{existing-storage-account-name-2}.blob.core.windows.net/vhdContainer&quot;,
                &quot;http://{existing-storage-account-name-3}.blob.core.windows.net/vhdContainer&quot;,
                &quot;http://{existing-storage-account-name-4}.blob.core.windows.net/vhdContainer&quot;,
              ],
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
          <span class="hljs-attr">storageProfile</span>: {
            <span class="hljs-attr">imageReference</span>: {
              <span class="hljs-attr">sku</span>: <span class="hljs-string">"2016-Datacenter"</span>,
              <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
              <span class="hljs-attr">version</span>: <span class="hljs-string">"latest"</span>,
              <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
            },
            <span class="hljs-attr">osDisk</span>: {
              <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
              <span class="hljs-attr">name</span>: <span class="hljs-string">"osDisk"</span>,
              <span class="hljs-attr">vhdContainers</span>: [
                <span class="hljs-string">"http://{existing-storage-account-name-0}.blob.core.windows.net/vhdContainer"</span>,
                <span class="hljs-string">"http://{existing-storage-account-name-1}.blob.core.windows.net/vhdContainer"</span>,
                <span class="hljs-string">"http://{existing-storage-account-name-2}.blob.core.windows.net/vhdContainer"</span>,
                <span class="hljs-string">"http://{existing-storage-account-name-3}.blob.core.windows.net/vhdContainer"</span>,
                <span class="hljs-string">"http://{existing-storage-account-name-4}.blob.core.windows.net/vhdContainer"</span>,
              ],
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-custom-image-scale-set-from-an-unmanaged-generalized-os-image">Create a custom-image scale set from an unmanaged generalized os image.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
          storageProfile: {
            osDisk: {
              caching: &quot;ReadWrite&quot;,
              image: {
                uri: &quot;http://{existing-storage-account-name}.blob.core.windows.net/{existing-container-name}/{existing-generalized-os-image-blob-name}.vhd&quot;,
              },
              createOption: &quot;FromImage&quot;,
              name: &quot;osDisk&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
          <span class="hljs-attr">storageProfile</span>: {
            <span class="hljs-attr">osDisk</span>: {
              <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
              <span class="hljs-attr">image</span>: {
                <span class="hljs-attr">uri</span>: <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net/{existing-container-name}/{existing-generalized-os-image-blob-name}.vhd"</span>,
              },
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
              <span class="hljs-attr">name</span>: <span class="hljs-string">"osDisk"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-virtual-machines-in-different-zones">Create a scale set with virtual machines in different zones.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 2, name: &quot;Standard_A1_v2&quot; },
      location: &quot;centralus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
              diskSizeGB: 512,
            },
            dataDisks: [
              { diskSizeGB: 1023, createOption: &quot;Empty&quot;, lun: 0 },
              { diskSizeGB: 1023, createOption: &quot;Empty&quot;, lun: 1 },
            ],
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Automatic&quot; },
      },
      zones: [&quot;1&quot;, &quot;3&quot;],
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">2</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_A1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"centralus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
              <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">512</span>,
            },
            <span class="hljs-attr">dataDisks</span>: [
              { <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">1023</span>, <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span>, <span class="hljs-attr">lun</span>: <span class="hljs-number">0</span> },
              { <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">1023</span>, <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span>, <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span> },
            ],
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Automatic"</span> },
      },
      <span class="hljs-attr">zones</span>: [<span class="hljs-string">"1"</span>, <span class="hljs-string">"3"</span>],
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-ephemeral-os-disks">Create a scale set with ephemeral os disks.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_DS1_v2&quot; },
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
      },
      plan: {
        publisher: &quot;microsoft-ads&quot;,
        product: &quot;windows-data-science-vm&quot;,
        name: &quot;windows2016&quot;,
      },
      location: &quot;westus&quot;,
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_DS1_v2"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
      },
      <span class="hljs-attr">plan</span>: {
        <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
        <span class="hljs-attr">product</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
        <span class="hljs-attr">name</span>: <span class="hljs-string">"windows2016"</span>,
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-terminate-scheduled-events-enabled">Create a scale set with terminate scheduled events enabled.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
          scheduledEventsProfile: {
            terminateNotificationProfile: {
              enable: true,
              notBeforeTimeout: &quot;PT5M&quot;,
            },
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
          <span class="hljs-attr">scheduledEventsProfile</span>: {
            <span class="hljs-attr">terminateNotificationProfile</span>: {
              <span class="hljs-attr">enable</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">notBeforeTimeout</span>: <span class="hljs-string">"PT5M"</span>,
            },
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-automatic-repairs-enabled">Create a scale set with automatic repairs enabled</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
        automaticRepairsPolicy: { enabled: true, gracePeriod: &quot;PT10M&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
        <span class="hljs-attr">automaticRepairsPolicy</span>: { <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">gracePeriod</span>: <span class="hljs-string">"PT10M"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-disk-encryption-set-resource-in-os-disk-and-data-disk">Create a scale set with DiskEncryptionSet resource in os disk and data disk.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_DS1_v2&quot; },
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
            ],
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
      },
      location: &quot;westus&quot;,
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_DS1_v2"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
            ],
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-ephemeral-os-disks-using-placement-property">Create a scale set with ephemeral os disks using placement property.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_DS1_v2&quot; },
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
      },
      plan: {
        publisher: &quot;microsoft-ads&quot;,
        product: &quot;windows-data-science-vm&quot;,
        name: &quot;windows2016&quot;,
      },
      location: &quot;westus&quot;,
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_DS1_v2"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
      },
      <span class="hljs-attr">plan</span>: {
        <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
        <span class="hljs-attr">product</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
        <span class="hljs-attr">name</span>: <span class="hljs-string">"windows2016"</span>,
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-extension-time-budget">Create a scale set with extension time budget.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          diagnosticsProfile: {
            bootDiagnostics: {
              storageUri:
                &quot;http://{existing-storage-account-name}.blob.core.windows.net&quot;,
              enabled: true,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          extensionProfile: {
            extensions: [
              {
                name: &quot;{extension-name}&quot;,
                properties: {
                  autoUpgradeMinorVersion: false,
                  publisher: &quot;{extension-Publisher}&quot;,
                  type: &quot;{extension-Type}&quot;,
                  typeHandlerVersion: &quot;{handler-version}&quot;,
                  settings: {},
                },
              },
            ],
            extensionsTimeBudget: &quot;PT1H20M&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">diagnosticsProfile</span>: {
            <span class="hljs-attr">bootDiagnostics</span>: {
              <span class="hljs-attr">storageUri</span>:
                <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net"</span>,
              <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">extensionProfile</span>: {
            <span class="hljs-attr">extensions</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{extension-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">autoUpgradeMinorVersion</span>: <span class="hljs-literal">false</span>,
                  <span class="hljs-attr">publisher</span>: <span class="hljs-string">"{extension-Publisher}"</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">"{extension-Type}"</span>,
                  <span class="hljs-attr">typeHandlerVersion</span>: <span class="hljs-string">"{handler-version}"</span>,
                  <span class="hljs-attr">settings</span>: {},
                },
              },
            ],
            <span class="hljs-attr">extensionsTimeBudget</span>: <span class="hljs-string">"PT1H20M"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-host-encryption-using-encryption-at-host-property">Create a scale set with Host Encryption using encryptionAtHost property.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_DS1_v2&quot; },
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
            },
          },
          securityProfile: { encryptionAtHost: true },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
      },
      plan: {
        publisher: &quot;microsoft-ads&quot;,
        product: &quot;windows-data-science-vm&quot;,
        name: &quot;windows2016&quot;,
      },
      location: &quot;westus&quot;,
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_DS1_v2"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
            },
          },
          <span class="hljs-attr">securityProfile</span>: { <span class="hljs-attr">encryptionAtHost</span>: <span class="hljs-literal">true</span> },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
      },
      <span class="hljs-attr">plan</span>: {
        <span class="hljs-attr">publisher</span>: <span class="hljs-string">"microsoft-ads"</span>,
        <span class="hljs-attr">product</span>: <span class="hljs-string">"windows-data-science-vm"</span>,
        <span class="hljs-attr">name</span>: <span class="hljs-string">"windows2016"</span>,
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-fpga-network-interfaces">Create a scale set with Fpga Network Interfaces.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
          storageProfile: {
            imageReference: {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/images/{existing-custom-image-name}&quot;,
            },
            osDisk: {
              caching: &quot;ReadWrite&quot;,
              managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
              createOption: &quot;FromImage&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
              {
                name: &quot;{fpgaNic-Name}&quot;,
                properties: {
                  primary: false,
                  enableAcceleratedNetworking: false,
                  enableIPForwarding: false,
                  enableFpga: true,
                  ipConfigurations: [
                    {
                      name: &quot;{fpgaNic-Name}&quot;,
                      properties: {
                        primary: true,
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-fpga-subnet-name}&quot;,
                        },
                        privateIPAddressVersion: &quot;IPv4&quot;,
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
          <span class="hljs-attr">storageProfile</span>: {
            <span class="hljs-attr">imageReference</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/images/{existing-custom-image-name}"</span>,
            },
            <span class="hljs-attr">osDisk</span>: {
              <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
              <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{fpgaNic-Name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">false</span>,
                  <span class="hljs-attr">enableAcceleratedNetworking</span>: <span class="hljs-literal">false</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">false</span>,
                  <span class="hljs-attr">enableFpga</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{fpgaNic-Name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-fpga-subnet-name}"</span>,
                        },
                        <span class="hljs-attr">privateIPAddressVersion</span>: <span class="hljs-string">"IPv4"</span>,
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-uefi-settings-of-secure-boot-and-v-tpm">Create a scale set with Uefi Settings of secureBoot and vTPM.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D2s_v3&quot; },
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
            },
          },
          securityProfile: {
            uefiSettings: { secureBootEnabled: true, vTpmEnabled: true },
            securityType: &quot;TrustedLaunch&quot;,
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
      },
      location: &quot;westus&quot;,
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D2s_v3"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
            },
          },
          <span class="hljs-attr">securityProfile</span>: {
            <span class="hljs-attr">uefiSettings</span>: { <span class="hljs-attr">secureBootEnabled</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">vTpmEnabled</span>: <span class="hljs-literal">true</span> },
            <span class="hljs-attr">securityType</span>: <span class="hljs-string">"TrustedLaunch"</span>,
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-from-a-generalized-shared-image">Create a scale set from a generalized shared image.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
          storageProfile: {
            imageReference: {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/galleries/mySharedGallery/images/mySharedImage&quot;,
            },
            osDisk: {
              caching: &quot;ReadWrite&quot;,
              managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
              createOption: &quot;FromImage&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
          <span class="hljs-attr">storageProfile</span>: {
            <span class="hljs-attr">imageReference</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/galleries/mySharedGallery/images/mySharedImage"</span>,
            },
            <span class="hljs-attr">osDisk</span>: {
              <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
              <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-from-a-specialized-shared-image">Create a scale set from a specialized shared image.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
          storageProfile: {
            imageReference: {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/galleries/mySharedGallery/images/mySharedImage&quot;,
            },
            osDisk: {
              caching: &quot;ReadWrite&quot;,
              managedDisk: { storageAccountType: &quot;Standard_LRS&quot; },
              createOption: &quot;FromImage&quot;,
            },
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
          <span class="hljs-attr">storageProfile</span>: {
            <span class="hljs-attr">imageReference</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/galleries/mySharedGallery/images/mySharedImage"</span>,
            },
            <span class="hljs-attr">osDisk</span>: {
              <span class="hljs-attr">caching</span>: <span class="hljs-string">"ReadWrite"</span>,
              <span class="hljs-attr">managedDisk</span>: { <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span> },
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-user-data">Create a scale set with userData.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        upgradePolicy: { mode: &quot;Manual&quot; },
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          userData: &quot;RXhhbXBsZSBVc2VyRGF0YQ==&quot;,
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">userData</span>: <span class="hljs-string">"RXhhbXBsZSBVc2VyRGF0YQ=="</span>,
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-application-profile">Create a scale set with Application Profile</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
                treatFailureAsDeploymentFailure: true,
                enableAutomaticUpgrade: false,
              },
              {
                packageReferenceId:
                  &quot;/subscriptions/32c17a9e-aa7b-4ba5-a45b-e324116b6fdg/resourceGroups/myresourceGroupName3/providers/Microsoft.Compute/galleries/myGallery2/applications/MyApplication2/versions/1.1&quot;,
              },
            ],
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
                <span class="hljs-attr">treatFailureAsDeploymentFailure</span>: <span class="hljs-literal">true</span>,
                <span class="hljs-attr">enableAutomaticUpgrade</span>: <span class="hljs-literal">false</span>,
              },
              {
                <span class="hljs-attr">packageReferenceId</span>:
                  <span class="hljs-string">"/subscriptions/32c17a9e-aa7b-4ba5-a45b-e324116b6fdg/resourceGroups/myresourceGroupName3/providers/Microsoft.Compute/galleries/myGallery2/applications/MyApplication2/versions/1.1"</span>,
              },
            ],
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-scale-in-policy">Create a scale set with scaleInPolicy.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
        scaleInPolicy: { rules: [&quot;OldestVM&quot;], forceDeletion: true },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
        <span class="hljs-attr">scaleInPolicy</span>: { <span class="hljs-attr">rules</span>: [<span class="hljs-string">"OldestVM"</span>], <span class="hljs-attr">forceDeletion</span>: <span class="hljs-literal">true</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-vmss-with-an-extension-that-has-suppress-failures-enabled">Create a VMSS with an extension that has suppressFailures enabled</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          diagnosticsProfile: {
            bootDiagnostics: {
              storageUri:
                &quot;http://{existing-storage-account-name}.blob.core.windows.net&quot;,
              enabled: true,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          extensionProfile: {
            extensions: [
              {
                name: &quot;{extension-name}&quot;,
                properties: {
                  autoUpgradeMinorVersion: false,
                  publisher: &quot;{extension-Publisher}&quot;,
                  type: &quot;{extension-Type}&quot;,
                  typeHandlerVersion: &quot;{handler-version}&quot;,
                  settings: {},
                  suppressFailures: true,
                },
              },
            ],
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">diagnosticsProfile</span>: {
            <span class="hljs-attr">bootDiagnostics</span>: {
              <span class="hljs-attr">storageUri</span>:
                <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net"</span>,
              <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">extensionProfile</span>: {
            <span class="hljs-attr">extensions</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{extension-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">autoUpgradeMinorVersion</span>: <span class="hljs-literal">false</span>,
                  <span class="hljs-attr">publisher</span>: <span class="hljs-string">"{extension-Publisher}"</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">"{extension-Type}"</span>,
                  <span class="hljs-attr">typeHandlerVersion</span>: <span class="hljs-string">"{handler-version}"</span>,
                  <span class="hljs-attr">settings</span>: {},
                  <span class="hljs-attr">suppressFailures</span>: <span class="hljs-literal">true</span>,
                },
              },
            ],
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-or-update-a-scale-set-with-capacity-reservation">Create or update a scale set with capacity reservation.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_DS1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
          capacityReservation: {
            capacityReservationGroup: {
              id: &quot;subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/CapacityReservationGroups/{crgName}&quot;,
            },
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_DS1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
          <span class="hljs-attr">capacityReservation</span>: {
            <span class="hljs-attr">capacityReservationGroup</span>: {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/CapacityReservationGroups/{crgName}"</span>,
            },
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-spot-restore-policy">Create a scale set with spot restore policy</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 2, name: &quot;Standard_A8m_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
          priority: &quot;Spot&quot;,
          evictionPolicy: &quot;Deallocate&quot;,
          billingProfile: { maxPrice: -1 },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
        spotRestorePolicy: { enabled: true, restoreTimeout: &quot;PT1H&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">2</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_A8m_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
          <span class="hljs-attr">priority</span>: <span class="hljs-string">"Spot"</span>,
          <span class="hljs-attr">evictionPolicy</span>: <span class="hljs-string">"Deallocate"</span>,
          <span class="hljs-attr">billingProfile</span>: { <span class="hljs-attr">maxPrice</span>: -<span class="hljs-number">1</span> },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
        <span class="hljs-attr">spotRestorePolicy</span>: { <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">restoreTimeout</span>: <span class="hljs-string">"PT1H"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-vmss-with-an-extension-with-protected-settings-from-key-vault">Create a VMSS with an extension with protectedSettingsFromKeyVault</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          diagnosticsProfile: {
            bootDiagnostics: {
              storageUri:
                &quot;http://{existing-storage-account-name}.blob.core.windows.net&quot;,
              enabled: true,
            },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          extensionProfile: {
            extensions: [
              {
                name: &quot;{extension-name}&quot;,
                properties: {
                  autoUpgradeMinorVersion: false,
                  publisher: &quot;{extension-Publisher}&quot;,
                  type: &quot;{extension-Type}&quot;,
                  typeHandlerVersion: &quot;{handler-version}&quot;,
                  settings: {},
                  protectedSettingsFromKeyVault: {
                    sourceVault: {
                      id: &quot;/subscriptions/a53f7094-a16c-47af-abe4-b05c05d0d79a/resourceGroups/myResourceGroup/providers/Microsoft.KeyVault/vaults/kvName&quot;,
                    },
                    secretUrl:
                      &quot;https://kvName.vault.azure.net/secrets/secretName/79b88b3a6f5440ffb2e73e44a0db712e&quot;,
                  },
                },
              },
            ],
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">diagnosticsProfile</span>: {
            <span class="hljs-attr">bootDiagnostics</span>: {
              <span class="hljs-attr">storageUri</span>:
                <span class="hljs-string">"http://{existing-storage-account-name}.blob.core.windows.net"</span>,
              <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
            },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">extensionProfile</span>: {
            <span class="hljs-attr">extensions</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{extension-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">autoUpgradeMinorVersion</span>: <span class="hljs-literal">false</span>,
                  <span class="hljs-attr">publisher</span>: <span class="hljs-string">"{extension-Publisher}"</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">"{extension-Type}"</span>,
                  <span class="hljs-attr">typeHandlerVersion</span>: <span class="hljs-string">"{handler-version}"</span>,
                  <span class="hljs-attr">settings</span>: {},
                  <span class="hljs-attr">protectedSettingsFromKeyVault</span>: {
                    <span class="hljs-attr">sourceVault</span>: {
                      <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/a53f7094-a16c-47af-abe4-b05c05d0d79a/resourceGroups/myResourceGroup/providers/Microsoft.KeyVault/vaults/kvName"</span>,
                    },
                    <span class="hljs-attr">secretUrl</span>:
                      <span class="hljs-string">"https://kvName.vault.azure.net/secrets/secretName/79b88b3a6f5440ffb2e73e44a0db712e"</span>,
                  },
                },
              },
            ],
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-vm-size-properties">Create a scale set with vm size properties</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_D1_v2&quot; },
      location: &quot;westus&quot;,
      properties: {
        overprovision: true,
        upgradePolicy: { mode: &quot;Manual&quot; },
        virtualMachineProfile: {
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
              createOption: &quot;FromImage&quot;,
            },
          },
          userData: &quot;RXhhbXBsZSBVc2VyRGF0YQ==&quot;,
          hardwareProfile: {
            vmSizeProperties: { vCPUsAvailable: 1, vCPUsPerCore: 1 },
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D1_v2"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">userData</span>: <span class="hljs-string">"RXhhbXBsZSBVc2VyRGF0YQ=="</span>,
          <span class="hljs-attr">hardwareProfile</span>: {
            <span class="hljs-attr">vmSizeProperties</span>: { <span class="hljs-attr">vCPUsAvailable</span>: <span class="hljs-number">1</span>, <span class="hljs-attr">vCPUsPerCore</span>: <span class="hljs-number">1</span> },
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
    }),
  },
];

</code></pre>
<h3 id="create-a-scale-set-with-security-type-as-confidential-vm">Create a scale set with SecurityType as ConfidentialVM</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSet&quot;,
    properties: () => ({
      sku: { tier: &quot;Standard&quot;, capacity: 3, name: &quot;Standard_DC2as_v5&quot; },
      properties: {
        overprovision: true,
        virtualMachineProfile: {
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
                securityProfile: { securityEncryptionType: &quot;VMGuestStateOnly&quot; },
              },
              createOption: &quot;FromImage&quot;,
            },
          },
          securityProfile: {
            uefiSettings: { secureBootEnabled: true, vTpmEnabled: true },
            securityType: &quot;ConfidentialVM&quot;,
          },
          osProfile: {
            computerNamePrefix: &quot;{vmss-name}&quot;,
            adminUsername: &quot;{your-username}&quot;,
            adminPassword: &quot;{your-password}&quot;,
          },
          networkProfile: {
            networkInterfaceConfigurations: [
              {
                name: &quot;{vmss-name}&quot;,
                properties: {
                  primary: true,
                  enableIPForwarding: true,
                  ipConfigurations: [
                    {
                      name: &quot;{vmss-name}&quot;,
                      properties: {
                        subnet: {
                          id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}&quot;,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        upgradePolicy: { mode: &quot;Manual&quot; },
      },
      location: &quot;westus&quot;,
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
      subnets: [&quot;mySubnet&quot;],
      loadBalancer: &quot;myLoadBalancer&quot;,
      applicationGateways: [&quot;myApplicationGateway&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">3</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_DC2as_v5"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">overprovision</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">virtualMachineProfile</span>: {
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
                <span class="hljs-attr">securityProfile</span>: { <span class="hljs-attr">securityEncryptionType</span>: <span class="hljs-string">"VMGuestStateOnly"</span> },
              },
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            },
          },
          <span class="hljs-attr">securityProfile</span>: {
            <span class="hljs-attr">uefiSettings</span>: { <span class="hljs-attr">secureBootEnabled</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">vTpmEnabled</span>: <span class="hljs-literal">true</span> },
            <span class="hljs-attr">securityType</span>: <span class="hljs-string">"ConfidentialVM"</span>,
          },
          <span class="hljs-attr">osProfile</span>: {
            <span class="hljs-attr">computerNamePrefix</span>: <span class="hljs-string">"{vmss-name}"</span>,
            <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"{your-username}"</span>,
            <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"{your-password}"</span>,
          },
          <span class="hljs-attr">networkProfile</span>: {
            <span class="hljs-attr">networkInterfaceConfigurations</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">ipConfigurations</span>: [
                    {
                      <span class="hljs-attr">name</span>: <span class="hljs-string">"{vmss-name}"</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">subnet</span>: {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/{existing-virtual-network-name}/subnets/{existing-subnet-name}"</span>,
                        },
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
        <span class="hljs-attr">upgradePolicy</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"Manual"</span> },
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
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
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">loadBalancer</span>: <span class="hljs-string">"myLoadBalancer"</span>,
      <span class="hljs-attr">applicationGateways</span>: [<span class="hljs-string">"myApplicationGateway"</span>],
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
<li><a href="../Network/Subnet.md">Subnet</a></li>
<li><a href="../Network/LoadBalancer.md">LoadBalancer</a></li>
<li><a href="../Network/ApplicationGateway.md">ApplicationGateway</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    sku: {
      description: 'The virtual machine scale set sku.',
      properties: {
        name: { type: 'string', description: 'The sku name.' },
        tier: {
          type: 'string',
          description: 'Specifies the tier of virtual machines in a scale set.<br /><br /> Possible Values:<br /><br /> **Standard**<br /><br /> **Basic**'
        },
        capacity: {
          type: 'integer',
          format: 'int64',
          description: 'Specifies the number of virtual machines in the scale set.'
        }
      }
    },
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
        upgradePolicy: {
          description: 'The upgrade policy.',
          properties: {
            mode: {
              type: 'string',
              description: 'Specifies the mode of an upgrade to virtual machines in the scale set.<br /><br /> Possible values are:<br /><br /> **Manual** - You  control the application of updates to virtual machines in the scale set. You do this by using the manualUpgrade action.<br /><br /> **Automatic** - All virtual machines in the scale set are  automatically updated at the same time.',
              enum: [ 'Automatic', 'Manual', 'Rolling' ],
              'x-ms-enum': { name: 'UpgradeMode', modelAsString: false }
            },
            rollingUpgradePolicy: {
              description: 'The configuration parameters used while performing a rolling upgrade.',
              properties: {
                maxBatchInstancePercent: {
                  type: 'integer',
                  format: 'int32',
                  minimum: 5,
                  maximum: 100,
                  description: 'The maximum percent of total virtual machine instances that will be upgraded simultaneously by the rolling upgrade in one batch. As this is a maximum, unhealthy instances in previous or future batches can cause the percentage of instances in a batch to decrease to ensure higher reliability. The default value for this parameter is 20%.'
                },
                maxUnhealthyInstancePercent: {
                  type: 'integer',
                  format: 'int32',
                  minimum: 5,
                  maximum: 100,
                  description: 'The maximum percentage of the total virtual machine instances in the scale set that can be simultaneously unhealthy, either as a result of being upgraded, or by being found in an unhealthy state by the virtual machine health checks before the rolling upgrade aborts. This constraint will be checked prior to starting any batch. The default value for this parameter is 20%.'
                },
                maxUnhealthyUpgradedInstancePercent: {
                  type: 'integer',
                  format: 'int32',
                  minimum: 0,
                  maximum: 100,
                  description: 'The maximum percentage of upgraded virtual machine instances that can be found to be in an unhealthy state. This check will happen after each batch is upgraded. If this percentage is ever exceeded, the rolling update aborts. The default value for this parameter is 20%.'
                },
                pauseTimeBetweenBatches: {
                  type: 'string',
                  description: 'The wait time between completing the update for all virtual machines in one batch and starting the next batch. The time duration should be specified in ISO 8601 format. The default value is 0 seconds (PT0S).'
                },
                enableCrossZoneUpgrade: {
                  type: 'boolean',
                  description: 'Allow VMSS to ignore AZ boundaries when constructing upgrade batches. Take into consideration the Update Domain and maxBatchInstancePercent to determine the batch size.'
                },
                prioritizeUnhealthyInstances: {
                  type: 'boolean',
                  description: 'Upgrade all unhealthy instances in a scale set before any healthy instances.'
                }
              }
            },
            automaticOSUpgradePolicy: {
              description: 'Configuration parameters used for performing automatic OS Upgrade.',
              properties: {
                enableAutomaticOSUpgrade: {
                  type: 'boolean',
                  description: 'Indicates whether OS upgrades should automatically be applied to scale set instances in a rolling fashion when a newer version of the OS image becomes available. Default value is false. <br><br> If this is set to true for Windows based scale sets, [enableAutomaticUpdates](https://docs.microsoft.com/dotnet/api/microsoft.azure.management.compute.models.windowsconfiguration.enableautomaticupdates?view=azure-dotnet) is automatically set to false and cannot be set to true.'
                },
                disableAutomaticRollback: {
                  type: 'boolean',
                  description: 'Whether OS image rollback feature should be disabled. Default value is false.'
                },
                useRollingUpgradePolicy: {
                  type: 'boolean',
                  description: 'Indicates whether rolling upgrade policy should be used during Auto OS Upgrade. Default value is false. Auto OS Upgrade will fallback to the default policy if no policy is defined on the VMSS.'
                }
              }
            }
          }
        },
        automaticRepairsPolicy: {
          description: 'Policy for automatic repairs.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Specifies whether automatic repairs should be enabled on the virtual machine scale set. The default value is false.'
            },
            gracePeriod: {
              type: 'string',
              description: 'The amount of time for which automatic repairs are suspended due to a state change on VM. The grace time starts after the state change has completed. This helps avoid premature or accidental repairs. The time duration should be specified in ISO 8601 format. The minimum allowed grace period is 10 minutes (PT10M), which is also the default value. The maximum allowed grace period is 90 minutes (PT90M).'
            },
            repairAction: {
              type: 'string',
              description: 'Type of repair action (replace, restart, reimage) that will be used for repairing unhealthy virtual machines in the scale set. Default value is replace.',
              enum: [ 'Replace', 'Restart', 'Reimage' ],
              'x-ms-enum': { name: 'RepairAction', modelAsString: true }
            }
          }
        },
        virtualMachineProfile: {
          description: 'The virtual machine profile.',
          properties: {
            osProfile: {
              description: 'Specifies the operating system settings for the virtual machines in the scale set.',
              properties: {
                computerNamePrefix: {
                  type: 'string',
                  description: 'Specifies the computer name prefix for all of the virtual machines in the scale set. Computer name prefixes must be 1 to 15 characters long.'
                },
                adminUsername: {
                  type: 'string',
                  description: 'Specifies the name of the administrator account. <br><br> **Windows-only restriction:** Cannot end in &quot;.&quot; <br><br> **Disallowed values:** &quot;administrator&quot;, &quot;admin&quot;, &quot;user&quot;, &quot;user1&quot;, &quot;test&quot;, &quot;user2&quot;, &quot;test1&quot;, &quot;user3&quot;, &quot;admin1&quot;, &quot;1&quot;, &quot;123&quot;, &quot;a&quot;, &quot;actuser&quot;, &quot;adm&quot;, &quot;admin2&quot;, &quot;aspnet&quot;, &quot;backup&quot;, &quot;console&quot;, &quot;david&quot;, &quot;guest&quot;, &quot;john&quot;, &quot;owner&quot;, &quot;root&quot;, &quot;server&quot;, &quot;sql&quot;, &quot;support&quot;, &quot;support_388945a0&quot;, &quot;sys&quot;, &quot;test2&quot;, &quot;test3&quot;, &quot;user4&quot;, &quot;user5&quot;. <br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length (Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters'
                },
                adminPassword: {
                  type: 'string',
                  description: 'Specifies the password of the administrator account. <br><br> **Minimum-length (Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters <br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length (Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\\\W_]) <br><br> **Disallowed values:** &quot;abc@123&quot;, &quot;P@\$\$w0rd&quot;, &quot;P@ssw0rd&quot;, &quot;P@ssword123&quot;, &quot;Pa\$\$word&quot;, &quot;pass@word1&quot;, &quot;Password!&quot;, &quot;Password1&quot;, &quot;Password22&quot;, &quot;iloveyou!&quot; <br><br> For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) <br><br> For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
                  'x-ms-secret': true
                },
                customData: {
                  type: 'string',
                  description: 'Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the Virtual Machine. The maximum length of the binary array is 65535 bytes. <br><br> For using cloud-init for your VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/linux/using-cloud-init)'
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
                            'x-ms-enum': {
                              name: 'SettingNames',
                              modelAsString: false
                            }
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
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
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
                  description: 'Specifies set of certificates that should be installed onto the virtual machines in the scale set. To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).'
                },
                allowExtensionOperations: {
                  type: 'boolean',
                  description: 'Specifies whether extension operations should be allowed on the virtual machine scale set. <br><br>This may only be set to False when no extensions are present on the virtual machine scale set.'
                }
              }
            },
            storageProfile: {
              description: 'Specifies the storage settings for the virtual machine disks.',
              properties: {
                imageReference: {
                  description: 'Specifies information about the image to use. You can specify information about platform images, marketplace images, or virtual machine images. This element is required when you want to use a platform image, marketplace image, or virtual machine image, but is not used in other creation operations.',
                  properties: {
                    publisher: {
                      type: 'string',
                      description: 'The image publisher.'
                    },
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
                  description: 'Specifies information about the operating system disk used by the virtual machines in the scale set. <br><br> For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).',
                  properties: {
                    name: { type: 'string', description: 'The disk name.' },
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
                      description: 'Specifies how the virtual machines in the scale set should be created.<br><br> The only allowed value is: **FromImage** \\\\u2013 This value is used when you are using an image to create the virtual machine. If you are using a platform image, you also use the imageReference element described above. If you are using a marketplace image, you  also use the plan element previously described.',
                      type: 'string',
                      enum: [ 'FromImage', 'Empty', 'Attach' ],
                      'x-ms-enum': {
                        name: 'DiskCreateOptionTypes',
                        modelAsString: true
                      }
                    },
                    diffDiskSettings: {
                      description: 'Specifies the ephemeral disk Settings for the operating system disk used by the virtual machine scale set.',
                      properties: {
                        option: {
                          description: 'Specifies the ephemeral disk settings for operating system disk.',
                          type: 'string',
                          enum: [ 'Local' ],
                          'x-ms-enum': {
                            name: 'DiffDiskOptions',
                            modelAsString: true
                          }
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
                    diskSizeGB: {
                      type: 'integer',
                      format: 'int32',
                      description: 'Specifies the size of the operating system disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. <br><br> This value cannot be larger than 1023 GB'
                    },
                    osType: {
                      type: 'string',
                      description: 'This property allows you to specify the type of the OS that is included in the disk if creating a VM from user-image or a specialized VHD. <br><br> Possible values are: <br><br> **Windows** <br><br> **Linux**',
                      enum: [ 'Windows', 'Linux' ],
                      'x-ms-enum': {
                        name: 'OperatingSystemTypes',
                        modelAsString: false
                      }
                    },
                    image: {
                      description: 'Specifies information about the unmanaged user image to base the scale set on.',
                      properties: {
                        uri: {
                          type: 'string',
                          description: &quot;Specifies the virtual hard disk's uri.&quot;
                        }
                      }
                    },
                    vhdContainers: {
                      type: 'array',
                      items: { type: 'string' },
                      description: 'Specifies the container urls that are used to store operating system disks for the scale set.'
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
                      }
                    },
                    deleteOption: {
                      description: 'Specifies whether OS Disk should be deleted or detached upon VMSS Flex deletion (This feature is available for VMSS with Flexible OrchestrationMode only). <br><br> Possible values: <br><br> **Delete** If this value is used, the OS disk is deleted when VMSS Flex VM is deleted.<br><br> **Detach** If this value is used, the OS disk is retained after VMSS Flex VM is deleted. <br><br> The default value is set to **Delete**. For an Ephemeral OS Disk, the default value is set to **Delete**. User cannot change the delete option for Ephemeral OS Disk.',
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
                      name: { type: 'string', description: 'The disk name.' },
                      lun: {
                        type: 'integer',
                        format: 'int32',
                        description: 'Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.'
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
                        description: 'The create option.',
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
                        }
                      },
                      diskIOPSReadWrite: {
                        type: 'integer',
                        format: 'int64',
                        description: 'Specifies the Read-Write IOPS for the managed disk. Should be used only when StorageAccountType is UltraSSD_LRS. If not specified, a default value would be assigned based on diskSizeGB.'
                      },
                      diskMBpsReadWrite: {
                        type: 'integer',
                        format: 'int64',
                        description: 'Specifies the bandwidth in MB per second for the managed disk. Should be used only when StorageAccountType is UltraSSD_LRS. If not specified, a default value would be assigned based on diskSizeGB.'
                      },
                      deleteOption: {
                        description: 'Specifies whether data disk should be deleted or detached upon VMSS Flex deletion (This feature is available for VMSS with Flexible OrchestrationMode only).<br><br> Possible values: <br><br> **Delete** If this value is used, the data disk is deleted when the VMSS Flex VM is deleted.<br><br> **Detach** If this value is used, the data disk is retained after VMSS Flex VM is deleted.<br><br> The default value is set to **Delete**.',
                        type: 'string',
                        enum: [ 'Delete', 'Detach' ],
                        'x-ms-enum': {
                          name: 'DiskDeleteOptionTypes',
                          modelAsString: true
                        }
                      }
                    },
                    required: [ 'lun', 'createOption' ],
                    description: 'Describes a virtual machine scale set data disk.'
                  },
                  'x-ms-identifiers': [ 'name', 'lun' ],
                  description: 'Specifies the parameters that are used to add data disks to the virtual machines in the scale set. <br><br> For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).'
                }
              }
            },
            networkProfile: {
              description: 'Specifies properties of the network interfaces of the virtual machines in the scale set.',
              properties: {
                healthProbe: {
                  description: &quot;A reference to a load balancer probe used to determine the health of an instance in the virtual machine scale set. The reference will be in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/probes/{probeName}'.&quot;,
                  properties: {
                    id: {
                      type: 'string',
                      description: 'The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...'
                    }
                  }
                },
                networkInterfaceConfigurations: {
                  type: 'array',
                  items: {
                    properties: {
                      name: {
                        type: 'string',
                        description: 'The network configuration name.'
                      },
                      properties: {
                        'x-ms-client-flatten': true,
                        properties: {
                          primary: {
                            type: 'boolean',
                            description: 'Specifies the primary network interface in case the virtual machine has more than 1 network interface.'
                          },
                          enableAcceleratedNetworking: {
                            type: 'boolean',
                            description: 'Specifies whether the network interface is accelerated networking-enabled.'
                          },
                          enableFpga: {
                            type: 'boolean',
                            description: 'Specifies whether the network interface is FPGA networking-enabled.'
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
                                          description: 'The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...'
                                        }
                                      }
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
                                            dnsSettings: {
                                              description: 'The dns settings to be applied on the publicIP addresses .',
                                              properties: {
                                                domainNameLabel: {
                                                  type: 'string',
                                                  description: 'The Domain name label.The concatenation of the domain name label and vm index will be the domain name labels of the PublicIPAddress resources that will be created'
                                                }
                                              },
                                              required: [ 'domainNameLabel' ]
                                            },
                                            ipTags: {
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  ipTagType: [Object],
                                                  tag: [Object]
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
                                                name: 'IPVersion',
                                                modelAsString: true
                                              }
                                            },
                                            deleteOption: {
                                              type: 'string',
                                              description: 'Specify what happens to the public IP when the VM is deleted',
                                              enum: [ 'Delete', 'Detach' ],
                                              'x-ms-enum': {
                                                name: 'DeleteOptions',
                                                modelAsString: true
                                              }
                                            }
                                          },
                                          description: &quot;Describes a virtual machines scale set IP Configuration's PublicIPAddress configuration&quot;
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
                                        name: 'IPVersion',
                                        modelAsString: true
                                      }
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
                                      description: 'Specifies an array of references to backend address pools of application gateways. A scale set can reference backend address pools of multiple application gateways. Multiple scale sets cannot use the same application gateway.'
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
                                      description: 'Specifies an array of references to backend address pools of load balancers. A scale set can reference backend address pools of one public and one internal load balancer. Multiple scale sets cannot use the same basic sku load balancer.'
                                    },
                                    loadBalancerInboundNatPools: {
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
                                      description: 'Specifies an array of references to inbound Nat pools of the load balancers. A scale set can reference inbound nat pools of one public and one internal load balancer. Multiple scale sets cannot use the same basic sku load balancer.'
                                    }
                                  },
                                  description: &quot;Describes a virtual machine scale set network profile's IP configuration properties.&quot;
                                }
                              },
                              required: [ 'name' ],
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
                              ],
                              description: &quot;Describes a virtual machine scale set network profile's IP configuration.&quot;
                            },
                            description: 'Specifies the IP configurations of the network interface.'
                          },
                          enableIPForwarding: {
                            type: 'boolean',
                            description: 'Whether IP forwarding enabled on this NIC.'
                          },
                          deleteOption: {
                            type: 'string',
                            description: 'Specify what happens to the network interface when the VM is deleted',
                            enum: [ 'Delete', 'Detach' ],
                            'x-ms-enum': {
                              name: 'DeleteOptions',
                              modelAsString: true
                            }
                          }
                        },
                        required: [ 'ipConfigurations' ],
                        description: &quot;Describes a virtual machine scale set network profile's IP configuration.&quot;
                      }
                    },
                    required: [ 'name' ],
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
                    ],
                    description: &quot;Describes a virtual machine scale set network profile's network configurations.&quot;
                  },
                  description: 'The list of network configurations.'
                },
                networkApiVersion: {
                  type: 'string',
                  description: &quot;specifies the Microsoft.Network API version used when creating networking resources in the Network Interface Configurations for Virtual Machine Scale Set with orchestration mode 'Flexible'&quot;,
                  enum: [ '2020-11-01' ],
                  'x-ms-enum': { name: 'NetworkApiVersion', modelAsString: true }
                }
              }
            },
            securityProfile: {
              description: 'Specifies the Security related profile settings for the virtual machines in the scale set.',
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
            extensionProfile: {
              description: 'Specifies a collection of settings for extensions installed on virtual machines in the scale set.',
              properties: {
                extensions: {
                  type: 'array',
                  items: {
                    properties: {
                      name: {
                        type: 'string',
                        description: 'The name of the extension.'
                      },
                      type: {
                        readOnly: true,
                        type: 'string',
                        description: 'Resource type'
                      },
                      properties: {
                        'x-ms-client-flatten': true,
                        properties: {
                          forceUpdateTag: {
                            type: 'string',
                            description: 'If a value is provided and is different from the previous value, the extension handler will be forced to update even if the extension configuration has not changed.'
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
                          provisionAfterExtensions: {
                            type: 'array',
                            items: { type: 'string' },
                            description: 'Collection of extension names after which this extension needs to be provisioned.'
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
                        description: 'Describes the properties of a Virtual Machine Scale Set Extension.'
                      }
                    },
                    allOf: [
                      {
                        properties: {
                          id: {
                            readOnly: true,
                            type: 'string',
                            description: 'Resource Id'
                          }
                        },
                        'x-ms-azure-resource': true
                      }
                    ],
                    description: 'Describes a Virtual Machine Scale Set Extension.'
                  },
                  description: 'The virtual machine scale set child extension resources.'
                },
                extensionsTimeBudget: {
                  type: 'string',
                  description: 'Specifies the time alloted for all extensions to start. The time duration should be between 15 minutes and 120 minutes (inclusive) and should be specified in ISO 8601 format. The default value is 90 minutes (PT1H30M). <br><br> Minimum api-version: 2020-06-01'
                }
              }
            },
            licenseType: {
              type: 'string',
              description: 'Specifies that the image or disk that is being used was licensed on-premises. <br><br> Possible values for Windows Server operating system are: <br><br> Windows_Client <br><br> Windows_Server <br><br> Possible values for Linux Server operating system are: <br><br> RHEL_BYOS (for RHEL) <br><br> SLES_BYOS (for SUSE) <br><br> For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing) <br><br> [Azure Hybrid Use Benefit for Linux Server](https://docs.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux) <br><br> Minimum api-version: 2015-06-15'
            },
            priority: {
              description: 'Specifies the priority for the virtual machines in the scale set. <br><br>Minimum api-version: 2017-10-30-preview',
              type: 'string',
              enum: [ 'Regular', 'Low', 'Spot' ],
              'x-ms-enum': {
                name: 'VirtualMachinePriorityTypes',
                modelAsString: true
              }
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
              description: 'Specifies the billing related details of a Azure Spot VMSS. <br><br>Minimum api-version: 2019-03-01.',
              properties: {
                maxPrice: {
                  type: 'number',
                  format: 'double',
                  description: 'Specifies the maximum price you are willing to pay for a Azure Spot VM/VMSS. This price is in US Dollars. <br><br> This price will be compared with the current Azure Spot price for the VM size. Also, the prices are compared at the time of create/update of Azure Spot VM/VMSS and the operation will only succeed if  the maxPrice is greater than the current Azure Spot price. <br><br> The maxPrice will also be used for evicting a Azure Spot VM/VMSS if the current Azure Spot price goes beyond the maxPrice after creation of VM/VMSS. <br><br> Possible values are: <br><br> - Any decimal value greater than zero. Example: 0.01538 <br><br> -1 – indicates default price to be up-to on-demand. <br><br> You can set the maxPrice to -1 to indicate that the Azure Spot VM/VMSS should not be evicted for price reasons. Also, the default max price is -1 if it is not provided by you. <br><br>Minimum api-version: 2019-03-01.'
                }
              }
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
              description: 'UserData for the virtual machines in the scale set, which must be base-64 encoded. Customer should not pass any secrets in here. <br><br>Minimum api-version: 2021-03-01'
            },
            capacityReservation: {
              description: 'Specifies the capacity reservation related details of a scale set. <br><br>Minimum api-version: 2021-04-01.',
              type: 'object',
              properties: {
                capacityReservationGroup: {
                  description: 'Specifies the capacity reservation group resource id that should be used for allocating the virtual machine or scaleset vm instances provided enough capacity has been reserved. Please refer to https://aka.ms/CapacityReservation for more details.',
                  properties: {
                    id: { type: 'string', description: 'Resource Id' }
                  },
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
            hardwareProfile: {
              description: 'Specifies the hardware profile related details of a scale set. <br><br>Minimum api-version: 2022-03-01.',
              type: 'object',
              properties: {
                vmSizeProperties: {
                  description: 'Specifies the properties for customizing the size of the virtual machine. Minimum api-version: 2022-03-01. <br><br> Please follow the instructions in [VM Customization](https://aka.ms/vmcustomization) for more details.',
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
            }
          }
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The provisioning state, which only appears in the response.'
        },
        overprovision: {
          type: 'boolean',
          description: 'Specifies whether the Virtual Machine Scale Set should be overprovisioned.'
        },
        doNotRunExtensionsOnOverprovisionedVMs: {
          type: 'boolean',
          description: 'When Overprovision is enabled, extensions are launched only on the requested number of VMs which are finally kept. This property will hence ensure that the extensions do not run on the extra overprovisioned VMs.'
        },
        uniqueId: {
          readOnly: true,
          type: 'string',
          description: 'Specifies the ID which uniquely identifies a Virtual Machine Scale Set.'
        },
        singlePlacementGroup: {
          type: 'boolean',
          description: 'When true this limits the scale set to a single placement group, of max size 100 virtual machines. NOTE: If singlePlacementGroup is true, it may be modified to false. However, if singlePlacementGroup is false, it may not be modified to true.'
        },
        zoneBalance: {
          type: 'boolean',
          description: 'Whether to force strictly even Virtual Machine distribution cross x-zones in case there is zone outage. zoneBalance property can only be set if the zones property of the scale set contains more than one zone. If there are no zones or only one zone specified, then zoneBalance property should not be set.'
        },
        platformFaultDomainCount: {
          type: 'integer',
          format: 'int32',
          description: 'Fault Domain count for each placement group.'
        },
        proximityPlacementGroup: {
          description: 'Specifies information about the proximity placement group that the virtual machine scale set should be assigned to. <br><br>Minimum api-version: 2018-04-01.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        hostGroup: {
          description: 'Specifies information about the dedicated host group that the virtual machine scale set resides in. <br><br>Minimum api-version: 2020-06-01.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        additionalCapabilities: {
          description: 'Specifies additional capabilities enabled or disabled on the Virtual Machines in the Virtual Machine Scale Set. For instance: whether the Virtual Machines have the capability to support attaching managed data disks with UltraSSD_LRS storage account type.',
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
        scaleInPolicy: {
          description: 'Specifies the policies applied when scaling in Virtual Machines in the Virtual Machine Scale Set.',
          properties: {
            rules: {
              type: 'array',
              items: {
                type: 'string',
                enum: [ 'Default', 'OldestVM', 'NewestVM' ],
                'x-ms-enum': {
                  name: 'VirtualMachineScaleSetScaleInRules',
                  modelAsString: true
                }
              },
              description: 'The rules to be followed when scaling-in a virtual machine scale set. <br><br> Possible values are: <br><br> **Default** When a virtual machine scale set is scaled in, the scale set will first be balanced across zones if it is a zonal scale set. Then, it will be balanced across Fault Domains as far as possible. Within each Fault Domain, the virtual machines chosen for removal will be the newest ones that are not protected from scale-in. <br><br> **OldestVM** When a virtual machine scale set is being scaled-in, the oldest virtual machines that are not protected from scale-in will be chosen for removal. For zonal virtual machine scale sets, the scale set will first be balanced across zones. Within each zone, the oldest virtual machines that are not protected will be chosen for removal. <br><br> **NewestVM** When a virtual machine scale set is being scaled-in, the newest virtual machines that are not protected from scale-in will be chosen for removal. For zonal virtual machine scale sets, the scale set will first be balanced across zones. Within each zone, the newest virtual machines that are not protected will be chosen for removal. <br><br>'
            },
            forceDeletion: {
              type: 'boolean',
              description: 'This property allows you to specify if virtual machines chosen for removal have to be force deleted when a virtual machine scale set is being scaled-in.(Feature in Preview)'
            }
          }
        },
        orchestrationMode: {
          description: 'Specifies the orchestration mode for the virtual machine scale set.',
          type: 'string',
          enum: [ 'Uniform', 'Flexible' ],
          'x-ms-enum': { name: 'OrchestrationMode', modelAsString: true }
        },
        spotRestorePolicy: {
          description: 'Specifies the Spot Restore properties for the virtual machine scale set.',
          type: 'object',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Enables the Spot-Try-Restore feature where evicted VMSS SPOT instances will be tried to be restored opportunistically based on capacity availability and pricing constraints'
            },
            restoreTimeout: {
              type: 'string',
              description: 'Timeout value expressed as an ISO 8601 time duration after which the platform will not try to restore the VMSS SPOT instances'
            }
          }
        },
        timeCreated: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'Specifies the time at which the Virtual Machine Scale Set resource was created.<br><br>Minimum api-version: 2022-03-01.'
        }
      },
      description: 'Describes the properties of a Virtual Machine Scale Set.'
    },
    identity: {
      description: 'The identity of the virtual machine scale set, if configured.',
      properties: {
        principalId: {
          readOnly: true,
          type: 'string',
          description: 'The principal id of virtual machine scale set identity. This property will only be provided for a system assigned identity.'
        },
        tenantId: {
          readOnly: true,
          type: 'string',
          description: 'The tenant id associated with the virtual machine scale set. This property will only be provided for a system assigned identity.'
        },
        type: {
          type: 'string',
          description: &quot;The type of identity used for the virtual machine scale set. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine scale set.&quot;,
          enum: [
            'SystemAssigned',
            'UserAssigned',
            'SystemAssigned, UserAssigned',
            'None'
          ],
          'x-ms-enum': { name: 'ResourceIdentityType', modelAsString: false }
        },
        userAssignedIdentities: {
          description: &quot;The list of user identities associated with the virtual machine scale set. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.&quot;,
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
      description: 'The virtual machine scale set zones. NOTE: Availability zones can only be set when you create the scale set'
    },
    extendedLocation: {
      description: 'The extended location of the Virtual Machine Scale Set.',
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
  description: 'Describes a Virtual Machine Scale Set.'
}
" style="position: relative;">{
  properties: {
    sku: {
      description: 'The virtual machine scale set sku.',
      properties: {
        name: { type: 'string', description: 'The sku name.' },
        tier: {
          type: 'string',
          description: 'Specifies the tier of virtual machines in a scale set.&lt;br /&gt;&lt;br /&gt; Possible Values:&lt;br /&gt;&lt;br /&gt; **Standard**&lt;br /&gt;&lt;br /&gt; **Basic**'
        },
        capacity: {
          type: 'integer',
          format: 'int64',
          description: 'Specifies the number of virtual machines in the scale set.'
        }
      }
    },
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
        upgradePolicy: {
          description: 'The upgrade policy.',
          properties: {
            mode: {
              type: 'string',
              description: 'Specifies the mode of an upgrade to virtual machines in the scale set.&lt;br /&gt;&lt;br /&gt; Possible values are:&lt;br /&gt;&lt;br /&gt; **Manual** - You  control the application of updates to virtual machines in the scale set. You do this by using the manualUpgrade action.&lt;br /&gt;&lt;br /&gt; **Automatic** - All virtual machines in the scale set are  automatically updated at the same time.',
              enum: [ 'Automatic', 'Manual', 'Rolling' ],
              'x-ms-enum': { name: 'UpgradeMode', modelAsString: false }
            },
            rollingUpgradePolicy: {
              description: 'The configuration parameters used while performing a rolling upgrade.',
              properties: {
                maxBatchInstancePercent: {
                  type: 'integer',
                  format: 'int32',
                  minimum: 5,
                  maximum: 100,
                  description: 'The maximum percent of total virtual machine instances that will be upgraded simultaneously by the rolling upgrade in one batch. As this is a maximum, unhealthy instances in previous or future batches can cause the percentage of instances in a batch to decrease to ensure higher reliability. The default value for this parameter is 20%.'
                },
                maxUnhealthyInstancePercent: {
                  type: 'integer',
                  format: 'int32',
                  minimum: 5,
                  maximum: 100,
                  description: 'The maximum percentage of the total virtual machine instances in the scale set that can be simultaneously unhealthy, either as a result of being upgraded, or by being found in an unhealthy state by the virtual machine health checks before the rolling upgrade aborts. This constraint will be checked prior to starting any batch. The default value for this parameter is 20%.'
                },
                maxUnhealthyUpgradedInstancePercent: {
                  type: 'integer',
                  format: 'int32',
                  minimum: 0,
                  maximum: 100,
                  description: 'The maximum percentage of upgraded virtual machine instances that can be found to be in an unhealthy state. This check will happen after each batch is upgraded. If this percentage is ever exceeded, the rolling update aborts. The default value for this parameter is 20%.'
                },
                pauseTimeBetweenBatches: {
                  type: 'string',
                  description: 'The wait time between completing the update for all virtual machines in one batch and starting the next batch. The time duration should be specified in ISO 8601 format. The default value is 0 seconds (PT0S).'
                },
                enableCrossZoneUpgrade: {
                  type: 'boolean',
                  description: 'Allow VMSS to ignore AZ boundaries when constructing upgrade batches. Take into consideration the Update Domain and maxBatchInstancePercent to determine the batch size.'
                },
                prioritizeUnhealthyInstances: {
                  type: 'boolean',
                  description: 'Upgrade all unhealthy instances in a scale set before any healthy instances.'
                }
              }
            },
            automaticOSUpgradePolicy: {
              description: 'Configuration parameters used for performing automatic OS Upgrade.',
              properties: {
                enableAutomaticOSUpgrade: {
                  type: 'boolean',
                  description: 'Indicates whether OS upgrades should automatically be applied to scale set instances in a rolling fashion when a newer version of the OS image becomes available. Default value is false. &lt;br&gt;&lt;br&gt; If this is set to true for Windows based scale sets, [enableAutomaticUpdates](https://docs.microsoft.com/dotnet/api/microsoft.azure.management.compute.models.windowsconfiguration.enableautomaticupdates?view=azure-dotnet) is automatically set to false and cannot be set to true.'
                },
                disableAutomaticRollback: {
                  type: 'boolean',
                  description: 'Whether OS image rollback feature should be disabled. Default value is false.'
                },
                useRollingUpgradePolicy: {
                  type: 'boolean',
                  description: 'Indicates whether rolling upgrade policy should be used during Auto OS Upgrade. Default value is false. Auto OS Upgrade will fallback to the default policy if no policy is defined on the VMSS.'
                }
              }
            }
          }
        },
        automaticRepairsPolicy: {
          description: 'Policy for automatic repairs.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Specifies whether automatic repairs should be enabled on the virtual machine scale set. The default value is false.'
            },
            gracePeriod: {
              type: 'string',
              description: 'The amount of time for which automatic repairs are suspended due to a state change on VM. The grace time starts after the state change has completed. This helps avoid premature or accidental repairs. The time duration should be specified in ISO 8601 format. The minimum allowed grace period is 10 minutes (PT10M), which is also the default value. The maximum allowed grace period is 90 minutes (PT90M).'
            },
            repairAction: {
              type: 'string',
              description: 'Type of repair action (replace, restart, reimage) that will be used for repairing unhealthy virtual machines in the scale set. Default value is replace.',
              enum: [ 'Replace', 'Restart', 'Reimage' ],
              'x-ms-enum': { name: 'RepairAction', modelAsString: true }
            }
          }
        },
        virtualMachineProfile: {
          description: 'The virtual machine profile.',
          properties: {
            osProfile: {
              description: 'Specifies the operating system settings for the virtual machines in the scale set.',
              properties: {
                computerNamePrefix: {
                  type: 'string',
                  description: 'Specifies the computer name prefix for all of the virtual machines in the scale set. Computer name prefixes must be 1 to 15 characters long.'
                },
                adminUsername: {
                  type: 'string',
                  description: 'Specifies the name of the administrator account. &lt;br&gt;&lt;br&gt; **Windows-only restriction:** Cannot end in "." &lt;br&gt;&lt;br&gt; **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". &lt;br&gt;&lt;br&gt; **Minimum-length (Linux):** 1  character &lt;br&gt;&lt;br&gt; **Max-length (Linux):** 64 characters &lt;br&gt;&lt;br&gt; **Max-length (Windows):** 20 characters'
                },
                adminPassword: {
                  type: 'string',
                  description: 'Specifies the password of the administrator account. &lt;br&gt;&lt;br&gt; **Minimum-length (Windows):** 8 characters &lt;br&gt;&lt;br&gt; **Minimum-length (Linux):** 6 characters &lt;br&gt;&lt;br&gt; **Max-length (Windows):** 123 characters &lt;br&gt;&lt;br&gt; **Max-length (Linux):** 72 characters &lt;br&gt;&lt;br&gt; **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled &lt;br&gt; Has lower characters &lt;br&gt;Has upper characters &lt;br&gt; Has a digit &lt;br&gt; Has a special character (Regex match [\\\\W_]) &lt;br&gt;&lt;br&gt; **Disallowed values:** "abc@123", "P@\$\$w0rd", "P@ssw0rd", "P@ssword123", "Pa\$\$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!" &lt;br&gt;&lt;br&gt; For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) &lt;br&gt;&lt;br&gt; For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
                  'x-ms-secret': true
                },
                customData: {
                  type: 'string',
                  description: 'Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the Virtual Machine. The maximum length of the binary array is 65535 bytes. &lt;br&gt;&lt;br&gt; For using cloud-init for your VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/linux/using-cloud-init)'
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
                            'x-ms-enum': {
                              name: 'SettingNames',
                              modelAsString: false
                            }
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
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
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
                  description: 'Specifies set of certificates that should be installed onto the virtual machines in the scale set. To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).'
                },
                allowExtensionOperations: {
                  type: 'boolean',
                  description: 'Specifies whether extension operations should be allowed on the virtual machine scale set. &lt;br&gt;&lt;br&gt;This may only be set to False when no extensions are present on the virtual machine scale set.'
                }
              }
            },
            storageProfile: {
              description: 'Specifies the storage settings for the virtual machine disks.',
              properties: {
                imageReference: {
                  description: 'Specifies information about the image to use. You can specify information about platform images, marketplace images, or virtual machine images. This element is required when you want to use a platform image, marketplace image, or virtual machine image, but is not used in other creation operations.',
                  properties: {
                    publisher: {
                      type: 'string',
                      description: 'The image publisher.'
                    },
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
                  description: 'Specifies information about the operating system disk used by the virtual machines in the scale set. &lt;br&gt;&lt;br&gt; For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).',
                  properties: {
                    name: { type: 'string', description: 'The disk name.' },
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
                      description: 'Specifies how the virtual machines in the scale set should be created.&lt;br&gt;&lt;br&gt; The only allowed value is: **FromImage** \\\\u2013 This value is used when you are using an image to create the virtual machine. If you are using a platform image, you also use the imageReference element described above. If you are using a marketplace image, you  also use the plan element previously described.',
                      type: 'string',
                      enum: [ 'FromImage', 'Empty', 'Attach' ],
                      'x-ms-enum': {
                        name: 'DiskCreateOptionTypes',
                        modelAsString: true
                      }
                    },
                    diffDiskSettings: {
                      description: 'Specifies the ephemeral disk Settings for the operating system disk used by the virtual machine scale set.',
                      properties: {
                        option: {
                          description: 'Specifies the ephemeral disk settings for operating system disk.',
                          type: 'string',
                          enum: [ 'Local' ],
                          'x-ms-enum': {
                            name: 'DiffDiskOptions',
                            modelAsString: true
                          }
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
                    diskSizeGB: {
                      type: 'integer',
                      format: 'int32',
                      description: 'Specifies the size of the operating system disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. &lt;br&gt;&lt;br&gt; This value cannot be larger than 1023 GB'
                    },
                    osType: {
                      type: 'string',
                      description: 'This property allows you to specify the type of the OS that is included in the disk if creating a VM from user-image or a specialized VHD. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; **Windows** &lt;br&gt;&lt;br&gt; **Linux**',
                      enum: [ 'Windows', 'Linux' ],
                      'x-ms-enum': {
                        name: 'OperatingSystemTypes',
                        modelAsString: false
                      }
                    },
                    image: {
                      description: 'Specifies information about the unmanaged user image to base the scale set on.',
                      properties: {
                        uri: {
                          type: 'string',
                          description: "Specifies the virtual hard disk's uri."
                        }
                      }
                    },
                    vhdContainers: {
                      type: 'array',
                      items: { type: 'string' },
                      description: 'Specifies the container urls that are used to store operating system disks for the scale set.'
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
                      }
                    },
                    deleteOption: {
                      description: 'Specifies whether OS Disk should be deleted or detached upon VMSS Flex deletion (This feature is available for VMSS with Flexible OrchestrationMode only). &lt;br&gt;&lt;br&gt; Possible values: &lt;br&gt;&lt;br&gt; **Delete** If this value is used, the OS disk is deleted when VMSS Flex VM is deleted.&lt;br&gt;&lt;br&gt; **Detach** If this value is used, the OS disk is retained after VMSS Flex VM is deleted. &lt;br&gt;&lt;br&gt; The default value is set to **Delete**. For an Ephemeral OS Disk, the default value is set to **Delete**. User cannot change the delete option for Ephemeral OS Disk.',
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
                      name: { type: 'string', description: 'The disk name.' },
                      lun: {
                        type: 'integer',
                        format: 'int32',
                        description: 'Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.'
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
                        description: 'The create option.',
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
                        }
                      },
                      diskIOPSReadWrite: {
                        type: 'integer',
                        format: 'int64',
                        description: 'Specifies the Read-Write IOPS for the managed disk. Should be used only when StorageAccountType is UltraSSD_LRS. If not specified, a default value would be assigned based on diskSizeGB.'
                      },
                      diskMBpsReadWrite: {
                        type: 'integer',
                        format: 'int64',
                        description: 'Specifies the bandwidth in MB per second for the managed disk. Should be used only when StorageAccountType is UltraSSD_LRS. If not specified, a default value would be assigned based on diskSizeGB.'
                      },
                      deleteOption: {
                        description: 'Specifies whether data disk should be deleted or detached upon VMSS Flex deletion (This feature is available for VMSS with Flexible OrchestrationMode only).&lt;br&gt;&lt;br&gt; Possible values: &lt;br&gt;&lt;br&gt; **Delete** If this value is used, the data disk is deleted when the VMSS Flex VM is deleted.&lt;br&gt;&lt;br&gt; **Detach** If this value is used, the data disk is retained after VMSS Flex VM is deleted.&lt;br&gt;&lt;br&gt; The default value is set to **Delete**.',
                        type: 'string',
                        enum: [ 'Delete', 'Detach' ],
                        'x-ms-enum': {
                          name: 'DiskDeleteOptionTypes',
                          modelAsString: true
                        }
                      }
                    },
                    required: [ 'lun', 'createOption' ],
                    description: 'Describes a virtual machine scale set data disk.'
                  },
                  'x-ms-identifiers': [ 'name', 'lun' ],
                  description: 'Specifies the parameters that are used to add data disks to the virtual machines in the scale set. &lt;br&gt;&lt;br&gt; For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).'
                }
              }
            },
            networkProfile: {
              description: 'Specifies properties of the network interfaces of the virtual machines in the scale set.',
              properties: {
                healthProbe: {
                  description: "A reference to a load balancer probe used to determine the health of an instance in the virtual machine scale set. The reference will be in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/probes/{probeName}'.",
                  properties: {
                    id: {
                      type: 'string',
                      description: 'The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...'
                    }
                  }
                },
                networkInterfaceConfigurations: {
                  type: 'array',
                  items: {
                    properties: {
                      name: {
                        type: 'string',
                        description: 'The network configuration name.'
                      },
                      properties: {
                        'x-ms-client-flatten': true,
                        properties: {
                          primary: {
                            type: 'boolean',
                            description: 'Specifies the primary network interface in case the virtual machine has more than 1 network interface.'
                          },
                          enableAcceleratedNetworking: {
                            type: 'boolean',
                            description: 'Specifies whether the network interface is accelerated networking-enabled.'
                          },
                          enableFpga: {
                            type: 'boolean',
                            description: 'Specifies whether the network interface is FPGA networking-enabled.'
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
                                          description: 'The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...'
                                        }
                                      }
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
                                            dnsSettings: {
                                              description: 'The dns settings to be applied on the publicIP addresses .',
                                              properties: {
                                                domainNameLabel: {
                                                  type: 'string',
                                                  description: 'The Domain name label.The concatenation of the domain name label and vm index will be the domain name labels of the PublicIPAddress resources that will be created'
                                                }
                                              },
                                              required: [ 'domainNameLabel' ]
                                            },
                                            ipTags: {
                                              type: 'array',
                                              items: {
                                                properties: {
                                                  ipTagType: [Object],
                                                  tag: [Object]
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
                                                name: 'IPVersion',
                                                modelAsString: true
                                              }
                                            },
                                            deleteOption: {
                                              type: 'string',
                                              description: 'Specify what happens to the public IP when the VM is deleted',
                                              enum: [ 'Delete', 'Detach' ],
                                              'x-ms-enum': {
                                                name: 'DeleteOptions',
                                                modelAsString: true
                                              }
                                            }
                                          },
                                          description: "Describes a virtual machines scale set IP Configuration's PublicIPAddress configuration"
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
                                        name: 'IPVersion',
                                        modelAsString: true
                                      }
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
                                      description: 'Specifies an array of references to backend address pools of application gateways. A scale set can reference backend address pools of multiple application gateways. Multiple scale sets cannot use the same application gateway.'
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
                                      description: 'Specifies an array of references to backend address pools of load balancers. A scale set can reference backend address pools of one public and one internal load balancer. Multiple scale sets cannot use the same basic sku load balancer.'
                                    },
                                    loadBalancerInboundNatPools: {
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
                                      description: 'Specifies an array of references to inbound Nat pools of the load balancers. A scale set can reference inbound nat pools of one public and one internal load balancer. Multiple scale sets cannot use the same basic sku load balancer.'
                                    }
                                  },
                                  description: "Describes a virtual machine scale set network profile's IP configuration properties."
                                }
                              },
                              required: [ 'name' ],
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
                              ],
                              description: "Describes a virtual machine scale set network profile's IP configuration."
                            },
                            description: 'Specifies the IP configurations of the network interface.'
                          },
                          enableIPForwarding: {
                            type: 'boolean',
                            description: 'Whether IP forwarding enabled on this NIC.'
                          },
                          deleteOption: {
                            type: 'string',
                            description: 'Specify what happens to the network interface when the VM is deleted',
                            enum: [ 'Delete', 'Detach' ],
                            'x-ms-enum': {
                              name: 'DeleteOptions',
                              modelAsString: true
                            }
                          }
                        },
                        required: [ 'ipConfigurations' ],
                        description: "Describes a virtual machine scale set network profile's IP configuration."
                      }
                    },
                    required: [ 'name' ],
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
                    ],
                    description: "Describes a virtual machine scale set network profile's network configurations."
                  },
                  description: 'The list of network configurations.'
                },
                networkApiVersion: {
                  type: 'string',
                  description: "specifies the Microsoft.Network API version used when creating networking resources in the Network Interface Configurations for Virtual Machine Scale Set with orchestration mode 'Flexible'",
                  enum: [ '2020-11-01' ],
                  'x-ms-enum': { name: 'NetworkApiVersion', modelAsString: true }
                }
              }
            },
            securityProfile: {
              description: 'Specifies the Security related profile settings for the virtual machines in the scale set.',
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
            extensionProfile: {
              description: 'Specifies a collection of settings for extensions installed on virtual machines in the scale set.',
              properties: {
                extensions: {
                  type: 'array',
                  items: {
                    properties: {
                      name: {
                        type: 'string',
                        description: 'The name of the extension.'
                      },
                      type: {
                        readOnly: true,
                        type: 'string',
                        description: 'Resource type'
                      },
                      properties: {
                        'x-ms-client-flatten': true,
                        properties: {
                          forceUpdateTag: {
                            type: 'string',
                            description: 'If a value is provided and is different from the previous value, the extension handler will be forced to update even if the extension configuration has not changed.'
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
                          provisionAfterExtensions: {
                            type: 'array',
                            items: { type: 'string' },
                            description: 'Collection of extension names after which this extension needs to be provisioned.'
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
                        description: 'Describes the properties of a Virtual Machine Scale Set Extension.'
                      }
                    },
                    allOf: [
                      {
                        properties: {
                          id: {
                            readOnly: true,
                            type: 'string',
                            description: 'Resource Id'
                          }
                        },
                        'x-ms-azure-resource': true
                      }
                    ],
                    description: 'Describes a Virtual Machine Scale Set Extension.'
                  },
                  description: 'The virtual machine scale set child extension resources.'
                },
                extensionsTimeBudget: {
                  type: 'string',
                  description: 'Specifies the time alloted for all extensions to start. The time duration should be between 15 minutes and 120 minutes (inclusive) and should be specified in ISO 8601 format. The default value is 90 minutes (PT1H30M). &lt;br&gt;&lt;br&gt; Minimum api-version: 2020-06-01'
                }
              }
            },
            licenseType: {
              type: 'string',
              description: 'Specifies that the image or disk that is being used was licensed on-premises. &lt;br&gt;&lt;br&gt; Possible values for Windows Server operating system are: &lt;br&gt;&lt;br&gt; Windows_Client &lt;br&gt;&lt;br&gt; Windows_Server &lt;br&gt;&lt;br&gt; Possible values for Linux Server operating system are: &lt;br&gt;&lt;br&gt; RHEL_BYOS (for RHEL) &lt;br&gt;&lt;br&gt; SLES_BYOS (for SUSE) &lt;br&gt;&lt;br&gt; For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing) &lt;br&gt;&lt;br&gt; [Azure Hybrid Use Benefit for Linux Server](https://docs.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux) &lt;br&gt;&lt;br&gt; Minimum api-version: 2015-06-15'
            },
            priority: {
              description: 'Specifies the priority for the virtual machines in the scale set. &lt;br&gt;&lt;br&gt;Minimum api-version: 2017-10-30-preview',
              type: 'string',
              enum: [ 'Regular', 'Low', 'Spot' ],
              'x-ms-enum': {
                name: 'VirtualMachinePriorityTypes',
                modelAsString: true
              }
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
              description: 'Specifies the billing related details of a Azure Spot VMSS. &lt;br&gt;&lt;br&gt;Minimum api-version: 2019-03-01.',
              properties: {
                maxPrice: {
                  type: 'number',
                  format: 'double',
                  description: 'Specifies the maximum price you are willing to pay for a Azure Spot VM/VMSS. This price is in US Dollars. &lt;br&gt;&lt;br&gt; This price will be compared with the current Azure Spot price for the VM size. Also, the prices are compared at the time of create/update of Azure Spot VM/VMSS and the operation will only succeed if  the maxPrice is greater than the current Azure Spot price. &lt;br&gt;&lt;br&gt; The maxPrice will also be used for evicting a Azure Spot VM/VMSS if the current Azure Spot price goes beyond the maxPrice after creation of VM/VMSS. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; - Any decimal value greater than zero. Example: 0.01538 &lt;br&gt;&lt;br&gt; -1 – indicates default price to be up-to on-demand. &lt;br&gt;&lt;br&gt; You can set the maxPrice to -1 to indicate that the Azure Spot VM/VMSS should not be evicted for price reasons. Also, the default max price is -1 if it is not provided by you. &lt;br&gt;&lt;br&gt;Minimum api-version: 2019-03-01.'
                }
              }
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
              description: 'UserData for the virtual machines in the scale set, which must be base-64 encoded. Customer should not pass any secrets in here. &lt;br&gt;&lt;br&gt;Minimum api-version: 2021-03-01'
            },
            capacityReservation: {
              description: 'Specifies the capacity reservation related details of a scale set. &lt;br&gt;&lt;br&gt;Minimum api-version: 2021-04-01.',
              type: 'object',
              properties: {
                capacityReservationGroup: {
                  description: 'Specifies the capacity reservation group resource id that should be used for allocating the virtual machine or scaleset vm instances provided enough capacity has been reserved. Please refer to https://aka.ms/CapacityReservation for more details.',
                  properties: {
                    id: { type: 'string', description: 'Resource Id' }
                  },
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
            hardwareProfile: {
              description: 'Specifies the hardware profile related details of a scale set. &lt;br&gt;&lt;br&gt;Minimum api-version: 2022-03-01.',
              type: 'object',
              properties: {
                vmSizeProperties: {
                  description: 'Specifies the properties for customizing the size of the virtual machine. Minimum api-version: 2022-03-01. &lt;br&gt;&lt;br&gt; Please follow the instructions in [VM Customization](https://aka.ms/vmcustomization) for more details.',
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
            }
          }
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The provisioning state, which only appears in the response.'
        },
        overprovision: {
          type: 'boolean',
          description: 'Specifies whether the Virtual Machine Scale Set should be overprovisioned.'
        },
        doNotRunExtensionsOnOverprovisionedVMs: {
          type: 'boolean',
          description: 'When Overprovision is enabled, extensions are launched only on the requested number of VMs which are finally kept. This property will hence ensure that the extensions do not run on the extra overprovisioned VMs.'
        },
        uniqueId: {
          readOnly: true,
          type: 'string',
          description: 'Specifies the ID which uniquely identifies a Virtual Machine Scale Set.'
        },
        singlePlacementGroup: {
          type: 'boolean',
          description: 'When true this limits the scale set to a single placement group, of max size 100 virtual machines. NOTE: If singlePlacementGroup is true, it may be modified to false. However, if singlePlacementGroup is false, it may not be modified to true.'
        },
        zoneBalance: {
          type: 'boolean',
          description: 'Whether to force strictly even Virtual Machine distribution cross x-zones in case there is zone outage. zoneBalance property can only be set if the zones property of the scale set contains more than one zone. If there are no zones or only one zone specified, then zoneBalance property should not be set.'
        },
        platformFaultDomainCount: {
          type: 'integer',
          format: 'int32',
          description: 'Fault Domain count for each placement group.'
        },
        proximityPlacementGroup: {
          description: 'Specifies information about the proximity placement group that the virtual machine scale set should be assigned to. &lt;br&gt;&lt;br&gt;Minimum api-version: 2018-04-01.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        hostGroup: {
          description: 'Specifies information about the dedicated host group that the virtual machine scale set resides in. &lt;br&gt;&lt;br&gt;Minimum api-version: 2020-06-01.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        additionalCapabilities: {
          description: 'Specifies additional capabilities enabled or disabled on the Virtual Machines in the Virtual Machine Scale Set. For instance: whether the Virtual Machines have the capability to support attaching managed data disks with UltraSSD_LRS storage account type.',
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
        scaleInPolicy: {
          description: 'Specifies the policies applied when scaling in Virtual Machines in the Virtual Machine Scale Set.',
          properties: {
            rules: {
              type: 'array',
              items: {
                type: 'string',
                enum: [ 'Default', 'OldestVM', 'NewestVM' ],
                'x-ms-enum': {
                  name: 'VirtualMachineScaleSetScaleInRules',
                  modelAsString: true
                }
              },
              description: 'The rules to be followed when scaling-in a virtual machine scale set. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; **Default** When a virtual machine scale set is scaled in, the scale set will first be balanced across zones if it is a zonal scale set. Then, it will be balanced across Fault Domains as far as possible. Within each Fault Domain, the virtual machines chosen for removal will be the newest ones that are not protected from scale-in. &lt;br&gt;&lt;br&gt; **OldestVM** When a virtual machine scale set is being scaled-in, the oldest virtual machines that are not protected from scale-in will be chosen for removal. For zonal virtual machine scale sets, the scale set will first be balanced across zones. Within each zone, the oldest virtual machines that are not protected will be chosen for removal. &lt;br&gt;&lt;br&gt; **NewestVM** When a virtual machine scale set is being scaled-in, the newest virtual machines that are not protected from scale-in will be chosen for removal. For zonal virtual machine scale sets, the scale set will first be balanced across zones. Within each zone, the newest virtual machines that are not protected will be chosen for removal. &lt;br&gt;&lt;br&gt;'
            },
            forceDeletion: {
              type: 'boolean',
              description: 'This property allows you to specify if virtual machines chosen for removal have to be force deleted when a virtual machine scale set is being scaled-in.(Feature in Preview)'
            }
          }
        },
        orchestrationMode: {
          description: 'Specifies the orchestration mode for the virtual machine scale set.',
          type: 'string',
          enum: [ 'Uniform', 'Flexible' ],
          'x-ms-enum': { name: 'OrchestrationMode', modelAsString: true }
        },
        spotRestorePolicy: {
          description: 'Specifies the Spot Restore properties for the virtual machine scale set.',
          type: 'object',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Enables the Spot-Try-Restore feature where evicted VMSS SPOT instances will be tried to be restored opportunistically based on capacity availability and pricing constraints'
            },
            restoreTimeout: {
              type: 'string',
              description: 'Timeout value expressed as an ISO 8601 time duration after which the platform will not try to restore the VMSS SPOT instances'
            }
          }
        },
        timeCreated: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'Specifies the time at which the Virtual Machine Scale Set resource was created.&lt;br&gt;&lt;br&gt;Minimum api-version: 2022-03-01.'
        }
      },
      description: 'Describes the properties of a Virtual Machine Scale Set.'
    },
    identity: {
      description: 'The identity of the virtual machine scale set, if configured.',
      properties: {
        principalId: {
          readOnly: true,
          type: 'string',
          description: 'The principal id of virtual machine scale set identity. This property will only be provided for a system assigned identity.'
        },
        tenantId: {
          readOnly: true,
          type: 'string',
          description: 'The tenant id associated with the virtual machine scale set. This property will only be provided for a system assigned identity.'
        },
        type: {
          type: 'string',
          description: "The type of identity used for the virtual machine scale set. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine scale set.",
          enum: [
            'SystemAssigned',
            'UserAssigned',
            'SystemAssigned, UserAssigned',
            'None'
          ],
          'x-ms-enum': { name: 'ResourceIdentityType', modelAsString: false }
        },
        userAssignedIdentities: {
          description: "The list of user identities associated with the virtual machine scale set. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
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
      description: 'The virtual machine scale set zones. NOTE: Availability zones can only be set when you create the scale set'
    },
    extendedLocation: {
      description: 'The extended location of the Virtual Machine Scale Set.',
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
  description: 'Describes a Virtual Machine Scale Set.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/2022-03-01/virtualMachineScaleSet.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
