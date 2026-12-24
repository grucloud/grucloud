// docs/Providers/Kubernetes/resources/Secret.md
var frontmatter = {
	"id": "Secret",
	"title": "Secret"
};
var toc = { "children": [{
	"value": "Examples",
	"id": "examples",
	"level": 2,
	"children": [{
		"value": "Create a secret",
		"id": "create-a-secret",
		"level": 3,
		"children": []
	}]
}, {
	"value": "Listing",
	"id": "listing",
	"level": 2,
	"children": []
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="secret">Secret</h1>
<p>Provides a <a href="https://kubernetes.io/docs/concepts/configuration/secret/">Kubernetes Secret</a></p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-secret">Create a secret</h3>
<pre><code class="language-js hljs" data-code="provider.makeSecret({
  properties: () => ({
    apiVersion: &quot;v1&quot;,
    metadata: {
      name: &quot;secretName&quot;,
      namespace: &quot;monitoring&quot;,
    },
    stringData: {
      &quot;alertmanager.yaml&quot;:
        '&quot;global&quot;:\\n  &quot;resolve_timeout&quot;: &quot;5m&quot;\\n&quot;inhibit_rules&quot;:\\n- &quot;equal&quot;:\\n  - &quot;namespace&quot;\\n  - &quot;alertname&quot;\\n  &quot;source_match&quot;:\\n    &quot;severity&quot;: &quot;critical&quot;\\n  &quot;target_match_re&quot;:\\n    &quot;severity&quot;: &quot;warning|info&quot;\\n- &quot;equal&quot;:\\n  - &quot;namespace&quot;\\n  - &quot;alertname&quot;\\n  &quot;source_match&quot;:\\n    &quot;severity&quot;: &quot;warning&quot;\\n  &quot;target_match_re&quot;:\\n    &quot;severity&quot;: &quot;info&quot;\\n&quot;receivers&quot;:\\n- &quot;name&quot;: &quot;Default&quot;\\n- &quot;name&quot;: &quot;Watchdog&quot;\\n- &quot;name&quot;: &quot;Critical&quot;\\n&quot;route&quot;:\\n  &quot;group_by&quot;:\\n  - &quot;namespace&quot;\\n  &quot;group_interval&quot;: &quot;5m&quot;\\n  &quot;group_wait&quot;: &quot;30s&quot;\\n  &quot;receiver&quot;: &quot;Default&quot;\\n  &quot;repeat_interval&quot;: &quot;12h&quot;\\n  &quot;routes&quot;:\\n  - &quot;match&quot;:\\n      &quot;alertname&quot;: &quot;Watchdog&quot;\\n    &quot;receiver&quot;: &quot;Watchdog&quot;\\n  - &quot;match&quot;:\\n      &quot;severity&quot;: &quot;critical&quot;\\n    &quot;receiver&quot;: &quot;Critical&quot;',
    },
    type: &quot;Opaque&quot;,
  }),
});
" style="position: relative;">provider.<span class="hljs-title function_">makeSecret</span>({
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">apiVersion</span>: <span class="hljs-string">"v1"</span>,
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">name</span>: <span class="hljs-string">"secretName"</span>,
      <span class="hljs-attr">namespace</span>: <span class="hljs-string">"monitoring"</span>,
    },
    <span class="hljs-attr">stringData</span>: {
      <span class="hljs-string">"alertmanager.yaml"</span>:
        <span class="hljs-string">'"global":\\n  "resolve_timeout": "5m"\\n"inhibit_rules":\\n- "equal":\\n  - "namespace"\\n  - "alertname"\\n  "source_match":\\n    "severity": "critical"\\n  "target_match_re":\\n    "severity": "warning|info"\\n- "equal":\\n  - "namespace"\\n  - "alertname"\\n  "source_match":\\n    "severity": "warning"\\n  "target_match_re":\\n    "severity": "info"\\n"receivers":\\n- "name": "Default"\\n- "name": "Watchdog"\\n- "name": "Critical"\\n"route":\\n  "group_by":\\n  - "namespace"\\n  "group_interval": "5m"\\n  "group_wait": "30s"\\n  "receiver": "Default"\\n  "repeat_interval": "12h"\\n  "routes":\\n  - "match":\\n      "alertname": "Watchdog"\\n    "receiver": "Watchdog"\\n  - "match":\\n      "severity": "critical"\\n    "receiver": "Critical"'</span>,
    },
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Opaque"</span>,
  }),
});
</code></pre>
<h2 id="listing">Listing</h2>
<p>The following command lists the <strong>Secret</strong> type:</p>
<pre><code class="language-sh hljs" data-code="gc list --types Secret
" style="position: relative;">gc list --types Secret
</code></pre>
<pre><code class="language-sh hljs" data-code="Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                              │
├────────────────────┬─────────────────────────────────────────────────────────────┤
│ Secret             │ cert-manager-cainjector-token-whwgr                         │
│                    │ cert-manager-token-wtlnp                                    │
│                    │ cert-manager-webhook-ca                                     │
│                    │ cert-manager-webhook-token-7c8vx                            │
│                    │ default-token-zzg5b                                         │
│                    │ default-token-v75qd                                         │
│                    │ service-account-aws-token-7h9wn                             │
│                    │ default-token-2k2jd                                         │
│                    │ default-token-k4qbz                                         │
│                    │ attachdetach-controller-token-vv4kg                         │
│                    │ aws-cloud-provider-token-4mw7p                              │
│                    │ aws-load-balancer-controller-token-l8x6k                    │
│                    │ aws-load-balancer-webhook-tls                               │
│                    │ aws-node-token-8slq6                                        │
│                    │ certificate-controller-token-zf6sr                          │
│                    │ clusterrole-aggregation-controller-token-f9spn              │
│                    │ coredns-token-n45dw                                         │
│                    │ cronjob-controller-token-vnwmj                              │
│                    │ daemon-set-controller-token-nws5x                           │
│                    │ default-token-stvvz                                         │
│                    │ deployment-controller-token-4csd7                           │
│                    │ disruption-controller-token-79tm5                           │
│                    │ eks-vpc-resource-controller-token-tpbhq                     │
│                    │ endpoint-controller-token-f69qb                             │
│                    │ endpointslice-controller-token-w76jt                        │
│                    │ expand-controller-token-cj2pj                               │
│                    │ generic-garbage-collector-token-6gjcl                       │
│                    │ horizontal-pod-autoscaler-token-nnxjm                       │
│                    │ job-controller-token-bd2xd                                  │
│                    │ kube-proxy-token-wgkp5                                      │
│                    │ namespace-controller-token-d9k4b                            │
│                    │ node-controller-token-r9ltz                                 │
│                    │ persistent-volume-binder-token-c2wsc                        │
│                    │ pod-garbage-collector-token-psnth                           │
│                    │ pv-protection-controller-token-j8ss9                        │
│                    │ pvc-protection-controller-token-kg76v                       │
│                    │ replicaset-controller-token-kcdlk                           │
│                    │ replication-controller-token-mtb2g                          │
│                    │ resourcequota-controller-token-zp66l                        │
│                    │ service-account-controller-token-qxjps                      │
│                    │ service-controller-token-7tx8x                              │
│                    │ statefulset-controller-token-fcnz4                          │
│                    │ ttl-controller-token-zf4zm                                  │
│                    │ vpc-resource-controller-token-nsjph                         │
└────────────────────┴─────────────────────────────────────────────────────────────┘
44 resources, 1 type, 2 providers
Command &quot;gc l -t Secret&quot; executed in 5s
" style="position: relative;">Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                              │
├────────────────────┬─────────────────────────────────────────────────────────────┤
│ Secret             │ cert-manager-cainjector-token-whwgr                         │
│                    │ cert-manager-token-wtlnp                                    │
│                    │ cert-manager-webhook-ca                                     │
│                    │ cert-manager-webhook-token-7c8vx                            │
│                    │ default-token-zzg5b                                         │
│                    │ default-token-v75qd                                         │
│                    │ service-account-aws-token-7h9wn                             │
│                    │ default-token-2k2jd                                         │
│                    │ default-token-k4qbz                                         │
│                    │ attachdetach-controller-token-vv4kg                         │
│                    │ aws-cloud-provider-token-4mw7p                              │
│                    │ aws-load-balancer-controller-token-l8x6k                    │
│                    │ aws-load-balancer-webhook-tls                               │
│                    │ aws-node-token-8slq6                                        │
│                    │ certificate-controller-token-zf6sr                          │
│                    │ clusterrole-aggregation-controller-token-f9spn              │
│                    │ coredns-token-n45dw                                         │
│                    │ cronjob-controller-token-vnwmj                              │
│                    │ daemon-set-controller-token-nws5x                           │
│                    │ default-token-stvvz                                         │
│                    │ deployment-controller-token-4csd7                           │
│                    │ disruption-controller-token-79tm5                           │
│                    │ eks-vpc-resource-controller-token-tpbhq                     │
│                    │ endpoint-controller-token-f69qb                             │
│                    │ endpointslice-controller-token-w76jt                        │
│                    │ expand-controller-token-cj2pj                               │
│                    │ generic-garbage-collector-token-6gjcl                       │
│                    │ horizontal-pod-autoscaler-token-nnxjm                       │
│                    │ job-controller-token-bd2xd                                  │
│                    │ kube-proxy-token-wgkp5                                      │
│                    │ namespace-controller-token-d9k4b                            │
│                    │ node-controller-token-r9ltz                                 │
│                    │ persistent-volume-binder-token-c2wsc                        │
│                    │ pod-garbage-collector-token-psnth                           │
│                    │ pv-protection-controller-token-j8ss9                        │
│                    │ pvc-protection-controller-token-kg76v                       │
│                    │ replicaset-controller-token-kcdlk                           │
│                    │ replication-controller-token-mtb2g                          │
│                    │ resourcequota-controller-token-zp66l                        │
│                    │ service-account-controller-token-qxjps                      │
│                    │ service-controller-token-7tx8x                              │
│                    │ statefulset-controller-token-fcnz4                          │
│                    │ ttl-controller-token-zf4zm                                  │
│                    │ vpc-resource-controller-token-nsjph                         │
└────────────────────┴─────────────────────────────────────────────────────────────┘
44 resources, 1 type, 2 providers
Command "gc l -t Secret" executed in 5s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
