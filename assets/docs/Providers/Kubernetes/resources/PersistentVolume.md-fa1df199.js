// docs/Providers/Kubernetes/resources/PersistentVolume.md
var frontmatter = {
	"id": "PersistentVolume",
	"title": "PersistentVolume"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a Persistent Volume",
			"id": "create-a-persistent-volume",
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
		"value": "List",
		"id": "list",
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
var contentHtml = `<h1 id="persistent-volume">PersistentVolume</h1>
<p>Provides a <a href="https://kubernetes.io/docs/concepts/storage/persistent-volumes/">Kubernetes PersistentVolume</a></p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-persistent-volume">Create a Persistent Volume</h3>
<pre><code class="language-js hljs" data-code="const persistentVolume = provider.makePersistentVolume({
  properties: () => ({
    metadata: {
      name: &quot;myPvName&quot;,
      namespace: &quot;myNamespace&quot;,
    },
    spec: {
      accessModes: [&quot;ReadWriteOnce&quot;],
      capacity: {
        storage: &quot;2Gi&quot;,
      },
      hostPath: {
        path: &quot;/data/pv0001/&quot;,
      },
    },
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> persistentVolume = provider.<span class="hljs-title function_">makePersistentVolume</span>({
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">name</span>: <span class="hljs-string">"myPvName"</span>,
      <span class="hljs-attr">namespace</span>: <span class="hljs-string">"myNamespace"</span>,
    },
    <span class="hljs-attr">spec</span>: {
      <span class="hljs-attr">accessModes</span>: [<span class="hljs-string">"ReadWriteOnce"</span>],
      <span class="hljs-attr">capacity</span>: {
        <span class="hljs-attr">storage</span>: <span class="hljs-string">"2Gi"</span>,
      },
      <span class="hljs-attr">hostPath</span>: {
        <span class="hljs-attr">path</span>: <span class="hljs-string">"/data/pv0001/"</span>,
      },
    },
  }),
});
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/packages/modules/k8s/postgres/example/iac.js#L15">starhackit</a></li>
</ul>
<h2 id="list">List</h2>
<p>The following command lists the <strong>PersistentVolume</strong>.</p>
<pre><code class="language-sh hljs" data-code="gc list -t PersistentVolume
" style="position: relative;">gc list -t PersistentVolume
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Listing 4/4
┌───────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 2 PersistentVolume from k8s                                                                               │
├──────────────────────────────────────────┬─────────────────────────────────────────────────────────┬──────┤
│ Name                                     │ Data                                                    │ Our  │
├──────────────────────────────────────────┼─────────────────────────────────────────────────────────┼──────┤
│ pv-db                                    │ metadata:                                               │ Yes  │
│                                          │   name: pv-db                                           │      │
│                                          │   selfLink: /api/v1/persistentvolumes/pv-db             │      │
│                                          │   uid: 3772985b-72cb-4ab3-b539-7ec2fcbafad4             │      │
│                                          │   resourceVersion: 117979                               │      │
│                                          │   creationTimestamp: 2021-03-23T15:36:17Z               │      │
│                                          │   annotations:                                          │      │
│                                          │     CreatedByProvider: k8s                              │      │
│                                          │     ManagedBy: GruCloud                                 │      │
│                                          │     Name: pv-db                                         │      │
│                                          │     stage: dev                                          │      │
│                                          │   finalizers:                                           │      │
│                                          │     - &quot;kubernetes.io/pv-protection&quot;                     │      │
│                                          │ spec:                                                   │      │
│                                          │   capacity:                                             │      │
│                                          │     storage: 2Gi                                        │      │
│                                          │   hostPath:                                             │      │
│                                          │     path: /data/pv0001/                                 │      │
│                                          │     type:                                               │      │
│                                          │   accessModes:                                          │      │
│                                          │     - &quot;ReadWriteOnce&quot;                                   │      │
│                                          │   persistentVolumeReclaimPolicy: Retain                 │      │
│                                          │   volumeMode: Filesystem                                │      │
│                                          │ status:                                                 │      │
│                                          │   phase: Available                                      │      │
│                                          │                                                         │      │
├──────────────────────────────────────────┼─────────────────────────────────────────────────────────┼──────┤

[...Truncated]
List Summary:
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                                                      │
├────────────────────┬─────────────────────────────────────────────────────────────────────────────────────┤
│ PersistentVolume   │ pv-db                                                                               │
│                    │ pvc-414be8cc-d38b-43ba-a1b6-6e1a96f4ac55                                            │
├────────────────────┼─────────────────────────────────────────────────────────────────────────────────────┤
│ PersistentVolumeC… │ pv-db-postgres-0                                                                    │
└────────────────────┴─────────────────────────────────────────────────────────────────────────────────────┘
3 resources, 2 types, 1 provider

" style="position: relative;">Listing resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Listing 4/4
┌───────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 2 PersistentVolume from k8s                                                                               │
├──────────────────────────────────────────┬─────────────────────────────────────────────────────────┬──────┤
│ Name                                     │ Data                                                    │ Our  │
├──────────────────────────────────────────┼─────────────────────────────────────────────────────────┼──────┤
│ pv-db                                    │ metadata:                                               │ Yes  │
│                                          │   name: pv-db                                           │      │
│                                          │   selfLink: /api/v1/persistentvolumes/pv-db             │      │
│                                          │   uid: 3772985b-72cb-4ab3-b539-7ec2fcbafad4             │      │
│                                          │   resourceVersion: 117979                               │      │
│                                          │   creationTimestamp: 2021-03-23T15:36:17Z               │      │
│                                          │   annotations:                                          │      │
│                                          │     CreatedByProvider: k8s                              │      │
│                                          │     ManagedBy: GruCloud                                 │      │
│                                          │     Name: pv-db                                         │      │
│                                          │     stage: dev                                          │      │
│                                          │   finalizers:                                           │      │
│                                          │     - "kubernetes.io/pv-protection"                     │      │
│                                          │ spec:                                                   │      │
│                                          │   capacity:                                             │      │
│                                          │     storage: 2Gi                                        │      │
│                                          │   hostPath:                                             │      │
│                                          │     path: /data/pv0001/                                 │      │
│                                          │     type:                                               │      │
│                                          │   accessModes:                                          │      │
│                                          │     - "ReadWriteOnce"                                   │      │
│                                          │   persistentVolumeReclaimPolicy: Retain                 │      │
│                                          │   volumeMode: Filesystem                                │      │
│                                          │ status:                                                 │      │
│                                          │   phase: Available                                      │      │
│                                          │                                                         │      │
├──────────────────────────────────────────┼─────────────────────────────────────────────────────────┼──────┤

[...Truncated]
List Summary:
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                                                      │
├────────────────────┬─────────────────────────────────────────────────────────────────────────────────────┤
│ PersistentVolume   │ pv-db                                                                               │
│                    │ pvc-414be8cc-d38b-43ba-a1b6-6e1a96f4ac55                                            │
├────────────────────┼─────────────────────────────────────────────────────────────────────────────────────┤
│ PersistentVolumeC… │ pv-db-postgres-0                                                                    │
└────────────────────┴─────────────────────────────────────────────────────────────────────────────────────┘
3 resources, 2 types, 1 provider

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Namespace">Namespace</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
