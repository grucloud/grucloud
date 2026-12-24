// docs/Providers/Kubernetes/K8sTutorialFullStack.md
var frontmatter = {
	"id": "K8sTutorialFullStack",
	"title": "Full Stack App on Kubernetes"
};
var toc = { "children": [
	{
		"value": "Introduction",
		"id": "introduction",
		"level": 2,
		"children": []
	},
	{
		"value": "Requirements",
		"id": "requirements",
		"level": 2,
		"children": [{
			"value": "Getting the code",
			"id": "getting-the-code",
			"level": 3,
			"children": []
		}, {
			"value": "config.js",
			"id": "config-js",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Plan",
		"id": "plan",
		"level": 2,
		"children": []
	},
	{
		"value": "Deploy",
		"id": "deploy",
		"level": 2,
		"children": []
	},
	{
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	},
	{
		"value": "Destroy",
		"id": "destroy",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="full-stack-app-on-kubernetes">Full Stack App on Kubernetes</h1>
<h2 id="introduction">Introduction</h2>
<p>The Kubernetes Grucloud provider allows to define and describe Kubernetes resources in Javascript, removing the need to write YAML or templating file.</p>
<p>The GruCloud Command Line Interface <strong>gc</strong> reads this description in Javascript and connect to the k8s control plane to apply the new or updated resource definitions.</p>
<p>Let's deploy a full-stack application on kubernetes locally with minikube.</p>
<ul>
<li>a frontend (React)</li>
<li>a backend (Node.js)</li>
<li>an SQL database (postgres)</li>
<li>Key/Value, Pub/Sub (redis)</li>
</ul>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/starhackit/minikube/diagram-target.svg" alt="starhackit-grucloud"></p>
<h2 id="requirements">Requirements</h2>
<p>Ensure <strong>kubectl</strong> and <strong>minikube</strong> is started with the ingress addon: <a href="./K8sRequirements.md">K8s Requirements</a></p>
<h3 id="getting-the-code">Getting the code</h3>
<p>Install the <em>grucloud</em> command line utility: <strong>gc</strong></p>
<pre><code class="language-bash hljs" data-code="npm i -g @grucloud/core
" style="position: relative;">npm i -g @grucloud/core
</code></pre>
<p>Clone the source code containing the examples:</p>
<pre><code class="language-bash hljs" data-code="git clone git@github.com:grucloud/grucloud.git
" style="position: relative;">git clone git@github.com:grucloud/grucloud.git
</code></pre>
<p>Change the k8s minikube directory</p>
<pre><code class="language-bash hljs" data-code="cd grucloud/examples/k8s/starhackit/minikube
" style="position: relative;">cd grucloud/examples/k8s/starhackit/minikube
</code></pre>
<p>Install the node dependencies:</p>
<pre><code class="language-bash hljs" data-code="npm install
" style="position: relative;">npm install
</code></pre>
<h3 id="config-js">config.js</h3>
<p>Edit <strong>config.js</strong> and eventually change the configuration.</p>
<h2 id="plan">Plan</h2>
<p>Find out which resources are going to be allocated:</p>
<pre><code class="language-bash hljs" data-code="gc plan
" style="position: relative;">gc plan
</code></pre>
<h2 id="deploy">Deploy</h2>
<p>Happy with the expected plan ? Deploy it now:</p>
<pre><code class="language-bash hljs" data-code="gc deploy
" style="position: relative;">gc deploy
</code></pre>
<h2 id="list">List</h2>
<p>List all the resources:</p>
<pre><code class="language-bash hljs" data-code="gc list
" style="position: relative;">gc list
</code></pre>
<h2 id="destroy">Destroy</h2>
<p>Time to destroy the resources allocated:</p>
<pre><code class="language-bash hljs" data-code="gc destroy
" style="position: relative;">gc destroy
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
