// docs/Providers/AWS/resources/EC2/VpnConnection.md
var frontmatter = {
	"id": "VpnConnection",
	"title": "Vpn Connection"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 3,
		"children": []
	},
	{
		"value": "Properties",
		"id": "properties",
		"level": 3,
		"children": []
	},
	{
		"value": "Dependencies",
		"id": "dependencies",
		"level": 3,
		"children": []
	},
	{
		"value": "Used By",
		"id": "used-by",
		"level": 3,
		"children": []
	},
	{
		"value": "List",
		"id": "list",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="vpn-connection">Vpn Connection</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#VpnConnections:">Vpn Connection</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VpnConnection&quot;,
    group: &quot;EC2&quot;,
    name: &quot;vpn-connection&quot;,
    properties: ({}) => ({
      Category: &quot;VPN&quot;,
    }),
    dependencies: () => ({
      customerGateway: &quot;cgw&quot;,
      vpnGateway: &quot;vpw&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VpnConnection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"vpn-connection"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Category</span>: <span class="hljs-string">"VPN"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">customerGateway</span>: <span class="hljs-string">"cgw"</span>,
      <span class="hljs-attr">vpnGateway</span>: <span class="hljs-string">"vpw"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/site2site">site2site</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/cross-cloud/vpn-aws-azure">vpn aws azure</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createvpnconnectioncommandoutput.html">CreateVpnConnectionCommandOutput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./VpnGateway.md">Vpn Gateway</a></li>
<li><a href="./TransitGateway.md">Transit Gateway</a></li>
<li><a href="./CustomerGateway.md">Customer Gateway</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./TransitGatewayAttachment.md">EC2 Transit Gateway Attachment</a></li>
<li><a href="./VpnConnectionRoute.md">EC2 Vpn Connection Route</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t VpnConnection
" style="position: relative;">gc l -t VpnConnection
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VpnConnection from aws                                       │
├─────────────────────────────────────────────────────────────────────┤
│ name: vpn-connection                                                │
│ managedByUs: Yes                                                    │
│ live:                                                               │
│   CustomerGatewayConfiguration: <?xml version=&quot;1.0&quot; encoding=&quot;UTF-… │
│ <vpn_connection id=&quot;vpn-052178048d9de6cf8&quot;>                         │
│   <customer_gateway_id>cgw-0d899ea9051e3fdc1</customer_gateway_id>  │
│   <vpn_gateway_id>vgw-06555515abec40521</vpn_gateway_id>            │
│   <vpn_connection_type>ipsec.1</vpn_connection_type>                │
│   <ipsec_tunnel>                                                    │
│     <customer_gateway>                                              │
│       <tunnel_outside_address>                                      │
│         <ip_address>1.1.1.1</ip_address>                            │
│       </tunnel_outside_address>                                     │
│       <tunnel_inside_address>                                       │
│         <ip_address>169.254.116.138</ip_address>                    │
│         <network_mask>255.255.255.252</network_mask>                │
│         <network_cidr>30</network_cidr>                             │
│       </tunnel_inside_address>                                      │
│       <bgp>                                                         │
│         <asn>65000</asn>                                            │
│         <hold_time>30</hold_time>                                   │
│       </bgp>                                                        │
│     </customer_gateway>                                             │
│     <vpn_gateway>                                                   │
│       <tunnel_outside_address>                                      │
│         <ip_address>34.234.9.159</ip_address>                       │
│       </tunnel_outside_address>                                     │
│       <tunnel_inside_address>                                       │
│         <ip_address>169.254.116.137</ip_address>                    │
│         <network_mask>255.255.255.252</network_mask>                │
│         <network_cidr>30</network_cidr>                             │
│       </tunnel_inside_address>                                      │
│       <bgp>                                                         │
│         <asn>64512</asn>                                            │
│         <hold_time>30</hold_time>                                   │
│       </bgp>                                                        │
│     </vpn_gateway>                                                  │
│     <ike>                                                           │
│       <authentication_protocol>sha1</authentication_protocol>       │
│       <encryption_protocol>aes-128-cbc</encryption_protocol>        │
│       <lifetime>28800</lifetime>                                    │
│       <perfect_forward_secrecy>group2</perfect_forward_secrecy>     │
│       <mode>main</mode>                                             │
│       <pre_shared_key>IzjMuMR4V4pda_ihfTPhDCoE385zSYCb</pre_shared… │
│     </ike>                                                          │
│     <ipsec>                                                         │
│       <protocol>esp</protocol>                                      │
│       <authentication_protocol>hmac-sha1-96</authentication_protoc… │
│       <encryption_protocol>aes-128-cbc</encryption_protocol>        │
│       <lifetime>3600</lifetime>                                     │
│       <perfect_forward_secrecy>group2</perfect_forward_secrecy>     │
│       <mode>tunnel</mode>                                           │
│       <clear_df_bit>true</clear_df_bit>                             │
│       <fragmentation_before_encryption>true</fragmentation_before_… │
│       <tcp_mss_adjustment>1379</tcp_mss_adjustment>                 │
│       <dead_peer_detection>                                         │
│         <interval>10</interval>                                     │
│         <retries>3</retries>                                        │
│       </dead_peer_detection>                                        │
│     </ipsec>                                                        │
│   </ipsec_tunnel>                                                   │
│   <ipsec_tunnel>                                                    │
│     <customer_gateway>                                              │
│       <tunnel_outside_address>                                      │
│         <ip_address>1.1.1.1</ip_address>                            │
│       </tunnel_outside_address>                                     │
│       <tunnel_inside_address>                                       │
│         <ip_address>169.254.145.186</ip_address>                    │
│         <network_mask>255.255.255.252</network_mask>                │
│         <network_cidr>30</network_cidr>                             │
│       </tunnel_inside_address>                                      │
│       <bgp>                                                         │
│         <asn>65000</asn>                                            │
│         <hold_time>30</hold_time>                                   │
│       </bgp>                                                        │
│     </customer_gateway>                                             │
│     <vpn_gateway>                                                   │
│       <tunnel_outside_address>                                      │
│         <ip_address>52.44.201.245</ip_address>                      │
│       </tunnel_outside_address>                                     │
│       <tunnel_inside_address>                                       │
│         <ip_address>169.254.145.185</ip_address>                    │
│         <network_mask>255.255.255.252</network_mask>                │
│         <network_cidr>30</network_cidr>                             │
│       </tunnel_inside_address>                                      │
│       <bgp>                                                         │
│         <asn>64512</asn>                                            │
│         <hold_time>30</hold_time>                                   │
│       </bgp>                                                        │
│     </vpn_gateway>                                                  │
│     <ike>                                                           │
│       <authentication_protocol>sha1</authentication_protocol>       │
│       <encryption_protocol>aes-128-cbc</encryption_protocol>        │
│       <lifetime>28800</lifetime>                                    │
│       <perfect_forward_secrecy>group2</perfect_forward_secrecy>     │
│       <mode>main</mode>                                             │
│       <pre_shared_key>G8d_wKpyBjTbVJs2xDrjIaSXftOJn414</pre_shared… │
│     </ike>                                                          │
│     <ipsec>                                                         │
│       <protocol>esp</protocol>                                      │
│       <authentication_protocol>hmac-sha1-96</authentication_protoc… │
│       <encryption_protocol>aes-128-cbc</encryption_protocol>        │
│       <lifetime>3600</lifetime>                                     │
│       <perfect_forward_secrecy>group2</perfect_forward_secrecy>     │
│       <mode>tunnel</mode>                                           │
│       <clear_df_bit>true</clear_df_bit>                             │
│       <fragmentation_before_encryption>true</fragmentation_before_… │
│       <tcp_mss_adjustment>1379</tcp_mss_adjustment>                 │
│       <dead_peer_detection>                                         │
│         <interval>10</interval>                                     │
│         <retries>3</retries>                                        │
│       </dead_peer_detection>                                        │
│     </ipsec>                                                        │
│   </ipsec_tunnel>                                                   │
│ </vpn_connection>                                                   │
│   CustomerGatewayId: cgw-0d899ea9051e3fdc1                          │
│   Category: VPN                                                     │
│   State: available                                                  │
│   Type: ipsec.1                                                     │
│   VpnConnectionId: vpn-052178048d9de6cf8                            │
│   VpnGatewayId: vgw-06555515abec40521                               │
│   GatewayAssociationState: associated                               │
│   Options:                                                          │
│     EnableAcceleration: false                                       │
│     StaticRoutesOnly: false                                         │
│     LocalIpv4NetworkCidr: 0.0.0.0/0                                 │
│     RemoteIpv4NetworkCidr: 0.0.0.0/0                                │
│     OutsideIpAddressType: PublicIpv4                                │
│     TunnelInsideIpVersion: ipv4                                     │
│     TunnelOptions:                                                  │
│       - OutsideIpAddress: 34.234.9.159                              │
│         TunnelInsideCidr: 169.254.116.136/30                        │
│         PreSharedKey: IzjMuMR4V4pda_ihfTPhDCoE385zSYCb              │
│       - OutsideIpAddress: 52.44.201.245                             │
│         TunnelInsideCidr: 169.254.145.184/30                        │
│         PreSharedKey: G8d_wKpyBjTbVJs2xDrjIaSXftOJn414              │
│   Routes: []                                                        │
│   Tags:                                                             │
│     - Key: gc-created-by-provider                                   │
│       Value: aws                                                    │
│     - Key: gc-managed-by                                            │
│       Value: grucloud                                               │
│     - Key: gc-project-name                                          │
│       Value: customer-gateway                                       │
│     - Key: gc-stage                                                 │
│       Value: dev                                                    │
│     - Key: Name                                                     │
│       Value: vpn-connection                                         │
│   VgwTelemetry:                                                     │
│     - AcceptedRouteCount: 0                                         │
│       LastStatusChange: 2022-06-24T13:56:36.000Z                    │
│       OutsideIpAddress: 34.234.9.159                                │
│       Status: DOWN                                                  │
│       StatusMessage:                                                │
│     - AcceptedRouteCount: 0                                         │
│       LastStatusChange: 2022-06-24T13:56:37.000Z                    │
│       OutsideIpAddress: 52.44.201.245                               │
│       Status: DOWN                                                  │
│       StatusMessage:                                                │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────┐
│ aws                                                                │
├────────────────────┬───────────────────────────────────────────────┤
│ EC2::VpnConnection │ vpn-connection                                │
└────────────────────┴───────────────────────────────────────────────┘
1 resources, 1 type, 1 provider
Command &quot;gc l -t VpnConnection&quot; executed in 5s, 97 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VpnConnection from aws                                       │
├─────────────────────────────────────────────────────────────────────┤
│ name: vpn-connection                                                │
│ managedByUs: Yes                                                    │
│ live:                                                               │
│   CustomerGatewayConfiguration: &lt;?xml version="1.0" encoding="UTF-… │
│ &lt;vpn_connection id="vpn-052178048d9de6cf8"&gt;                         │
│   &lt;customer_gateway_id&gt;cgw-0d899ea9051e3fdc1&lt;/customer_gateway_id&gt;  │
│   &lt;vpn_gateway_id&gt;vgw-06555515abec40521&lt;/vpn_gateway_id&gt;            │
│   &lt;vpn_connection_type&gt;ipsec.1&lt;/vpn_connection_type&gt;                │
│   &lt;ipsec_tunnel&gt;                                                    │
│     &lt;customer_gateway&gt;                                              │
│       &lt;tunnel_outside_address&gt;                                      │
│         &lt;ip_address&gt;1.1.1.1&lt;/ip_address&gt;                            │
│       &lt;/tunnel_outside_address&gt;                                     │
│       &lt;tunnel_inside_address&gt;                                       │
│         &lt;ip_address&gt;169.254.116.138&lt;/ip_address&gt;                    │
│         &lt;network_mask&gt;255.255.255.252&lt;/network_mask&gt;                │
│         &lt;network_cidr&gt;30&lt;/network_cidr&gt;                             │
│       &lt;/tunnel_inside_address&gt;                                      │
│       &lt;bgp&gt;                                                         │
│         &lt;asn&gt;65000&lt;/asn&gt;                                            │
│         &lt;hold_time&gt;30&lt;/hold_time&gt;                                   │
│       &lt;/bgp&gt;                                                        │
│     &lt;/customer_gateway&gt;                                             │
│     &lt;vpn_gateway&gt;                                                   │
│       &lt;tunnel_outside_address&gt;                                      │
│         &lt;ip_address&gt;34.234.9.159&lt;/ip_address&gt;                       │
│       &lt;/tunnel_outside_address&gt;                                     │
│       &lt;tunnel_inside_address&gt;                                       │
│         &lt;ip_address&gt;169.254.116.137&lt;/ip_address&gt;                    │
│         &lt;network_mask&gt;255.255.255.252&lt;/network_mask&gt;                │
│         &lt;network_cidr&gt;30&lt;/network_cidr&gt;                             │
│       &lt;/tunnel_inside_address&gt;                                      │
│       &lt;bgp&gt;                                                         │
│         &lt;asn&gt;64512&lt;/asn&gt;                                            │
│         &lt;hold_time&gt;30&lt;/hold_time&gt;                                   │
│       &lt;/bgp&gt;                                                        │
│     &lt;/vpn_gateway&gt;                                                  │
│     &lt;ike&gt;                                                           │
│       &lt;authentication_protocol&gt;sha1&lt;/authentication_protocol&gt;       │
│       &lt;encryption_protocol&gt;aes-128-cbc&lt;/encryption_protocol&gt;        │
│       &lt;lifetime&gt;28800&lt;/lifetime&gt;                                    │
│       &lt;perfect_forward_secrecy&gt;group2&lt;/perfect_forward_secrecy&gt;     │
│       &lt;mode&gt;main&lt;/mode&gt;                                             │
│       &lt;pre_shared_key&gt;IzjMuMR4V4pda_ihfTPhDCoE385zSYCb&lt;/pre_shared… │
│     &lt;/ike&gt;                                                          │
│     &lt;ipsec&gt;                                                         │
│       &lt;protocol&gt;esp&lt;/protocol&gt;                                      │
│       &lt;authentication_protocol&gt;hmac-sha1-96&lt;/authentication_protoc… │
│       &lt;encryption_protocol&gt;aes-128-cbc&lt;/encryption_protocol&gt;        │
│       &lt;lifetime&gt;3600&lt;/lifetime&gt;                                     │
│       &lt;perfect_forward_secrecy&gt;group2&lt;/perfect_forward_secrecy&gt;     │
│       &lt;mode&gt;tunnel&lt;/mode&gt;                                           │
│       &lt;clear_df_bit&gt;true&lt;/clear_df_bit&gt;                             │
│       &lt;fragmentation_before_encryption&gt;true&lt;/fragmentation_before_… │
│       &lt;tcp_mss_adjustment&gt;1379&lt;/tcp_mss_adjustment&gt;                 │
│       &lt;dead_peer_detection&gt;                                         │
│         &lt;interval&gt;10&lt;/interval&gt;                                     │
│         &lt;retries&gt;3&lt;/retries&gt;                                        │
│       &lt;/dead_peer_detection&gt;                                        │
│     &lt;/ipsec&gt;                                                        │
│   &lt;/ipsec_tunnel&gt;                                                   │
│   &lt;ipsec_tunnel&gt;                                                    │
│     &lt;customer_gateway&gt;                                              │
│       &lt;tunnel_outside_address&gt;                                      │
│         &lt;ip_address&gt;1.1.1.1&lt;/ip_address&gt;                            │
│       &lt;/tunnel_outside_address&gt;                                     │
│       &lt;tunnel_inside_address&gt;                                       │
│         &lt;ip_address&gt;169.254.145.186&lt;/ip_address&gt;                    │
│         &lt;network_mask&gt;255.255.255.252&lt;/network_mask&gt;                │
│         &lt;network_cidr&gt;30&lt;/network_cidr&gt;                             │
│       &lt;/tunnel_inside_address&gt;                                      │
│       &lt;bgp&gt;                                                         │
│         &lt;asn&gt;65000&lt;/asn&gt;                                            │
│         &lt;hold_time&gt;30&lt;/hold_time&gt;                                   │
│       &lt;/bgp&gt;                                                        │
│     &lt;/customer_gateway&gt;                                             │
│     &lt;vpn_gateway&gt;                                                   │
│       &lt;tunnel_outside_address&gt;                                      │
│         &lt;ip_address&gt;52.44.201.245&lt;/ip_address&gt;                      │
│       &lt;/tunnel_outside_address&gt;                                     │
│       &lt;tunnel_inside_address&gt;                                       │
│         &lt;ip_address&gt;169.254.145.185&lt;/ip_address&gt;                    │
│         &lt;network_mask&gt;255.255.255.252&lt;/network_mask&gt;                │
│         &lt;network_cidr&gt;30&lt;/network_cidr&gt;                             │
│       &lt;/tunnel_inside_address&gt;                                      │
│       &lt;bgp&gt;                                                         │
│         &lt;asn&gt;64512&lt;/asn&gt;                                            │
│         &lt;hold_time&gt;30&lt;/hold_time&gt;                                   │
│       &lt;/bgp&gt;                                                        │
│     &lt;/vpn_gateway&gt;                                                  │
│     &lt;ike&gt;                                                           │
│       &lt;authentication_protocol&gt;sha1&lt;/authentication_protocol&gt;       │
│       &lt;encryption_protocol&gt;aes-128-cbc&lt;/encryption_protocol&gt;        │
│       &lt;lifetime&gt;28800&lt;/lifetime&gt;                                    │
│       &lt;perfect_forward_secrecy&gt;group2&lt;/perfect_forward_secrecy&gt;     │
│       &lt;mode&gt;main&lt;/mode&gt;                                             │
│       &lt;pre_shared_key&gt;G8d_wKpyBjTbVJs2xDrjIaSXftOJn414&lt;/pre_shared… │
│     &lt;/ike&gt;                                                          │
│     &lt;ipsec&gt;                                                         │
│       &lt;protocol&gt;esp&lt;/protocol&gt;                                      │
│       &lt;authentication_protocol&gt;hmac-sha1-96&lt;/authentication_protoc… │
│       &lt;encryption_protocol&gt;aes-128-cbc&lt;/encryption_protocol&gt;        │
│       &lt;lifetime&gt;3600&lt;/lifetime&gt;                                     │
│       &lt;perfect_forward_secrecy&gt;group2&lt;/perfect_forward_secrecy&gt;     │
│       &lt;mode&gt;tunnel&lt;/mode&gt;                                           │
│       &lt;clear_df_bit&gt;true&lt;/clear_df_bit&gt;                             │
│       &lt;fragmentation_before_encryption&gt;true&lt;/fragmentation_before_… │
│       &lt;tcp_mss_adjustment&gt;1379&lt;/tcp_mss_adjustment&gt;                 │
│       &lt;dead_peer_detection&gt;                                         │
│         &lt;interval&gt;10&lt;/interval&gt;                                     │
│         &lt;retries&gt;3&lt;/retries&gt;                                        │
│       &lt;/dead_peer_detection&gt;                                        │
│     &lt;/ipsec&gt;                                                        │
│   &lt;/ipsec_tunnel&gt;                                                   │
│ &lt;/vpn_connection&gt;                                                   │
│   CustomerGatewayId: cgw-0d899ea9051e3fdc1                          │
│   Category: VPN                                                     │
│   State: available                                                  │
│   Type: ipsec.1                                                     │
│   VpnConnectionId: vpn-052178048d9de6cf8                            │
│   VpnGatewayId: vgw-06555515abec40521                               │
│   GatewayAssociationState: associated                               │
│   Options:                                                          │
│     EnableAcceleration: false                                       │
│     StaticRoutesOnly: false                                         │
│     LocalIpv4NetworkCidr: 0.0.0.0/0                                 │
│     RemoteIpv4NetworkCidr: 0.0.0.0/0                                │
│     OutsideIpAddressType: PublicIpv4                                │
│     TunnelInsideIpVersion: ipv4                                     │
│     TunnelOptions:                                                  │
│       - OutsideIpAddress: 34.234.9.159                              │
│         TunnelInsideCidr: 169.254.116.136/30                        │
│         PreSharedKey: IzjMuMR4V4pda_ihfTPhDCoE385zSYCb              │
│       - OutsideIpAddress: 52.44.201.245                             │
│         TunnelInsideCidr: 169.254.145.184/30                        │
│         PreSharedKey: G8d_wKpyBjTbVJs2xDrjIaSXftOJn414              │
│   Routes: []                                                        │
│   Tags:                                                             │
│     - Key: gc-created-by-provider                                   │
│       Value: aws                                                    │
│     - Key: gc-managed-by                                            │
│       Value: grucloud                                               │
│     - Key: gc-project-name                                          │
│       Value: customer-gateway                                       │
│     - Key: gc-stage                                                 │
│       Value: dev                                                    │
│     - Key: Name                                                     │
│       Value: vpn-connection                                         │
│   VgwTelemetry:                                                     │
│     - AcceptedRouteCount: 0                                         │
│       LastStatusChange: 2022-06-24T13:56:36.000Z                    │
│       OutsideIpAddress: 34.234.9.159                                │
│       Status: DOWN                                                  │
│       StatusMessage:                                                │
│     - AcceptedRouteCount: 0                                         │
│       LastStatusChange: 2022-06-24T13:56:37.000Z                    │
│       OutsideIpAddress: 52.44.201.245                               │
│       Status: DOWN                                                  │
│       StatusMessage:                                                │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────┐
│ aws                                                                │
├────────────────────┬───────────────────────────────────────────────┤
│ EC2::VpnConnection │ vpn-connection                                │
└────────────────────┴───────────────────────────────────────────────┘
1 resources, 1 type, 1 provider
Command "gc l -t VpnConnection" executed in 5s, 97 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
