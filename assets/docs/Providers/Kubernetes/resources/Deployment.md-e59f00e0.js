// docs/Providers/Kubernetes/resources/Deployment.md
var frontmatter = {
	"id": "Deployment",
	"title": "Deployment"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a deployment for nginx",
			"id": "create-a-deployment-for-nginx",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Source Code Examples",
		"id": "source-code-examples",
		"level": 2,
		"children": []
	},
	{
		"value": "Dependencies",
		"id": "dependencies",
		"level": 2,
		"children": []
	},
	{
		"value": "Listing",
		"id": "listing",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="deployment">Deployment</h1>
<p>Provides a <a href="https://kubernetes.io/docs/concepts/workloads/controllers/deployment/">Kubernetes Deployment</a>.</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-deployment-for-nginx">Create a deployment for nginx</h3>
<pre><code class="language-js hljs" data-code="const labelApp = &quot;myApp&quot;;

const deployment = provider.makeDeployment({
  properties: ({}) => ({
    metadata: {
      name: &quot;myDeployment&quot;,
      namespace: &quot;myNamespace&quot;
      labels: {
        app: labelApp,
      },
    },
    spec: {
      replicas: 3,
      selector: {
        matchLabels: {
          app: labelApp,
        },
      },
      template: {
        metadata: {
          labels: {
            app: labelApp,
          },
        },
        spec: {
          containers: [
            {
              name: &quot;nginx&quot;,
              image: &quot;nginx:1.14.2&quot;,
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
" style="position: relative;"><span class="hljs-keyword">const</span> labelApp = <span class="hljs-string">"myApp"</span>;

<span class="hljs-keyword">const</span> deployment = provider.<span class="hljs-title function_">makeDeployment</span>({
  <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">name</span>: <span class="hljs-string">"myDeployment"</span>,
      <span class="hljs-attr">namespace</span>: <span class="hljs-string">"myNamespace"</span>
      <span class="hljs-attr">labels</span>: {
        <span class="hljs-attr">app</span>: labelApp,
      },
    },
    <span class="hljs-attr">spec</span>: {
      <span class="hljs-attr">replicas</span>: <span class="hljs-number">3</span>,
      <span class="hljs-attr">selector</span>: {
        <span class="hljs-attr">matchLabels</span>: {
          <span class="hljs-attr">app</span>: labelApp,
        },
      },
      <span class="hljs-attr">template</span>: {
        <span class="hljs-attr">metadata</span>: {
          <span class="hljs-attr">labels</span>: {
            <span class="hljs-attr">app</span>: labelApp,
          },
        },
        <span class="hljs-attr">spec</span>: {
          <span class="hljs-attr">containers</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"nginx"</span>,
              <span class="hljs-attr">image</span>: <span class="hljs-string">"nginx:1.14.2"</span>,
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
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/starhackit/base/charts/web-server.js#L56">web server</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/starhackit/base/charts/rest-server.js#L111">rest server</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Namespace">Namespace</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>The following commands list the <strong>Deployment</strong> type:</p>
<pre><code class="language-sh hljs" data-code="gc list --types Deployment
" style="position: relative;">gc list --types Deployment
</code></pre>
<p>Short version:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Dep
" style="position: relative;">gc l -t Dep
</code></pre>
<pre><code class="language-sh hljs" data-code="List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
└──────────────────────────────────────────────────────────────────────────────────┘
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                              │
├────────────────────┬─────────────────────────────────────────────────────────────┤
│ Deployment         │ cert-manager                                                │
│                    │ cert-manager-cainjector                                     │
│                    │ cert-manager-webhook                                        │
│                    │ rest                                                        │
│                    │ web                                                         │
│                    │ aws-load-balancer-controller                                │
│                    │ coredns                                                     │
└────────────────────┴─────────────────────────────────────────────────────────────┘
7 resources, 1 type, 2 providers
Command &quot;gc list --types Deployment&quot; executed in 5s

" style="position: relative;">List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
└──────────────────────────────────────────────────────────────────────────────────┘
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                              │
├────────────────────┬─────────────────────────────────────────────────────────────┤
│ Deployment         │ cert-manager                                                │
│                    │ cert-manager-cainjector                                     │
│                    │ cert-manager-webhook                                        │
│                    │ rest                                                        │
│                    │ web                                                         │
│                    │ aws-load-balancer-controller                                │
│                    │ coredns                                                     │
└────────────────────┴─────────────────────────────────────────────────────────────┘
7 resources, 1 type, 2 providers
Command "gc list --types Deployment" executed in 5s

</code></pre>
<p>To inquire about a specific deployment:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Dep -n aws-load-balancer-controller
" style="position: relative;">gc l -t Dep -n aws-load-balancer-controller
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 2 providers: aws, k8s
✓ aws
  ✓ Initialising
  ✓ Listing
✓ k8s
  ✓ Initialising
  ✓ Listing 6/6
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 Deployment from k8s                                                             │
├──────────────────────────────┬─────────────────────────────────────────────┬──────┤
│ Name                         │ Data                                        │ Our  │
├──────────────────────────────┼─────────────────────────────────────────────┼──────┤
│ aws-load-balancer-controller │ metadata:                                   │ Yes  │
│                              │   name: aws-load-balancer-controller        │      │
│                              │   namespace: kube-system                    │      │
│                              │   selfLink: /apis/apps/v1/namespaces/kube-… │      │
│                              │   uid: 7c525208-5787-47fe-8f5f-fa8865d9a256 │      │
│                              │   resourceVersion: 133066                   │      │
│                              │   generation: 1                             │      │
│                              │   creationTimestamp: 2021-03-23T16:33:39Z   │      │
│                              │   labels:                                   │      │
│                              │     app.kubernetes.io/component: controller │      │
│                              │     app.kubernetes.io/name: aws-load-balan… │      │
│                              │   annotations:                              │      │
│                              │     CreatedByProvider: k8s                  │      │
│                              │     ManagedBy: GruCloud                     │      │
│                              │     Name: aws-load-balancer-controller      │      │
│                              │     deployment.kubernetes.io/revision: 1    │      │
│                              │     stage: dev                              │      │
│                              │ spec:                                       │      │
│                              │   replicas: 1                               │      │
│                              │   selector:                                 │      │
│                              │     matchLabels:                            │      │
│                              │       app.kubernetes.io/component: control… │      │
│                              │       app.kubernetes.io/name: aws-load-bal… │      │
│                              │   template:                                 │      │
│                              │     metadata:                               │      │
│                              │       creationTimestamp: null               │      │
│                              │       labels:                               │      │
│                              │         app.kubernetes.io/component: contr… │      │
│                              │         app.kubernetes.io/name: aws-load-b… │      │
│                              │     spec:                                   │      │
│                              │       volumes:                              │      │
│                              │         - name: cert                        │      │
│                              │           secret:                           │      │
│                              │             secretName: aws-load-balancer-… │      │
│                              │             defaultMode: 420                │      │
│                              │       containers:                           │      │
│                              │         - name: controller                  │      │
│                              │           image: amazon/aws-alb-ingress-co… │      │
│                              │           args:                             │      │
│                              │             - &quot;--cluster-name=cluster&quot;      │      │
│                              │             - &quot;--ingress-class=alb&quot;         │      │
│                              │           ports:                            │      │
│                              │             - name: webhook-server          │      │
│                              │               containerPort: 9443           │      │
│                              │               protocol: TCP                 │      │
│                              │           resources:                        │      │
│                              │             limits:                         │      │
│                              │               cpu: 200m                     │      │
│                              │               memory: 500Mi                 │      │
│                              │             requests:                       │      │
│                              │               cpu: 100m                     │      │
│                              │               memory: 200Mi                 │      │
│                              │           volumeMounts:                     │      │
│                              │             - name: cert                    │      │
│                              │               readOnly: true                │      │
│                              │               mountPath: /tmp/k8s-webhook-… │      │
│                              │           livenessProbe:                    │      │
│                              │             httpGet:                        │      │
│                              │               path: /healthz                │      │
│                              │               port: 61779                   │      │
│                              │               scheme: HTTP                  │      │
│                              │             initialDelaySeconds: 30         │      │
│                              │             timeoutSeconds: 10              │      │
│                              │             periodSeconds: 10               │      │
│                              │             successThreshold: 1             │      │
│                              │             failureThreshold: 2             │      │
│                              │           terminationMessagePath: /dev/ter… │      │
│                              │           terminationMessagePolicy: File    │      │
│                              │           imagePullPolicy: IfNotPresent     │      │
│                              │           securityContext:                  │      │
│                              │             runAsNonRoot: true              │      │
│                              │             readOnlyRootFilesystem: true    │      │
│                              │             allowPrivilegeEscalation: false │      │
│                              │       restartPolicy: Always                 │      │
│                              │       terminationGracePeriodSeconds: 10     │      │
│                              │       dnsPolicy: ClusterFirst               │      │
│                              │       serviceAccountName: aws-load-balance… │      │
│                              │       serviceAccount: aws-load-balancer-co… │      │
│                              │       securityContext:                      │      │
│                              │         fsGroup: 1337                       │      │
│                              │       schedulerName: default-scheduler      │      │
│                              │   strategy:                                 │      │
│                              │     type: RollingUpdate                     │      │
│                              │     rollingUpdate:                          │      │
│                              │       maxUnavailable: 25%                   │      │
│                              │       maxSurge: 25%                         │      │
│                              │   revisionHistoryLimit: 10                  │      │
│                              │   progressDeadlineSeconds: 600              │      │
│                              │ status:                                     │      │
│                              │   observedGeneration: 1                     │      │
│                              │   replicas: 1                               │      │
│                              │   updatedReplicas: 1                        │      │
│                              │   readyReplicas: 1                          │      │
│                              │   availableReplicas: 1                      │      │
│                              │   conditions:                               │      │
│                              │     - type: Available                       │      │
│                              │       status: True                          │      │
│                              │       lastUpdateTime: 2021-03-23T16:33:42Z  │      │
│                              │       lastTransitionTime: 2021-03-23T16:33… │      │
│                              │       reason: MinimumReplicasAvailable      │      │
│                              │       message: Deployment has minimum avai… │      │
│                              │     - type: Progressing                     │      │
│                              │       status: True                          │      │
│                              │       lastUpdateTime: 2021-03-23T16:33:42Z  │      │
│                              │       lastTransitionTime: 2021-03-23T16:33… │      │
│                              │       reason: NewReplicaSetAvailable        │      │
│                              │       message: ReplicaSet    aws-load-balan │      │
│                              │                                             │      │
└──────────────────────────────┴─────────────────────────────────────────────┴──────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
└──────────────────────────────────────────────────────────────────────────────────┘
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                              │
├────────────────────┬─────────────────────────────────────────────────────────────┤
│ Deployment         │ aws-load-balancer-controller                                │
└────────────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 2 providers
Command &quot;gc l -t Dep -n aws-load-balancer-controller&quot; executed in 7s
" style="position: relative;">Listing resources on 2 providers: aws, k8s
✓ aws
  ✓ Initialising
  ✓ Listing
✓ k8s
  ✓ Initialising
  ✓ Listing 6/6
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 Deployment from k8s                                                             │
├──────────────────────────────┬─────────────────────────────────────────────┬──────┤
│ Name                         │ Data                                        │ Our  │
├──────────────────────────────┼─────────────────────────────────────────────┼──────┤
│ aws-load-balancer-controller │ metadata:                                   │ Yes  │
│                              │   name: aws-load-balancer-controller        │      │
│                              │   namespace: kube-system                    │      │
│                              │   selfLink: /apis/apps/v1/namespaces/kube-… │      │
│                              │   uid: 7c525208-5787-47fe-8f5f-fa8865d9a256 │      │
│                              │   resourceVersion: 133066                   │      │
│                              │   generation: 1                             │      │
│                              │   creationTimestamp: 2021-03-23T16:33:39Z   │      │
│                              │   labels:                                   │      │
│                              │     app.kubernetes.io/component: controller │      │
│                              │     app.kubernetes.io/name: aws-load-balan… │      │
│                              │   annotations:                              │      │
│                              │     CreatedByProvider: k8s                  │      │
│                              │     ManagedBy: GruCloud                     │      │
│                              │     Name: aws-load-balancer-controller      │      │
│                              │     deployment.kubernetes.io/revision: 1    │      │
│                              │     stage: dev                              │      │
│                              │ spec:                                       │      │
│                              │   replicas: 1                               │      │
│                              │   selector:                                 │      │
│                              │     matchLabels:                            │      │
│                              │       app.kubernetes.io/component: control… │      │
│                              │       app.kubernetes.io/name: aws-load-bal… │      │
│                              │   template:                                 │      │
│                              │     metadata:                               │      │
│                              │       creationTimestamp: null               │      │
│                              │       labels:                               │      │
│                              │         app.kubernetes.io/component: contr… │      │
│                              │         app.kubernetes.io/name: aws-load-b… │      │
│                              │     spec:                                   │      │
│                              │       volumes:                              │      │
│                              │         - name: cert                        │      │
│                              │           secret:                           │      │
│                              │             secretName: aws-load-balancer-… │      │
│                              │             defaultMode: 420                │      │
│                              │       containers:                           │      │
│                              │         - name: controller                  │      │
│                              │           image: amazon/aws-alb-ingress-co… │      │
│                              │           args:                             │      │
│                              │             - "--cluster-name=cluster"      │      │
│                              │             - "--ingress-class=alb"         │      │
│                              │           ports:                            │      │
│                              │             - name: webhook-server          │      │
│                              │               containerPort: 9443           │      │
│                              │               protocol: TCP                 │      │
│                              │           resources:                        │      │
│                              │             limits:                         │      │
│                              │               cpu: 200m                     │      │
│                              │               memory: 500Mi                 │      │
│                              │             requests:                       │      │
│                              │               cpu: 100m                     │      │
│                              │               memory: 200Mi                 │      │
│                              │           volumeMounts:                     │      │
│                              │             - name: cert                    │      │
│                              │               readOnly: true                │      │
│                              │               mountPath: /tmp/k8s-webhook-… │      │
│                              │           livenessProbe:                    │      │
│                              │             httpGet:                        │      │
│                              │               path: /healthz                │      │
│                              │               port: 61779                   │      │
│                              │               scheme: HTTP                  │      │
│                              │             initialDelaySeconds: 30         │      │
│                              │             timeoutSeconds: 10              │      │
│                              │             periodSeconds: 10               │      │
│                              │             successThreshold: 1             │      │
│                              │             failureThreshold: 2             │      │
│                              │           terminationMessagePath: /dev/ter… │      │
│                              │           terminationMessagePolicy: File    │      │
│                              │           imagePullPolicy: IfNotPresent     │      │
│                              │           securityContext:                  │      │
│                              │             runAsNonRoot: true              │      │
│                              │             readOnlyRootFilesystem: true    │      │
│                              │             allowPrivilegeEscalation: false │      │
│                              │       restartPolicy: Always                 │      │
│                              │       terminationGracePeriodSeconds: 10     │      │
│                              │       dnsPolicy: ClusterFirst               │      │
│                              │       serviceAccountName: aws-load-balance… │      │
│                              │       serviceAccount: aws-load-balancer-co… │      │
│                              │       securityContext:                      │      │
│                              │         fsGroup: 1337                       │      │
│                              │       schedulerName: default-scheduler      │      │
│                              │   strategy:                                 │      │
│                              │     type: RollingUpdate                     │      │
│                              │     rollingUpdate:                          │      │
│                              │       maxUnavailable: 25%                   │      │
│                              │       maxSurge: 25%                         │      │
│                              │   revisionHistoryLimit: 10                  │      │
│                              │   progressDeadlineSeconds: 600              │      │
│                              │ status:                                     │      │
│                              │   observedGeneration: 1                     │      │
│                              │   replicas: 1                               │      │
│                              │   updatedReplicas: 1                        │      │
│                              │   readyReplicas: 1                          │      │
│                              │   availableReplicas: 1                      │      │
│                              │   conditions:                               │      │
│                              │     - type: Available                       │      │
│                              │       status: True                          │      │
│                              │       lastUpdateTime: 2021-03-23T16:33:42Z  │      │
│                              │       lastTransitionTime: 2021-03-23T16:33… │      │
│                              │       reason: MinimumReplicasAvailable      │      │
│                              │       message: Deployment has minimum avai… │      │
│                              │     - type: Progressing                     │      │
│                              │       status: True                          │      │
│                              │       lastUpdateTime: 2021-03-23T16:33:42Z  │      │
│                              │       lastTransitionTime: 2021-03-23T16:33… │      │
│                              │       reason: NewReplicaSetAvailable        │      │
│                              │       message: ReplicaSet    aws-load-balan │      │
│                              │                                             │      │
└──────────────────────────────┴─────────────────────────────────────────────┴──────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
└──────────────────────────────────────────────────────────────────────────────────┘
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                              │
├────────────────────┬─────────────────────────────────────────────────────────────┤
│ Deployment         │ aws-load-balancer-controller                                │
└────────────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 2 providers
Command "gc l -t Dep -n aws-load-balancer-controller" executed in 7s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
