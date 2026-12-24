// docs/Providers/AWS/resources/NetworkManager/CoreNetwork.md
var frontmatter = {
	"id": "CoreNetwork",
	"title": "Core Network"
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
var contentHtml = `<h1 id="core-network">Core Network</h1>
<p>Provides a <a href="https://us-west-2.console.aws.amazon.com/networkmanager/home#/networks">Core Network</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;CoreNetwork&quot;,
    group: &quot;NetworkManager&quot;,
    name: &quot;cloudwan-module-without&quot;,
    properties: ({}) => ({
      PolicyDocument: {
        &quot;core-network-configuration&quot;: {
          &quot;vpn-ecmp-support&quot;: false,
          &quot;asn-ranges&quot;: [&quot;64512-64554&quot;],
          &quot;edge-locations&quot;: [
            {
              location: &quot;us-east-1&quot;,
              asn: 64512,
            },
          ],
        },
        &quot;attachment-policies&quot;: [
          {
            &quot;rule-number&quot;: 1,
            &quot;condition-logic&quot;: &quot;or&quot;,
            action: {
              &quot;association-method&quot;: &quot;constant&quot;,
              segment: &quot;shared&quot;,
            },
            conditions: [
              {
                type: &quot;tag-value&quot;,
                value: &quot;shared&quot;,
                key: &quot;segment&quot;,
                operator: &quot;equals&quot;,
              },
            ],
          },
        ],
        version: &quot;2021.12&quot;,
        &quot;segment-actions&quot;: [
          {
            mode: &quot;attachment-route&quot;,
            segment: &quot;shared&quot;,
            action: &quot;share&quot;,
            &quot;share-with&quot;: &quot;*&quot;,
          },
        ],
        segments: [
          {
            name: &quot;shared&quot;,
            description: &quot;SegmentForSharedServices&quot;,
            &quot;require-attachment-acceptance&quot;: true,
          },
        ],
      },
      Description: &quot;Core Network - AWS CloudWAN Module&quot;,
    }),
    dependencies: ({}) => ({
      globalNetwork: &quot;cloudwan-module-without&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"CoreNetwork"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"NetworkManager"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"cloudwan-module-without"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">PolicyDocument</span>: {
        <span class="hljs-string">"core-network-configuration"</span>: {
          <span class="hljs-string">"vpn-ecmp-support"</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-string">"asn-ranges"</span>: [<span class="hljs-string">"64512-64554"</span>],
          <span class="hljs-string">"edge-locations"</span>: [
            {
              <span class="hljs-attr">location</span>: <span class="hljs-string">"us-east-1"</span>,
              <span class="hljs-attr">asn</span>: <span class="hljs-number">64512</span>,
            },
          ],
        },
        <span class="hljs-string">"attachment-policies"</span>: [
          {
            <span class="hljs-string">"rule-number"</span>: <span class="hljs-number">1</span>,
            <span class="hljs-string">"condition-logic"</span>: <span class="hljs-string">"or"</span>,
            <span class="hljs-attr">action</span>: {
              <span class="hljs-string">"association-method"</span>: <span class="hljs-string">"constant"</span>,
              <span class="hljs-attr">segment</span>: <span class="hljs-string">"shared"</span>,
            },
            <span class="hljs-attr">conditions</span>: [
              {
                <span class="hljs-attr">type</span>: <span class="hljs-string">"tag-value"</span>,
                <span class="hljs-attr">value</span>: <span class="hljs-string">"shared"</span>,
                <span class="hljs-attr">key</span>: <span class="hljs-string">"segment"</span>,
                <span class="hljs-attr">operator</span>: <span class="hljs-string">"equals"</span>,
              },
            ],
          },
        ],
        <span class="hljs-attr">version</span>: <span class="hljs-string">"2021.12"</span>,
        <span class="hljs-string">"segment-actions"</span>: [
          {
            <span class="hljs-attr">mode</span>: <span class="hljs-string">"attachment-route"</span>,
            <span class="hljs-attr">segment</span>: <span class="hljs-string">"shared"</span>,
            <span class="hljs-attr">action</span>: <span class="hljs-string">"share"</span>,
            <span class="hljs-string">"share-with"</span>: <span class="hljs-string">"*"</span>,
          },
        ],
        <span class="hljs-attr">segments</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"shared"</span>,
            <span class="hljs-attr">description</span>: <span class="hljs-string">"SegmentForSharedServices"</span>,
            <span class="hljs-string">"require-attachment-acceptance"</span>: <span class="hljs-literal">true</span>,
          },
        ],
      },
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"Core Network - AWS CloudWAN Module"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">globalNetwork</span>: <span class="hljs-string">"cloudwan-module-without"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/NetworkManager/cloud-wan">cloud-wan</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-networkmanager/interfaces/createcorenetworkcommandinput.html">CreateCoreNetworkCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./GlobalNetwork.md">Global Network</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../EC2/Route.md">EC2 Route</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t CoreNetwork
" style="position: relative;">gc l -t CoreNetwork
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 NetworkManager::CoreNetwork from aws                               │
├──────────────────────────────────────────────────────────────────────┤
│ name: cloudwan-module-without                                        │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   PolicyDocument:                                                    │
│     core-network-configuration:                                      │
│       vpn-ecmp-support: false                                        │
│       asn-ranges:                                                    │
│         - &quot;64512-64555&quot;                                              │
│       edge-locations:                                                │
│         - location: us-east-1                                        │
│           asn: 64512                                                 │
│     attachment-policies:                                             │
│       - rule-number: 1                                               │
│         condition-logic: or                                          │
│         action:                                                      │
│           association-method: constant                               │
│           segment: shared                                            │
│         conditions:                                                  │
│           - type: tag-value                                          │
│             value: shared                                            │
│             key: segment                                             │
│             operator: equals                                         │
│     version: 2021.12                                                 │
│     segment-actions:                                                 │
│       - mode: attachment-route                                       │
│         segment: shared                                              │
│         action: share                                                │
│         share-with: *                                                │
│     segments:                                                        │
│       - name: shared                                                 │
│         description: SegmentForSharedServices                        │
│         require-attachment-acceptance: true                          │
│   PolicyVersionId: 1                                                 │
│   CoreNetworkArn: arn:aws:networkmanager::840541460064:core-network… │
│   CoreNetworkId: core-network-00cd4a498078fd80c                      │
│   CreatedAt: 2022-07-01T21:04:54.000Z                                │
│   Description: Core Network - AWS CloudWAN Module                    │
│   Edges:                                                             │
│     - Asn: 64512                                                     │
│       EdgeLocation: us-east-1                                        │
│       InsideCidrBlocks: []                                           │
│   GlobalNetworkId: global-network-0edaf3ada7cafe3cc                  │
│   Segments:                                                          │
│     - EdgeLocations:                                                 │
│         - &quot;us-east-1&quot;                                                │
│       Name: shared                                                   │
│       SharedSegments: []                                             │
│   State: AVAILABLE                                                   │
│   Tags:                                                              │
│     - Key: gc-created-by-provider                                    │
│       Value: aws                                                     │
│     - Key: gc-managed-by                                             │
│       Value: grucloud                                                │
│     - Key: gc-project-name                                           │
│       Value: cloud-wan                                               │
│     - Key: gc-stage                                                  │
│       Value: dev                                                     │
│     - Key: Name                                                      │
│       Value: cloudwan-module-without                                 │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├─────────────────────────────┬───────────────────────────────────────┤
│ NetworkManager::CoreNetwork │ cloudwan-module-without               │
└─────────────────────────────┴───────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t CoreNetwork&quot; executed in 8s, 114 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 NetworkManager::CoreNetwork from aws                               │
├──────────────────────────────────────────────────────────────────────┤
│ name: cloudwan-module-without                                        │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   PolicyDocument:                                                    │
│     core-network-configuration:                                      │
│       vpn-ecmp-support: false                                        │
│       asn-ranges:                                                    │
│         - "64512-64555"                                              │
│       edge-locations:                                                │
│         - location: us-east-1                                        │
│           asn: 64512                                                 │
│     attachment-policies:                                             │
│       - rule-number: 1                                               │
│         condition-logic: or                                          │
│         action:                                                      │
│           association-method: constant                               │
│           segment: shared                                            │
│         conditions:                                                  │
│           - type: tag-value                                          │
│             value: shared                                            │
│             key: segment                                             │
│             operator: equals                                         │
│     version: 2021.12                                                 │
│     segment-actions:                                                 │
│       - mode: attachment-route                                       │
│         segment: shared                                              │
│         action: share                                                │
│         share-with: *                                                │
│     segments:                                                        │
│       - name: shared                                                 │
│         description: SegmentForSharedServices                        │
│         require-attachment-acceptance: true                          │
│   PolicyVersionId: 1                                                 │
│   CoreNetworkArn: arn:aws:networkmanager::840541460064:core-network… │
│   CoreNetworkId: core-network-00cd4a498078fd80c                      │
│   CreatedAt: 2022-07-01T21:04:54.000Z                                │
│   Description: Core Network - AWS CloudWAN Module                    │
│   Edges:                                                             │
│     - Asn: 64512                                                     │
│       EdgeLocation: us-east-1                                        │
│       InsideCidrBlocks: []                                           │
│   GlobalNetworkId: global-network-0edaf3ada7cafe3cc                  │
│   Segments:                                                          │
│     - EdgeLocations:                                                 │
│         - "us-east-1"                                                │
│       Name: shared                                                   │
│       SharedSegments: []                                             │
│   State: AVAILABLE                                                   │
│   Tags:                                                              │
│     - Key: gc-created-by-provider                                    │
│       Value: aws                                                     │
│     - Key: gc-managed-by                                             │
│       Value: grucloud                                                │
│     - Key: gc-project-name                                           │
│       Value: cloud-wan                                               │
│     - Key: gc-stage                                                  │
│       Value: dev                                                     │
│     - Key: Name                                                      │
│       Value: cloudwan-module-without                                 │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├─────────────────────────────┬───────────────────────────────────────┤
│ NetworkManager::CoreNetwork │ cloudwan-module-without               │
└─────────────────────────────┴───────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t CoreNetwork" executed in 8s, 114 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
