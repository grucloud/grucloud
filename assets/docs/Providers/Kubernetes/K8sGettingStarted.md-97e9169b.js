// docs/Providers/Kubernetes/K8sGettingStarted.md
var frontmatter = {
	"id": "K8sGettingStarted",
	"title": "Getting Started"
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
			"value": "Getting GruCloud CLI: gc",
			"id": "getting-gru-cloud-cli-gc",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Project Content",
		"id": "project-content",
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
				"children": []
			},
			{
				"value": "iac.js",
				"id": "iac-js",
				"level": 3,
				"children": []
			},
			{
				"value": "hook.js",
				"id": "hook-js",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "Workflow",
		"id": "workflow",
		"level": 2,
		"children": [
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
				"value": "Post Deploy Hook",
				"id": "post-deploy-hook",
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
				"value": "Destroy",
				"id": "destroy",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "Debugging",
		"id": "debugging",
		"level": 2,
		"children": []
	},
	{
		"value": "Conclusion",
		"id": "conclusion",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [
	{
		"name": "Providers",
		"href": "docs/Providers/Providers"
	},
	{
		"name": "Kubernetes",
		"href": "docs/Providers/Kubernetes/index"
	},
	{
		"name": "Getting Started",
		"href": "docs/Providers/Kubernetes/K8sGettingStarted"
	}
];
var paginationNav = { "next": {
	"name": "Modules",
	"href": "docs/Providers/Kubernetes/K8sModules"
} };
var contentHtml = `<h1 id="getting-started">Getting Started</h1>
<h2 id="introduction">Introduction</h2>
<p>The Kubernetes Grucloud provider allows to define and describe Kubernetes manifests in Javascript, removing the need to write YAML or template files.</p>
<p>The GruCloud Command Line Interface <strong>gc</strong> reads a description in Javascript and connects to the k8s control plane to apply the new or updated resource definitions.</p>
<p>For this tutorial, we will define a <a href="https://www.grucloud.com/docs/k8s/resources/Namespace">Namespace</a>, a <a href="https://www.grucloud.com/docs/k8s/resources/Service">Service</a>, and a <a href="https://www.grucloud.com/docs/k8s/resources/Deployment">Deployment</a> to deploy an Nginx web server.</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/k8s/tuto1/artifacts/diagram-target.svg" alt="diagram-target"></p>
<blockquote>
<p>This diagram is generated from the code with <code>gc graph</code></p>
</blockquote>
<h2 id="requirements">Requirements</h2>
<p>Ensure <strong>kubectl</strong> is installed, and <strong>minikube</strong> is started: <a href="./K8sRequirements.md">K8s Requirements</a></p>
<p>It is always a good idea to verify the current <em>kubectl</em> context, especially when switching k8s clusters:</p>
<pre><code class="language-sh hljs" data-code="kubectl config current-context
" style="position: relative;">kubectl config current-context
</code></pre>
<h3 id="getting-gru-cloud-cli-gc">Getting GruCloud CLI: gc</h3>
<p>The GruCloud CLI, <code>gc</code>, is written in Javascript and run on <a href="https://nodejs.org/">Node.js</a>, hence <em>node</em> is required:</p>
<pre><code class="language-sh hljs" data-code="node --version
" style="position: relative;">node --version
</code></pre>
<p>Install <code>gc</code> in just one command:</p>
<pre><code class="language-bash hljs" data-code="npm i -g @grucloud/core
" style="position: relative;">npm i -g @grucloud/core
</code></pre>
<p>Verify <em>gc</em> is installed properly by displaying the version:</p>
<pre><code data-code="gc --version
" class="hljs" style="position: relative;">gc --version
</code></pre>
<h2 id="project-content">Project Content</h2>
<p>We'll describe in the next sections the 4 files required for this <em>infrastructure as code</em> project:</p>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/k8s/tuto1/package.json">package.json</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/k8s/tuto1/config.js">config.js</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/k8s/tuto1/iac.js">iac.js</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/k8s/tuto1/hook.js">hook.js</a></li>
</ul>
<blockquote>
<p>The link to the <a href="https://github.com/grucloud/grucloud/tree/main/examples/k8s/tuto1">source code for this tutorial</a></p>
</blockquote>
<p>Let's create a new project directory</p>
<pre><code class="language-sh hljs" data-code="mkdir tuto
cd tuto
" style="position: relative;">mkdir tuto
cd tuto
</code></pre>
<h3 id="package-json">package.json</h3>
<p>The <code>npm init</code> command will create a basic <em>package.json</em>:</p>
<pre><code class="language-sh hljs" data-code="npm init
" style="position: relative;">npm init
</code></pre>
<p>Let's install the <a href="https://www.npmjs.com/package/@grucloud/provider-k8s">GruCloud Kubernetes provider</a> and the SDK. We'll also install <a href="https://www.npmjs.com/package/riocuru">riocuru</a>, needed for the post-deployment hooks, which does some final health check.</p>
<pre><code class="language-sh hljs" data-code="npm install @grucloud/core @grucloud/provider-k8s riocuru
" style="position: relative;">npm install @grucloud/core @grucloud/provider-k8s riocuru
</code></pre>
<h3 id="config-js">config.js</h3>
<p>Create the <strong>config.js</strong> which contains the configuration for this project:</p>
<pre><code class="language-js hljs" data-code="// config.js
const pkg = require(&quot;./package.json&quot;);
module.exports = () => ({
  projectName: pkg.name,
  namespace: &quot;myapp&quot;,
  appLabel: &quot;nginx-label&quot;,
  service: { name: &quot;nginx-service&quot; },
  deployment: {
    name: &quot;nginx-deployment&quot;,
    container: { name: &quot;nginx&quot;, image: &quot;nginx:1.14.2&quot; },
  },
});
" style="position: relative;"><span class="hljs-comment">// config.js</span>
<span class="hljs-keyword">const</span> pkg = <span class="hljs-built_in">require</span>(<span class="hljs-string">"./package.json"</span>);
<span class="hljs-variable language_">module</span>.<span class="hljs-property">exports</span> = <span class="hljs-function">() =&gt;</span> ({
  <span class="hljs-attr">projectName</span>: pkg.<span class="hljs-property">name</span>,
  <span class="hljs-attr">namespace</span>: <span class="hljs-string">"myapp"</span>,
  <span class="hljs-attr">appLabel</span>: <span class="hljs-string">"nginx-label"</span>,
  <span class="hljs-attr">service</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"nginx-service"</span> },
  <span class="hljs-attr">deployment</span>: {
    <span class="hljs-attr">name</span>: <span class="hljs-string">"nginx-deployment"</span>,
    <span class="hljs-attr">container</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"nginx"</span>, <span class="hljs-attr">image</span>: <span class="hljs-string">"nginx:1.14.2"</span> },
  },
});
</code></pre>
<h3 id="iac-js">iac.js</h3>
<p>Let's create the <em>iac.js</em> with the following content:</p>
<pre><code class="language-js hljs" data-code="// iac.js
const { K8sProvider } = require(&quot;@grucloud/provider-k8s&quot;);

// Create a namespace, service and deployment
const createResources = async ({ provider }) => {
  const { config } = provider;

  const namespace = provider.makeNamespace({
    properties: ({}) => ({
      metadata: {
        name: config.namespace,
      },
    }),
  });

  const service = provider.makeService({
    name: config.service.name,
    properties: () => ({
      metadata: {
        name: config.service.name,
        namespace: config.namespace,
      },
      spec: {
        selector: {
          app: config.appLabel,
        },
        type: &quot;NodePort&quot;,
        ports: [
          {
            protocol: &quot;TCP&quot;,
            port: 80,
            targetPort: 80,
            nodePort: 30020,
          },
        ],
      },
    }),
  });

  const deployment = provider.makeDeployment({
    properties: ({}) => ({
      metadata: {
        name: config.deployment.name,
        namespace: config.namespace,
        labels: {
          app: config.appLabel,
        },
      },
      spec: {
        replicas: 1,
        selector: {
          matchLabels: {
            app: config.appLabel,
          },
        },
        template: {
          metadata: {
            labels: {
              app: config.appLabel,
            },
          },
          spec: {
            containers: [
              {
                name: config.deployment.container.name,
                image: config.deployment.container.image,
                ports: [
                  {
                    containerPort: 80,
                  },
                ],
              },
            ],
          },
        },
      },
    }),
  });

  return { namespace, service, deployment };
};

exports.createStack = async ({ createProvider }) => {
  return {
    provider: createProvider(K8sProvider, {
      createResources,
      config: require(&quot;./config&quot;),
    }),
    hooks: [require(&quot;./hook&quot;)],
  };
};
" style="position: relative;"><span class="hljs-comment">// iac.js</span>
<span class="hljs-keyword">const</span> { K8sProvider } = <span class="hljs-built_in">require</span>(<span class="hljs-string">"@grucloud/provider-k8s"</span>);

<span class="hljs-comment">// Create a namespace, service and deployment</span>
<span class="hljs-keyword">const</span> <span class="hljs-title function_">createResources</span> = <span class="hljs-keyword">async</span> (<span class="hljs-params">{ provider }</span>) =&gt; {
  <span class="hljs-keyword">const</span> { config } = provider;

  <span class="hljs-keyword">const</span> namespace = provider.<span class="hljs-title function_">makeNamespace</span>({
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">metadata</span>: {
        <span class="hljs-attr">name</span>: config.<span class="hljs-property">namespace</span>,
      },
    }),
  });

  <span class="hljs-keyword">const</span> service = provider.<span class="hljs-title function_">makeService</span>({
    <span class="hljs-attr">name</span>: config.<span class="hljs-property">service</span>.<span class="hljs-property">name</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">metadata</span>: {
        <span class="hljs-attr">name</span>: config.<span class="hljs-property">service</span>.<span class="hljs-property">name</span>,
        <span class="hljs-attr">namespace</span>: config.<span class="hljs-property">namespace</span>,
      },
      <span class="hljs-attr">spec</span>: {
        <span class="hljs-attr">selector</span>: {
          <span class="hljs-attr">app</span>: config.<span class="hljs-property">appLabel</span>,
        },
        <span class="hljs-attr">type</span>: <span class="hljs-string">"NodePort"</span>,
        <span class="hljs-attr">ports</span>: [
          {
            <span class="hljs-attr">protocol</span>: <span class="hljs-string">"TCP"</span>,
            <span class="hljs-attr">port</span>: <span class="hljs-number">80</span>,
            <span class="hljs-attr">targetPort</span>: <span class="hljs-number">80</span>,
            <span class="hljs-attr">nodePort</span>: <span class="hljs-number">30020</span>,
          },
        ],
      },
    }),
  });

  <span class="hljs-keyword">const</span> deployment = provider.<span class="hljs-title function_">makeDeployment</span>({
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">metadata</span>: {
        <span class="hljs-attr">name</span>: config.<span class="hljs-property">deployment</span>.<span class="hljs-property">name</span>,
        <span class="hljs-attr">namespace</span>: config.<span class="hljs-property">namespace</span>,
        <span class="hljs-attr">labels</span>: {
          <span class="hljs-attr">app</span>: config.<span class="hljs-property">appLabel</span>,
        },
      },
      <span class="hljs-attr">spec</span>: {
        <span class="hljs-attr">replicas</span>: <span class="hljs-number">1</span>,
        <span class="hljs-attr">selector</span>: {
          <span class="hljs-attr">matchLabels</span>: {
            <span class="hljs-attr">app</span>: config.<span class="hljs-property">appLabel</span>,
          },
        },
        <span class="hljs-attr">template</span>: {
          <span class="hljs-attr">metadata</span>: {
            <span class="hljs-attr">labels</span>: {
              <span class="hljs-attr">app</span>: config.<span class="hljs-property">appLabel</span>,
            },
          },
          <span class="hljs-attr">spec</span>: {
            <span class="hljs-attr">containers</span>: [
              {
                <span class="hljs-attr">name</span>: config.<span class="hljs-property">deployment</span>.<span class="hljs-property">container</span>.<span class="hljs-property">name</span>,
                <span class="hljs-attr">image</span>: config.<span class="hljs-property">deployment</span>.<span class="hljs-property">container</span>.<span class="hljs-property">image</span>,
                <span class="hljs-attr">ports</span>: [
                  {
                    <span class="hljs-attr">containerPort</span>: <span class="hljs-number">80</span>,
                  },
                ],
              },
            ],
          },
        },
      },
    }),
  });

  <span class="hljs-keyword">return</span> { namespace, service, deployment };
};

<span class="hljs-built_in">exports</span>.<span class="hljs-property">createStack</span> = <span class="hljs-keyword">async</span> ({ createProvider }) =&gt; {
  <span class="hljs-keyword">return</span> {
    <span class="hljs-attr">provider</span>: <span class="hljs-title function_">createProvider</span>(K8sProvider, {
      createResources,
      <span class="hljs-attr">config</span>: <span class="hljs-built_in">require</span>(<span class="hljs-string">"./config"</span>),
    }),
    <span class="hljs-attr">hooks</span>: [<span class="hljs-built_in">require</span>(<span class="hljs-string">"./hook"</span>)],
  };
};
</code></pre>
<h3 id="hook-js">hook.js</h3>
<p>When the resources are created, any code can be invoked, defined in <a href="https://github.com/grucloud/grucloud/blob/main/examples/k8s/tuto1/hook.js">hook.js</a>, useful to perform some final health check.</p>
<p>In this case, the <em>kubectl port-forward</em> is called with the right option:</p>
<pre><code data-code="kubectl --namespace myapp port-forward svc/nginx-service 8081:80
" class="hljs" style="position: relative;">kubectl --namespace myapp port-forward svc/nginx-service 8081:80
</code></pre>
<p>Then, we'll use the <em>HttpClient</em> of <em>@grucloud/core</em> to perform HTTP calls to the web server, retrying if necessary.</p>
<p>When the website is up, it will open a browser at <a href="http://localhost:8081">http://localhost:8081</a></p>
<pre><code class="language-js hljs" data-code="// hook.js
import assert from &quot;node:assert&quot;;
import HttpClient from &quot;@grucloud/core/HttpClient.js&quot;;
import { eq, first, get, or, pipe } from &quot;riocuru&quot;;
import { retryCallOnError } from &quot;@grucloud/core/Retry.js&quot;;
import { spawn, execFile } from &quot;node:child_process&quot;;

const hook = ({ provider }) => {
  const localPort = 8081;

  const client = HttpClient({
    timeout: 15e3,
  });

  return {
    onDeployed: {
      init: async () => {
        const url = \`http://localhost:\${localPort}\`;
        const resources = provider.resources();
        const serviceName = &quot;nginx-service&quot;;
        const service = resources.Service[\`myapp::\${serviceName}\`];
        assert(service);
        const servicePort = pipe(
          () => service.properties({}),
          get(&quot;spec.ports&quot;),
          first,
          get(&quot;port&quot;)
        )();
        assert(servicePort);

        const portForwardArgs = [
          &quot;--namespace&quot;,
          resources.Namespace.myapp.name,
          &quot;port-forward&quot;,
          \`svc/\${serviceName}\`,
          \`\${localPort}:\${servicePort}\`,
        ];

        return { portForwardArgs, url };
      },
      actions: [
        {
          name: \`exec: check web server at\`,
          command: async ({ portForwardArgs, url }) => {
            // start kubectl port-forward
            const child = spawn(&quot;kubectl&quot;, portForwardArgs, {
              stdio: &quot;inherit&quot;,
            });
            child.on(&quot;error&quot;, (error) => console.error(error));

            await retryCallOnError({
              name: \`get \${url}\`,
              fn: () => client.request(url),
              shouldRetryOnException: ({ error }) =>
                or(
                  eq(get(&quot;code&quot;), &quot;ECONNREFUSED&quot;),
                  eq(get(&quot;response.status&quot;), 404)
                )(error),
              isExpectedResult: (result) => {
                assert(result.headers[&quot;content-type&quot;], \`text/html\`);
                return [200].includes(result.status);
              },
              config: { retryCount: 20, retryDelay: 5e3 },
            });
            // Open a browser
            execFile(&quot;open&quot;, [url]);
          },
        },
      ],
    },
    onDestroyed: {
      init: () => {},
    },
  };
};

export { hook as default, hook as &quot;module.exports&quot; };
" style="position: relative;"><span class="hljs-comment">// hook.js</span>
<span class="hljs-keyword">import</span> assert <span class="hljs-keyword">from</span> <span class="hljs-string">"node:assert"</span>;
<span class="hljs-keyword">import</span> <span class="hljs-title class_">HttpClient</span> <span class="hljs-keyword">from</span> <span class="hljs-string">"@grucloud/core/HttpClient.js"</span>;
<span class="hljs-keyword">import</span> { eq, first, get, or, pipe } <span class="hljs-keyword">from</span> <span class="hljs-string">"riocuru"</span>;
<span class="hljs-keyword">import</span> { retryCallOnError } <span class="hljs-keyword">from</span> <span class="hljs-string">"@grucloud/core/Retry.js"</span>;
<span class="hljs-keyword">import</span> { spawn, execFile } <span class="hljs-keyword">from</span> <span class="hljs-string">"node:child_process"</span>;

<span class="hljs-keyword">const</span> <span class="hljs-title function_">hook</span> = (<span class="hljs-params">{ provider }</span>) =&gt; {
  <span class="hljs-keyword">const</span> localPort = <span class="hljs-number">8081</span>;

  <span class="hljs-keyword">const</span> client = <span class="hljs-title class_">HttpClient</span>({
    <span class="hljs-attr">timeout</span>: <span class="hljs-number">15e3</span>,
  });

  <span class="hljs-keyword">return</span> {
    <span class="hljs-attr">onDeployed</span>: {
      <span class="hljs-attr">init</span>: <span class="hljs-keyword">async</span> () =&gt; {
        <span class="hljs-keyword">const</span> url = <span class="hljs-string">\`http://localhost:<span class="hljs-subst">\${localPort}</span>\`</span>;
        <span class="hljs-keyword">const</span> resources = provider.<span class="hljs-title function_">resources</span>();
        <span class="hljs-keyword">const</span> serviceName = <span class="hljs-string">"nginx-service"</span>;
        <span class="hljs-keyword">const</span> service = resources.<span class="hljs-property">Service</span>[<span class="hljs-string">\`myapp::<span class="hljs-subst">\${serviceName}</span>\`</span>];
        <span class="hljs-title function_">assert</span>(service);
        <span class="hljs-keyword">const</span> servicePort = <span class="hljs-title function_">pipe</span>(
          <span class="hljs-function">() =&gt;</span> service.<span class="hljs-title function_">properties</span>({}),
          <span class="hljs-title function_">get</span>(<span class="hljs-string">"spec.ports"</span>),
          first,
          <span class="hljs-title function_">get</span>(<span class="hljs-string">"port"</span>)
        )();
        <span class="hljs-title function_">assert</span>(servicePort);

        <span class="hljs-keyword">const</span> portForwardArgs = [
          <span class="hljs-string">"--namespace"</span>,
          resources.<span class="hljs-property">Namespace</span>.<span class="hljs-property">myapp</span>.<span class="hljs-property">name</span>,
          <span class="hljs-string">"port-forward"</span>,
          <span class="hljs-string">\`svc/<span class="hljs-subst">\${serviceName}</span>\`</span>,
          <span class="hljs-string">\`<span class="hljs-subst">\${localPort}</span>:<span class="hljs-subst">\${servicePort}</span>\`</span>,
        ];

        <span class="hljs-keyword">return</span> { portForwardArgs, url };
      },
      <span class="hljs-attr">actions</span>: [
        {
          <span class="hljs-attr">name</span>: <span class="hljs-string">\`exec: check web server at\`</span>,
          <span class="hljs-attr">command</span>: <span class="hljs-keyword">async</span> ({ portForwardArgs, url }) =&gt; {
            <span class="hljs-comment">// start kubectl port-forward</span>
            <span class="hljs-keyword">const</span> child = <span class="hljs-title function_">spawn</span>(<span class="hljs-string">"kubectl"</span>, portForwardArgs, {
              <span class="hljs-attr">stdio</span>: <span class="hljs-string">"inherit"</span>,
            });
            child.<span class="hljs-title function_">on</span>(<span class="hljs-string">"error"</span>, <span class="hljs-function">(<span class="hljs-params">error</span>) =&gt;</span> <span class="hljs-variable language_">console</span>.<span class="hljs-title function_">error</span>(error));

            <span class="hljs-keyword">await</span> <span class="hljs-title function_">retryCallOnError</span>({
              <span class="hljs-attr">name</span>: <span class="hljs-string">\`get <span class="hljs-subst">\${url}</span>\`</span>,
              <span class="hljs-attr">fn</span>: <span class="hljs-function">() =&gt;</span> client.<span class="hljs-title function_">request</span>(url),
              <span class="hljs-attr">shouldRetryOnException</span>: <span class="hljs-function">(<span class="hljs-params">{ error }</span>) =&gt;</span>
                <span class="hljs-title function_">or</span>(
                  <span class="hljs-title function_">eq</span>(<span class="hljs-title function_">get</span>(<span class="hljs-string">"code"</span>), <span class="hljs-string">"ECONNREFUSED"</span>),
                  <span class="hljs-title function_">eq</span>(<span class="hljs-title function_">get</span>(<span class="hljs-string">"response.status"</span>), <span class="hljs-number">404</span>)
                )(error),
              <span class="hljs-attr">isExpectedResult</span>: <span class="hljs-function">(<span class="hljs-params">result</span>) =&gt;</span> {
                <span class="hljs-title function_">assert</span>(result.<span class="hljs-property">headers</span>[<span class="hljs-string">"content-type"</span>], <span class="hljs-string">\`text/html\`</span>);
                <span class="hljs-keyword">return</span> [<span class="hljs-number">200</span>].<span class="hljs-title function_">includes</span>(result.<span class="hljs-property">status</span>);
              },
              <span class="hljs-attr">config</span>: { <span class="hljs-attr">retryCount</span>: <span class="hljs-number">20</span>, <span class="hljs-attr">retryDelay</span>: <span class="hljs-number">5e3</span> },
            });
            <span class="hljs-comment">// Open a browser</span>
            <span class="hljs-title function_">execFile</span>(<span class="hljs-string">"open"</span>, [url]);
          },
        },
      ],
    },
    <span class="hljs-attr">onDestroyed</span>: {
      <span class="hljs-attr">init</span>: <span class="hljs-function">() =&gt;</span> {},
    },
  };
};

<span class="hljs-keyword">export</span> { hook <span class="hljs-keyword">as</span> <span class="hljs-keyword">default</span>, hook <span class="hljs-keyword">as</span> <span class="hljs-string">"module.exports"</span> };
</code></pre>
<h2 id="workflow">Workflow</h2>
<p>We'll describe the most useful <em>gc</em> commands: <code>apply</code>, <code>list</code>, <code>destroy</code>, and <code>plan</code>.</p>
<h3 id="deploy">Deploy</h3>
<p>We are now ready to deploy the resources with the <a href="https://www.grucloud.com/docs/cli/PlanApply">apply</a> command:</p>
<pre><code class="language-bash hljs" data-code="gc apply
" style="position: relative;">gc apply
</code></pre>
<p>The first part is to find out the plan, i.e what is going to be deployed.
You will be prompted if you accept or abort.
When typing: 'y', the resources will be deployed: a namespace, a service, and a deployment.</p>
<pre><code class="language-txt hljs" data-code="Querying resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Listing 7/7
  ✓ Querying
    ✓ Namespace 1/1
    ✓ Service 1/1
    ✓ Deployment 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Namespace from k8s                                                                                 │
├──────────┬──────────┬────────────────────────────────────────────────────────────────────────────────┤
│ Name     │ Action   │ Data                                                                           │
├──────────┼──────────┼────────────────────────────────────────────────────────────────────────────────┤
│ myapp    │ CREATE   │ apiVersion: v1                                                                 │
│          │          │ kind: Namespace                                                                │
│          │          │ metadata:                                                                      │
│          │          │   name: myapp                                                                  │
│          │          │   annotations:                                                                 │
│          │          │     Name: myapp                                                                │
│          │          │     ManagedBy: GruCloud                                                        │
│          │          │     CreatedByProvider: k8s                                                     │
│          │          │     stage: dev                                                                 │
│          │          │     projectName: @grucloud/example-k8s-tuto1                                   │
│          │          │                                                                                │
└──────────┴──────────┴────────────────────────────────────────────────────────────────────────────────┘


┌──────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Service from k8s                                                                                   │
├──────────────────────┬──────────┬────────────────────────────────────────────────────────────────────┤
│ Name                 │ Action   │ Data                                                               │
├──────────────────────┼──────────┼────────────────────────────────────────────────────────────────────┤
│ myapp::nginx-service │ CREATE   │ spec:                                                              │
│                      │          │   selector:                                                        │
│                      │          │     app: nginx-label                                               │
│                      │          │   type: NodePort                                                   │
│                      │          │   ports:                                                           │
│                      │          │     - protocol: TCP                                                │
│                      │          │       port: 80                                                     │
│                      │          │       targetPort: 8080                                             │
│                      │          │ apiVersion: v1                                                     │
│                      │          │ kind: Service                                                      │
│                      │          │ metadata:                                                          │
│                      │          │   name: nginx-service                                              │
│                      │          │   annotations:                                                     │
│                      │          │     Name: nginx-service                                            │
│                      │          │     ManagedBy: GruCloud                                            │
│                      │          │     CreatedByProvider: k8s                                         │
│                      │          │     stage: dev                                                     │
│                      │          │     projectName: @grucloud/example-k8s-tuto1                       │
│                      │          │   namespace: myapp                                                 │
│                      │          │                                                                    │
└──────────────────────┴──────────┴────────────────────────────────────────────────────────────────────┘


┌──────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Deployment from k8s                                                                                │
├─────────────────────────┬──────────┬─────────────────────────────────────────────────────────────────┤
│ Name                    │ Action   │ Data                                                            │
├─────────────────────────┼──────────┼─────────────────────────────────────────────────────────────────┤
│ myapp::nginx-deployment │ CREATE   │ metadata:                                                       │
│                         │          │   labels:                                                       │
│                         │          │     app: nginx-label                                            │
│                         │          │   name: nginx-deployment                                        │
│                         │          │   annotations:                                                  │
│                         │          │     Name: nginx-deployment                                      │
│                         │          │     ManagedBy: GruCloud                                         │
│                         │          │     CreatedByProvider: k8s                                      │
│                         │          │     stage: dev                                                  │
│                         │          │     projectName: @grucloud/example-k8s-tuto1                    │
│                         │          │   namespace: myapp                                              │
│                         │          │ spec:                                                           │
│                         │          │   replicas: 1                                                   │
│                         │          │   selector:                                                     │
│                         │          │     matchLabels:                                                │
│                         │          │       app: nginx-label                                          │
│                         │          │   template:                                                     │
│                         │          │     metadata:                                                   │
│                         │          │       labels:                                                   │
│                         │          │         app: nginx-label                                        │
│                         │          │     spec:                                                       │
│                         │          │       containers:                                               │
│                         │          │         - name: nginx                                           │
│                         │          │           image: nginx:1.14.2                                   │
│                         │          │           ports:                                                │
│                         │          │             - containerPort: 80                                 │
│                         │          │ apiVersion: apps/v1                                             │
│                         │          │ kind: Deployment                                                │
│                         │          │                                                                 │
└─────────────────────────┴──────────┴─────────────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider k8s                                                                       │
├─────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ DEPLOY RESOURCES                                                                                    │
├────────────────────┬────────────────────────────────────────────────────────────────────────────────┤
│ Namespace          │ myapp                                                                          │
├────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ Service            │ myapp::nginx-service                                                           │
├────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ Deployment         │ myapp::nginx-deployment                                                        │
└────────────────────┴────────────────────────────────────────────────────────────────────────────────┘
✔ Are you sure to deploy 3 resources, 3 types on 1 provider? … yes
Deploying resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Deploying
    ✓ Namespace 1/1
    ✓ Service 1/1
    ✓ Deployment 1/1
3 resources deployed of 3 types and 1 provider
Running OnDeployedGlobal resources on 1 provider: k8s
Command &quot;gc a&quot; executed in 30s
" style="position: relative;">Querying resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Listing 7/7
  ✓ Querying
    ✓ Namespace 1/1
    ✓ Service 1/1
    ✓ Deployment 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Namespace from k8s                                                                                 │
├──────────┬──────────┬────────────────────────────────────────────────────────────────────────────────┤
│ Name     │ Action   │ Data                                                                           │
├──────────┼──────────┼────────────────────────────────────────────────────────────────────────────────┤
│ myapp    │ CREATE   │ apiVersion: v1                                                                 │
│          │          │ kind: Namespace                                                                │
│          │          │ metadata:                                                                      │
│          │          │   name: myapp                                                                  │
│          │          │   annotations:                                                                 │
│          │          │     Name: myapp                                                                │
│          │          │     ManagedBy: GruCloud                                                        │
│          │          │     CreatedByProvider: k8s                                                     │
│          │          │     stage: dev                                                                 │
│          │          │     projectName: @grucloud/example-k8s-tuto1                                   │
│          │          │                                                                                │
└──────────┴──────────┴────────────────────────────────────────────────────────────────────────────────┘


┌──────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Service from k8s                                                                                   │
├──────────────────────┬──────────┬────────────────────────────────────────────────────────────────────┤
│ Name                 │ Action   │ Data                                                               │
├──────────────────────┼──────────┼────────────────────────────────────────────────────────────────────┤
│ myapp::nginx-service │ CREATE   │ spec:                                                              │
│                      │          │   selector:                                                        │
│                      │          │     app: nginx-label                                               │
│                      │          │   type: NodePort                                                   │
│                      │          │   ports:                                                           │
│                      │          │     - protocol: TCP                                                │
│                      │          │       port: 80                                                     │
│                      │          │       targetPort: 8080                                             │
│                      │          │ apiVersion: v1                                                     │
│                      │          │ kind: Service                                                      │
│                      │          │ metadata:                                                          │
│                      │          │   name: nginx-service                                              │
│                      │          │   annotations:                                                     │
│                      │          │     Name: nginx-service                                            │
│                      │          │     ManagedBy: GruCloud                                            │
│                      │          │     CreatedByProvider: k8s                                         │
│                      │          │     stage: dev                                                     │
│                      │          │     projectName: @grucloud/example-k8s-tuto1                       │
│                      │          │   namespace: myapp                                                 │
│                      │          │                                                                    │
└──────────────────────┴──────────┴────────────────────────────────────────────────────────────────────┘


┌──────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Deployment from k8s                                                                                │
├─────────────────────────┬──────────┬─────────────────────────────────────────────────────────────────┤
│ Name                    │ Action   │ Data                                                            │
├─────────────────────────┼──────────┼─────────────────────────────────────────────────────────────────┤
│ myapp::nginx-deployment │ CREATE   │ metadata:                                                       │
│                         │          │   labels:                                                       │
│                         │          │     app: nginx-label                                            │
│                         │          │   name: nginx-deployment                                        │
│                         │          │   annotations:                                                  │
│                         │          │     Name: nginx-deployment                                      │
│                         │          │     ManagedBy: GruCloud                                         │
│                         │          │     CreatedByProvider: k8s                                      │
│                         │          │     stage: dev                                                  │
│                         │          │     projectName: @grucloud/example-k8s-tuto1                    │
│                         │          │   namespace: myapp                                              │
│                         │          │ spec:                                                           │
│                         │          │   replicas: 1                                                   │
│                         │          │   selector:                                                     │
│                         │          │     matchLabels:                                                │
│                         │          │       app: nginx-label                                          │
│                         │          │   template:                                                     │
│                         │          │     metadata:                                                   │
│                         │          │       labels:                                                   │
│                         │          │         app: nginx-label                                        │
│                         │          │     spec:                                                       │
│                         │          │       containers:                                               │
│                         │          │         - name: nginx                                           │
│                         │          │           image: nginx:1.14.2                                   │
│                         │          │           ports:                                                │
│                         │          │             - containerPort: 80                                 │
│                         │          │ apiVersion: apps/v1                                             │
│                         │          │ kind: Deployment                                                │
│                         │          │                                                                 │
└─────────────────────────┴──────────┴─────────────────────────────────────────────────────────────────┘


┌─────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider k8s                                                                       │
├─────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ DEPLOY RESOURCES                                                                                    │
├────────────────────┬────────────────────────────────────────────────────────────────────────────────┤
│ Namespace          │ myapp                                                                          │
├────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ Service            │ myapp::nginx-service                                                           │
├────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ Deployment         │ myapp::nginx-deployment                                                        │
└────────────────────┴────────────────────────────────────────────────────────────────────────────────┘
✔ Are you sure to deploy 3 resources, 3 types on 1 provider? … yes
Deploying resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Deploying
    ✓ Namespace 1/1
    ✓ Service 1/1
    ✓ Deployment 1/1
3 resources deployed of 3 types and 1 provider
Running OnDeployedGlobal resources on 1 provider: k8s
Command "gc a" executed in 30s
</code></pre>
<p>In the case of the <code>Deployment</code> type manifest, <strong>gc</strong> will query the pod that is started by the deployment through the replica set, when one of the container's pod is ready, the deployment can proceed.</p>
<p>Later on, when we deal with the <code>Ingress</code> type, <strong>gc</strong> will wait for the load balancer to be ready.</p>
<p>The command <code>gc apply</code> is the equivalent of <code>kubectl apply -f mymanifest.yaml</code> but it waits for resources to be up and running, ready to serve.</p>
<p>We could try to run the <code>gc apply</code> or the <code>gc plan</code>, we should not expect any deployment or destruction of resources.</p>
<p>In the mathematical and computer science world, we could say that <em>apply</em> (and <em>destroy</em>) commands are <a href="https://en.wikipedia.org/wiki/Idempotence">idempotent</a>: "property of certain operations in mathematics and computer science whereby they can be applied multiple times without changing the result beyond the initial application".</p>
<h3 id="list">List</h3>
<p>Let's verify that the resources are deployed with the <em>gc list</em> command:</p>
<p>A live diagram will be also generated.</p>
<pre><code class="language-bash hljs" data-code="gc list --our --all --graph
" style="position: relative;">gc list --our --all --graph
</code></pre>
<pre><code class="language-txt hljs" data-code="List Summary:
Provider: k8s
┌─────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                                                 │
├────────────────────┬────────────────────────────────────────────────────────────────────────────────┤
│ Namespace          │ myapp                                                                          │
├────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ Service            │ myapp::nginx-service                                                           │
├────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ Deployment         │ myapp::nginx-deployment                                                        │
├────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ ReplicaSet         │ myapp::nginx-deployment-66cdc8d56b                                             │
├────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ Pod                │ myapp::nginx-deployment-66cdc8d56b-4d8lz                                       │
└────────────────────┴────────────────────────────────────────────────────────────────────────────────┘
5 resources, 15 types, 1 provider
Command &quot;gc list --our --all --graph&quot; executed in 0s
" style="position: relative;">List Summary:
Provider: k8s
┌─────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                                                 │
├────────────────────┬────────────────────────────────────────────────────────────────────────────────┤
│ Namespace          │ myapp                                                                          │
├────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ Service            │ myapp::nginx-service                                                           │
├────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ Deployment         │ myapp::nginx-deployment                                                        │
├────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ ReplicaSet         │ myapp::nginx-deployment-66cdc8d56b                                             │
├────────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ Pod                │ myapp::nginx-deployment-66cdc8d56b-4d8lz                                       │
└────────────────────┴────────────────────────────────────────────────────────────────────────────────┘
5 resources, 15 types, 1 provider
Command "gc list --our --all --graph" executed in 0s
</code></pre>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/k8s/tuto1/artifacts/diagram-live.svg" alt="diagram-live"></p>
<p>Notice the relationship between the Pod, ReplicaSet and Deployment.</p>
<p>The Deployment creates a ReplicaSet which creates a one or more Pod(s).</p>
<p>When querying the <em>k8s-api-server</em> for the live resources, the pod contains information about its ReplicaSet parent, who has itself information about its parent Deployment. This allows <em>gc</em> to find out the links between the resources.</p>
<h3 id="post-deploy-hook">Post Deploy Hook</h3>
<p>Would like to check the health of the system? You can run the <em>onDeployed</em> hook any time with the following command:</p>
<pre><code class="language-sh hljs" data-code="gc run --onDeployed
" style="position: relative;">gc run --onDeployed
</code></pre>
<pre><code class="language-txt hljs" data-code="Running OnDeployed resources on 1 provider: k8s
Forwarding from 127.0.0.1:8081 -> 80
Forwarding from [::1]:8081 -> 80
Handling connection for 8081
✓ k8s
  ✓ Initialising
  ✓ default::onDeployed
    ✓ exec: 'kubectl --namespace myapp port-forward svc/nginx-service 8081:80', check web server at http://localhost:8081
Command &quot;gc run --onDeployed&quot; executed in 5s
" style="position: relative;">Running OnDeployed resources on 1 provider: k8s
Forwarding from 127.0.0.1:8081 -&gt; 80
Forwarding from [::1]:8081 -&gt; 80
Handling connection for 8081
✓ k8s
  ✓ Initialising
  ✓ default::onDeployed
    ✓ exec: 'kubectl --namespace myapp port-forward svc/nginx-service 8081:80', check web server at http://localhost:8081
Command "gc run --onDeployed" executed in 5s
</code></pre>
<h3 id="update">Update</h3>
<p>Now that the initial deployment is successful, some changes will be made, for instance, let's change the Nginx container version, located at <a href="https://github.com/grucloud/grucloud/blob/main/examples/k8s/tuto1/config.js">config.js</a>.</p>
<blockquote>
<p>Browse the list of Nginx images at <a href="https://hub.docker.com/_/nginx">https://hub.docker.com/_/nginx</a></p>
</blockquote>
<p>Let's try the version <code>nginx:1.20.0-alpine</code>.</p>
<p>For a preview of the change that will be made, use the <em>plan</em> command:</p>
<pre><code class="language-sh hljs" data-code="gc plan
" style="position: relative;">gc plan
</code></pre>
<pre><code class="language-txt hljs" data-code="Querying resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Listing 7/7
  ✓ Querying
    ✓ Namespace 1/1
    ✓ Service 1/1
    ✓ Deployment 1/1
┌───────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Deployment from k8s                                                                                             │
├─────────────────────────┬──────────┬──────────────────────────────────────────────────────────────────────────────┤
│ Name                    │ Action   │ Data                                                                         │
├─────────────────────────┼──────────┼──────────────────────────────────────────────────────────────────────────────┤
│ myapp::nginx-deployment │ UPDATE   │ added:                                                                       │
│                         │          │ deleted:                                                                     │
│                         │          │ updated:                                                                     │
│                         │          │   spec:                                                                      │
│                         │          │     template:                                                                │
│                         │          │       spec:                                                                  │
│                         │          │         containers:                                                          │
│                         │          │           0:                                                                 │
│                         │          │             image: nginx:1.20.0-alpine                                       │
│                         │          │                                                                              │
└─────────────────────────┴──────────┴──────────────────────────────────────────────────────────────────────────────┘


┌──────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider k8s                                                                                    │
├──────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ DEPLOY RESOURCES                                                                                                 │
├────────────────────┬─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Deployment         │ myapp::nginx-deployment                                                                     │
└────────────────────┴─────────────────────────────────────────────────────────────────────────────────────────────┘
? Are you sure to deploy 1 resource, 1 type on 1 provider? › (y/N)
" style="position: relative;">Querying resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Listing 7/7
  ✓ Querying
    ✓ Namespace 1/1
    ✓ Service 1/1
    ✓ Deployment 1/1
┌───────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Deployment from k8s                                                                                             │
├─────────────────────────┬──────────┬──────────────────────────────────────────────────────────────────────────────┤
│ Name                    │ Action   │ Data                                                                         │
├─────────────────────────┼──────────┼──────────────────────────────────────────────────────────────────────────────┤
│ myapp::nginx-deployment │ UPDATE   │ added:                                                                       │
│                         │          │ deleted:                                                                     │
│                         │          │ updated:                                                                     │
│                         │          │   spec:                                                                      │
│                         │          │     template:                                                                │
│                         │          │       spec:                                                                  │
│                         │          │         containers:                                                          │
│                         │          │           0:                                                                 │
│                         │          │             image: nginx:1.20.0-alpine                                       │
│                         │          │                                                                              │
└─────────────────────────┴──────────┴──────────────────────────────────────────────────────────────────────────────┘


┌──────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ Plan summary for provider k8s                                                                                    │
├──────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ DEPLOY RESOURCES                                                                                                 │
├────────────────────┬─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Deployment         │ myapp::nginx-deployment                                                                     │
└────────────────────┴─────────────────────────────────────────────────────────────────────────────────────────────┘
? Are you sure to deploy 1 resource, 1 type on 1 provider? › (y/N)
</code></pre>
<p>Notice this time the action is not <code>CREATE</code> but <code>UPDATE</code>. <strong>gc</strong> fetched the live resources from the <em>kubernetes-api-server</em>, compared them with the target resources defined in the code, and has found out the deployment needs to be updated.</p>
<p>Now we can apply the change:</p>
<pre><code class="language-sh hljs" data-code="gc apply
" style="position: relative;">gc apply
</code></pre>
<p>The updated Nginx image should be up and running.</p>
<p>Let's double-check the state of the Nginx deployment, filtering by <em>type</em> and <em>name</em></p>
<pre><code class="language-sh hljs" data-code="gc list -t Deployment --name nginx-deployment
" style="position: relative;">gc list -t Deployment --name nginx-deployment
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Listing 6/6
┌───────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Deployment from k8s                                                                                             │
├─────────────────────────┬──────────────────────────────────────────────────────────────────────────────────┬──────┤
│ Name                    │ Data                                                                             │ Our  │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┼──────┤
│ myapp::nginx-deployment │ metadata:                                                                        │ Yes  │
│                         │   name: nginx-deployment                                                         │      │
│                         │   namespace: myapp                                                               │      │
│                         │   uid: 7c9bf366-cbf4-47d9-a7b7-e3da900b75dc                                      │      │
│                         │   resourceVersion: 7111                                                          │      │
│                         │   generation: 2                                                                  │      │
│                         │   creationTimestamp: 2021-04-28T19:51:37Z                                        │      │
│                         │   labels:                                                                        │      │
│                         │     app: nginx-label                                                             │      │
│                         │   annotations:                                                                   │      │
│                         │     CreatedByProvider: k8s                                                       │      │
│                         │     ManagedBy: GruCloud                                                          │      │
│                         │     Name: nginx-deployment                                                       │      │
│                         │     deployment.kubernetes.io/revision: 2                                         │      │
│                         │     projectName: @grucloud/example-k8s-tuto1                                     │      │
│                         │     stage: dev                                                                   │      │
│                         │ spec:                                                                            │      │
│                         │   replicas: 1                                                                    │      │
│                         │   selector:                                                                      │      │
│                         │     matchLabels:                                                                 │      │
│                         │       app: nginx-label                                                           │      │
│                         │   template:                                                                      │      │
│                         │     metadata:                                                                    │      │
│                         │       creationTimestamp: null                                                    │      │
│                         │       labels:                                                                    │      │
│                         │         app: nginx-label                                                         │      │
│                         │     spec:                                                                        │      │
│                         │       containers:                                                                │      │
│                         │         - name: nginx                                                            │      │
│                         │           image: nginx:1.20.0-alpine                                             │      │
│                         │           ports:                                                                 │      │
│                         │             - containerPort: 80                                                  │      │
│                         │               protocol: TCP                                                      │      │
│                         │           resources:                                                             │      │
│                         │           terminationMessagePath: /dev/termination-log                           │      │
│                         │           terminationMessagePolicy: File                                         │      │
│                         │           imagePullPolicy: IfNotPresent                                          │      │
│                         │       restartPolicy: Always                                                      │      │
│                         │       terminationGracePeriodSeconds: 30                                          │      │
│                         │       dnsPolicy: ClusterFirst                                                    │      │
│                         │       securityContext:                                                           │      │
│                         │       schedulerName: default-scheduler                                           │      │
│                         │   strategy:                                                                      │      │
│                         │     type: RollingUpdate                                                          │      │
│                         │     rollingUpdate:                                                               │      │
│                         │       maxUnavailable: 25%                                                        │      │
│                         │       maxSurge: 25%                                                              │      │
│                         │   revisionHistoryLimit: 10                                                       │      │
│                         │   progressDeadlineSeconds: 600                                                   │      │
│                         │ status:                                                                          │      │
│                         │   observedGeneration: 2                                                          │      │
│                         │   replicas: 1                                                                    │      │
│                         │   updatedReplicas: 1                                                             │      │
│                         │   readyReplicas: 1                                                               │      │
│                         │   availableReplicas: 1                                                           │      │
│                         │   conditions:                                                                    │      │
│                         │     - type: Available                                                            │      │
│                         │       status: True                                                               │      │
│                         │       lastUpdateTime: 2021-04-28T19:51:39Z                                       │      │
│                         │       lastTransitionTime: 2021-04-28T19:51:39Z                                   │      │
│                         │       reason: MinimumReplicasAvailable                                           │      │
│                         │       message: Deployment has minimum availability.                              │      │
│                         │     - type: Progressing                                                          │      │
│                         │       status: True                                                               │      │
│                         │       lastUpdateTime: 2021-04-28T20:03:08Z                                       │      │
│                         │       lastTransitionTime: 2021-04-28T19:51:37Z                                   │      │
│                         │       reason: NewReplicaSetAvailable                                             │      │
│                         │       message: ReplicaSet &quot;nginx-deployment-675bd9f4f7&quot; has successfully progre… │      │
│                         │                                                                                  │      │
└─────────────────────────┴──────────────────────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                                                              │
├────────────────────┬─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Deployment         │ myapp::nginx-deployment                                                                     │
└────────────────────┴─────────────────────────────────────────────────────────────────────────────────────────────┘
1 resource, 5 types, 1 provider
Command &quot;gc list -t Deployment --name nginx-deployment&quot; executed in 0s
" style="position: relative;">Listing resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Listing 6/6
┌───────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Deployment from k8s                                                                                             │
├─────────────────────────┬──────────────────────────────────────────────────────────────────────────────────┬──────┤
│ Name                    │ Data                                                                             │ Our  │
├─────────────────────────┼──────────────────────────────────────────────────────────────────────────────────┼──────┤
│ myapp::nginx-deployment │ metadata:                                                                        │ Yes  │
│                         │   name: nginx-deployment                                                         │      │
│                         │   namespace: myapp                                                               │      │
│                         │   uid: 7c9bf366-cbf4-47d9-a7b7-e3da900b75dc                                      │      │
│                         │   resourceVersion: 7111                                                          │      │
│                         │   generation: 2                                                                  │      │
│                         │   creationTimestamp: 2021-04-28T19:51:37Z                                        │      │
│                         │   labels:                                                                        │      │
│                         │     app: nginx-label                                                             │      │
│                         │   annotations:                                                                   │      │
│                         │     CreatedByProvider: k8s                                                       │      │
│                         │     ManagedBy: GruCloud                                                          │      │
│                         │     Name: nginx-deployment                                                       │      │
│                         │     deployment.kubernetes.io/revision: 2                                         │      │
│                         │     projectName: @grucloud/example-k8s-tuto1                                     │      │
│                         │     stage: dev                                                                   │      │
│                         │ spec:                                                                            │      │
│                         │   replicas: 1                                                                    │      │
│                         │   selector:                                                                      │      │
│                         │     matchLabels:                                                                 │      │
│                         │       app: nginx-label                                                           │      │
│                         │   template:                                                                      │      │
│                         │     metadata:                                                                    │      │
│                         │       creationTimestamp: null                                                    │      │
│                         │       labels:                                                                    │      │
│                         │         app: nginx-label                                                         │      │
│                         │     spec:                                                                        │      │
│                         │       containers:                                                                │      │
│                         │         - name: nginx                                                            │      │
│                         │           image: nginx:1.20.0-alpine                                             │      │
│                         │           ports:                                                                 │      │
│                         │             - containerPort: 80                                                  │      │
│                         │               protocol: TCP                                                      │      │
│                         │           resources:                                                             │      │
│                         │           terminationMessagePath: /dev/termination-log                           │      │
│                         │           terminationMessagePolicy: File                                         │      │
│                         │           imagePullPolicy: IfNotPresent                                          │      │
│                         │       restartPolicy: Always                                                      │      │
│                         │       terminationGracePeriodSeconds: 30                                          │      │
│                         │       dnsPolicy: ClusterFirst                                                    │      │
│                         │       securityContext:                                                           │      │
│                         │       schedulerName: default-scheduler                                           │      │
│                         │   strategy:                                                                      │      │
│                         │     type: RollingUpdate                                                          │      │
│                         │     rollingUpdate:                                                               │      │
│                         │       maxUnavailable: 25%                                                        │      │
│                         │       maxSurge: 25%                                                              │      │
│                         │   revisionHistoryLimit: 10                                                       │      │
│                         │   progressDeadlineSeconds: 600                                                   │      │
│                         │ status:                                                                          │      │
│                         │   observedGeneration: 2                                                          │      │
│                         │   replicas: 1                                                                    │      │
│                         │   updatedReplicas: 1                                                             │      │
│                         │   readyReplicas: 1                                                               │      │
│                         │   availableReplicas: 1                                                           │      │
│                         │   conditions:                                                                    │      │
│                         │     - type: Available                                                            │      │
│                         │       status: True                                                               │      │
│                         │       lastUpdateTime: 2021-04-28T19:51:39Z                                       │      │
│                         │       lastTransitionTime: 2021-04-28T19:51:39Z                                   │      │
│                         │       reason: MinimumReplicasAvailable                                           │      │
│                         │       message: Deployment has minimum availability.                              │      │
│                         │     - type: Progressing                                                          │      │
│                         │       status: True                                                               │      │
│                         │       lastUpdateTime: 2021-04-28T20:03:08Z                                       │      │
│                         │       lastTransitionTime: 2021-04-28T19:51:37Z                                   │      │
│                         │       reason: NewReplicaSetAvailable                                             │      │
│                         │       message: ReplicaSet "nginx-deployment-675bd9f4f7" has successfully progre… │      │
│                         │                                                                                  │      │
└─────────────────────────┴──────────────────────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                                                              │
├────────────────────┬─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Deployment         │ myapp::nginx-deployment                                                                     │
└────────────────────┴─────────────────────────────────────────────────────────────────────────────────────────────┘
1 resource, 5 types, 1 provider
Command "gc list -t Deployment --name nginx-deployment" executed in 0s
</code></pre>
<p>Great, as expected, the new version has been updated.</p>
<h3 id="destroy">Destroy</h3>
<p>To destroy the resources allocated in the right order:</p>
<pre><code class="language-bash hljs" data-code="gc destroy
" style="position: relative;">gc destroy
</code></pre>
<pre><code class="language-txt hljs" data-code="┌──────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ Destroy summary for provider k8s                                                                                 │
├────────────────────┬─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Namespace          │ myapp                                                                                       │
├────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Service            │ myapp::nginx-service                                                                        │
├────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Deployment         │ myapp::nginx-deployment                                                                     │
└────────────────────┴─────────────────────────────────────────────────────────────────────────────────────────────┘
✔ Are you sure to destroy 3 resources, 3 types on 1 provider? … yes
Destroying resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Destroying
    ✓ Namespace 1/1
    ✓ Service 1/1
    ✓ Deployment 1/1
  ✓ default::onDestroyed
3 resources destroyed, 3 types on 1 provider
Running OnDestroyedGlobal resources on 1 provider: k8s
Command &quot;gc d&quot; executed in 1m 17s
" style="position: relative;">┌──────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ Destroy summary for provider k8s                                                                                 │
├────────────────────┬─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Namespace          │ myapp                                                                                       │
├────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Service            │ myapp::nginx-service                                                                        │
├────────────────────┼─────────────────────────────────────────────────────────────────────────────────────────────┤
│ Deployment         │ myapp::nginx-deployment                                                                     │
└────────────────────┴─────────────────────────────────────────────────────────────────────────────────────────────┘
✔ Are you sure to destroy 3 resources, 3 types on 1 provider? … yes
Destroying resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Destroying
    ✓ Namespace 1/1
    ✓ Service 1/1
    ✓ Deployment 1/1
  ✓ default::onDestroyed
3 resources destroyed, 3 types on 1 provider
Running OnDestroyedGlobal resources on 1 provider: k8s
Command "gc d" executed in 1m 17s
</code></pre>
<p>At this stage, all the Kubernetes resources should have been destroyed.
We could try to run <em>gc destroy</em> command again, nothing should be destroyed or deployed:</p>
<pre><code class="language-sh hljs" data-code="gc d
" style="position: relative;">gc d
</code></pre>
<pre><code class="language-txt hljs" data-code="Find Deletable resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Listing 7/7

No resources to destroy
Running OnDestroyedGlobal resources on 1 provider: k8s
Command &quot;gc d&quot; executed in 0s
" style="position: relative;">Find Deletable resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Listing 7/7

No resources to destroy
Running OnDestroyedGlobal resources on 1 provider: k8s
Command "gc d" executed in 0s
</code></pre>
<p>As expected, the <em>destroy</em> command is idempotent.</p>
<h2 id="debugging">Debugging</h2>
<p>A benefit of using a general-purpose programming such as Javascript, is debugging. Thanks <a href="https://code.visualstudio.com/">Visual Studio Code</a> for providing such an easy way to debug Javascript applications.</p>
<p>This example contains a vs code file called <a href="https://github.com/grucloud/grucloud/blob/main/examples/k8s/tuto1/.vscode/launch.json">launch.json</a>, which defines various debug targets for <code>gc apply</code>, <code>gc destroy</code> and so on.</p>
<h2 id="conclusion">Conclusion</h2>
<p>This tutorial described how to deploy, list, and destroy Kubernetes manifests from Javascript code.
In this case, a namespace, a service, and a deployment.</p>
<p>What's next? Let's see how to deploy a <a href="https://github.com/grucloud/grucloud/tree/main/examples/starhackit/minikube">full stack application on minikube</a>.</p>
<p>Ready to try Kubernetes on EKS, the Amazon Elastic Kubernetes Service? Have a look at the project <a href="https://github.com/grucloud/grucloud/tree/main/examples/starhackit/eks-lean">full stack application on EKS</a>.</p>
<p>Maybe you prefer using <a href="https://kops.sigs.k8s.io/">kops</a> to set up your cluster? The tutorial <a href="https://dev.to/fredericheem/setup-kops-on-aws-with-grucloud-oia">Setup Kops on AWS with Grucloud</a> explains how to automate the <em>kops</em> setup</p>
<p>Are you looking to install the <em>cert manager</em>, <em>web ui dashboard</em>, <em>prometheus</em>, and more? Browse the <a href="https://www.grucloud.com/docs/k8s/K8sModules">GruCloud K8s Modules</a> and find out how to install and use these npm packages into your code.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
