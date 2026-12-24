// docs/Providers/AWS/resources/EC2/ClientVpnEndpoint.md
var frontmatter = {
	"id": "ClientVpnEndpoint",
	"title": "Client VPN Endpoint"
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
		"value": "List",
		"id": "list",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="client-vpn-endpoint">Client VPN Endpoint</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#ClientVPNEndpoints:">Client VPN Endpoint</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ClientVpnEndpoint&quot;,
    group: &quot;EC2&quot;,
    name: &quot;client-vpn&quot;,
    properties: ({ getId }) => ({
      ClientCidrBlock: &quot;10.0.0.0/16&quot;,
      AuthenticationOptions: [
        {
          Type: &quot;certificate-authentication&quot;,
          MutualAuthentication: {
            ClientRootCertificateChainArn: \`\${getId({
              type: &quot;Certificate&quot;,
              group: &quot;ACM&quot;,
              name: &quot;client1.vpn.tld&quot;,
            })}\`,
          },
        },
      ],
    }),
    dependencies: ({}) => ({
      serverCertificate: &quot;server&quot;,
      clientCertificate: &quot;client1.vpn.tld&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ClientVpnEndpoint"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"client-vpn"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-title class_">ClientCidrBlock</span>: <span class="hljs-string">"10.0.0.0/16"</span>,
      <span class="hljs-title class_">AuthenticationOptions</span>: [
        {
          <span class="hljs-title class_">Type</span>: <span class="hljs-string">"certificate-authentication"</span>,
          <span class="hljs-title class_">MutualAuthentication</span>: {
            <span class="hljs-title class_">ClientRootCertificateChainArn</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
              type: <span class="hljs-string">"Certificate"</span>,
              group: <span class="hljs-string">"ACM"</span>,
              name: <span class="hljs-string">"client1.vpn.tld"</span>,
            })}</span>\`</span>,
          },
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">serverCertificate</span>: <span class="hljs-string">"server"</span>,
      <span class="hljs-attr">clientCertificate</span>: <span class="hljs-string">"client1.vpn.tld"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/client-vpn-endpoint">client-vpn-endpoint</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createclientvpnendpointcommandinput.html">CreateClientVpnEndpointCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="../ACM/Certificate.md">ACM Certificate</a></li>
<li><a href="./Vpc">Vpc</a></li>
<li><a href="./SecurityGroup.md">Security Group</a></li>
<li><a href="../CloudWatchLogs/LogGroup.md">CloudWatchLogs LogGroup</a></li>
<li><a href="../CloudWatchLogs/LogStream.md">CloudWatchLogs LogStream</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t ClientVpnEndpoint
" style="position: relative;">gc l -t ClientVpnEndpoint
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::ClientVpnEndpoint from aws                                                            │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: client-vpn                                                                             │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   ClientVpnEndpointId: cvpn-endpoint-0a4eb6f262142e601                                       │
│   Description:                                                                               │
│   Status:                                                                                    │
│     Code: pending-associate                                                                  │
│   CreationTime: 2022-07-19T12:57:40                                                          │
│   DnsName: *.cvpn-endpoint-0a4eb6f262142e601.prod.clientvpn.us-east-1.amazonaws.com          │
│   ClientCidrBlock: 10.0.0.0/16                                                               │
│   SplitTunnel: false                                                                         │
│   VpnProtocol: openvpn                                                                       │
│   TransportProtocol: udp                                                                     │
│   VpnPort: 443                                                                               │
│   ServerCertificateArn: arn:aws:acm:us-east-1:840541460064:certificate/555b616a-ca01-4ccf-b… │
│   AuthenticationOptions:                                                                     │
│     - Type: certificate-authentication                                                       │
│       MutualAuthentication:                                                                  │
│         ClientRootCertificateChain: arn:aws:acm:us-east-1:840541460064:certificate/81633d75… │
│   ConnectionLogOptions:                                                                      │
│     Enabled: false                                                                           │
│   Tags:                                                                                      │
│     - Key: Name                                                                              │
│       Value: client-vpn                                                                      │
│   SecurityGroupIds:                                                                          │
│     - &quot;sg-4e82a670&quot;                                                                          │
│   VpcId: vpc-faff3987                                                                        │
│   ClientConnectOptions:                                                                      │
│     Enabled: false                                                                           │
│     Status:                                                                                  │
│       Code: applying                                                                         │
│   SessionTimeoutHours: 24                                                                    │
│   ClientLoginBannerOptions:                                                                  │
│     Enabled: false                                                                           │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├────────────────────────┬────────────────────────────────────────────────────────────────────┤
│ EC2::ClientVpnEndpoint │ client-vpn                                                         │
└────────────────────────┴────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ClientVpnEndpoint&quot; executed in 4s, 102 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::ClientVpnEndpoint from aws                                                            │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: client-vpn                                                                             │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   ClientVpnEndpointId: cvpn-endpoint-0a4eb6f262142e601                                       │
│   Description:                                                                               │
│   Status:                                                                                    │
│     Code: pending-associate                                                                  │
│   CreationTime: 2022-07-19T12:57:40                                                          │
│   DnsName: *.cvpn-endpoint-0a4eb6f262142e601.prod.clientvpn.us-east-1.amazonaws.com          │
│   ClientCidrBlock: 10.0.0.0/16                                                               │
│   SplitTunnel: false                                                                         │
│   VpnProtocol: openvpn                                                                       │
│   TransportProtocol: udp                                                                     │
│   VpnPort: 443                                                                               │
│   ServerCertificateArn: arn:aws:acm:us-east-1:840541460064:certificate/555b616a-ca01-4ccf-b… │
│   AuthenticationOptions:                                                                     │
│     - Type: certificate-authentication                                                       │
│       MutualAuthentication:                                                                  │
│         ClientRootCertificateChain: arn:aws:acm:us-east-1:840541460064:certificate/81633d75… │
│   ConnectionLogOptions:                                                                      │
│     Enabled: false                                                                           │
│   Tags:                                                                                      │
│     - Key: Name                                                                              │
│       Value: client-vpn                                                                      │
│   SecurityGroupIds:                                                                          │
│     - "sg-4e82a670"                                                                          │
│   VpcId: vpc-faff3987                                                                        │
│   ClientConnectOptions:                                                                      │
│     Enabled: false                                                                           │
│     Status:                                                                                  │
│       Code: applying                                                                         │
│   SessionTimeoutHours: 24                                                                    │
│   ClientLoginBannerOptions:                                                                  │
│     Enabled: false                                                                           │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├────────────────────────┬────────────────────────────────────────────────────────────────────┤
│ EC2::ClientVpnEndpoint │ client-vpn                                                         │
└────────────────────────┴────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ClientVpnEndpoint" executed in 4s, 102 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
