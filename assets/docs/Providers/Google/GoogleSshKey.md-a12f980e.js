// docs/Providers/Google/GoogleSshKey.md
var frontmatter = {
	"id": "GoogleSshKey",
	"title": "GCP SSH Key"
};
var toc = { "children": [] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="gcp-ssh-key">GCP SSH Key</h1>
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
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
