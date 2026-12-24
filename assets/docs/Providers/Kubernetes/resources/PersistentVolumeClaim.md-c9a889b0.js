// docs/Providers/Kubernetes/resources/PersistentVolumeClaim.md
var frontmatter = {
	"id": "PersistentVolumeClaim",
	"title": "Persistent Volume Claim"
};
var toc = { "children": [{
	"value": "List",
	"id": "list",
	"level": 2,
	"children": []
}, {
	"value": "UsedBy",
	"id": "used-by",
	"level": 2,
	"children": []
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="persistent-volume-claim">Persistent Volume Claim</h1>
<p>Manages a <a href="https://kubernetes.io/docs/concepts/storage/persistent-volumes/">Kubernetes Persistent Volume Claim</a></p>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc list --types PersistentVolumeClaim
" style="position: relative;">gc list --types PersistentVolumeClaim
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Listing 4/4
┌────────────────────────────────────────────────────────────────────────────────┐
│ 1 PersistentVolumeClaim from k8s                                               │
├──────────────────┬──────────────────────────────────────────────────────┬──────┤
│ Name             │ Data                                                 │ Our  │
├──────────────────┼──────────────────────────────────────────────────────┼──────┤
│ pv-db-postgres-0 │ metadata:                                            │ NO   │
│                  │   name: pv-db-postgres-0                             │      │
│                  │   namespace: default                                 │      │
│                  │   selfLink: /api/v1/namespaces/default/persistentvo… │      │
│                  │   uid: 414be8cc-d38b-43ba-a1b6-6e1a96f4ac55          │      │
│                  │   resourceVersion: 118331                            │      │
│                  │   creationTimestamp: 2021-03-23T15:36:24Z            │      │
│                  │   labels:                                            │      │
│                  │     app: db                                          │      │
│                  │   annotations:                                       │      │
│                  │     pv.kubernetes.io/bind-completed: yes             │      │
│                  │     pv.kubernetes.io/bound-by-controller: yes        │      │
│                  │     volume.beta.kubernetes.io/storage-provisioner: … │      │
│                  │     volume.kubernetes.io/selected-node: ip-192-168-… │      │
│                  │   finalizers:                                        │      │
│                  │     - &quot;kubernetes.io/pvc-protection&quot;                 │      │
│                  │ spec:                                                │      │
│                  │   accessModes:                                       │      │
│                  │     - &quot;ReadWriteOnce&quot;                                │      │
│                  │   resources:                                         │      │
│                  │     requests:                                        │      │
│                  │       storage: 1Gi                                   │      │
│                  │   volumeName: pvc-414be8cc-d38b-43ba-a1b6-6e1a96f4a… │      │
│                  │   storageClassName: gp2                              │      │
│                  │   volumeMode: Filesystem                             │      │
│                  │ status:                                              │      │
│                  │   phase: Bound                                       │      │
│                  │   accessModes:                                       │      │
│                  │     - &quot;ReadWriteOnce&quot;                                │      │
│                  │   capacity:                                          │      │
│                  │     storage: 1Gi                                     │      │
│                  │                                                      │      │
└──────────────────┴──────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: k8s
┌───────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                           │
├────────────────────┬──────────────────────────────────────────────────────────┤
│ PersistentVolumeC… │ pv-db-postgres-0                                         │
└────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list --types PersistentVolumeClaim&quot; executed in 2s
" style="position: relative;">Listing resources on 1 provider: k8s
✓ k8s
  ✓ Initialising
  ✓ Listing 4/4
┌────────────────────────────────────────────────────────────────────────────────┐
│ 1 PersistentVolumeClaim from k8s                                               │
├──────────────────┬──────────────────────────────────────────────────────┬──────┤
│ Name             │ Data                                                 │ Our  │
├──────────────────┼──────────────────────────────────────────────────────┼──────┤
│ pv-db-postgres-0 │ metadata:                                            │ NO   │
│                  │   name: pv-db-postgres-0                             │      │
│                  │   namespace: default                                 │      │
│                  │   selfLink: /api/v1/namespaces/default/persistentvo… │      │
│                  │   uid: 414be8cc-d38b-43ba-a1b6-6e1a96f4ac55          │      │
│                  │   resourceVersion: 118331                            │      │
│                  │   creationTimestamp: 2021-03-23T15:36:24Z            │      │
│                  │   labels:                                            │      │
│                  │     app: db                                          │      │
│                  │   annotations:                                       │      │
│                  │     pv.kubernetes.io/bind-completed: yes             │      │
│                  │     pv.kubernetes.io/bound-by-controller: yes        │      │
│                  │     volume.beta.kubernetes.io/storage-provisioner: … │      │
│                  │     volume.kubernetes.io/selected-node: ip-192-168-… │      │
│                  │   finalizers:                                        │      │
│                  │     - "kubernetes.io/pvc-protection"                 │      │
│                  │ spec:                                                │      │
│                  │   accessModes:                                       │      │
│                  │     - "ReadWriteOnce"                                │      │
│                  │   resources:                                         │      │
│                  │     requests:                                        │      │
│                  │       storage: 1Gi                                   │      │
│                  │   volumeName: pvc-414be8cc-d38b-43ba-a1b6-6e1a96f4a… │      │
│                  │   storageClassName: gp2                              │      │
│                  │   volumeMode: Filesystem                             │      │
│                  │ status:                                              │      │
│                  │   phase: Bound                                       │      │
│                  │   accessModes:                                       │      │
│                  │     - "ReadWriteOnce"                                │      │
│                  │   capacity:                                          │      │
│                  │     storage: 1Gi                                     │      │
│                  │                                                      │      │
└──────────────────┴──────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: k8s
┌───────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                           │
├────────────────────┬──────────────────────────────────────────────────────────┤
│ PersistentVolumeC… │ pv-db-postgres-0                                         │
└────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list --types PersistentVolumeClaim" executed in 2s
</code></pre>
<h2 id="used-by">UsedBy</h2>
<ul>
<li><a href="./PersistentVolume">PersistentVolume</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
