// docs/Providers/Google/GoogleGettingStartedFromExample.md
var frontmatter = {
	"id": "GoogleGettingStartedExample",
	"title": "GCP Getting Started from an example"
};
var toc = { "children": [
	{
		"value": "Objective",
		"id": "objective",
		"level": 2,
		"children": []
	},
	{
		"value": "Requirements",
		"id": "requirements",
		"level": 2,
		"children": [
			{
				"value": "GCP Account",
				"id": "gcp-account",
				"level": 3,
				"children": []
			},
			{
				"value": "gcloud",
				"id": "gcloud",
				"level": 3,
				"children": []
			},
			{
				"value": "Initialise gcloud",
				"id": "initialise-gcloud",
				"level": 3,
				"children": []
			},
			{
				"value": "SSH keys",
				"id": "ssh-keys",
				"level": 3,
				"children": []
			},
			{
				"value": "Node.js",
				"id": "node-js",
				"level": 3,
				"children": []
			},
			{
				"value": "GruCloud CLI",
				"id": "gru-cloud-cli",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "Code Architecture",
		"id": "code-architecture",
		"level": 2,
		"children": [
			{
				"value": "package.json",
				"id": "package-json",
				"level": 3,
				"children": []
			},
			{
				"value": "config.js",
				"id": "config-js",
				"level": 3,
				"children": [
					{
						"value": "Project Name and Id",
						"id": "project-name-and-id",
						"level": 4,
						"children": []
					},
					{
						"value": "stage",
						"id": "stage",
						"level": 4,
						"children": []
					},
					{
						"value": "Machine name",
						"id": "machine-name",
						"level": 4,
						"children": []
					},
					{
						"value": "machineType",
						"id": "machine-type",
						"level": 4,
						"children": []
					},
					{
						"value": "sourceImage",
						"id": "source-image",
						"level": 4,
						"children": []
					},
					{
						"value": "enable-oslogin",
						"id": "enable-oslogin",
						"level": 4,
						"children": []
					}
				]
			},
			{
				"value": "iac.js",
				"id": "iac-js",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "Initialisation",
		"id": "initialisation",
		"level": 2,
		"children": [
			{
				"value": "Project",
				"id": "project",
				"level": 3,
				"children": []
			},
			{
				"value": "API Services",
				"id": "api-services",
				"level": 3,
				"children": []
			},
			{
				"value": "Service Account",
				"id": "service-account",
				"level": 3,
				"children": []
			},
			{
				"value": "Roles Binding",
				"id": "roles-binding",
				"level": 3,
				"children": []
			},
			{
				"value": "Credential file",
				"id": "credential-file",
				"level": 3,
				"children": []
			},
			{
				"value": "Info",
				"id": "info",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "CLI Workflow",
		"id": "cli-workflow",
		"level": 2,
		"children": [
			{
				"value": "Plan",
				"id": "plan",
				"level": 3,
				"children": []
			},
			{
				"value": "Deploy",
				"id": "deploy",
				"level": 3,
				"children": []
			},
			{
				"value": "List",
				"id": "list",
				"level": 3,
				"children": []
			},
			{
				"value": "Update",
				"id": "update",
				"level": 3,
				"children": []
			},
			{
				"value": "Output",
				"id": "output",
				"level": 3,
				"children": []
			},
			{
				"value": "Destroy",
				"id": "destroy",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "Next Steps",
		"id": "next-steps",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="gcp-getting-started-from-an-example">GCP Getting Started from an example</h1>
<h2 id="objective">Objective</h2>
<p>Let's automate the deployment of a virtual machine on GCP, the Google Cloud Platform.</p>
<p>This basic infrastructure is going to be described and configured in Javascript with the GruCloud GCP provider, distributed as the NPM package <a href="https://www.npmjs.com/package/@grucloud/provider-google">@grucloud/provider-google</a></p>
<p>This diagram represents the target resources that will be deployed:</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/google/vm-simple/artifacts/diagram-target.svg" alt="graph-target-gpc-vm"></p>
<blockquote>
<p>The diagram is generated with <code>gc graph</code></p>
</blockquote>
<h2 id="requirements">Requirements</h2>
<h3 id="gcp-account">GCP Account</h3>
<p>Access to the <a href="https://console.cloud.google.com/home/dashboard">GCP console</a> is required to run this tutorial.</p>
<h3 id="gcloud">gcloud</h3>
<p>Ensure the GCP CLI called <a href="https://cloud.google.com/sdk/docs/install">gcloud</a> is installed:</p>
<pre><code class="language-sh hljs" data-code="\$ gcloud -v
" style="position: relative;"><span class="hljs-meta prompt_">\$ </span>gcloud -v
</code></pre>
<pre><code class="language-txt hljs" data-code="Google Cloud SDK 318.0.0
beta 2020.11.06
bq 2.0.62
core 2020.11.06
gsutil 4.54
" style="position: relative;">Google Cloud SDK 318.0.0
beta 2020.11.06
bq 2.0.62
core 2020.11.06
gsutil 4.54
</code></pre>
<h3 id="initialise-gcloud">Initialise gcloud</h3>
<p>Initialize <em>gcloud</em> in order to authenticate your user, as well and setting the default region and zone:</p>
<pre><code class="language-sh hljs" data-code="gcloud init
" style="position: relative;">gcloud init
</code></pre>
<p>Check the config at any time with:</p>
<pre><code class="language-sh hljs" data-code="gcloud config list
" style="position: relative;">gcloud config list
</code></pre>
<h3 id="ssh-keys">SSH keys</h3>
<p>The section describes how to manage SSH keys to access the virtual machine.</p>
<p>First of all, let's list the SSH keys that may have been already created:</p>
<pre><code class="language-sh hljs" data-code="gcloud compute os-login ssh-keys list
" style="position: relative;">gcloud compute os-login ssh-keys list
</code></pre>
<p>Describe a specific key with:</p>
<pre><code class="language-sh hljs" data-code="gcloud compute os-login ssh-keys describe --key=ad1811081881c04dad627f96b5d20ddd41fd44e31e76fc259c3e2534f75a190b
" style="position: relative;">gcloud compute os-login ssh-keys describe --key=ad1811081881c04dad627f96b5d20ddd41fd44e31e76fc259c3e2534f75a190b
</code></pre>
<p>Let's create a new SSH key pair for this project and call it for instance <code>gcp-vm_rsa</code></p>
<pre><code class="language-sh hljs" data-code="ssh-keygen -t rsa
" style="position: relative;">ssh-keygen -t rsa
</code></pre>
<p>Upload your ssh keys:</p>
<pre><code class="language-sh hljs" data-code="gcloud compute os-login ssh-keys add --key-file gcp-vm_rsa.pub
" style="position: relative;">gcloud compute os-login ssh-keys add --key-file gcp-vm_rsa.pub
</code></pre>
<h3 id="node-js">Node.js</h3>
<p>GruCloud is written in Javascript running on <a href="https://nodejs.org">Node.js</a></p>
<p>Verify the presence of <em>node</em> and check the version:</p>
<pre><code class="language-sh hljs" data-code="node --version
" style="position: relative;">node --version
</code></pre>
<p>Any version above 14 should be fine.</p>
<h3 id="gru-cloud-cli">GruCloud CLI</h3>
<p>The GruCloud CLI called <code>gc</code> can be installed globally with NPM:</p>
<pre><code class="language-sh hljs" data-code="npm i -g @grucloud/core
" style="position: relative;">npm i -g @grucloud/core
</code></pre>
<p>As a sanity check, display the version with:</p>
<pre><code class="language-sh hljs" data-code="gc --version
" style="position: relative;">gc --version
</code></pre>
<p>That's all for these requirements.</p>
<h2 id="code-architecture">Code Architecture</h2>
<p>The infrastructure will be configured and described as Javascript code, defined in the following file</p>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm-simple/package.json">package.json</a>: contains the project dependencies.</li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm-simple/config.js">config.js</a>: the configuration function.</li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm-simple/resources.js">resources.js</a>: the infrastructure as (generated) code</li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm-simple/iac.js">iac.js</a>: creates a google provider.
The next sections show how to create a new project from scratch.</li>
</ul>
<blockquote>
<p>FYI, the <a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm-simple">source code</a> for this example.</p>
</blockquote>
<p>First of all, create a new folder called for instance <code>vm-simple</code> and <code>cd</code> to it.</p>
<pre><code class="language-sh hljs" data-code="mkdir vm-simple
cd vm-simple
" style="position: relative;">mkdir vm-simple
cd vm-simple
</code></pre>
<h3 id="package-json">package.json</h3>
<p>The <em>package.json</em> file is usually created with:</p>
<pre><code class="language-sh hljs" data-code="npm init
" style="position: relative;">npm init
</code></pre>
<p>The project depends on libraries distributed on NPM. For this example targeting GCP, install <a href="https://www.npmjs.com/package/@grucloud/provider-google">@grucloud/provider-google</a> and <code>@grucloud/core</code></p>
<pre><code data-code="npm install @grucloud/core @grucloud/provider-google
" class="hljs" style="position: relative;">npm install @grucloud/core @grucloud/provider-google
</code></pre>
<h3 id="config-js">config.js</h3>
<p>The configuration is defined in <a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm-simple/config.js">config.js</a></p>
<pre><code class="language-js hljs" data-code="// config.js
module.exports = ({ stage }) => ({
  projectId: &quot;vm-tuto1-must-be-globally-unique&quot;,
  vm: {
    name: &quot;web-server&quot;,
    properties: {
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
    },
  },
});
" style="position: relative;"><span class="hljs-comment">// config.js</span>
<span class="hljs-variable language_">module</span>.<span class="hljs-property">exports</span> = <span class="hljs-function">(<span class="hljs-params">{ stage }</span>) =&gt;</span> ({
  <span class="hljs-attr">projectId</span>: <span class="hljs-string">"vm-tuto1-must-be-globally-unique"</span>,
  <span class="hljs-attr">vm</span>: {
    <span class="hljs-attr">name</span>: <span class="hljs-string">"web-server"</span>,
    <span class="hljs-attr">properties</span>: {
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
    },
  },
});
</code></pre>
<h4 id="project-name-and-id">Project Name and Id</h4>
<p>Set the <code>projectId</code> and eventually ther <code>projectName</code>.</p>
<p>GruCloud will take care of creating the project if necessary.</p>
<h4 id="stage">stage</h4>
<p>The <code>stage</code> parameter by default is <code>dev</code>. It could be any value such as <code>production</code>, <code>uat</code>, or any other stages of your deployment.</p>
<p>Notice how the <code>projectName</code> could be prefixed or suffixed with stage. Or the <code>machineType</code> could be a function of the <code>stage</code>, hence allowing to use cheaper machines for a specific stage.</p>
<h4 id="machine-name">Machine name</h4>
<p>Feel free to choose a machine name, in this case <em>web-server</em>. Right now it is a static string but could be a function of the stage, or some function could be applied to enforce a style: camelCase, snake-case, PascalCase, or whatever what the requirements are.</p>
<h4 id="machine-type">machineType</h4>
<p>The list of available <em>machineType</em> for a given region is just a command away:</p>
<pre><code data-code="gcloud compute machine-types list --filter=&quot;zone:( southamerica-east1 )&quot;
" class="hljs" style="position: relative;">gcloud compute machine-types list --filter="zone:( southamerica-east1 )"
</code></pre>
<p>Choosing the right type of machine for your workload is out of scope for this tutorial.</p>
<h4 id="source-image">sourceImage</h4>
<p>The Operating System to boot on the machine is set with the <code>sourceImage</code> field.
How to find out the value of this field ? Start list the available images:</p>
<pre><code class="language-sh hljs" data-code="gcloud compute images list
" style="position: relative;">gcloud compute images list
</code></pre>
<p>The list is long so only the first lines are displayed.</p>
<pre><code class="language-txt hljs" data-code="NAME                                                  PROJECT              FAMILY                            DEPRECATED  STATUS
centos-7-v20210420                                    centos-cloud         centos-7                                      READY
centos-8-v20210420                                    centos-cloud         centos-8                                      READY
ubuntu-2004-focal-v20210429                           ubuntu-os-cloud      ubuntu-2004-lts                               READY
" style="position: relative;">NAME                                                  PROJECT              FAMILY                            DEPRECATED  STATUS
centos-7-v20210420                                    centos-cloud         centos-7                                      READY
centos-8-v20210420                                    centos-cloud         centos-8                                      READY
ubuntu-2004-focal-v20210429                           ubuntu-os-cloud      ubuntu-2004-lts                               READY
</code></pre>
<p>The current value for <code>sourceImage</code> is <code>projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts</code>.
Hence, to use the lastest <em>centos</em>, the sourceImage should be: <code>projects/centos-cloud/global/images/family/centos-8</code>, isn'it ?</p>
<h4 id="enable-oslogin">enable-oslogin</h4>
<p>The <code>enable-oslogin</code> key in the <code>metadata</code> section tells GCP that the machine will be accesible though a method called <a href="https://cloud.google.com/compute/docs/instances/managing-instance-access">OS Login</a>. It is an alternative way of provisioning SSH access to your machine, without worrying about SSH keys sitting on your local computer that could vanished any time.</p>
<h3 id="iac-js">iac.js</h3>
<p>Now it is time to create the infrastructure <strong>iac.js</strong> file that describes the architecture:</p>
<pre><code class="language-js hljs" data-code="// iac.js
const { GoogleProvider } = require(&quot;@grucloud/provider-google&quot;);

const createResources = async ({ provider }) => {
  const { config } = provider;
  const server = provider.compute.makeVmInstance({
    name: config.vm.name,
    properties: () => config.vm.properties,
  });

  return {
    server,
  };
};

exports.createStack = async ({ createProvider }) => {
  const provider = createProvider(GoogleProvider, {
    createResources,
    config: require(&quot;./config&quot;),
  });
  return {
    provider,
  };
};
" style="position: relative;"><span class="hljs-comment">// iac.js</span>
<span class="hljs-keyword">const</span> { <span class="hljs-title class_">GoogleProvider</span> } = <span class="hljs-built_in">require</span>(<span class="hljs-string">"@grucloud/provider-google"</span>);

<span class="hljs-keyword">const</span> <span class="hljs-title function_">createResources</span> = <span class="hljs-keyword">async</span> (<span class="hljs-params">{ provider }</span>) =&gt; {
  <span class="hljs-keyword">const</span> { config } = provider;
  <span class="hljs-keyword">const</span> server = provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeVmInstance</span>({
    <span class="hljs-attr">name</span>: config.<span class="hljs-property">vm</span>.<span class="hljs-property">name</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> config.<span class="hljs-property">vm</span>.<span class="hljs-property">properties</span>,
  });

  <span class="hljs-keyword">return</span> {
    server,
  };
};

<span class="hljs-built_in">exports</span>.<span class="hljs-property">createStack</span> = <span class="hljs-keyword">async</span> ({ createProvider }) =&gt; {
  <span class="hljs-keyword">const</span> provider = <span class="hljs-title function_">createProvider</span>(<span class="hljs-title class_">GoogleProvider</span>, {
    createResources,
    <span class="hljs-attr">config</span>: <span class="hljs-built_in">require</span>(<span class="hljs-string">"./config"</span>),
  });
  <span class="hljs-keyword">return</span> {
    provider,
  };
};
</code></pre>
<p>This file must export the <code>createStack</code> at least, this function instantiate the provider, in this case the <code>GoogleProvider</code>.
The helper function <code>createResources</code> creates the resources for this provider and return an object with the resources created.
The last part is to return an object from <code>createStack</code> containing the provider and the resources created from this provider.</p>
<h2 id="initialisation">Initialisation</h2>
<p>A few actions need to be performed prior to deploying the resources.</p>
<ul>
<li>Create the project</li>
<li>Setup billing for that project</li>
<li>Enable the API services</li>
<li>Create a service account</li>
<li>Create and save the credential file for this service account</li>
<li>Update the IAM policy by binding roles to the service account</li>
</ul>
<p>Don't worry, these preparations steps are fully automated:</p>
<pre><code class="language-sh hljs" data-code="gc init
" style="position: relative;">gc init
</code></pre>
<p>What to expect now? The next sections explains how to use some <em>gcloud</em> command to verify what has been created during the <em>init</em> command.</p>
<h3 id="project">Project</h3>
<p>In the GCP world, resources are grouped into a <a href="https://cloud.google.com/resource-manager/docs/creating-managing-projects">project</a>, which are defined by <code>projectName</code> and <code>projectId</code> in the config file.</p>
<p>Let's verify the project has been created:</p>
<pre><code class="language-sh hljs" data-code="gcloud projects list
" style="position: relative;">gcloud projects list
</code></pre>
<pre><code class="language-txt hljs" data-code="PROJECT_ID                      NAME                   PROJECT_NUMBER
vm-tuto                         vm-tuto                623960601462
" style="position: relative;">PROJECT_ID                      NAME                   PROJECT_NUMBER
vm-tuto                         vm-tuto                623960601462
</code></pre>
<p>Perfect, the project has been created automatically based on our config.</p>
<h3 id="api-services">API Services</h3>
<p>The <code>init</code> command takes care of enabling the minimum set of API services:</p>
<ul>
<li>cloudbilling.googleapis.com</li>
<li>cloudresourcemanager.googleapis.com</li>
<li>iam.googleapis.com</li>
<li>serviceusage.googleapis.com</li>
</ul>
<p>Let's check all the services in the <em>enabled</em> state:</p>
<pre><code class="language-sh hljs" data-code="gcloud services list --enabled
" style="position: relative;">gcloud services list --enabled
</code></pre>
<pre><code class="language-txt hljs" data-code="NAME                                 TITLE
bigquery.googleapis.com              BigQuery API
bigquerystorage.googleapis.com       BigQuery Storage API
cloudbilling.googleapis.com          Cloud Billing API
clouddebugger.googleapis.com         Cloud Debugger API
cloudresourcemanager.googleapis.com  Cloud Resource Manager API
cloudtrace.googleapis.com            Cloud Trace API
compute.googleapis.com               Compute Engine API
datastore.googleapis.com             Cloud Datastore API
dns.googleapis.com                   Cloud DNS API
domains.googleapis.com               Cloud Domains API
iam.googleapis.com                   Identity and Access Management (IAM) API
iamcredentials.googleapis.com        IAM Service Account Credentials API
logging.googleapis.com               Cloud Logging API
monitoring.googleapis.com            Cloud Monitoring API
networkmanagement.googleapis.com     Network Management API
oslogin.googleapis.com               Cloud OS Login API
servicemanagement.googleapis.com     Service Management API
serviceusage.googleapis.com          Service Usage API
sql-component.googleapis.com         Cloud SQL
storage-api.googleapis.com           Google Cloud Storage JSON API
storage-component.googleapis.com     Cloud Storage
storage.googleapis.com               Cloud Storage API
" style="position: relative;">NAME                                 TITLE
bigquery.googleapis.com              BigQuery API
bigquerystorage.googleapis.com       BigQuery Storage API
cloudbilling.googleapis.com          Cloud Billing API
clouddebugger.googleapis.com         Cloud Debugger API
cloudresourcemanager.googleapis.com  Cloud Resource Manager API
cloudtrace.googleapis.com            Cloud Trace API
compute.googleapis.com               Compute Engine API
datastore.googleapis.com             Cloud Datastore API
dns.googleapis.com                   Cloud DNS API
domains.googleapis.com               Cloud Domains API
iam.googleapis.com                   Identity and Access Management (IAM) API
iamcredentials.googleapis.com        IAM Service Account Credentials API
logging.googleapis.com               Cloud Logging API
monitoring.googleapis.com            Cloud Monitoring API
networkmanagement.googleapis.com     Network Management API
oslogin.googleapis.com               Cloud OS Login API
servicemanagement.googleapis.com     Service Management API
serviceusage.googleapis.com          Service Usage API
sql-component.googleapis.com         Cloud SQL
storage-api.googleapis.com           Google Cloud Storage JSON API
storage-component.googleapis.com     Cloud Storage
storage.googleapis.com               Cloud Storage API
</code></pre>
<h3 id="service-account">Service Account</h3>
<p>A service account called in the form of <code>grucloud@YouProjecId.iam.gserviceaccount.com</code> is created and will be used by GruCloud to talk to the GCP API.</p>
<p>Let's retrieve the list of service accounts:</p>
<pre><code class="language-sh hljs" data-code="gcloud iam service-accounts list
" style="position: relative;">gcloud iam service-accounts list
</code></pre>
<pre><code class="language-txt hljs" data-code="DISPLAY NAME              EMAIL                                                    DISABLED
grucloud service account  grucloud@grucloud-test.iam.gserviceaccount.com            False
" style="position: relative;">DISPLAY NAME              EMAIL                                                    DISABLED
grucloud service account  grucloud@grucloud-test.iam.gserviceaccount.com            False
</code></pre>
<p>Bingo, the service account has been created successfully.</p>
<h3 id="roles-binding">Roles Binding</h3>
<p>Next, the operation is to bind the following roles to the service account <code>grucloud@vm-tuto1.iam.gserviceaccount.com</code></p>
<ul>
<li>iam.serviceAccountAdmin</li>
<li>compute.admin</li>
<li>storage.admin</li>
<li>storage.objectAdmin</li>
<li>dns.admin</li>
<li>editor</li>
<li>resourcemanager.projectIamAdmin</li>
</ul>
<p>Ensure the correct roles are bound to the right service account for a given project, here <code>vm-tuto1</code></p>
<pre><code class="language-sh hljs" data-code="gcloud projects get-iam-policy  vm-tuto1
" style="position: relative;">gcloud projects get-iam-policy  vm-tuto1
</code></pre>
<pre><code class="language-txt hljs" data-code="bindings:
- members:
  - serviceAccount:grucloud@vm-tuto1.iam.gserviceaccount.com
  role: roles/compute.admin
- members:
  - serviceAccount:service-571739547473@compute-system.iam.gserviceaccount.com
  role: roles/compute.serviceAgent
- members:
  - serviceAccount:grucloud@vm-tuto1.iam.gserviceaccount.com
  role: roles/dns.admin
- members:
  - serviceAccount:571739547473-compute@developer.gserviceaccount.com
  - serviceAccount:571739547473@cloudservices.gserviceaccount.com
  - serviceAccount:grucloud@vm-tuto1.iam.gserviceaccount.com
  role: roles/editor
- members:
  - serviceAccount:grucloud@vm-tuto1.iam.gserviceaccount.com
  role: roles/iam.serviceAccountAdmin
- members:
  - user:frederic.heem@gmail.com
  role: roles/owner
- members:
  - serviceAccount:grucloud@vm-tuto1.iam.gserviceaccount.com
  role: roles/resourcemanager.projectIamAdmin
- members:
  - serviceAccount:grucloud@vm-tuto1.iam.gserviceaccount.com
  role: roles/storage.admin
- members:
  - serviceAccount:grucloud@vm-tuto1.iam.gserviceaccount.com
  role: roles/storage.objectAdmin
etag: BwXBNb1KkZg=
version: 1
" style="position: relative;">bindings:
- members:
  - serviceAccount:grucloud@vm-tuto1.iam.gserviceaccount.com
  role: roles/compute.admin
- members:
  - serviceAccount:service-571739547473@compute-system.iam.gserviceaccount.com
  role: roles/compute.serviceAgent
- members:
  - serviceAccount:grucloud@vm-tuto1.iam.gserviceaccount.com
  role: roles/dns.admin
- members:
  - serviceAccount:571739547473-compute@developer.gserviceaccount.com
  - serviceAccount:571739547473@cloudservices.gserviceaccount.com
  - serviceAccount:grucloud@vm-tuto1.iam.gserviceaccount.com
  role: roles/editor
- members:
  - serviceAccount:grucloud@vm-tuto1.iam.gserviceaccount.com
  role: roles/iam.serviceAccountAdmin
- members:
  - user:frederic.heem@gmail.com
  role: roles/owner
- members:
  - serviceAccount:grucloud@vm-tuto1.iam.gserviceaccount.com
  role: roles/resourcemanager.projectIamAdmin
- members:
  - serviceAccount:grucloud@vm-tuto1.iam.gserviceaccount.com
  role: roles/storage.admin
- members:
  - serviceAccount:grucloud@vm-tuto1.iam.gserviceaccount.com
  role: roles/storage.objectAdmin
etag: BwXBNb1KkZg=
version: 1
</code></pre>
<p>As expected, the roles are bounded to our service account.</p>
<h3 id="credential-file">Credential file</h3>
<p>A credential file is generated and will be stored at <code>/Users/yourusername/.config/gcloud/YourProjectId.json</code></p>
<p>For your information, here what it looks like:</p>
<pre><code data-code="{
  &quot;type&quot;: &quot;service_account&quot;,
  &quot;project_id&quot;: &quot;vm-tuto1&quot;,
  &quot;private_key_id&quot;: &quot;112233445566aabb00d4e4071478a7ca74c&quot;,
  &quot;private_key&quot;: &quot;-----BEGIN PRIVATE KEY-----\\nTHE PRIVATE KEY HERE\\n-----END PRIVATE KEY-----\\n&quot;,
  &quot;client_email&quot;: &quot;grucloud@vm-tuto1.iam.gserviceaccount.com&quot;,
  &quot;client_id&quot;: &quot;123456789858242482&quot;,
  &quot;auth_uri&quot;: &quot;https://accounts.google.com/o/oauth2/auth&quot;,
  &quot;token_uri&quot;: &quot;https://oauth2.googleapis.com/token&quot;,
  &quot;auth_provider_x509_cert_url&quot;: &quot;https://www.googleapis.com/oauth2/v1/certs&quot;,
  &quot;client_x509_cert_url&quot;: &quot;https://www.googleapis.com/robot/v1/metadata/x509/grucloud%40vm-tuto1.iam.gserviceaccount.com&quot;
}
" class="hljs" style="position: relative;">{
  "type": "service_account",
  "project_id": "vm-tuto1",
  "private_key_id": "112233445566aabb00d4e4071478a7ca74c",
  "private_key": "-----BEGIN PRIVATE KEY-----\\nTHE PRIVATE KEY HERE\\n-----END PRIVATE KEY-----\\n",
  "client_email": "grucloud@vm-tuto1.iam.gserviceaccount.com",
  "client_id": "123456789858242482",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/grucloud%40vm-tuto1.iam.gserviceaccount.com"
}
</code></pre>
<p>Ensure to protect the content of this file as it contains sensitive information such as the private key to access the GCP account, and can potentially deploy some costly resources.</p>
<p><strong>gc</strong> requires this credential file to connect to the GCP API.</p>
<h3 id="info">Info</h3>
<p>The <code>info</code> provides useful information about the project and its configuration:</p>
<pre><code class="language-sh hljs" data-code="gc info
" style="position: relative;">gc info
</code></pre>
<pre><code class="language-txt hljs" data-code="- provider:
      name: google
      type: google
    projectId: vm-tuto1
    projectName: vm-tuto1
    applicationCredentialsFile: /Users/yourusername/.config/gcloud/vm-tuto1.json
    serviceAccountName: grucloud
    hasGCloud: true
    config:
      vm:
        name: web-server
        properties:
          diskSizeGb: 20
          machineType: e2-micro
          sourceImage: projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts
          metadata:
            items:
              - key: enable-oslogin
                value: True
      managedByTag: -managed-by-gru
      managedByKey: managed-by
      managedByValue: grucloud
      region: southamerica-east1
      zone: southamerica-east1-b

Command &quot;gc info&quot; executed in 1s
" style="position: relative;">- provider:
      name: google
      type: google
    projectId: vm-tuto1
    projectName: vm-tuto1
    applicationCredentialsFile: /Users/yourusername/.config/gcloud/vm-tuto1.json
    serviceAccountName: grucloud
    hasGCloud: true
    config:
      vm:
        name: web-server
        properties:
          diskSizeGb: 20
          machineType: e2-micro
          sourceImage: projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts
          metadata:
            items:
              - key: enable-oslogin
                value: True
      managedByTag: -managed-by-gru
      managedByKey: managed-by
      managedByValue: grucloud
      region: southamerica-east1
      zone: southamerica-east1-b

Command "gc info" executed in 1s
</code></pre>
<p>At this stage, the system is ready for deployment.</p>
<h2 id="cli-workflow">CLI Workflow</h2>
<p>The infrastructure can be managed with a bunch of commands:</p>
<ul>
<li><code>gc plan</code></li>
<li><code>gc apply</code></li>
<li><code>gc list</code></li>
<li><code>gc destroy</code></li>
</ul>
<h3 id="plan">Plan</h3>
<p>Find out which resources are going to be created, modified or destroyed with the <a href="https://www.grucloud.com/docs/cli/PlanQuery">plan</a> command.
No change wuill be made, it is an informative command which queries the GCP API for all the supported resources, compare these lives resources with the resources that shoudl be deployed, as defined in the code.</p>
<pre><code class="language-sh hljs" data-code="gc plan
" style="position: relative;">gc plan
</code></pre>
<pre><code class="language-txt hljs" data-code="Querying resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 6/6
  ✓ Querying
    ✓ VmInstance 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 VmInstance from google                                                                     │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────────────────────────────────────┐  │
│ │ CREATE: web-server                                                                      │  │
│ ├─────────────────────────────────────────────────────────────────────────────────────────┤  │
│ │ kind: compute#instance                                                                  │  │
│ │ name: web-server                                                                        │  │
│ │ zone: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica-east1… │  │
│ │ machineType: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southameric… │  │
│ │ labels:                                                                                 │  │
│ │   managed-by: grucloud                                                                  │  │
│ │   stage: dev                                                                            │  │
│ │ metadata:                                                                               │  │
│ │   items:                                                                                │  │
│ │     - key: enable-oslogin                                                               │  │
│ │       value: True                                                                       │  │
│ │   kind: compute#metadata                                                                │  │
│ │ disks:                                                                                  │  │
│ │   - kind: compute#attachedDisk                                                          │  │
│ │     type: PERSISTENT                                                                    │  │
│ │     boot: true                                                                          │  │
│ │     mode: READ_WRITE                                                                    │  │
│ │     autoDelete: true                                                                    │  │
│ │     deviceName: web-server-managed-by-gru                                               │  │
│ │     initializeParams:                                                                   │  │
│ │       sourceImage: projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts        │  │
│ │       diskType: projects/vm-tuto1/zones/southamerica-east1-b/diskTypes/pd-standard      │  │
│ │       diskSizeGb: 20                                                                    │  │
│ │     diskEncryptionKey:                                                                  │  │
│ │ networkInterfaces:                                                                      │  │
│ │   - kind: compute#networkInterface                                                      │  │
│ │     subnetwork: projects/vm-tuto1/regions/southamerica-east1/subnetworks/default        │  │
│ │     accessConfigs:                                                                      │  │
│ │       - kind: compute#accessConfig                                                      │  │
│ │         name: External NAT                                                              │  │
│ │         type: ONE_TO_ONE_NAT                                                            │  │
│ │         networkTier: PREMIUM                                                            │  │
│ │     aliasIpRanges: []                                                                   │  │
│ │ displayDevice:                                                                          │  │
│ │   enableDisplay: false                                                                  │  │
│ │ canIpForward: false                                                                     │  │
│ │ scheduling:                                                                             │  │
│ │   preemptible: false                                                                    │  │
│ │   onHostMaintenance: MIGRATE                                                            │  │
│ │   automaticRestart: true                                                                │  │
│ │   nodeAffinities: []                                                                    │  │
│ │ deletionProtection: false                                                               │  │
│ │ reservationAffinity:                                                                    │  │
│ │   consumeReservationType: ANY_RESERVATION                                               │  │
│ │ shieldedInstanceConfig:                                                                 │  │
│ │   enableSecureBoot: false                                                               │  │
│ │   enableVtpm: true                                                                      │  │
│ │   enableIntegrityMonitoring: true                                                       │  │
│ │ confidentialInstanceConfig:                                                             │  │
│ │   enableConfidentialCompute: false                                                      │  │
│ │                                                                                         │  │
│ └─────────────────────────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


┌───────────────────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider google                                                      │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ DEPLOY RESOURCES                                                                      │
├────────────────────┬──────────────────────────────────────────────────────────────────┤
│ VmInstance         │ web-server                                                       │
└────────────────────┴──────────────────────────────────────────────────────────────────┘
1 resource to deploy on 1 provider
Command &quot;gc plan&quot; executed in 6s
" style="position: relative;">Querying resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 6/6
  ✓ Querying
    ✓ VmInstance 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 VmInstance from google                                                                     │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────────────────────────────────────┐  │
│ │ CREATE: web-server                                                                      │  │
│ ├─────────────────────────────────────────────────────────────────────────────────────────┤  │
│ │ kind: compute#instance                                                                  │  │
│ │ name: web-server                                                                        │  │
│ │ zone: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica-east1… │  │
│ │ machineType: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southameric… │  │
│ │ labels:                                                                                 │  │
│ │   managed-by: grucloud                                                                  │  │
│ │   stage: dev                                                                            │  │
│ │ metadata:                                                                               │  │
│ │   items:                                                                                │  │
│ │     - key: enable-oslogin                                                               │  │
│ │       value: True                                                                       │  │
│ │   kind: compute#metadata                                                                │  │
│ │ disks:                                                                                  │  │
│ │   - kind: compute#attachedDisk                                                          │  │
│ │     type: PERSISTENT                                                                    │  │
│ │     boot: true                                                                          │  │
│ │     mode: READ_WRITE                                                                    │  │
│ │     autoDelete: true                                                                    │  │
│ │     deviceName: web-server-managed-by-gru                                               │  │
│ │     initializeParams:                                                                   │  │
│ │       sourceImage: projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts        │  │
│ │       diskType: projects/vm-tuto1/zones/southamerica-east1-b/diskTypes/pd-standard      │  │
│ │       diskSizeGb: 20                                                                    │  │
│ │     diskEncryptionKey:                                                                  │  │
│ │ networkInterfaces:                                                                      │  │
│ │   - kind: compute#networkInterface                                                      │  │
│ │     subnetwork: projects/vm-tuto1/regions/southamerica-east1/subnetworks/default        │  │
│ │     accessConfigs:                                                                      │  │
│ │       - kind: compute#accessConfig                                                      │  │
│ │         name: External NAT                                                              │  │
│ │         type: ONE_TO_ONE_NAT                                                            │  │
│ │         networkTier: PREMIUM                                                            │  │
│ │     aliasIpRanges: []                                                                   │  │
│ │ displayDevice:                                                                          │  │
│ │   enableDisplay: false                                                                  │  │
│ │ canIpForward: false                                                                     │  │
│ │ scheduling:                                                                             │  │
│ │   preemptible: false                                                                    │  │
│ │   onHostMaintenance: MIGRATE                                                            │  │
│ │   automaticRestart: true                                                                │  │
│ │   nodeAffinities: []                                                                    │  │
│ │ deletionProtection: false                                                               │  │
│ │ reservationAffinity:                                                                    │  │
│ │   consumeReservationType: ANY_RESERVATION                                               │  │
│ │ shieldedInstanceConfig:                                                                 │  │
│ │   enableSecureBoot: false                                                               │  │
│ │   enableVtpm: true                                                                      │  │
│ │   enableIntegrityMonitoring: true                                                       │  │
│ │ confidentialInstanceConfig:                                                             │  │
│ │   enableConfidentialCompute: false                                                      │  │
│ │                                                                                         │  │
│ └─────────────────────────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


┌───────────────────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider google                                                      │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ DEPLOY RESOURCES                                                                      │
├────────────────────┬──────────────────────────────────────────────────────────────────┤
│ VmInstance         │ web-server                                                       │
└────────────────────┴──────────────────────────────────────────────────────────────────┘
1 resource to deploy on 1 provider
Command "gc plan" executed in 6s
</code></pre>
<p>Have the opportunity to review the change that will be applied next.</p>
<h3 id="deploy">Deploy</h3>
<p>Happy with the expected plan? Deploy it now with the <a href="https://www.grucloud.com/docs/cli/PlanApply">apply</a> command:</p>
<pre><code class="language-sh hljs" data-code="gc apply
" style="position: relative;">gc apply
</code></pre>
<pre><code class="language-txt hljs" data-code="Querying resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 6/6
  ✓ Querying
    ✓ VmInstance 1/1
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider google                                                      │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ DEPLOY RESOURCES                                                                      │
├────────────────────┬──────────────────────────────────────────────────────────────────┤
│ VmInstance         │ web-server                                                       │
└────────────────────┴──────────────────────────────────────────────────────────────────┘
Deploying resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Deploying
    ✓ VmInstance 1/1
1 resource deployed of 1 type and 1 provider
Running OnDeployedGlobal resources on 1 provider: google
Command &quot;gc a -f&quot; executed in 29s

" style="position: relative;">Querying resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 6/6
  ✓ Querying
    ✓ VmInstance 1/1
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider google                                                      │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ DEPLOY RESOURCES                                                                      │
├────────────────────┬──────────────────────────────────────────────────────────────────┤
│ VmInstance         │ web-server                                                       │
└────────────────────┴──────────────────────────────────────────────────────────────────┘
Deploying resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Deploying
    ✓ VmInstance 1/1
1 resource deployed of 1 type and 1 provider
Running OnDeployedGlobal resources on 1 provider: google
Command "gc a -f" executed in 29s

</code></pre>
<p>Congratulations! Your first cloud resource deployed automativally with GruCloud.</p>
<p>As always, trust but verify, the newly created server should be accessible through SSH:</p>
<pre><code class="language-sh hljs" data-code="gcloud compute ssh web-server --project vm-tuto1
" style="position: relative;">gcloud compute ssh web-server --project vm-tuto1
</code></pre>
<p>Mission accomplished! The server is installed, up and running.</p>
<p>Triple check the instance is running on the <a href="https://console.cloud.google.com/compute/instances">gcp compute console</a></p>
<p>Not convinced ? Try with <em>gcloud</em>:</p>
<pre><code class="language-sh hljs" data-code="gcloud compute instances list --project vm-tuto1
" style="position: relative;">gcloud compute instances list --project vm-tuto1
</code></pre>
<pre><code class="language-txt hljs" data-code="NAME        ZONE                  MACHINE_TYPE  PREEMPTIBLE  INTERNAL_IP  EXTERNAL_IP   STATUS
web-server  southamerica-east1-b  e2-micro                   10.158.0.4   35.198.52.62  RUNNING
" style="position: relative;">NAME        ZONE                  MACHINE_TYPE  PREEMPTIBLE  INTERNAL_IP  EXTERNAL_IP   STATUS
web-server  southamerica-east1-b  e2-micro                   10.158.0.4   35.198.52.62  RUNNING
</code></pre>
<p>Does the machine responds our ping request ?</p>
<pre><code data-code="ping 35.198.52.62
" class="hljs" style="position: relative;">ping 35.198.52.62
</code></pre>
<pre><code class="language-txt hljs" data-code="PING 35.198.52.62 (35.198.52.62): 56 data bytes
64 bytes from 35.198.52.62: icmp_seq=0 ttl=59 time=176.973 ms
64 bytes from 35.198.52.62: icmp_seq=1 ttl=59 time=180.442 ms
64 bytes from 35.198.52.62: icmp_seq=2 ttl=59 time=183.338 ms
" style="position: relative;">PING 35.198.52.62 (35.198.52.62): 56 data bytes
64 bytes from 35.198.52.62: icmp_seq=0 ttl=59 time=176.973 ms
64 bytes from 35.198.52.62: icmp_seq=1 ttl=59 time=180.442 ms
64 bytes from 35.198.52.62: icmp_seq=2 ttl=59 time=183.338 ms
</code></pre>
<p>No firewall is blocking our ping request.</p>
<h3 id="list">List</h3>
<p>The command queries the GCP API and lists the available resources. It gives an overall view of the resources under the current project.</p>
<p>The <code>--graph</code> options generate a diagram of the live resources, showing their dependencies.</p>
<pre><code class="language-sh hljs" data-code="gc list --graph
" style="position: relative;">gc list --graph
</code></pre>
<pre><code data-code="[...TRUNCATED]
List Summary:
Provider: google
┌───────────────────────────────────────────────────────────────────────┐
│ google                                                                │
├────────────────────┬──────────────────────────────────────────────────┤
│ Network            │ default                                          │
├────────────────────┼──────────────────────────────────────────────────┤
│ Firewall           │ default-allow-icmp                               │
│                    │ default-allow-internal                           │
│                    │ default-allow-rdp                                │
│                    │ default-allow-ssh                                │
├────────────────────┼──────────────────────────────────────────────────┤
│ SubNetwork         │ default                                          │
├────────────────────┼──────────────────────────────────────────────────┤
│ ServiceAccount     │ 571739547473-compute                             │
│                    │ grucloud                                         │
├────────────────────┼──────────────────────────────────────────────────┤
│ VmInstance         │ web-server                                       │
└────────────────────┴──────────────────────────────────────────────────┘
9 resources, 5 types, 1 provider
Command &quot;gc l&quot; executed in 12s
" class="hljs" style="position: relative;">[...TRUNCATED]
List Summary:
Provider: google
┌───────────────────────────────────────────────────────────────────────┐
│ google                                                                │
├────────────────────┬──────────────────────────────────────────────────┤
│ Network            │ default                                          │
├────────────────────┼──────────────────────────────────────────────────┤
│ Firewall           │ default-allow-icmp                               │
│                    │ default-allow-internal                           │
│                    │ default-allow-rdp                                │
│                    │ default-allow-ssh                                │
├────────────────────┼──────────────────────────────────────────────────┤
│ SubNetwork         │ default                                          │
├────────────────────┼──────────────────────────────────────────────────┤
│ ServiceAccount     │ 571739547473-compute                             │
│                    │ grucloud                                         │
├────────────────────┼──────────────────────────────────────────────────┤
│ VmInstance         │ web-server                                       │
└────────────────────┴──────────────────────────────────────────────────┘
9 resources, 5 types, 1 provider
Command "gc l" executed in 12s
</code></pre>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/google/vm-simple/artifacts/diagram-live.svg" alt="graph-live-gcp-vm"></p>
<p>Notice the default <code>Network</code>, <code>Subnet</code>, and 4 <code>Firewall</code> rules.</p>
<p>There are many options to the <em>list command</em>, for instance, list only the resources created by GruCloud</p>
<pre><code class="language-sh hljs" data-code="gc list --our
" style="position: relative;">gc list --our
</code></pre>
<p>Would you like to display only the virtual machines?</p>
<pre><code class="language-sh hljs" data-code="gc l -t VmInstance
" style="position: relative;">gc l -t VmInstance
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 6/6
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 VmInstance from google                                                                                            │
├────────────┬─────────────────────────────────────────────────────────────────────────────────────────────────┬──────┤
│ Name       │ Data                                                                                            │ Our  │
├────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────┼──────┤
│ web-server │ id: 8015745025887516797                                                                         │ Yes  │
│            │ creationTimestamp: 2021-04-30T15:37:06.858-07:00                                                │      │
│            │ name: web-server                                                                                │      │
│            │ tags:                                                                                           │      │
│            │   fingerprint: 42WmSpB8rSM=                                                                     │      │
│            │ machineType: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica-east1-… │      │
│            │ status: RUNNING                                                                                 │      │
│            │ zone: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica-east1-b        │      │
│            │ canIpForward: false                                                                             │      │
│            │ networkInterfaces:                                                                              │      │
│            │   - network: https://www.googleapis.com/compute/v1/projects/vm-tuto1/global/networks/default    │      │
│            │     subnetwork: https://www.googleapis.com/compute/v1/projects/vm-tuto1/regions/southamerica-e… │      │
│            │     networkIP: 10.158.0.4                                                                       │      │
│            │     name: nic0                                                                                  │      │
│            │     accessConfigs:                                                                              │      │
│            │       - type: ONE_TO_ONE_NAT                                                                    │      │
│            │         name: External NAT                                                                      │      │
│            │         natIP: 35.198.52.62                                                                     │      │
│            │         networkTier: PREMIUM                                                                    │      │
│            │         kind: compute#accessConfig                                                              │      │
│            │     fingerprint: vFCpWqyPPis=                                                                   │      │
│            │     kind: compute#networkInterface                                                              │      │
│            │ disks:                                                                                          │      │
│            │   - type: PERSISTENT                                                                            │      │
│            │     mode: READ_WRITE                                                                            │      │
│            │     source: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica-east1-b… │      │
│            │     deviceName: web-server-managed-by-gru                                                       │      │
│            │     index: 0                                                                                    │      │
│            │     boot: true                                                                                  │      │
│            │     autoDelete: true                                                                            │      │
│            │     licenses:                                                                                   │      │
│            │       - &quot;https://www.googleapis.com/compute/v1/projects/ubuntu-os-cloud/global/licenses/ubuntu… │      │
│            │     interface: SCSI                                                                             │      │
│            │     guestOsFeatures:                                                                            │      │
│            │       - type: VIRTIO_SCSI_MULTIQUEUE                                                            │      │
│            │       - type: SEV_CAPABLE                                                                       │      │
│            │       - type: UEFI_COMPATIBLE                                                                   │      │
│            │     diskSizeGb: 20                                                                              │      │
│            │     kind: compute#attachedDisk                                                                  │      │
│            │ metadata:                                                                                       │      │
│            │   fingerprint: xJ9rqloLGTU=                                                                     │      │
│            │   items:                                                                                        │      │
│            │     - key: enable-oslogin                                                                       │      │
│            │       value: True                                                                               │      │
│            │   kind: compute#metadata                                                                        │      │
│            │ selfLink: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica-east1-b/i… │      │
│            │ scheduling:                                                                                     │      │
│            │   onHostMaintenance: MIGRATE                                                                    │      │
│            │   automaticRestart: true                                                                        │      │
│            │   preemptible: false                                                                            │      │
│            │ cpuPlatform: Intel Broadwell                                                                    │      │
│            │ labels:                                                                                         │      │
│            │   managed-by: grucloud                                                                          │      │
│            │   stage: dev                                                                                    │      │
│            │ labelFingerprint: 2XCNew8FA10=                                                                  │      │
│            │ startRestricted: false                                                                          │      │
│            │ deletionProtection: false                                                                       │      │
│            │ reservationAffinity:                                                                            │      │
│            │   consumeReservationType: ANY_RESERVATION                                                       │      │
│            │ displayDevice:                                                                                  │      │
│            │   enableDisplay: false                                                                          │      │
│            │ shieldedInstanceConfig:                                                                         │      │
│            │   enableSecureBoot: false                                                                       │      │
│            │   enableVtpm: true                                                                              │      │
│            │   enableIntegrityMonitoring: true                                                               │      │
│            │ shieldedInstanceIntegrityPolicy:                                                                │      │
│            │   updateAutoLearnPolicy: true                                                                   │      │
│            │ confidentialInstanceConfig:                                                                     │      │
│            │   enableConfidentialCompute: false                                                              │      │
│            │ fingerprint: C1buoQdRfn4=                                                                       │      │
│            │ lastStartTimestamp: 2021-04-30T15:37:18.374-07:00                                               │      │
│            │ kind: compute#instance                                                                          │      │
│            │                                                                                                 │      │
└────────────┴─────────────────────────────────────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: google
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ google                                                                                                             │
├────────────────────┬───────────────────────────────────────────────────────────────────────────────────────────────┤
│ VmInstance         │ web-server                                                                                    │
└────────────────────┴───────────────────────────────────────────────────────────────────────────────────────────────┘
1 resource, 5 types, 1 provider
Command &quot;gc l -t VmInstance&quot; executed in 12s
" style="position: relative;">Listing resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 6/6
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 VmInstance from google                                                                                            │
├────────────┬─────────────────────────────────────────────────────────────────────────────────────────────────┬──────┤
│ Name       │ Data                                                                                            │ Our  │
├────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────┼──────┤
│ web-server │ id: 8015745025887516797                                                                         │ Yes  │
│            │ creationTimestamp: 2021-04-30T15:37:06.858-07:00                                                │      │
│            │ name: web-server                                                                                │      │
│            │ tags:                                                                                           │      │
│            │   fingerprint: 42WmSpB8rSM=                                                                     │      │
│            │ machineType: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica-east1-… │      │
│            │ status: RUNNING                                                                                 │      │
│            │ zone: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica-east1-b        │      │
│            │ canIpForward: false                                                                             │      │
│            │ networkInterfaces:                                                                              │      │
│            │   - network: https://www.googleapis.com/compute/v1/projects/vm-tuto1/global/networks/default    │      │
│            │     subnetwork: https://www.googleapis.com/compute/v1/projects/vm-tuto1/regions/southamerica-e… │      │
│            │     networkIP: 10.158.0.4                                                                       │      │
│            │     name: nic0                                                                                  │      │
│            │     accessConfigs:                                                                              │      │
│            │       - type: ONE_TO_ONE_NAT                                                                    │      │
│            │         name: External NAT                                                                      │      │
│            │         natIP: 35.198.52.62                                                                     │      │
│            │         networkTier: PREMIUM                                                                    │      │
│            │         kind: compute#accessConfig                                                              │      │
│            │     fingerprint: vFCpWqyPPis=                                                                   │      │
│            │     kind: compute#networkInterface                                                              │      │
│            │ disks:                                                                                          │      │
│            │   - type: PERSISTENT                                                                            │      │
│            │     mode: READ_WRITE                                                                            │      │
│            │     source: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica-east1-b… │      │
│            │     deviceName: web-server-managed-by-gru                                                       │      │
│            │     index: 0                                                                                    │      │
│            │     boot: true                                                                                  │      │
│            │     autoDelete: true                                                                            │      │
│            │     licenses:                                                                                   │      │
│            │       - "https://www.googleapis.com/compute/v1/projects/ubuntu-os-cloud/global/licenses/ubuntu… │      │
│            │     interface: SCSI                                                                             │      │
│            │     guestOsFeatures:                                                                            │      │
│            │       - type: VIRTIO_SCSI_MULTIQUEUE                                                            │      │
│            │       - type: SEV_CAPABLE                                                                       │      │
│            │       - type: UEFI_COMPATIBLE                                                                   │      │
│            │     diskSizeGb: 20                                                                              │      │
│            │     kind: compute#attachedDisk                                                                  │      │
│            │ metadata:                                                                                       │      │
│            │   fingerprint: xJ9rqloLGTU=                                                                     │      │
│            │   items:                                                                                        │      │
│            │     - key: enable-oslogin                                                                       │      │
│            │       value: True                                                                               │      │
│            │   kind: compute#metadata                                                                        │      │
│            │ selfLink: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica-east1-b/i… │      │
│            │ scheduling:                                                                                     │      │
│            │   onHostMaintenance: MIGRATE                                                                    │      │
│            │   automaticRestart: true                                                                        │      │
│            │   preemptible: false                                                                            │      │
│            │ cpuPlatform: Intel Broadwell                                                                    │      │
│            │ labels:                                                                                         │      │
│            │   managed-by: grucloud                                                                          │      │
│            │   stage: dev                                                                                    │      │
│            │ labelFingerprint: 2XCNew8FA10=                                                                  │      │
│            │ startRestricted: false                                                                          │      │
│            │ deletionProtection: false                                                                       │      │
│            │ reservationAffinity:                                                                            │      │
│            │   consumeReservationType: ANY_RESERVATION                                                       │      │
│            │ displayDevice:                                                                                  │      │
│            │   enableDisplay: false                                                                          │      │
│            │ shieldedInstanceConfig:                                                                         │      │
│            │   enableSecureBoot: false                                                                       │      │
│            │   enableVtpm: true                                                                              │      │
│            │   enableIntegrityMonitoring: true                                                               │      │
│            │ shieldedInstanceIntegrityPolicy:                                                                │      │
│            │   updateAutoLearnPolicy: true                                                                   │      │
│            │ confidentialInstanceConfig:                                                                     │      │
│            │   enableConfidentialCompute: false                                                              │      │
│            │ fingerprint: C1buoQdRfn4=                                                                       │      │
│            │ lastStartTimestamp: 2021-04-30T15:37:18.374-07:00                                               │      │
│            │ kind: compute#instance                                                                          │      │
│            │                                                                                                 │      │
└────────────┴─────────────────────────────────────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: google
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ google                                                                                                             │
├────────────────────┬───────────────────────────────────────────────────────────────────────────────────────────────┤
│ VmInstance         │ web-server                                                                                    │
└────────────────────┴───────────────────────────────────────────────────────────────────────────────────────────────┘
1 resource, 5 types, 1 provider
Command "gc l -t VmInstance" executed in 12s
</code></pre>
<blockquote>
<p>The public address for this machine can be found at the field <code>networkInterfaces[0].accessConfigs[0].natIP</code>. Take anote, it will be used later to grab this IP address with the <code>gc output</code> command.</p>
</blockquote>
<p>Remember the service account created in the <code>init</code> phase?</p>
<pre><code class="language-sh hljs" data-code="gc l -t ServiceAccount
" style="position: relative;">gc l -t ServiceAccount
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 2 ServiceAccount from google                                                                        │
├──────────────────────┬───────────────────────────────────────────────────────────────────────┬──────┤
│ Name                 │ Data                                                                  │ Our  │
├──────────────────────┼───────────────────────────────────────────────────────────────────────┼──────┤
│ 571739547473-compute │ name: projects/vm-tuto1/serviceAccounts/571739547473-compute@develop… │ NO   │
│                      │ projectId: vm-tuto1                                                   │      │
│                      │ uniqueId: 100537252433166772587                                       │      │
│                      │ email: 571739547473-compute@developer.gserviceaccount.com             │      │
│                      │ displayName: Compute Engine default service account                   │      │
│                      │ etag: MDEwMjE5MjA=                                                    │      │
│                      │ oauth2ClientId: 100537252433166772587                                 │      │
│                      │ iamPolicy:                                                            │      │
│                      │   etag: ACAB                                                          │      │
│                      │                                                                       │      │
├──────────────────────┼───────────────────────────────────────────────────────────────────────┼──────┤
│ grucloud             │ name: projects/vm-tuto1/serviceAccounts/grucloud@vm-tuto1.iam.gservi… │ NO   │
│                      │ projectId: vm-tuto1                                                   │      │
│                      │ uniqueId: 105136741134058242482                                       │      │
│                      │ email: grucloud@vm-tuto1.iam.gserviceaccount.com                      │      │
│                      │ displayName: grucloud service account                                 │      │
│                      │ etag: MDEwMjE5MjA=                                                    │      │
│                      │ oauth2ClientId: 105136741134058242482                                 │      │
│                      │ iamPolicy:                                                            │      │
│                      │   etag: ACAB                                                          │      │
│                      │                                                                       │      │
└──────────────────────┴───────────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: google
┌────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ google                                                                                             │
├────────────────────┬───────────────────────────────────────────────────────────────────────────────┤
│ ServiceAccount     │ 571739547473-compute                                                          │
│                    │ grucloud                                                                      │
└────────────────────┴───────────────────────────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t ServiceAccount&quot; executed in 5s
" style="position: relative;">Listing resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 2 ServiceAccount from google                                                                        │
├──────────────────────┬───────────────────────────────────────────────────────────────────────┬──────┤
│ Name                 │ Data                                                                  │ Our  │
├──────────────────────┼───────────────────────────────────────────────────────────────────────┼──────┤
│ 571739547473-compute │ name: projects/vm-tuto1/serviceAccounts/571739547473-compute@develop… │ NO   │
│                      │ projectId: vm-tuto1                                                   │      │
│                      │ uniqueId: 100537252433166772587                                       │      │
│                      │ email: 571739547473-compute@developer.gserviceaccount.com             │      │
│                      │ displayName: Compute Engine default service account                   │      │
│                      │ etag: MDEwMjE5MjA=                                                    │      │
│                      │ oauth2ClientId: 100537252433166772587                                 │      │
│                      │ iamPolicy:                                                            │      │
│                      │   etag: ACAB                                                          │      │
│                      │                                                                       │      │
├──────────────────────┼───────────────────────────────────────────────────────────────────────┼──────┤
│ grucloud             │ name: projects/vm-tuto1/serviceAccounts/grucloud@vm-tuto1.iam.gservi… │ NO   │
│                      │ projectId: vm-tuto1                                                   │      │
│                      │ uniqueId: 105136741134058242482                                       │      │
│                      │ email: grucloud@vm-tuto1.iam.gserviceaccount.com                      │      │
│                      │ displayName: grucloud service account                                 │      │
│                      │ etag: MDEwMjE5MjA=                                                    │      │
│                      │ oauth2ClientId: 105136741134058242482                                 │      │
│                      │ iamPolicy:                                                            │      │
│                      │   etag: ACAB                                                          │      │
│                      │                                                                       │      │
└──────────────────────┴───────────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: google
┌────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ google                                                                                             │
├────────────────────┬───────────────────────────────────────────────────────────────────────────────┤
│ ServiceAccount     │ 571739547473-compute                                                          │
│                    │ grucloud                                                                      │
└────────────────────┴───────────────────────────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t ServiceAccount" executed in 5s
</code></pre>
<p>Notice here GCP has created a default service account for the compute engine.</p>
<h3 id="update">Update</h3>
<p>The machine type selected in the first place may be over-sized or under-sized. Let's modify the <code>machineType</code> to <code>e2-micro</code>, and execute the <code>apply</code> or <code>plan</code> command:</p>
<pre><code class="language-sh hljs" data-code="gc plan
" style="position: relative;">gc plan
</code></pre>
<pre><code class="language-txt hljs" data-code="Querying resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 6/6
  ✓ Querying
    ✓ VmInstance 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 VmInstance from google                                                                     │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────────────────────────────────────┐  │
│ │ UPDATE: name: web-server, id: 8693552609646106284                                       │  │
│ ├─────────────────────────────────────────────────────────────────────────────────────────┤  │
│ │ Key: machineType                                                                        │  │
│ ├────────────────────────────────────────────┬────────────────────────────────────────────┤  │
│ │ - e2-micro                                 │ + f2-micro                                 │  │
│ └────────────────────────────────────────────┴────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


┌───────────────────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider google                                                      │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ DEPLOY RESOURCES                                                                      │
├────────────────────┬──────────────────────────────────────────────────────────────────┤
│ VmInstance         │ web-server                                                       │
└────────────────────┴──────────────────────────────────────────────────────────────────┘
1 resource to deploy on 1 provider
Command &quot;gc p&quot; executed in 6s

" style="position: relative;">Querying resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 6/6
  ✓ Querying
    ✓ VmInstance 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 VmInstance from google                                                                     │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────────────────────────────────────┐  │
│ │ UPDATE: name: web-server, id: 8693552609646106284                                       │  │
│ ├─────────────────────────────────────────────────────────────────────────────────────────┤  │
│ │ Key: machineType                                                                        │  │
│ ├────────────────────────────────────────────┬────────────────────────────────────────────┤  │
│ │ - e2-micro                                 │ + f2-micro                                 │  │
│ └────────────────────────────────────────────┴────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


┌───────────────────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider google                                                      │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ DEPLOY RESOURCES                                                                      │
├────────────────────┬──────────────────────────────────────────────────────────────────┤
│ VmInstance         │ web-server                                                       │
└────────────────────┴──────────────────────────────────────────────────────────────────┘
1 resource to deploy on 1 provider
Command "gc p" executed in 6s

</code></pre>
<p>A difference between the live server and its desired state has been detected.</p>
<h3 id="output">Output</h3>
<p>In the previous step, the machine's public IP address was discovered with <em>gcloud</em>, then it was manually cut and pasted to infer to ping command.</p>
<p>An alternative way to get the public ip address is with the <code>gc output</code> command. Specify a <code>type</code>, a <code>name</code> and a (nested) field:</p>
<pre><code class="language-sh hljs" data-code="gc output -t VmInstance --name web-server --field 'networkInterfaces[0].accessConfigs[0].natIP'
" style="position: relative;">gc output -t VmInstance --name web-server --field 'networkInterfaces[0].accessConfigs[0].natIP'
</code></pre>
<pre><code class="language-sh hljs" data-code="35.198.52.62
" style="position: relative;">35.198.52.62
</code></pre>
<p>Seems to work as expected. Let's combine in one shell command to ping the machine:</p>
<pre><code data-code="ping \`gc output -t VmInstance --name web-server --field 'networkInterfaces[0].accessConfigs[0].natIP'\`
" class="hljs" style="position: relative;">ping \`gc output -t VmInstance --name web-server --field 'networkInterfaces[0].accessConfigs[0].natIP'\`
</code></pre>
<h3 id="destroy">Destroy</h3>
<p>When the resources are no longer needed, delete them with the <code>destroy</code> command</p>
<pre><code class="language-sh hljs" data-code="gc destroy
" style="position: relative;">gc destroy
</code></pre>
<pre><code class="language-txt hljs" data-code="Find Deletable resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 6/6
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 VmInstance from google                                                                     │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────────────────────────────────────┐  │
│ │ DESTROY web-server                                                                      │  │
│ ├─────────────────────────────────────────────────────────────────────────────────────────┤  │
│ │ id: 4915621396658280948                                                                 │  │
│ │ creationTimestamp: 2021-05-01T16:41:16.034-07:00                                        │  │
│ │ name: web-server                                                                        │  │
│ │ tags:                                                                                   │  │
│ │   fingerprint: 42WmSpB8rSM=                                                             │  │
│ │ machineType: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southameric… │  │
│ │ status: RUNNING                                                                         │  │
│ │ zone: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica-east1… │  │
│ │ canIpForward: false                                                                     │  │
│ │ networkInterfaces:                                                                      │  │
│ │   - network: https://www.googleapis.com/compute/v1/projects/vm-tuto1/global/networks/d… │  │
│ │     subnetwork: https://www.googleapis.com/compute/v1/projects/vm-tuto1/regions/southa… │  │
│ │     networkIP: 10.158.0.6                                                               │  │
│ │     name: nic0                                                                          │  │
│ │     accessConfigs:                                                                      │  │
│ │       - type: ONE_TO_ONE_NAT                                                            │  │
│ │         name: External NAT                                                              │  │
│ │         natIP: 35.198.52.62                                                             │  │
│ │         networkTier: PREMIUM                                                            │  │
│ │         kind: compute#accessConfig                                                      │  │
│ │     fingerprint: GzKDoyPVgZI=                                                           │  │
│ │     kind: compute#networkInterface                                                      │  │
│ │ disks:                                                                                  │  │
│ │   - type: PERSISTENT                                                                    │  │
│ │     mode: READ_WRITE                                                                    │  │
│ │     source: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica… │  │
│ │     deviceName: web-server-managed-by-gru                                               │  │
│ │     index: 0                                                                            │  │
│ │     boot: true                                                                          │  │
│ │     autoDelete: true                                                                    │  │
│ │     licenses:                                                                           │  │
│ │       - &quot;https://www.googleapis.com/compute/v1/projects/ubuntu-os-cloud/global/license… │  │
│ │     interface: SCSI                                                                     │  │
│ │     guestOsFeatures:                                                                    │  │
│ │       - type: VIRTIO_SCSI_MULTIQUEUE                                                    │  │
│ │       - type: SEV_CAPABLE                                                               │  │
│ │       - type: UEFI_COMPATIBLE                                                           │  │
│ │     diskSizeGb: 20                                                                      │  │
│ │     kind: compute#attachedDisk                                                          │  │
│ │ metadata:                                                                               │  │
│ │   fingerprint: xJ9rqloLGTU=                                                             │  │
│ │   items:                                                                                │  │
│ │     - key: enable-oslogin                                                               │  │
│ │       value: True                                                                       │  │
│ │   kind: compute#metadata                                                                │  │
│ │ selfLink: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica-e… │  │
│ │ scheduling:                                                                             │  │
│ │   onHostMaintenance: MIGRATE                                                            │  │
│ │   automaticRestart: true                                                                │  │
│ │   preemptible: false                                                                    │  │
│ │ cpuPlatform: Intel Broadwell                                                            │  │
│ │ labels:                                                                                 │  │
│ │   managed-by: grucloud                                                                  │  │
│ │   stage: dev                                                                            │  │
│ │ labelFingerprint: 2XCNew8FA10=                                                          │  │
│ │ startRestricted: false                                                                  │  │
│ │ deletionProtection: false                                                               │  │
│ │ reservationAffinity:                                                                    │  │
│ │   consumeReservationType: ANY_RESERVATION                                               │  │
│ │ displayDevice:                                                                          │  │
│ │   enableDisplay: false                                                                  │  │
│ │ shieldedInstanceConfig:                                                                 │  │
│ │   enableSecureBoot: false                                                               │  │
│ │   enableVtpm: true                                                                      │  │
│ │   enableIntegrityMonitoring: true                                                       │  │
│ │ shieldedInstanceIntegrityPolicy:                                                        │  │
│ │   updateAutoLearnPolicy: true                                                           │  │
│ │ confidentialInstanceConfig:                                                             │  │
│ │   enableConfidentialCompute: false                                                      │  │
│ │ fingerprint: Xh4hKPeAOUk=                                                               │  │
│ │ lastStartTimestamp: 2021-05-01T16:41:25.313-07:00                                       │  │
│ │ kind: compute#instance                                                                  │  │
│ │                                                                                         │  │
│ └─────────────────────────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


┌───────────────────────────────────────────────────────────────────────────────────────┐
│ Destroy summary for provider google                                                   │
├────────────────────┬──────────────────────────────────────────────────────────────────┤
│ VmInstance         │ web-server                                                       │
└────────────────────┴──────────────────────────────────────────────────────────────────┘
? Are you sure to destroy 1 resource, 1 type on 1 provider? › (y/N)
Destroying resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Destroying
    ✓ VmInstance 1/1
1 resource destroyed, 1 type on 1 provider
Running OnDestroyedGlobal resources on 1 provider: google
Command &quot;gc destroy&quot; executed in 46s
" style="position: relative;">Find Deletable resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 6/6
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 VmInstance from google                                                                     │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────────────────────────────────────┐  │
│ │ DESTROY web-server                                                                      │  │
│ ├─────────────────────────────────────────────────────────────────────────────────────────┤  │
│ │ id: 4915621396658280948                                                                 │  │
│ │ creationTimestamp: 2021-05-01T16:41:16.034-07:00                                        │  │
│ │ name: web-server                                                                        │  │
│ │ tags:                                                                                   │  │
│ │   fingerprint: 42WmSpB8rSM=                                                             │  │
│ │ machineType: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southameric… │  │
│ │ status: RUNNING                                                                         │  │
│ │ zone: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica-east1… │  │
│ │ canIpForward: false                                                                     │  │
│ │ networkInterfaces:                                                                      │  │
│ │   - network: https://www.googleapis.com/compute/v1/projects/vm-tuto1/global/networks/d… │  │
│ │     subnetwork: https://www.googleapis.com/compute/v1/projects/vm-tuto1/regions/southa… │  │
│ │     networkIP: 10.158.0.6                                                               │  │
│ │     name: nic0                                                                          │  │
│ │     accessConfigs:                                                                      │  │
│ │       - type: ONE_TO_ONE_NAT                                                            │  │
│ │         name: External NAT                                                              │  │
│ │         natIP: 35.198.52.62                                                             │  │
│ │         networkTier: PREMIUM                                                            │  │
│ │         kind: compute#accessConfig                                                      │  │
│ │     fingerprint: GzKDoyPVgZI=                                                           │  │
│ │     kind: compute#networkInterface                                                      │  │
│ │ disks:                                                                                  │  │
│ │   - type: PERSISTENT                                                                    │  │
│ │     mode: READ_WRITE                                                                    │  │
│ │     source: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica… │  │
│ │     deviceName: web-server-managed-by-gru                                               │  │
│ │     index: 0                                                                            │  │
│ │     boot: true                                                                          │  │
│ │     autoDelete: true                                                                    │  │
│ │     licenses:                                                                           │  │
│ │       - "https://www.googleapis.com/compute/v1/projects/ubuntu-os-cloud/global/license… │  │
│ │     interface: SCSI                                                                     │  │
│ │     guestOsFeatures:                                                                    │  │
│ │       - type: VIRTIO_SCSI_MULTIQUEUE                                                    │  │
│ │       - type: SEV_CAPABLE                                                               │  │
│ │       - type: UEFI_COMPATIBLE                                                           │  │
│ │     diskSizeGb: 20                                                                      │  │
│ │     kind: compute#attachedDisk                                                          │  │
│ │ metadata:                                                                               │  │
│ │   fingerprint: xJ9rqloLGTU=                                                             │  │
│ │   items:                                                                                │  │
│ │     - key: enable-oslogin                                                               │  │
│ │       value: True                                                                       │  │
│ │   kind: compute#metadata                                                                │  │
│ │ selfLink: https://www.googleapis.com/compute/v1/projects/vm-tuto1/zones/southamerica-e… │  │
│ │ scheduling:                                                                             │  │
│ │   onHostMaintenance: MIGRATE                                                            │  │
│ │   automaticRestart: true                                                                │  │
│ │   preemptible: false                                                                    │  │
│ │ cpuPlatform: Intel Broadwell                                                            │  │
│ │ labels:                                                                                 │  │
│ │   managed-by: grucloud                                                                  │  │
│ │   stage: dev                                                                            │  │
│ │ labelFingerprint: 2XCNew8FA10=                                                          │  │
│ │ startRestricted: false                                                                  │  │
│ │ deletionProtection: false                                                               │  │
│ │ reservationAffinity:                                                                    │  │
│ │   consumeReservationType: ANY_RESERVATION                                               │  │
│ │ displayDevice:                                                                          │  │
│ │   enableDisplay: false                                                                  │  │
│ │ shieldedInstanceConfig:                                                                 │  │
│ │   enableSecureBoot: false                                                               │  │
│ │   enableVtpm: true                                                                      │  │
│ │   enableIntegrityMonitoring: true                                                       │  │
│ │ shieldedInstanceIntegrityPolicy:                                                        │  │
│ │   updateAutoLearnPolicy: true                                                           │  │
│ │ confidentialInstanceConfig:                                                             │  │
│ │   enableConfidentialCompute: false                                                      │  │
│ │ fingerprint: Xh4hKPeAOUk=                                                               │  │
│ │ lastStartTimestamp: 2021-05-01T16:41:25.313-07:00                                       │  │
│ │ kind: compute#instance                                                                  │  │
│ │                                                                                         │  │
│ └─────────────────────────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


┌───────────────────────────────────────────────────────────────────────────────────────┐
│ Destroy summary for provider google                                                   │
├────────────────────┬──────────────────────────────────────────────────────────────────┤
│ VmInstance         │ web-server                                                       │
└────────────────────┴──────────────────────────────────────────────────────────────────┘
? Are you sure to destroy 1 resource, 1 type on 1 provider? › (y/N)
Destroying resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Destroying
    ✓ VmInstance 1/1
1 resource destroyed, 1 type on 1 provider
Running OnDestroyedGlobal resources on 1 provider: google
Command "gc destroy" executed in 46s
</code></pre>
<p>If the <code>destroy</code> command is executed again, no resources should be destroyed.</p>
<p>Double-check with <code>gc list --our</code>.</p>
<h2 id="next-steps">Next Steps</h2>
<ul>
<li>
<p>Browse the various <a href="https://github.com/grucloud/grucloud/tree/main/examples/google">examples</a> which helps to find out how to use this software.</p>
</li>
<li>
<p>Available <a href="https://grucloud.com/docs/Introduction">GCP Resources</a></p>
</li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
