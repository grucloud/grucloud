// docs/Providers/Google/resources/compute/Disk.md
var frontmatter = {
	"id": "Disk",
	"title": "Disk"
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
		"value": "Used By",
		"id": "used-by",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="disk">Disk</h1>
<p>Manages a <a href="https://cloud.google.com/compute/docs/disks#pdspecs">Peristent Disk</a></p>
<p>Create a disk and attach it to a virtual machine:</p>
<pre><code class="language-js hljs" data-code="provider.compute.makeDisk({
  name: \`my-disk\`,
  properties: () => ({
    sizeGb: &quot;50&quot;,
  }),
});

provider.compute.makeVmInstance({
  name: \`webserver\`,
  dependencies: {
    disks: [&quot;my-disk&quot;),
  },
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
" style="position: relative;">provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeDisk</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`my-disk\`</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">sizeGb</span>: <span class="hljs-string">"50"</span>,
  }),
});

provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeVmInstance</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`webserver\`</span>,
  <span class="hljs-attr">dependencies</span>: {
    <span class="hljs-attr">disks</span>: [<span class="hljs-string">"my-disk"</span>),
  },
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
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm">create and attach a disk to an instance</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://cloud.google.com/compute/docs/reference/rest/v1/disks/insert">all properties</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./VmInstance.md">VmInstance</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
