// docs/Providers/Google/resources/compute/VmInstance.md
var frontmatter = {
	"id": "VmInstance",
	"title": "VM Instance"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Simple VM",
				"id": "simple-vm",
				"level": 3,
				"children": []
			},
			{
				"value": "Attach a public IP address",
				"id": "attach-a-public-ip-address",
				"level": 3,
				"children": []
			},
			{
				"value": "Attach a service account",
				"id": "attach-a-service-account",
				"level": 3,
				"children": []
			},
			{
				"value": "Authenticate with a local SSH key pair",
				"id": "authenticate-with-a-local-ssh-key-pair",
				"level": 3,
				"children": []
			},
			{
				"value": "Authenticate with oslogin",
				"id": "authenticate-with-oslogin",
				"level": 3,
				"children": []
			},
			{
				"value": "VM Intance into a specific network",
				"id": "vm-intance-into-a-specific-network",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "Examples Code",
		"id": "examples-code",
		"level": 2,
		"children": []
	},
	{
		"value": "Properties",
		"id": "properties",
		"level": 2,
		"children": []
	},
	{
		"value": "Dependencies",
		"id": "dependencies",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="vm-instance">VM Instance</h1>
<p>Provides a Virtual Machine instance.</p>
<h2 id="examples">Examples</h2>
<h3 id="simple-vm">Simple VM</h3>
<pre><code class="language-js hljs" data-code="provider.compute.makeVmInstance({
  name: &quot;web-server&quot;,
  properties: () => ({
    diskSizeGb: &quot;20&quot;,
    machineType: &quot;e2-micro&quot;,
    sourceImage:
      &quot;projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts&quot;,
    metadata: {
      items: [
        {
          key: &quot;enable-oslogin&quot;,
          value: &quot;True&quot;,
        },
      ],
    },
  }),
});
" style="position: relative;">provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeVmInstance</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"web-server"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">diskSizeGb</span>: <span class="hljs-string">"20"</span>,
    <span class="hljs-attr">machineType</span>: <span class="hljs-string">"e2-micro"</span>,
    <span class="hljs-attr">sourceImage</span>:
      <span class="hljs-string">"projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts"</span>,
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">items</span>: [
        {
          <span class="hljs-attr">key</span>: <span class="hljs-string">"enable-oslogin"</span>,
          <span class="hljs-attr">value</span>: <span class="hljs-string">"True"</span>,
        },
      ],
    },
  }),
});
</code></pre>
<p>To list the available source image:</p>
<pre><code class="language-sh hljs" data-code="gcloud compute images list
" style="position: relative;">gcloud compute images list
</code></pre>
<h3 id="attach-a-public-ip-address">Attach a public IP address</h3>
<pre><code class="language-js hljs" data-code="provider.compute.makeAddress({
  name: \`ip-webserver\`,
});

const server = provider.compute.makeVmInstance({
  name: \`webserver\`,
  dependencies: { ip: \`ip-webserver\` },
  properties: () => ({
    diskSizeGb: &quot;20&quot;,
    machineType: &quot;e2-micro&quot;,
    sourceImage:
      &quot;projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts&quot;,
    metadata: {
      items: [
        {
          key: &quot;enable-oslogin&quot;,
          value: &quot;True&quot;,
        },
      ],
    },
  }),
});
" style="position: relative;">provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeAddress</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`ip-webserver\`</span>,
});

<span class="hljs-keyword">const</span> server = provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeVmInstance</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`webserver\`</span>,
  <span class="hljs-attr">dependencies</span>: { <span class="hljs-attr">ip</span>: <span class="hljs-string">\`ip-webserver\`</span> },
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">diskSizeGb</span>: <span class="hljs-string">"20"</span>,
    <span class="hljs-attr">machineType</span>: <span class="hljs-string">"e2-micro"</span>,
    <span class="hljs-attr">sourceImage</span>:
      <span class="hljs-string">"projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts"</span>,
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">items</span>: [
        {
          <span class="hljs-attr">key</span>: <span class="hljs-string">"enable-oslogin"</span>,
          <span class="hljs-attr">value</span>: <span class="hljs-string">"True"</span>,
        },
      ],
    },
  }),
});
</code></pre>
<h3 id="attach-a-service-account">Attach a service account</h3>
<pre><code class="language-js hljs" data-code="provider.iam.makeServiceAccount({
  name: \`sa-dev\`,
  properties: () => ({
    serviceAccount: {
      displayName: &quot;SA dev&quot;,
    },
  }),
});

// Allocate a server
const server = provider.compute.makeVmInstance({
  name: \`webserver\`,
  dependencies: () => ({ serviceAccount: \`sa-dev\` }),
  properties: () => ({
    diskSizeGb: &quot;20&quot;,
    machineType: &quot;e2-micro&quot;,
    sourceImage:
      &quot;projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts&quot;,
    metadata: {
      items: [
        {
          key: &quot;enable-oslogin&quot;,
          value: &quot;True&quot;,
        },
      ],
    },
  }),
});
" style="position: relative;">provider.<span class="hljs-property">iam</span>.<span class="hljs-title function_">makeServiceAccount</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`sa-dev\`</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">serviceAccount</span>: {
      <span class="hljs-attr">displayName</span>: <span class="hljs-string">"SA dev"</span>,
    },
  }),
});

<span class="hljs-comment">// Allocate a server</span>
<span class="hljs-keyword">const</span> server = provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeVmInstance</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`webserver\`</span>,
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">serviceAccount</span>: <span class="hljs-string">\`sa-dev\`</span> }),
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">diskSizeGb</span>: <span class="hljs-string">"20"</span>,
    <span class="hljs-attr">machineType</span>: <span class="hljs-string">"e2-micro"</span>,
    <span class="hljs-attr">sourceImage</span>:
      <span class="hljs-string">"projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts"</span>,
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">items</span>: [
        {
          <span class="hljs-attr">key</span>: <span class="hljs-string">"enable-oslogin"</span>,
          <span class="hljs-attr">value</span>: <span class="hljs-string">"True"</span>,
        },
      ],
    },
  }),
});
</code></pre>
<h3 id="authenticate-with-a-local-ssh-key-pair">Authenticate with a local SSH key pair</h3>
<pre><code class="language-js hljs" data-code="const publicKey = fs.readFileSync(
  path.resolve(process.env.HOME, &quot;.ssh/id_rsa.pub&quot;)
);

const ip = provider.compute.makeAddress({
  name: \`ip-webserver-ssh-keys\`,
});

const firewall22 = provider.compute.makeFirewall({
  name: \`firewall-22\`,
  properties: () => ({
    allowed: [
      {
        IPProtocol: &quot;tcp&quot;,
        ports: [&quot;22&quot;],
      },
    ],
  }),
});

const server = provider.compute.makeVmInstance({
  name: \`webserver-ssh-keys\`,
  dependencies: { ip },
  properties: () => ({
    diskSizeGb: &quot;20&quot;,
    machineType: &quot;e2-micro&quot;,
    sourceImage:
      &quot;projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts&quot;,
    metadata: {
      items: [
        {
          key: &quot;ssh-keys&quot;,
          value: \`ubuntu:\${publicKey}\`,
        },
      ],
    },
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> publicKey = fs.<span class="hljs-title function_">readFileSync</span>(
  path.<span class="hljs-title function_">resolve</span>(process.<span class="hljs-property">env</span>.<span class="hljs-property">HOME</span>, <span class="hljs-string">".ssh/id_rsa.pub"</span>)
);

<span class="hljs-keyword">const</span> ip = provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeAddress</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`ip-webserver-ssh-keys\`</span>,
});

<span class="hljs-keyword">const</span> firewall22 = provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeFirewall</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`firewall-22\`</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">allowed</span>: [
      {
        <span class="hljs-title class_">IPProtocol</span>: <span class="hljs-string">"tcp"</span>,
        <span class="hljs-attr">ports</span>: [<span class="hljs-string">"22"</span>],
      },
    ],
  }),
});

<span class="hljs-keyword">const</span> server = provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeVmInstance</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`webserver-ssh-keys\`</span>,
  <span class="hljs-attr">dependencies</span>: { ip },
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">diskSizeGb</span>: <span class="hljs-string">"20"</span>,
    <span class="hljs-attr">machineType</span>: <span class="hljs-string">"e2-micro"</span>,
    <span class="hljs-attr">sourceImage</span>:
      <span class="hljs-string">"projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts"</span>,
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">items</span>: [
        {
          <span class="hljs-attr">key</span>: <span class="hljs-string">"ssh-keys"</span>,
          <span class="hljs-attr">value</span>: <span class="hljs-string">\`ubuntu:<span class="hljs-subst">\${publicKey}</span>\`</span>,
        },
      ],
    },
  }),
});
</code></pre>
<h3 id="authenticate-with-oslogin">Authenticate with oslogin</h3>
<pre><code class="language-js hljs" data-code="const server = provider.compute.makeVmInstance({
  name: \`webserver\`,
  properties: () => ({
    diskSizeGb: &quot;20&quot;,
    machineType: &quot;e2-micro&quot;,
    sourceImage:
      &quot;projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts&quot;,
    metadata: {
      items: [
        {
          key: &quot;enable-oslogin&quot;,
          value: &quot;True&quot;,
        },
      ],
    },
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> server = provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeVmInstance</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`webserver\`</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">diskSizeGb</span>: <span class="hljs-string">"20"</span>,
    <span class="hljs-attr">machineType</span>: <span class="hljs-string">"e2-micro"</span>,
    <span class="hljs-attr">sourceImage</span>:
      <span class="hljs-string">"projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts"</span>,
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">items</span>: [
        {
          <span class="hljs-attr">key</span>: <span class="hljs-string">"enable-oslogin"</span>,
          <span class="hljs-attr">value</span>: <span class="hljs-string">"True"</span>,
        },
      ],
    },
  }),
});
</code></pre>
<h3 id="vm-intance-into-a-specific-network">VM Intance into a specific network</h3>
<pre><code class="language-js hljs" data-code="// Vpc network
const network = provider.compute.makeNetwork({
  name: \`vpc\`,
  properties: () => ({ autoCreateSubnetworks: false }),
});

// Subnetwork
const subNetwork = provider.ec2.makeSubnetwork({
  name: \`subnetwork\`,
  dependencies: { network },
  properties: () => ({
    ipCidrRange: &quot;10.164.0.0/20&quot;,
  }),
});

// Allocate a server
const server = provider.compute.makeVmInstance({
  name: \`my-server\`,
  dependencies: { subNetwork },
  properties: () => ({
    sourceImage:
      &quot;projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts&quot;,
  }),
});
" style="position: relative;"><span class="hljs-comment">// Vpc network</span>
<span class="hljs-keyword">const</span> network = provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeNetwork</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`vpc\`</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">autoCreateSubnetworks</span>: <span class="hljs-literal">false</span> }),
});

<span class="hljs-comment">// Subnetwork</span>
<span class="hljs-keyword">const</span> subNetwork = provider.<span class="hljs-property">ec2</span>.<span class="hljs-title function_">makeSubnetwork</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`subnetwork\`</span>,
  <span class="hljs-attr">dependencies</span>: { network },
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">ipCidrRange</span>: <span class="hljs-string">"10.164.0.0/20"</span>,
  }),
});

<span class="hljs-comment">// Allocate a server</span>
<span class="hljs-keyword">const</span> server = provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeVmInstance</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`my-server\`</span>,
  <span class="hljs-attr">dependencies</span>: { subNetwork },
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">sourceImage</span>:
      <span class="hljs-string">"projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts"</span>,
  }),
});
</code></pre>
<h2 id="examples-code">Examples Code</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm">basic example</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm-ssh-keys">VM with SSH keys in metadata</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm-network">full example</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://cloud.google.com/compute/docs/reference/rest/v1/instances/insert#request-body">all properties</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Address.md">Address</a></li>
<li><a href="../iam/ServiceAccount.md">Service Account</a></li>
<li><a href="./SubNetwork.md">SubNetwork</a></li>
<li><a href="./Disk.md">Disk</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
