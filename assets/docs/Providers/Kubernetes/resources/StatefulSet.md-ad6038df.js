// docs/Providers/Kubernetes/resources/StatefulSet.md
var frontmatter = {
	"id": "StatefulSet",
	"title": "StatefulSet"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a StatefulSet for postgres",
			"id": "create-a-stateful-set-for-postgres",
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
		"value": "Listing",
		"id": "listing",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="stateful-set">StatefulSet</h1>
<p>Provides a <a href="https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/">Kubernetes StatefulSet</a></p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-stateful-set-for-postgres">Create a StatefulSet for postgres</h3>
<pre><code class="language-js hljs" data-code="const label = &quot;myLabel&quot;;
const pvName = &quot;pv-db&quot;;

const persistentVolume = provider.makePersistentVolume({
  properties: () => ({
    metadata: {
      name: pvName,
      namespace: &quot;pg&quot;,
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

const statefulSetPostgres = provider.makeStatefulSet({
  name: &quot;myStatefulSet&quot;,
  dependencies: { persistentVolume },
  properties: () => ({
    metadata: {
      name: pvName,
      namespace: &quot;pg&quot;,
      labels: {
        app: label,
      },
    },
    spec: {
      serviceName: &quot;postgres&quot;,
      replicas: 1,
      selector: {
        matchLabels: {
          app: label,
        },
      },
      template: {
        metadata: {
          labels: {
            app: label,
          },
        },
        spec: {
          containers: [
            {
              name: &quot;postgres&quot;,
              image: &quot;postgres:10-alpine&quot;,
              ports: [
                {
                  containerPort: 5432,
                  name: &quot;postgres&quot;,
                },
              ],
              volumeMounts: [
                {
                  name: pvName,
                  mountPath: &quot;/var/lib/postgresql&quot;,
                },
              ],
            },
          ],
        },
      },
      volumeClaimTemplates: [
        {
          metadata: {
            name: pvName,
          },
          spec: {
            accessModes: [&quot;ReadWriteOnce&quot;],
            resources: {
              requests: {
                storage: &quot;2Gi&quot;,
              },
            },
          },
        },
      ],
    },
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> label = <span class="hljs-string">"myLabel"</span>;
<span class="hljs-keyword">const</span> pvName = <span class="hljs-string">"pv-db"</span>;

<span class="hljs-keyword">const</span> persistentVolume = provider.<span class="hljs-title function_">makePersistentVolume</span>({
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">name</span>: pvName,
      <span class="hljs-attr">namespace</span>: <span class="hljs-string">"pg"</span>,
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

<span class="hljs-keyword">const</span> statefulSetPostgres = provider.<span class="hljs-title function_">makeStatefulSet</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myStatefulSet"</span>,
  <span class="hljs-attr">dependencies</span>: { persistentVolume },
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">name</span>: pvName,
      <span class="hljs-attr">namespace</span>: <span class="hljs-string">"pg"</span>,
      <span class="hljs-attr">labels</span>: {
        <span class="hljs-attr">app</span>: label,
      },
    },
    <span class="hljs-attr">spec</span>: {
      <span class="hljs-attr">serviceName</span>: <span class="hljs-string">"postgres"</span>,
      <span class="hljs-attr">replicas</span>: <span class="hljs-number">1</span>,
      <span class="hljs-attr">selector</span>: {
        <span class="hljs-attr">matchLabels</span>: {
          <span class="hljs-attr">app</span>: label,
        },
      },
      <span class="hljs-attr">template</span>: {
        <span class="hljs-attr">metadata</span>: {
          <span class="hljs-attr">labels</span>: {
            <span class="hljs-attr">app</span>: label,
          },
        },
        <span class="hljs-attr">spec</span>: {
          <span class="hljs-attr">containers</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"postgres"</span>,
              <span class="hljs-attr">image</span>: <span class="hljs-string">"postgres:10-alpine"</span>,
              <span class="hljs-attr">ports</span>: [
                {
                  <span class="hljs-attr">containerPort</span>: <span class="hljs-number">5432</span>,
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"postgres"</span>,
                },
              ],
              <span class="hljs-attr">volumeMounts</span>: [
                {
                  <span class="hljs-attr">name</span>: pvName,
                  <span class="hljs-attr">mountPath</span>: <span class="hljs-string">"/var/lib/postgresql"</span>,
                },
              ],
            },
          ],
        },
      },
      <span class="hljs-attr">volumeClaimTemplates</span>: [
        {
          <span class="hljs-attr">metadata</span>: {
            <span class="hljs-attr">name</span>: pvName,
          },
          <span class="hljs-attr">spec</span>: {
            <span class="hljs-attr">accessModes</span>: [<span class="hljs-string">"ReadWriteOnce"</span>],
            <span class="hljs-attr">resources</span>: {
              <span class="hljs-attr">requests</span>: {
                <span class="hljs-attr">storage</span>: <span class="hljs-string">"2Gi"</span>,
              },
            },
          },
        },
      ],
    },
  }),
});
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/packages/modules/k8s/postgres/iac.js#L28">postgres statefulset</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/starhackit/base/charts/redis.js#L53">redis statefulset</a></p>
</li>
</ul>
<h2 id="listing">Listing</h2>
<p>The following commands list the <strong>StatefulSet</strong> type:</p>
<pre><code class="language-sh hljs" data-code="gc list --types StatefulSet
" style="position: relative;">gc list --types StatefulSet
</code></pre>
<p>Short version:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Stat
" style="position: relative;">gc l -t Stat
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
│ StatefulSet        │ postgres                                                    │
│                    │ redis                                                       │
└────────────────────┴─────────────────────────────────────────────────────────────┘
2 resources, 1 type, 2 providers
Command &quot;gc list --types StatefulSet&quot; executed in 5s
" style="position: relative;">List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
└──────────────────────────────────────────────────────────────────────────────────┘
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                              │
├────────────────────┬─────────────────────────────────────────────────────────────┤
│ StatefulSet        │ postgres                                                    │
│                    │ redis                                                       │
└────────────────────┴─────────────────────────────────────────────────────────────┘
2 resources, 1 type, 2 providers
Command "gc list --types StatefulSet" executed in 5s
</code></pre>
<p>To list a StatefulSet by name:</p>
<pre><code data-code="gc l -t StatefulSet -n postgres
" class="hljs" style="position: relative;">gc l -t StatefulSet -n postgres
</code></pre>
<pre><code data-code="Listing resources on 2 providers: aws, k8s
✓ aws
  ✓ Initialising
  ✓ Listing
✓ k8s
  ✓ Initialising
  ✓ Listing 6/6
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 StatefulSet from k8s                                                            │
├──────────┬─────────────────────────────────────────────────────────────────┬──────┤
│ Name     │ Data                                                            │ Our  │
├──────────┼─────────────────────────────────────────────────────────────────┼──────┤
│ postgres │ metadata:                                                       │ Yes  │
│          │   name: postgres                                                │      │
│          │   namespace: default                                            │      │
│          │   selfLink: /apis/apps/v1/namespaces/default/statefulsets/post… │      │
│          │   uid: b8f36ec5-7788-40bc-ad90-fb50fb8b2c62                     │      │
│          │   resourceVersion: 118835                                       │      │
│          │   generation: 1                                                 │      │
│          │   creationTimestamp: 2021-03-23T15:36:24Z                       │      │
│          │   labels:                                                       │      │
│          │     app: db                                                     │      │
│          │   annotations:                                                  │      │
│          │     CreatedByProvider: k8s                                      │      │
│          │     ManagedBy: GruCloud                                         │      │
│          │     Name: postgres                                              │      │
│          │     stage: dev                                                  │      │
│          │ spec:                                                           │      │
│          │   replicas: 1                                                   │      │
│          │   selector:                                                     │      │
│          │     matchLabels:                                                │      │
│          │       app: db                                                   │      │
│          │   template:                                                     │      │
│          │     metadata:                                                   │      │
│          │       creationTimestamp: null                                   │      │
│          │       labels:                                                   │      │
│          │         app: db                                                 │      │
│          │     spec:                                                       │      │
│          │       containers:                                               │      │
│          │         - name: postgres                                        │      │
│          │           image: postgres:10-alpine                             │      │
│          │           ports:                                                │      │
│          │             - name: postgres                                    │      │
│          │               containerPort: 5432                               │      │
│          │               protocol: TCP                                     │      │
│          │           env:                                                  │      │
│          │             - name: POSTGRES_USER                               │      │
│          │               valueFrom:                                        │      │
│          │                 configMapKeyRef:                                │      │
│          │                   name: postgres                                │      │
│          │                   key: POSTGRES_USER                            │      │
│          │             - name: POSTGRES_PASSWORD                           │      │
│          │               valueFrom:                                        │      │
│          │                 configMapKeyRef:                                │      │
│          │                   name: postgres                                │      │
│          │                   key: POSTGRES_PASSWORD                        │      │
│          │             - name: POSTGRES_DB                                 │      │
│          │               valueFrom:                                        │      │
│          │                 configMapKeyRef:                                │      │
│          │                   name: postgres                                │      │
│          │                   key: POSTGRES_DB                              │      │
│          │           resources:                                            │      │
│          │           volumeMounts:                                         │      │
│          │             - name: pv-db                                       │      │
│          │               mountPath: /var/lib/postgresql                    │      │
│          │           terminationMessagePath: /dev/termination-log          │      │
│          │           terminationMessagePolicy: File                        │      │
│          │           imagePullPolicy: IfNotPresent                         │      │
│          │       restartPolicy: Always                                     │      │
│          │       terminationGracePeriodSeconds: 30                         │      │
│          │       dnsPolicy: ClusterFirst                                   │      │
│          │       securityContext:                                          │      │
│          │       schedulerName: default-scheduler                          │      │
│          │   volumeClaimTemplates:                                         │      │
│          │     - kind: PersistentVolumeClaim                               │      │
│          │       apiVersion: v1                                            │      │
│          │       metadata:                                                 │      │
│          │         name: pv-db                                             │      │
│          │         creationTimestamp: null                                 │      │
│          │       spec:                                                     │      │
│          │         accessModes:                                            │      │
│          │           - &quot;ReadWriteOnce&quot;                                     │      │
│          │         resources:                                              │      │
│          │           requests:                                             │      │
│          │             storage: 1Gi                                        │      │
│          │         volumeMode: Filesystem                                  │      │
│          │       status:                                                   │      │
│          │         phase: Pending                                          │      │
│          │   serviceName: postgres                                         │      │
│          │   podManagementPolicy: OrderedReady                             │      │
│          │   updateStrategy:                                               │      │
│          │     type: RollingUpdate                                         │      │
│          │     rollingUpdate:                                              │      │
│          │       partition: 0                                              │      │
│          │   revisionHistoryLimit: 10                                      │      │
│          │ status:                                                         │      │
│          │   observedGeneration: 1                                         │      │
│          │   replicas: 1                                                   │      │
│          │   readyReplicas: 1                                              │      │
│          │   currentReplicas: 1                                            │      │
│          │   updatedReplicas: 1                                            │      │
│          │   currentRevision: postgres-765dc6b644                          │      │
│          │   updateRevision: postgres-765dc6b644                           │      │
│          │   collisionCount: 0                                             │      │
│          │                                                                 │      │
└──────────┴─────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
└──────────────────────────────────────────────────────────────────────────────────┘
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                              │
├────────────────────┬─────────────────────────────────────────────────────────────┤
│ StatefulSet        │ postgres                                                    │
└────────────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 2 providers
Command &quot;gc l -t StatefulSet -n postgres&quot; executed in 4s
" class="hljs" style="position: relative;">Listing resources on 2 providers: aws, k8s
✓ aws
  ✓ Initialising
  ✓ Listing
✓ k8s
  ✓ Initialising
  ✓ Listing 6/6
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 StatefulSet from k8s                                                            │
├──────────┬─────────────────────────────────────────────────────────────────┬──────┤
│ Name     │ Data                                                            │ Our  │
├──────────┼─────────────────────────────────────────────────────────────────┼──────┤
│ postgres │ metadata:                                                       │ Yes  │
│          │   name: postgres                                                │      │
│          │   namespace: default                                            │      │
│          │   selfLink: /apis/apps/v1/namespaces/default/statefulsets/post… │      │
│          │   uid: b8f36ec5-7788-40bc-ad90-fb50fb8b2c62                     │      │
│          │   resourceVersion: 118835                                       │      │
│          │   generation: 1                                                 │      │
│          │   creationTimestamp: 2021-03-23T15:36:24Z                       │      │
│          │   labels:                                                       │      │
│          │     app: db                                                     │      │
│          │   annotations:                                                  │      │
│          │     CreatedByProvider: k8s                                      │      │
│          │     ManagedBy: GruCloud                                         │      │
│          │     Name: postgres                                              │      │
│          │     stage: dev                                                  │      │
│          │ spec:                                                           │      │
│          │   replicas: 1                                                   │      │
│          │   selector:                                                     │      │
│          │     matchLabels:                                                │      │
│          │       app: db                                                   │      │
│          │   template:                                                     │      │
│          │     metadata:                                                   │      │
│          │       creationTimestamp: null                                   │      │
│          │       labels:                                                   │      │
│          │         app: db                                                 │      │
│          │     spec:                                                       │      │
│          │       containers:                                               │      │
│          │         - name: postgres                                        │      │
│          │           image: postgres:10-alpine                             │      │
│          │           ports:                                                │      │
│          │             - name: postgres                                    │      │
│          │               containerPort: 5432                               │      │
│          │               protocol: TCP                                     │      │
│          │           env:                                                  │      │
│          │             - name: POSTGRES_USER                               │      │
│          │               valueFrom:                                        │      │
│          │                 configMapKeyRef:                                │      │
│          │                   name: postgres                                │      │
│          │                   key: POSTGRES_USER                            │      │
│          │             - name: POSTGRES_PASSWORD                           │      │
│          │               valueFrom:                                        │      │
│          │                 configMapKeyRef:                                │      │
│          │                   name: postgres                                │      │
│          │                   key: POSTGRES_PASSWORD                        │      │
│          │             - name: POSTGRES_DB                                 │      │
│          │               valueFrom:                                        │      │
│          │                 configMapKeyRef:                                │      │
│          │                   name: postgres                                │      │
│          │                   key: POSTGRES_DB                              │      │
│          │           resources:                                            │      │
│          │           volumeMounts:                                         │      │
│          │             - name: pv-db                                       │      │
│          │               mountPath: /var/lib/postgresql                    │      │
│          │           terminationMessagePath: /dev/termination-log          │      │
│          │           terminationMessagePolicy: File                        │      │
│          │           imagePullPolicy: IfNotPresent                         │      │
│          │       restartPolicy: Always                                     │      │
│          │       terminationGracePeriodSeconds: 30                         │      │
│          │       dnsPolicy: ClusterFirst                                   │      │
│          │       securityContext:                                          │      │
│          │       schedulerName: default-scheduler                          │      │
│          │   volumeClaimTemplates:                                         │      │
│          │     - kind: PersistentVolumeClaim                               │      │
│          │       apiVersion: v1                                            │      │
│          │       metadata:                                                 │      │
│          │         name: pv-db                                             │      │
│          │         creationTimestamp: null                                 │      │
│          │       spec:                                                     │      │
│          │         accessModes:                                            │      │
│          │           - "ReadWriteOnce"                                     │      │
│          │         resources:                                              │      │
│          │           requests:                                             │      │
│          │             storage: 1Gi                                        │      │
│          │         volumeMode: Filesystem                                  │      │
│          │       status:                                                   │      │
│          │         phase: Pending                                          │      │
│          │   serviceName: postgres                                         │      │
│          │   podManagementPolicy: OrderedReady                             │      │
│          │   updateStrategy:                                               │      │
│          │     type: RollingUpdate                                         │      │
│          │     rollingUpdate:                                              │      │
│          │       partition: 0                                              │      │
│          │   revisionHistoryLimit: 10                                      │      │
│          │ status:                                                         │      │
│          │   observedGeneration: 1                                         │      │
│          │   replicas: 1                                                   │      │
│          │   readyReplicas: 1                                              │      │
│          │   currentReplicas: 1                                            │      │
│          │   updatedReplicas: 1                                            │      │
│          │   currentRevision: postgres-765dc6b644                          │      │
│          │   updateRevision: postgres-765dc6b644                           │      │
│          │   collisionCount: 0                                             │      │
│          │                                                                 │      │
└──────────┴─────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
└──────────────────────────────────────────────────────────────────────────────────┘
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                              │
├────────────────────┬─────────────────────────────────────────────────────────────┤
│ StatefulSet        │ postgres                                                    │
└────────────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 2 providers
Command "gc l -t StatefulSet -n postgres" executed in 4s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
