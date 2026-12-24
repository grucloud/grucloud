// docs/Providers/Google/GoogleMisc.md
var frontmatter = {
	"id": "GoogleMisc",
	"title": "Miscellaneous"
};
var toc = { "children": [
	{
		"value": "Useful commands",
		"id": "useful-commands",
		"level": 2,
		"children": []
	},
	{
		"value": "gurl",
		"id": "gurl",
		"level": 2,
		"children": []
	},
	{
		"value": "Useful Links",
		"id": "useful-links",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="miscellaneous">Miscellaneous</h1>
<h2 id="useful-commands">Useful commands</h2>
<pre><code data-code="gcloud info
gcloud compute regions list
gcloud init
gcloud config list
gcloud projects list
gcloud config configurations list
gcloud compute instances list
gcloud compute images list
gcloud compute addresses list
gcloud compute addresses delete ip-webserver  --region us-central1
gcloud compute ssh --zone &quot;europe-west4-a&quot; &quot;web-server&quot; --project &quot;starhackit&quot;
ssh sa_117372125631104771883@34.91.246.236
" class="hljs" style="position: relative;">gcloud info
gcloud compute regions list
gcloud init
gcloud config list
gcloud projects list
gcloud config configurations list
gcloud compute instances list
gcloud compute images list
gcloud compute addresses list
gcloud compute addresses delete ip-webserver  --region us-central1
gcloud compute ssh --zone "europe-west4-a" "web-server" --project "starhackit"
ssh sa_117372125631104771883@34.91.246.236
</code></pre>
<h2 id="gurl">gurl</h2>
<p>Add the <em>gcurl</em> alias to your <em>.zshrc</em>:</p>
<pre><code data-code="alias gcurl='curl --header &quot;Authorization: Bearer \\\$(gcloud auth print-access-token)&quot;'
" class="hljs" style="position: relative;">alias gcurl='curl --header "Authorization: Bearer \\\$(gcloud auth print-access-token)"'
</code></pre>
<p>Then use it to retrieve resources:</p>
<pre><code data-code="gcurl https://compute.googleapis.com/compute/v1/projects/<yourproject>/regions/europe-west4/addresses/
" class="hljs" style="position: relative;">gcurl https://compute.googleapis.com/compute/v1/projects/&lt;yourproject&gt;/regions/europe-west4/addresses/
</code></pre>
<h2 id="useful-links">Useful Links</h2>
<ul>
<li><a href="https://cloud.google.com/iam/docs/reference/rest">https://cloud.google.com/iam/docs/reference/rest</a></li>
<li><a href="https://cloud.google.com/compute/docs/reference/rest/v1/">https://cloud.google.com/compute/docs/reference/rest/v1/</a></li>
<li><a href="https://cloud.google.com/run/docs/authenticating/developers">https://cloud.google.com/run/docs/authenticating/developers</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
