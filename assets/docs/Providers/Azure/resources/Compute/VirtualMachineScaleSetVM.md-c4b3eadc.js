// docs/Providers/Azure/resources/Compute/VirtualMachineScaleSetVM.md
var frontmatter = {
	"id": "VirtualMachineScaleSetVM",
	"title": "VirtualMachineScaleSetVM"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "VirtualMachineScaleSetVMs_Update_MaximumSet_Gen",
			"id": "virtual-machine-scale-set-vms-update-maximum-set-gen",
			"level": 3,
			"children": []
		}, {
			"value": "VirtualMachineScaleSetVMs_Update_MinimumSet_Gen",
			"id": "virtual-machine-scale-set-vms-update-minimum-set-gen",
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
var contentHtml = `<h1 id="virtual-machine-scale-set-vm">VirtualMachineScaleSetVM</h1>
<p>Provides a <strong>VirtualMachineScaleSetVM</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="virtual-machine-scale-set-vms-update-maximum-set-gen">VirtualMachineScaleSetVMs_Update_MaximumSet_Gen</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSetVM&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSetVM&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      tags: {},
      properties: {
        networkProfileConfiguration: {
          networkInterfaceConfigurations: [
            {
              name: &quot;vmsstestnetconfig5415&quot;,
              properties: {
                primary: true,
                enableAcceleratedNetworking: true,
                dnsSettings: { dnsServers: [] },
                enableIPForwarding: true,
                ipConfigurations: [
                  {
                    name: &quot;vmsstestnetconfig9693&quot;,
                    properties: {
                      subnet: {
                        id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/vn4071/subnets/sn5503&quot;,
                      },
                      privateIPAddressVersion: &quot;IPv4&quot;,
                      primary: true,
                      publicIPAddressConfiguration: {
                        name: &quot;aaaaaaaaaaaaaaaaaa&quot;,
                        properties: {
                          idleTimeoutInMinutes: 18,
                          dnsSettings: {
                            domainNameLabel: &quot;aaaaaaaaaaaaaaaaaa&quot;,
                          },
                          ipTags: [
                            {
                              ipTagType: &quot;aaaaaaa&quot;,
                              tag: &quot;aaaaaaaaaaaaaaaaaaaaaaaaaaa&quot;,
                            },
                          ],
                          publicIPPrefix: {
                            id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                          },
                          publicIPAddressVersion: &quot;IPv4&quot;,
                          deleteOption: &quot;Delete&quot;,
                        },
                        sku: { name: &quot;Basic&quot;, tier: &quot;Regional&quot; },
                      },
                      applicationGatewayBackendAddressPools: [
                        {
                          id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                        },
                      ],
                      applicationSecurityGroups: [
                        {
                          id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                        },
                      ],
                      loadBalancerBackendAddressPools: [
                        {
                          id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                        },
                      ],
                      loadBalancerInboundNatPools: [
                        {
                          id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                        },
                      ],
                    },
                    id: &quot;aaaaaaaaa&quot;,
                  },
                ],
                enableFpga: true,
                networkSecurityGroup: {
                  id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                },
                deleteOption: &quot;Delete&quot;,
              },
              id: &quot;aaaaaaaa&quot;,
            },
          ],
        },
        hardwareProfile: {
          vmSize: &quot;Basic_A0&quot;,
          vmSizeProperties: { vCPUsAvailable: 9, vCPUsPerCore: 12 },
        },
        storageProfile: {
          imageReference: {
            publisher: &quot;MicrosoftWindowsServer&quot;,
            offer: &quot;WindowsServer&quot;,
            sku: &quot;2012-R2-Datacenter&quot;,
            version: &quot;4.127.20180315&quot;,
            sharedGalleryImageId: &quot;aaaaaaaaaaaaaaaaaaaa&quot;,
            id: &quot;a&quot;,
          },
          osDisk: {
            osType: &quot;Windows&quot;,
            name: &quot;vmss3176_vmss3176_0_OsDisk_1_6d72b805e50e4de6830303c5055077fc&quot;,
            createOption: &quot;FromImage&quot;,
            caching: &quot;None&quot;,
            managedDisk: {
              storageAccountType: &quot;Standard_LRS&quot;,
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/vmss3176_vmss3176_0_OsDisk_1_6d72b805e50e4de6830303c5055077fc&quot;,
              diskEncryptionSet: { id: &quot;aaaaaaaaaaaa&quot; },
            },
            diskSizeGB: 127,
            encryptionSettings: {
              diskEncryptionKey: {
                secretUrl: &quot;aaaaaaaa&quot;,
                sourceVault: {
                  id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                },
              },
              keyEncryptionKey: {
                keyUrl: &quot;aaaaaaaaaaaaaa&quot;,
                sourceVault: {
                  id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                },
              },
              enabled: true,
            },
            vhd: {
              uri: &quot;https://{storageAccountName}.blob.core.windows.net/{containerName}/{vhdName}.vhd&quot;,
            },
            image: {
              uri: &quot;https://{storageAccountName}.blob.core.windows.net/{containerName}/{vhdName}.vhd&quot;,
            },
            writeAcceleratorEnabled: true,
            diffDiskSettings: { option: &quot;Local&quot;, placement: &quot;CacheDisk&quot; },
            deleteOption: &quot;Delete&quot;,
          },
          dataDisks: [
            {
              lun: 1,
              name: &quot;vmss3176_vmss3176_0_disk2_6c4f554bdafa49baa780eb2d128ff39d&quot;,
              createOption: &quot;Empty&quot;,
              caching: &quot;None&quot;,
              managedDisk: {
                storageAccountType: &quot;Standard_LRS&quot;,
                id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/vmss3176_vmss3176_0_disk2_6c4f554bdafa49baa780eb2d128ff39d&quot;,
                diskEncryptionSet: { id: &quot;aaaaaaaaaaaa&quot; },
              },
              diskSizeGB: 128,
              toBeDetached: true,
              vhd: {
                uri: &quot;https://{storageAccountName}.blob.core.windows.net/{containerName}/{vhdName}.vhd&quot;,
              },
              image: {
                uri: &quot;https://{storageAccountName}.blob.core.windows.net/{containerName}/{vhdName}.vhd&quot;,
              },
              writeAcceleratorEnabled: true,
              detachOption: &quot;ForceDetach&quot;,
              deleteOption: &quot;Delete&quot;,
            },
          ],
        },
        osProfile: {
          computerName: &quot;test000000&quot;,
          adminUsername: &quot;Foo12&quot;,
          windowsConfiguration: {
            provisionVMAgent: true,
            enableAutomaticUpdates: true,
            timeZone: &quot;aaaaaaaaaaaaaaaaaaaaaaaaaaa&quot;,
            additionalUnattendContent: [
              {
                passName: &quot;OobeSystem&quot;,
                componentName: &quot;Microsoft-Windows-Shell-Setup&quot;,
                settingName: &quot;AutoLogon&quot;,
                content: &quot;aaaaaaaaaaaaaaaaaaaa&quot;,
              },
            ],
            patchSettings: {
              patchMode: &quot;Manual&quot;,
              enableHotpatching: true,
              assessmentMode: &quot;ImageDefault&quot;,
            },
            winRM: {
              listeners: [
                { protocol: &quot;Http&quot;, certificateUrl: &quot;aaaaaaaaaaaaaaaaaaaaaa&quot; },
              ],
            },
          },
          secrets: [],
          allowExtensionOperations: true,
          requireGuestProvisionSignal: true,
          adminPassword: &quot;aaaaaaaaaaaaaaaa&quot;,
          customData: &quot;aaaa&quot;,
          linuxConfiguration: {
            disablePasswordAuthentication: true,
            ssh: { publicKeys: [{ path: &quot;aaa&quot;, keyData: &quot;aaaaaa&quot; }] },
            provisionVMAgent: true,
            patchSettings: {
              patchMode: &quot;ImageDefault&quot;,
              assessmentMode: &quot;ImageDefault&quot;,
            },
          },
        },
        userData: &quot;RXhhbXBsZSBVc2VyRGF0YQ==&quot;,
        networkProfile: {
          networkInterfaces: [
            {
              id: &quot;/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/virtualMachineScaleSets/{vmss-name}/virtualMachines/0/networkInterfaces/vmsstestnetconfig5415&quot;,
              properties: { primary: true, deleteOption: &quot;Delete&quot; },
            },
          ],
          networkApiVersion: &quot;2020-11-01&quot;,
          networkInterfaceConfigurations: [
            {
              name: &quot;aaaaaaaaaaa&quot;,
              properties: {
                primary: true,
                deleteOption: &quot;Delete&quot;,
                enableAcceleratedNetworking: true,
                enableFpga: true,
                enableIPForwarding: true,
                networkSecurityGroup: {
                  id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                },
                dnsSettings: { dnsServers: [&quot;aaaaaa&quot;] },
                ipConfigurations: [
                  {
                    name: &quot;aa&quot;,
                    properties: {
                      subnet: {
                        id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                      },
                      primary: true,
                      publicIPAddressConfiguration: {
                        name: &quot;aaaaaaaaaaaaaaaaaaaaaaaaaaaaa&quot;,
                        properties: {
                          idleTimeoutInMinutes: 2,
                          deleteOption: &quot;Delete&quot;,
                          dnsSettings: {
                            domainNameLabel: &quot;aaaaaaaaaaaaaaaaaaaaaaaaa&quot;,
                          },
                          ipTags: [
                            {
                              ipTagType: &quot;aaaaaaaaaaaaaaaaaaaaaaaaa&quot;,
                              tag: &quot;aaaaaaaaaaaaaaaaaaaa&quot;,
                            },
                          ],
                          publicIPPrefix: {
                            id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                          },
                          publicIPAddressVersion: &quot;IPv4&quot;,
                          publicIPAllocationMethod: &quot;Dynamic&quot;,
                        },
                        sku: { name: &quot;Basic&quot;, tier: &quot;Regional&quot; },
                      },
                      privateIPAddressVersion: &quot;IPv4&quot;,
                      applicationSecurityGroups: [
                        {
                          id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                        },
                      ],
                      applicationGatewayBackendAddressPools: [
                        {
                          id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                        },
                      ],
                      loadBalancerBackendAddressPools: [
                        {
                          id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                        },
                      ],
                    },
                  },
                ],
                dscpConfiguration: {
                  id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                },
              },
            },
          ],
        },
        diagnosticsProfile: {
          bootDiagnostics: { enabled: true, storageUri: &quot;aaaaaaaaaaaaa&quot; },
        },
        instanceView: {
          platformUpdateDomain: 23,
          platformFaultDomain: 14,
          rdpThumbPrint: &quot;aaaaaaaaaaaaaaaaaaaaaaaaaaa&quot;,
          vmAgent: {
            vmAgentVersion: &quot;aaaaaaaaaaaaaaaaaaaaaaa&quot;,
            extensionHandlers: [
              {
                type: &quot;aaaaaaaaaaaaa&quot;,
                typeHandlerVersion: &quot;aaaaa&quot;,
                status: {
                  code: &quot;aaaaaaaaaaaaaaaaaaaaaaa&quot;,
                  level: &quot;Info&quot;,
                  displayStatus: &quot;aaaaaa&quot;,
                  message: &quot;a&quot;,
                  time: &quot;2021-11-30T12:58:26.522Z&quot;,
                },
              },
            ],
            statuses: [
              {
                code: &quot;aaaaaaaaaaaaaaaaaaaaaaa&quot;,
                level: &quot;Info&quot;,
                displayStatus: &quot;aaaaaa&quot;,
                message: &quot;a&quot;,
                time: &quot;2021-11-30T12:58:26.522Z&quot;,
              },
            ],
          },
          maintenanceRedeployStatus: {
            isCustomerInitiatedMaintenanceAllowed: true,
            preMaintenanceWindowStartTime: &quot;2021-11-30T12:58:26.531Z&quot;,
            preMaintenanceWindowEndTime: &quot;2021-11-30T12:58:26.531Z&quot;,
            maintenanceWindowStartTime: &quot;2021-11-30T12:58:26.531Z&quot;,
            maintenanceWindowEndTime: &quot;2021-11-30T12:58:26.531Z&quot;,
            lastOperationResultCode: &quot;None&quot;,
            lastOperationMessage: &quot;aaaaaa&quot;,
          },
          disks: [
            {
              name: &quot;aaaaaaaaaaa&quot;,
              encryptionSettings: [
                {
                  diskEncryptionKey: {
                    secretUrl: &quot;aaaaaaaa&quot;,
                    sourceVault: {
                      id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                    },
                  },
                  keyEncryptionKey: {
                    keyUrl: &quot;aaaaaaaaaaaaaa&quot;,
                    sourceVault: {
                      id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
                    },
                  },
                  enabled: true,
                },
              ],
              statuses: [
                {
                  code: &quot;aaaaaaaaaaaaaaaaaaaaaaa&quot;,
                  level: &quot;Info&quot;,
                  displayStatus: &quot;aaaaaa&quot;,
                  message: &quot;a&quot;,
                  time: &quot;2021-11-30T12:58:26.522Z&quot;,
                },
              ],
            },
          ],
          extensions: [
            {
              name: &quot;aaaaaaaaaaaaaaaaa&quot;,
              type: &quot;aaaaaaaaa&quot;,
              typeHandlerVersion: &quot;aaaaaaaaaaaaaaaaaaaaaaaaaa&quot;,
              substatuses: [
                {
                  code: &quot;aaaaaaaaaaaaaaaaaaaaaaa&quot;,
                  level: &quot;Info&quot;,
                  displayStatus: &quot;aaaaaa&quot;,
                  message: &quot;a&quot;,
                  time: &quot;2021-11-30T12:58:26.522Z&quot;,
                },
              ],
              statuses: [
                {
                  code: &quot;aaaaaaaaaaaaaaaaaaaaaaa&quot;,
                  level: &quot;Info&quot;,
                  displayStatus: &quot;aaaaaa&quot;,
                  message: &quot;a&quot;,
                  time: &quot;2021-11-30T12:58:26.522Z&quot;,
                },
              ],
            },
          ],
          vmHealth: {
            status: {
              code: &quot;aaaaaaaaaaaaaaaaaaaaaaa&quot;,
              level: &quot;Info&quot;,
              displayStatus: &quot;aaaaaa&quot;,
              message: &quot;a&quot;,
              time: &quot;2021-11-30T12:58:26.522Z&quot;,
            },
          },
          bootDiagnostics: {
            status: {
              code: &quot;aaaaaaaaaaaaaaaaaaaaaaa&quot;,
              level: &quot;Info&quot;,
              displayStatus: &quot;aaaaaa&quot;,
              message: &quot;a&quot;,
              time: &quot;2021-11-30T12:58:26.522Z&quot;,
            },
          },
          statuses: [
            {
              code: &quot;aaaaaaaaaaaaaaaaaaaaaaa&quot;,
              level: &quot;Info&quot;,
              displayStatus: &quot;aaaaaa&quot;,
              message: &quot;a&quot;,
              time: &quot;2021-11-30T12:58:26.522Z&quot;,
            },
          ],
          placementGroupId: &quot;aaa&quot;,
        },
        additionalCapabilities: {
          ultraSSDEnabled: true,
          hibernationEnabled: true,
        },
        securityProfile: {
          uefiSettings: { secureBootEnabled: true, vTpmEnabled: true },
          encryptionAtHost: true,
          securityType: &quot;TrustedLaunch&quot;,
        },
        availabilitySet: {
          id: &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}&quot;,
        },
        licenseType: &quot;aaaaaaaaaa&quot;,
        protectionPolicy: {
          protectFromScaleIn: true,
          protectFromScaleSetActions: true,
        },
      },
      sku: { name: &quot;Classic&quot;, tier: &quot;aaaaaaaaaaaaaa&quot;, capacity: 29 },
      plan: {
        name: &quot;aaaaaaaaaa&quot;,
        publisher: &quot;aaaaaaaaaaaaaaaaaaaaaa&quot;,
        product: &quot;aaaaaaaaaaaaaaaaaaaa&quot;,
        promotionCode: &quot;aaaaaaaaaaaaaaaaaaaa&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      image: &quot;myImage&quot;,
      vault: &quot;myVault&quot;,
      key: &quot;myKey&quot;,
      disk: &quot;myDisk&quot;,
      disks: [&quot;myDisk&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      vaults: [&quot;myVault&quot;],
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      subnets: [&quot;mySubnet&quot;],
      publicIpPrefixes: [&quot;myPublicIPPrefix&quot;],
      applicationSecurityGroups: [&quot;myApplicationSecurityGroup&quot;],
      dscpConfigurations: [&quot;myDscpConfiguration&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      vmScaleSet: &quot;myVirtualMachineScaleSet&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSetVM"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">tags</span>: {},
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">networkProfileConfiguration</span>: {
          <span class="hljs-attr">networkInterfaceConfigurations</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"vmsstestnetconfig5415"</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                <span class="hljs-attr">enableAcceleratedNetworking</span>: <span class="hljs-literal">true</span>,
                <span class="hljs-attr">dnsSettings</span>: { <span class="hljs-attr">dnsServers</span>: [] },
                <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                <span class="hljs-attr">ipConfigurations</span>: [
                  {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">"vmsstestnetconfig9693"</span>,
                    <span class="hljs-attr">properties</span>: {
                      <span class="hljs-attr">subnet</span>: {
                        <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Network/virtualNetworks/vn4071/subnets/sn5503"</span>,
                      },
                      <span class="hljs-attr">privateIPAddressVersion</span>: <span class="hljs-string">"IPv4"</span>,
                      <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                      <span class="hljs-attr">publicIPAddressConfiguration</span>: {
                        <span class="hljs-attr">name</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaa"</span>,
                        <span class="hljs-attr">properties</span>: {
                          <span class="hljs-attr">idleTimeoutInMinutes</span>: <span class="hljs-number">18</span>,
                          <span class="hljs-attr">dnsSettings</span>: {
                            <span class="hljs-attr">domainNameLabel</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaa"</span>,
                          },
                          <span class="hljs-attr">ipTags</span>: [
                            {
                              <span class="hljs-attr">ipTagType</span>: <span class="hljs-string">"aaaaaaa"</span>,
                              <span class="hljs-attr">tag</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaaaaaa"</span>,
                            },
                          ],
                          <span class="hljs-attr">publicIPPrefix</span>: {
                            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                          },
                          <span class="hljs-attr">publicIPAddressVersion</span>: <span class="hljs-string">"IPv4"</span>,
                          <span class="hljs-attr">deleteOption</span>: <span class="hljs-string">"Delete"</span>,
                        },
                        <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"Basic"</span>, <span class="hljs-attr">tier</span>: <span class="hljs-string">"Regional"</span> },
                      },
                      <span class="hljs-attr">applicationGatewayBackendAddressPools</span>: [
                        {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                        },
                      ],
                      <span class="hljs-attr">applicationSecurityGroups</span>: [
                        {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                        },
                      ],
                      <span class="hljs-attr">loadBalancerBackendAddressPools</span>: [
                        {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                        },
                      ],
                      <span class="hljs-attr">loadBalancerInboundNatPools</span>: [
                        {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                        },
                      ],
                    },
                    <span class="hljs-attr">id</span>: <span class="hljs-string">"aaaaaaaaa"</span>,
                  },
                ],
                <span class="hljs-attr">enableFpga</span>: <span class="hljs-literal">true</span>,
                <span class="hljs-attr">networkSecurityGroup</span>: {
                  <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                },
                <span class="hljs-attr">deleteOption</span>: <span class="hljs-string">"Delete"</span>,
              },
              <span class="hljs-attr">id</span>: <span class="hljs-string">"aaaaaaaa"</span>,
            },
          ],
        },
        <span class="hljs-attr">hardwareProfile</span>: {
          <span class="hljs-attr">vmSize</span>: <span class="hljs-string">"Basic_A0"</span>,
          <span class="hljs-attr">vmSizeProperties</span>: { <span class="hljs-attr">vCPUsAvailable</span>: <span class="hljs-number">9</span>, <span class="hljs-attr">vCPUsPerCore</span>: <span class="hljs-number">12</span> },
        },
        <span class="hljs-attr">storageProfile</span>: {
          <span class="hljs-attr">imageReference</span>: {
            <span class="hljs-attr">publisher</span>: <span class="hljs-string">"MicrosoftWindowsServer"</span>,
            <span class="hljs-attr">offer</span>: <span class="hljs-string">"WindowsServer"</span>,
            <span class="hljs-attr">sku</span>: <span class="hljs-string">"2012-R2-Datacenter"</span>,
            <span class="hljs-attr">version</span>: <span class="hljs-string">"4.127.20180315"</span>,
            <span class="hljs-attr">sharedGalleryImageId</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaa"</span>,
            <span class="hljs-attr">id</span>: <span class="hljs-string">"a"</span>,
          },
          <span class="hljs-attr">osDisk</span>: {
            <span class="hljs-attr">osType</span>: <span class="hljs-string">"Windows"</span>,
            <span class="hljs-attr">name</span>: <span class="hljs-string">"vmss3176_vmss3176_0_OsDisk_1_6d72b805e50e4de6830303c5055077fc"</span>,
            <span class="hljs-attr">createOption</span>: <span class="hljs-string">"FromImage"</span>,
            <span class="hljs-attr">caching</span>: <span class="hljs-string">"None"</span>,
            <span class="hljs-attr">managedDisk</span>: {
              <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span>,
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/vmss3176_vmss3176_0_OsDisk_1_6d72b805e50e4de6830303c5055077fc"</span>,
              <span class="hljs-attr">diskEncryptionSet</span>: { <span class="hljs-attr">id</span>: <span class="hljs-string">"aaaaaaaaaaaa"</span> },
            },
            <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">127</span>,
            <span class="hljs-attr">encryptionSettings</span>: {
              <span class="hljs-attr">diskEncryptionKey</span>: {
                <span class="hljs-attr">secretUrl</span>: <span class="hljs-string">"aaaaaaaa"</span>,
                <span class="hljs-attr">sourceVault</span>: {
                  <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                },
              },
              <span class="hljs-attr">keyEncryptionKey</span>: {
                <span class="hljs-attr">keyUrl</span>: <span class="hljs-string">"aaaaaaaaaaaaaa"</span>,
                <span class="hljs-attr">sourceVault</span>: {
                  <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                },
              },
              <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
            },
            <span class="hljs-attr">vhd</span>: {
              <span class="hljs-attr">uri</span>: <span class="hljs-string">"https://{storageAccountName}.blob.core.windows.net/{containerName}/{vhdName}.vhd"</span>,
            },
            <span class="hljs-attr">image</span>: {
              <span class="hljs-attr">uri</span>: <span class="hljs-string">"https://{storageAccountName}.blob.core.windows.net/{containerName}/{vhdName}.vhd"</span>,
            },
            <span class="hljs-attr">writeAcceleratorEnabled</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">diffDiskSettings</span>: { <span class="hljs-attr">option</span>: <span class="hljs-string">"Local"</span>, <span class="hljs-attr">placement</span>: <span class="hljs-string">"CacheDisk"</span> },
            <span class="hljs-attr">deleteOption</span>: <span class="hljs-string">"Delete"</span>,
          },
          <span class="hljs-attr">dataDisks</span>: [
            {
              <span class="hljs-attr">lun</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">name</span>: <span class="hljs-string">"vmss3176_vmss3176_0_disk2_6c4f554bdafa49baa780eb2d128ff39d"</span>,
              <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Empty"</span>,
              <span class="hljs-attr">caching</span>: <span class="hljs-string">"None"</span>,
              <span class="hljs-attr">managedDisk</span>: {
                <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span>,
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/disks/vmss3176_vmss3176_0_disk2_6c4f554bdafa49baa780eb2d128ff39d"</span>,
                <span class="hljs-attr">diskEncryptionSet</span>: { <span class="hljs-attr">id</span>: <span class="hljs-string">"aaaaaaaaaaaa"</span> },
              },
              <span class="hljs-attr">diskSizeGB</span>: <span class="hljs-number">128</span>,
              <span class="hljs-attr">toBeDetached</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">vhd</span>: {
                <span class="hljs-attr">uri</span>: <span class="hljs-string">"https://{storageAccountName}.blob.core.windows.net/{containerName}/{vhdName}.vhd"</span>,
              },
              <span class="hljs-attr">image</span>: {
                <span class="hljs-attr">uri</span>: <span class="hljs-string">"https://{storageAccountName}.blob.core.windows.net/{containerName}/{vhdName}.vhd"</span>,
              },
              <span class="hljs-attr">writeAcceleratorEnabled</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">detachOption</span>: <span class="hljs-string">"ForceDetach"</span>,
              <span class="hljs-attr">deleteOption</span>: <span class="hljs-string">"Delete"</span>,
            },
          ],
        },
        <span class="hljs-attr">osProfile</span>: {
          <span class="hljs-attr">computerName</span>: <span class="hljs-string">"test000000"</span>,
          <span class="hljs-attr">adminUsername</span>: <span class="hljs-string">"Foo12"</span>,
          <span class="hljs-attr">windowsConfiguration</span>: {
            <span class="hljs-attr">provisionVMAgent</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">enableAutomaticUpdates</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">timeZone</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaaaaaa"</span>,
            <span class="hljs-attr">additionalUnattendContent</span>: [
              {
                <span class="hljs-attr">passName</span>: <span class="hljs-string">"OobeSystem"</span>,
                <span class="hljs-attr">componentName</span>: <span class="hljs-string">"Microsoft-Windows-Shell-Setup"</span>,
                <span class="hljs-attr">settingName</span>: <span class="hljs-string">"AutoLogon"</span>,
                <span class="hljs-attr">content</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaa"</span>,
              },
            ],
            <span class="hljs-attr">patchSettings</span>: {
              <span class="hljs-attr">patchMode</span>: <span class="hljs-string">"Manual"</span>,
              <span class="hljs-attr">enableHotpatching</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">assessmentMode</span>: <span class="hljs-string">"ImageDefault"</span>,
            },
            <span class="hljs-attr">winRM</span>: {
              <span class="hljs-attr">listeners</span>: [
                { <span class="hljs-attr">protocol</span>: <span class="hljs-string">"Http"</span>, <span class="hljs-attr">certificateUrl</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaa"</span> },
              ],
            },
          },
          <span class="hljs-attr">secrets</span>: [],
          <span class="hljs-attr">allowExtensionOperations</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">requireGuestProvisionSignal</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">adminPassword</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaa"</span>,
          <span class="hljs-attr">customData</span>: <span class="hljs-string">"aaaa"</span>,
          <span class="hljs-attr">linuxConfiguration</span>: {
            <span class="hljs-attr">disablePasswordAuthentication</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">ssh</span>: { <span class="hljs-attr">publicKeys</span>: [{ <span class="hljs-attr">path</span>: <span class="hljs-string">"aaa"</span>, <span class="hljs-attr">keyData</span>: <span class="hljs-string">"aaaaaa"</span> }] },
            <span class="hljs-attr">provisionVMAgent</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">patchSettings</span>: {
              <span class="hljs-attr">patchMode</span>: <span class="hljs-string">"ImageDefault"</span>,
              <span class="hljs-attr">assessmentMode</span>: <span class="hljs-string">"ImageDefault"</span>,
            },
          },
        },
        <span class="hljs-attr">userData</span>: <span class="hljs-string">"RXhhbXBsZSBVc2VyRGF0YQ=="</span>,
        <span class="hljs-attr">networkProfile</span>: {
          <span class="hljs-attr">networkInterfaces</span>: [
            {
              <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/virtualMachineScaleSets/{vmss-name}/virtualMachines/0/networkInterfaces/vmsstestnetconfig5415"</span>,
              <span class="hljs-attr">properties</span>: { <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">deleteOption</span>: <span class="hljs-string">"Delete"</span> },
            },
          ],
          <span class="hljs-attr">networkApiVersion</span>: <span class="hljs-string">"2020-11-01"</span>,
          <span class="hljs-attr">networkInterfaceConfigurations</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"aaaaaaaaaaa"</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                <span class="hljs-attr">deleteOption</span>: <span class="hljs-string">"Delete"</span>,
                <span class="hljs-attr">enableAcceleratedNetworking</span>: <span class="hljs-literal">true</span>,
                <span class="hljs-attr">enableFpga</span>: <span class="hljs-literal">true</span>,
                <span class="hljs-attr">enableIPForwarding</span>: <span class="hljs-literal">true</span>,
                <span class="hljs-attr">networkSecurityGroup</span>: {
                  <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                },
                <span class="hljs-attr">dnsSettings</span>: { <span class="hljs-attr">dnsServers</span>: [<span class="hljs-string">"aaaaaa"</span>] },
                <span class="hljs-attr">ipConfigurations</span>: [
                  {
                    <span class="hljs-attr">name</span>: <span class="hljs-string">"aa"</span>,
                    <span class="hljs-attr">properties</span>: {
                      <span class="hljs-attr">subnet</span>: {
                        <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                      },
                      <span class="hljs-attr">primary</span>: <span class="hljs-literal">true</span>,
                      <span class="hljs-attr">publicIPAddressConfiguration</span>: {
                        <span class="hljs-attr">name</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaaaaaaaa"</span>,
                        <span class="hljs-attr">properties</span>: {
                          <span class="hljs-attr">idleTimeoutInMinutes</span>: <span class="hljs-number">2</span>,
                          <span class="hljs-attr">deleteOption</span>: <span class="hljs-string">"Delete"</span>,
                          <span class="hljs-attr">dnsSettings</span>: {
                            <span class="hljs-attr">domainNameLabel</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaaaa"</span>,
                          },
                          <span class="hljs-attr">ipTags</span>: [
                            {
                              <span class="hljs-attr">ipTagType</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaaaa"</span>,
                              <span class="hljs-attr">tag</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaa"</span>,
                            },
                          ],
                          <span class="hljs-attr">publicIPPrefix</span>: {
                            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                          },
                          <span class="hljs-attr">publicIPAddressVersion</span>: <span class="hljs-string">"IPv4"</span>,
                          <span class="hljs-attr">publicIPAllocationMethod</span>: <span class="hljs-string">"Dynamic"</span>,
                        },
                        <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"Basic"</span>, <span class="hljs-attr">tier</span>: <span class="hljs-string">"Regional"</span> },
                      },
                      <span class="hljs-attr">privateIPAddressVersion</span>: <span class="hljs-string">"IPv4"</span>,
                      <span class="hljs-attr">applicationSecurityGroups</span>: [
                        {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                        },
                      ],
                      <span class="hljs-attr">applicationGatewayBackendAddressPools</span>: [
                        {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                        },
                      ],
                      <span class="hljs-attr">loadBalancerBackendAddressPools</span>: [
                        {
                          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                        },
                      ],
                    },
                  },
                ],
                <span class="hljs-attr">dscpConfiguration</span>: {
                  <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                },
              },
            },
          ],
        },
        <span class="hljs-attr">diagnosticsProfile</span>: {
          <span class="hljs-attr">bootDiagnostics</span>: { <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">storageUri</span>: <span class="hljs-string">"aaaaaaaaaaaaa"</span> },
        },
        <span class="hljs-attr">instanceView</span>: {
          <span class="hljs-attr">platformUpdateDomain</span>: <span class="hljs-number">23</span>,
          <span class="hljs-attr">platformFaultDomain</span>: <span class="hljs-number">14</span>,
          <span class="hljs-attr">rdpThumbPrint</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaaaaaa"</span>,
          <span class="hljs-attr">vmAgent</span>: {
            <span class="hljs-attr">vmAgentVersion</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaa"</span>,
            <span class="hljs-attr">extensionHandlers</span>: [
              {
                <span class="hljs-attr">type</span>: <span class="hljs-string">"aaaaaaaaaaaaa"</span>,
                <span class="hljs-attr">typeHandlerVersion</span>: <span class="hljs-string">"aaaaa"</span>,
                <span class="hljs-attr">status</span>: {
                  <span class="hljs-attr">code</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaa"</span>,
                  <span class="hljs-attr">level</span>: <span class="hljs-string">"Info"</span>,
                  <span class="hljs-attr">displayStatus</span>: <span class="hljs-string">"aaaaaa"</span>,
                  <span class="hljs-attr">message</span>: <span class="hljs-string">"a"</span>,
                  <span class="hljs-attr">time</span>: <span class="hljs-string">"2021-11-30T12:58:26.522Z"</span>,
                },
              },
            ],
            <span class="hljs-attr">statuses</span>: [
              {
                <span class="hljs-attr">code</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaa"</span>,
                <span class="hljs-attr">level</span>: <span class="hljs-string">"Info"</span>,
                <span class="hljs-attr">displayStatus</span>: <span class="hljs-string">"aaaaaa"</span>,
                <span class="hljs-attr">message</span>: <span class="hljs-string">"a"</span>,
                <span class="hljs-attr">time</span>: <span class="hljs-string">"2021-11-30T12:58:26.522Z"</span>,
              },
            ],
          },
          <span class="hljs-attr">maintenanceRedeployStatus</span>: {
            <span class="hljs-attr">isCustomerInitiatedMaintenanceAllowed</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">preMaintenanceWindowStartTime</span>: <span class="hljs-string">"2021-11-30T12:58:26.531Z"</span>,
            <span class="hljs-attr">preMaintenanceWindowEndTime</span>: <span class="hljs-string">"2021-11-30T12:58:26.531Z"</span>,
            <span class="hljs-attr">maintenanceWindowStartTime</span>: <span class="hljs-string">"2021-11-30T12:58:26.531Z"</span>,
            <span class="hljs-attr">maintenanceWindowEndTime</span>: <span class="hljs-string">"2021-11-30T12:58:26.531Z"</span>,
            <span class="hljs-attr">lastOperationResultCode</span>: <span class="hljs-string">"None"</span>,
            <span class="hljs-attr">lastOperationMessage</span>: <span class="hljs-string">"aaaaaa"</span>,
          },
          <span class="hljs-attr">disks</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"aaaaaaaaaaa"</span>,
              <span class="hljs-attr">encryptionSettings</span>: [
                {
                  <span class="hljs-attr">diskEncryptionKey</span>: {
                    <span class="hljs-attr">secretUrl</span>: <span class="hljs-string">"aaaaaaaa"</span>,
                    <span class="hljs-attr">sourceVault</span>: {
                      <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                    },
                  },
                  <span class="hljs-attr">keyEncryptionKey</span>: {
                    <span class="hljs-attr">keyUrl</span>: <span class="hljs-string">"aaaaaaaaaaaaaa"</span>,
                    <span class="hljs-attr">sourceVault</span>: {
                      <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
                    },
                  },
                  <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
                },
              ],
              <span class="hljs-attr">statuses</span>: [
                {
                  <span class="hljs-attr">code</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaa"</span>,
                  <span class="hljs-attr">level</span>: <span class="hljs-string">"Info"</span>,
                  <span class="hljs-attr">displayStatus</span>: <span class="hljs-string">"aaaaaa"</span>,
                  <span class="hljs-attr">message</span>: <span class="hljs-string">"a"</span>,
                  <span class="hljs-attr">time</span>: <span class="hljs-string">"2021-11-30T12:58:26.522Z"</span>,
                },
              ],
            },
          ],
          <span class="hljs-attr">extensions</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaa"</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">"aaaaaaaaa"</span>,
              <span class="hljs-attr">typeHandlerVersion</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaaaaa"</span>,
              <span class="hljs-attr">substatuses</span>: [
                {
                  <span class="hljs-attr">code</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaa"</span>,
                  <span class="hljs-attr">level</span>: <span class="hljs-string">"Info"</span>,
                  <span class="hljs-attr">displayStatus</span>: <span class="hljs-string">"aaaaaa"</span>,
                  <span class="hljs-attr">message</span>: <span class="hljs-string">"a"</span>,
                  <span class="hljs-attr">time</span>: <span class="hljs-string">"2021-11-30T12:58:26.522Z"</span>,
                },
              ],
              <span class="hljs-attr">statuses</span>: [
                {
                  <span class="hljs-attr">code</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaa"</span>,
                  <span class="hljs-attr">level</span>: <span class="hljs-string">"Info"</span>,
                  <span class="hljs-attr">displayStatus</span>: <span class="hljs-string">"aaaaaa"</span>,
                  <span class="hljs-attr">message</span>: <span class="hljs-string">"a"</span>,
                  <span class="hljs-attr">time</span>: <span class="hljs-string">"2021-11-30T12:58:26.522Z"</span>,
                },
              ],
            },
          ],
          <span class="hljs-attr">vmHealth</span>: {
            <span class="hljs-attr">status</span>: {
              <span class="hljs-attr">code</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaa"</span>,
              <span class="hljs-attr">level</span>: <span class="hljs-string">"Info"</span>,
              <span class="hljs-attr">displayStatus</span>: <span class="hljs-string">"aaaaaa"</span>,
              <span class="hljs-attr">message</span>: <span class="hljs-string">"a"</span>,
              <span class="hljs-attr">time</span>: <span class="hljs-string">"2021-11-30T12:58:26.522Z"</span>,
            },
          },
          <span class="hljs-attr">bootDiagnostics</span>: {
            <span class="hljs-attr">status</span>: {
              <span class="hljs-attr">code</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaa"</span>,
              <span class="hljs-attr">level</span>: <span class="hljs-string">"Info"</span>,
              <span class="hljs-attr">displayStatus</span>: <span class="hljs-string">"aaaaaa"</span>,
              <span class="hljs-attr">message</span>: <span class="hljs-string">"a"</span>,
              <span class="hljs-attr">time</span>: <span class="hljs-string">"2021-11-30T12:58:26.522Z"</span>,
            },
          },
          <span class="hljs-attr">statuses</span>: [
            {
              <span class="hljs-attr">code</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaaa"</span>,
              <span class="hljs-attr">level</span>: <span class="hljs-string">"Info"</span>,
              <span class="hljs-attr">displayStatus</span>: <span class="hljs-string">"aaaaaa"</span>,
              <span class="hljs-attr">message</span>: <span class="hljs-string">"a"</span>,
              <span class="hljs-attr">time</span>: <span class="hljs-string">"2021-11-30T12:58:26.522Z"</span>,
            },
          ],
          <span class="hljs-attr">placementGroupId</span>: <span class="hljs-string">"aaa"</span>,
        },
        <span class="hljs-attr">additionalCapabilities</span>: {
          <span class="hljs-attr">ultraSSDEnabled</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">hibernationEnabled</span>: <span class="hljs-literal">true</span>,
        },
        <span class="hljs-attr">securityProfile</span>: {
          <span class="hljs-attr">uefiSettings</span>: { <span class="hljs-attr">secureBootEnabled</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">vTpmEnabled</span>: <span class="hljs-literal">true</span> },
          <span class="hljs-attr">encryptionAtHost</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">securityType</span>: <span class="hljs-string">"TrustedLaunch"</span>,
        },
        <span class="hljs-attr">availabilitySet</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/availabilitySets/{availabilitySetName}"</span>,
        },
        <span class="hljs-attr">licenseType</span>: <span class="hljs-string">"aaaaaaaaaa"</span>,
        <span class="hljs-attr">protectionPolicy</span>: {
          <span class="hljs-attr">protectFromScaleIn</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">protectFromScaleSetActions</span>: <span class="hljs-literal">true</span>,
        },
      },
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"Classic"</span>, <span class="hljs-attr">tier</span>: <span class="hljs-string">"aaaaaaaaaaaaaa"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">29</span> },
      <span class="hljs-attr">plan</span>: {
        <span class="hljs-attr">name</span>: <span class="hljs-string">"aaaaaaaaaa"</span>,
        <span class="hljs-attr">publisher</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaaaa"</span>,
        <span class="hljs-attr">product</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaa"</span>,
        <span class="hljs-attr">promotionCode</span>: <span class="hljs-string">"aaaaaaaaaaaaaaaaaaaa"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">vault</span>: <span class="hljs-string">"myVault"</span>,
      <span class="hljs-attr">key</span>: <span class="hljs-string">"myKey"</span>,
      <span class="hljs-attr">disk</span>: <span class="hljs-string">"myDisk"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">vaults</span>: [<span class="hljs-string">"myVault"</span>],
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">publicIpPrefixes</span>: [<span class="hljs-string">"myPublicIPPrefix"</span>],
      <span class="hljs-attr">applicationSecurityGroups</span>: [<span class="hljs-string">"myApplicationSecurityGroup"</span>],
      <span class="hljs-attr">dscpConfigurations</span>: [<span class="hljs-string">"myDscpConfiguration"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">vmScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    }),
  },
];

</code></pre>
<h3 id="virtual-machine-scale-set-vms-update-minimum-set-gen">VirtualMachineScaleSetVMs_Update_MinimumSet_Gen</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualMachineScaleSetVM&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myVirtualMachineScaleSetVM&quot;,
    properties: () => ({ location: &quot;westus&quot; }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      image: &quot;myImage&quot;,
      vault: &quot;myVault&quot;,
      key: &quot;myKey&quot;,
      disk: &quot;myDisk&quot;,
      disks: [&quot;myDisk&quot;],
      sshPublicKeys: [&quot;mySshPublicKey&quot;],
      vaults: [&quot;myVault&quot;],
      networkInterfaces: [&quot;myNetworkInterface&quot;],
      networkSecurityGroups: [&quot;myNetworkSecurityGroup&quot;],
      subnets: [&quot;mySubnet&quot;],
      publicIpPrefixes: [&quot;myPublicIPPrefix&quot;],
      applicationSecurityGroups: [&quot;myApplicationSecurityGroup&quot;],
      dscpConfigurations: [&quot;myDscpConfiguration&quot;],
      availabilitySet: &quot;myAvailabilitySet&quot;,
      vmScaleSet: &quot;myVirtualMachineScaleSet&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualMachineScaleSetVM"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualMachineScaleSetVM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span> }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">vault</span>: <span class="hljs-string">"myVault"</span>,
      <span class="hljs-attr">key</span>: <span class="hljs-string">"myKey"</span>,
      <span class="hljs-attr">disk</span>: <span class="hljs-string">"myDisk"</span>,
      <span class="hljs-attr">disks</span>: [<span class="hljs-string">"myDisk"</span>],
      <span class="hljs-attr">sshPublicKeys</span>: [<span class="hljs-string">"mySshPublicKey"</span>],
      <span class="hljs-attr">vaults</span>: [<span class="hljs-string">"myVault"</span>],
      <span class="hljs-attr">networkInterfaces</span>: [<span class="hljs-string">"myNetworkInterface"</span>],
      <span class="hljs-attr">networkSecurityGroups</span>: [<span class="hljs-string">"myNetworkSecurityGroup"</span>],
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">publicIpPrefixes</span>: [<span class="hljs-string">"myPublicIPPrefix"</span>],
      <span class="hljs-attr">applicationSecurityGroups</span>: [<span class="hljs-string">"myApplicationSecurityGroup"</span>],
      <span class="hljs-attr">dscpConfigurations</span>: [<span class="hljs-string">"myDscpConfiguration"</span>],
      <span class="hljs-attr">availabilitySet</span>: <span class="hljs-string">"myAvailabilitySet"</span>,
      <span class="hljs-attr">vmScaleSet</span>: <span class="hljs-string">"myVirtualMachineScaleSet"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../ManagedIdentity/UserAssignedIdentity.md">UserAssignedIdentity</a></li>
<li><a href="../Compute/Image.md">Image</a></li>
<li><a href="../KeyVault/Vault.md">Vault</a></li>
<li><a href="../KeyVault/Key.md">Key</a></li>
<li><a href="../Compute/Disk.md">Disk</a></li>
<li><a href="../Compute/Disk.md">Disk</a></li>
<li><a href="../Compute/SshPublicKey.md">SshPublicKey</a></li>
<li><a href="../KeyVault/Vault.md">Vault</a></li>
<li><a href="../Network/NetworkInterface.md">NetworkInterface</a></li>
<li><a href="../Network/NetworkSecurityGroup.md">NetworkSecurityGroup</a></li>
<li><a href="../Network/Subnet.md">Subnet</a></li>
<li><a href="../Network/PublicIPPrefix.md">PublicIPPrefix</a></li>
<li><a href="../Network/ApplicationSecurityGroup.md">ApplicationSecurityGroup</a></li>
<li><a href="../Network/DscpConfiguration.md">DscpConfiguration</a></li>
<li><a href="../Compute/AvailabilitySet.md">AvailabilitySet</a></li>
<li><a href="../Compute/VirtualMachineScaleSet.md">VirtualMachineScaleSet</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    instanceId: {
      readOnly: true,
      type: 'string',
      description: 'The virtual machine instance ID.'
    },
    sku: {
      readOnly: true,
      description: 'The virtual machine SKU.',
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
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        latestModelApplied: {
          readOnly: true,
          type: 'boolean',
          description: 'Specifies whether the latest model has been applied to the virtual machine.'
        },
        vmId: {
          readOnly: true,
          type: 'string',
          description: 'Azure VM unique ID.'
        },
        instanceView: {
          readOnly: true,
          description: 'The virtual machine instance view.',
          properties: {
            platformUpdateDomain: {
              type: 'integer',
              format: 'int32',
              description: 'The Update Domain count.'
            },
            platformFaultDomain: {
              type: 'integer',
              format: 'int32',
              description: 'The Fault Domain count.'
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
              description: 'The disks information.'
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
            assignedHost: {
              type: 'string',
              readOnly: true,
              description: 'Resource id of the dedicated host, on which the virtual machine is allocated through automatic placement, when the virtual machine is associated with a dedicated host group that has automatic placement enabled. <br><br>Minimum api-version: 2020-06-01.'
            },
            placementGroupId: {
              type: 'string',
              description: 'The placement group in which the VM is running. If the VM is deallocated it will not have a placementGroupId.'
            }
          }
        },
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
          description: 'Specifies additional capabilities enabled or disabled on the virtual machine in the scale set. For instance: whether the virtual machine has the capability to support attaching managed data disks with UltraSSD_LRS storage account type.',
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
          description: 'Specifies the operating system settings for the virtual machine.',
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
        networkProfileConfiguration: {
          description: 'Specifies the network profile configuration of the virtual machine.',
          properties: {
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
                        'x-ms-enum': { name: 'DeleteOptions', modelAsString: true }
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
                      id: { type: 'string', description: 'Resource Id' }
                    },
                    'x-ms-azure-resource': true
                  }
                ],
                description: &quot;Describes a virtual machine scale set network profile's network configurations.&quot;
              },
              description: 'The list of network configurations.'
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
          description: 'Specifies information about the availability set that the virtual machine should be assigned to. Virtual machines specified in the same availability set are allocated to different nodes to maximize availability. For more information about availability sets, see [Availability sets overview](https://docs.microsoft.com/azure/virtual-machines/availability-set-overview). <br><br> For more information on Azure planned maintenance, see [Maintenance and updates for Virtual Machines in Azure](https://docs.microsoft.com/azure/virtual-machines/maintenance-and-updates) <br><br> Currently, a VM can only be added to availability set at creation time. An existing VM cannot be added to an availability set.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The provisioning state, which only appears in the response.'
        },
        licenseType: {
          type: 'string',
          description: 'Specifies that the image or disk that is being used was licensed on-premises. <br><br> Possible values for Windows Server operating system are: <br><br> Windows_Client <br><br> Windows_Server <br><br> Possible values for Linux Server operating system are: <br><br> RHEL_BYOS (for RHEL) <br><br> SLES_BYOS (for SUSE) <br><br> For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing) <br><br> [Azure Hybrid Use Benefit for Linux Server](https://docs.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux) <br><br> Minimum api-version: 2015-06-15'
        },
        modelDefinitionApplied: {
          readOnly: true,
          type: 'string',
          description: 'Specifies whether the model applied to the virtual machine is the model of the virtual machine scale set or the customized model for the virtual machine.'
        },
        protectionPolicy: {
          description: 'Specifies the protection policy of the virtual machine.',
          properties: {
            protectFromScaleIn: {
              type: 'boolean',
              description: &quot;Indicates that the virtual machine scale set VM shouldn't be considered for deletion during a scale-in operation.&quot;
            },
            protectFromScaleSetActions: {
              type: 'boolean',
              description: 'Indicates that model updates or actions (including scale-in) initiated on the virtual machine scale set should not be applied to the virtual machine scale set VM.'
            }
          }
        },
        userData: {
          type: 'string',
          description: 'UserData for the VM, which must be base-64 encoded. Customer should not pass any secrets in here. <br><br>Minimum api-version: 2021-03-01'
        }
      },
      description: 'Describes the properties of a virtual machine scale set virtual machine.'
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
    zones: {
      readOnly: true,
      type: 'array',
      items: { type: 'string' },
      description: 'The virtual machine zones.'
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
  description: 'Describes a virtual machine scale set virtual machine.'
}
" style="position: relative;">{
  properties: {
    instanceId: {
      readOnly: true,
      type: 'string',
      description: 'The virtual machine instance ID.'
    },
    sku: {
      readOnly: true,
      description: 'The virtual machine SKU.',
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
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        latestModelApplied: {
          readOnly: true,
          type: 'boolean',
          description: 'Specifies whether the latest model has been applied to the virtual machine.'
        },
        vmId: {
          readOnly: true,
          type: 'string',
          description: 'Azure VM unique ID.'
        },
        instanceView: {
          readOnly: true,
          description: 'The virtual machine instance view.',
          properties: {
            platformUpdateDomain: {
              type: 'integer',
              format: 'int32',
              description: 'The Update Domain count.'
            },
            platformFaultDomain: {
              type: 'integer',
              format: 'int32',
              description: 'The Fault Domain count.'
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
              description: 'The disks information.'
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
            assignedHost: {
              type: 'string',
              readOnly: true,
              description: 'Resource id of the dedicated host, on which the virtual machine is allocated through automatic placement, when the virtual machine is associated with a dedicated host group that has automatic placement enabled. &lt;br&gt;&lt;br&gt;Minimum api-version: 2020-06-01.'
            },
            placementGroupId: {
              type: 'string',
              description: 'The placement group in which the VM is running. If the VM is deallocated it will not have a placementGroupId.'
            }
          }
        },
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
          description: 'Specifies additional capabilities enabled or disabled on the virtual machine in the scale set. For instance: whether the virtual machine has the capability to support attaching managed data disks with UltraSSD_LRS storage account type.',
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
          description: 'Specifies the operating system settings for the virtual machine.',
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
        networkProfileConfiguration: {
          description: 'Specifies the network profile configuration of the virtual machine.',
          properties: {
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
                        'x-ms-enum': { name: 'DeleteOptions', modelAsString: true }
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
                      id: { type: 'string', description: 'Resource Id' }
                    },
                    'x-ms-azure-resource': true
                  }
                ],
                description: "Describes a virtual machine scale set network profile's network configurations."
              },
              description: 'The list of network configurations.'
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
          description: 'Specifies information about the availability set that the virtual machine should be assigned to. Virtual machines specified in the same availability set are allocated to different nodes to maximize availability. For more information about availability sets, see [Availability sets overview](https://docs.microsoft.com/azure/virtual-machines/availability-set-overview). &lt;br&gt;&lt;br&gt; For more information on Azure planned maintenance, see [Maintenance and updates for Virtual Machines in Azure](https://docs.microsoft.com/azure/virtual-machines/maintenance-and-updates) &lt;br&gt;&lt;br&gt; Currently, a VM can only be added to availability set at creation time. An existing VM cannot be added to an availability set.',
          properties: { id: { type: 'string', description: 'Resource Id' } },
          'x-ms-azure-resource': true
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The provisioning state, which only appears in the response.'
        },
        licenseType: {
          type: 'string',
          description: 'Specifies that the image or disk that is being used was licensed on-premises. &lt;br&gt;&lt;br&gt; Possible values for Windows Server operating system are: &lt;br&gt;&lt;br&gt; Windows_Client &lt;br&gt;&lt;br&gt; Windows_Server &lt;br&gt;&lt;br&gt; Possible values for Linux Server operating system are: &lt;br&gt;&lt;br&gt; RHEL_BYOS (for RHEL) &lt;br&gt;&lt;br&gt; SLES_BYOS (for SUSE) &lt;br&gt;&lt;br&gt; For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing) &lt;br&gt;&lt;br&gt; [Azure Hybrid Use Benefit for Linux Server](https://docs.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux) &lt;br&gt;&lt;br&gt; Minimum api-version: 2015-06-15'
        },
        modelDefinitionApplied: {
          readOnly: true,
          type: 'string',
          description: 'Specifies whether the model applied to the virtual machine is the model of the virtual machine scale set or the customized model for the virtual machine.'
        },
        protectionPolicy: {
          description: 'Specifies the protection policy of the virtual machine.',
          properties: {
            protectFromScaleIn: {
              type: 'boolean',
              description: "Indicates that the virtual machine scale set VM shouldn't be considered for deletion during a scale-in operation."
            },
            protectFromScaleSetActions: {
              type: 'boolean',
              description: 'Indicates that model updates or actions (including scale-in) initiated on the virtual machine scale set should not be applied to the virtual machine scale set VM.'
            }
          }
        },
        userData: {
          type: 'string',
          description: 'UserData for the VM, which must be base-64 encoded. Customer should not pass any secrets in here. &lt;br&gt;&lt;br&gt;Minimum api-version: 2021-03-01'
        }
      },
      description: 'Describes the properties of a virtual machine scale set virtual machine.'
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
    zones: {
      readOnly: true,
      type: 'array',
      items: { type: 'string' },
      description: 'The virtual machine zones.'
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
  description: 'Describes a virtual machine scale set virtual machine.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/2022-03-01/virtualMachineScaleSet.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
