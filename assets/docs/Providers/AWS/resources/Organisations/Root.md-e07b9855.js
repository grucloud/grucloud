// docs/Providers/AWS/resources/Organisations/Root.md
var frontmatter = {
	"id": "Root",
	"title": "Root"
};
var toc = { "children": [{
	"value": "Used By",
	"id": "used-by",
	"level": 3,
	"children": []
}, {
	"value": "List",
	"id": "list",
	"level": 3,
	"children": []
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="root">Root</h1>
<p>List an <a href="https://console.aws.amazon.com/organizations/v2/home?#">Organisations Root</a></p>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./OrganisationalUnit.md">Organisations Organizational Unit</a></li>
<li><a href="./PolicyAttachment.md">Organisations Policy Attachment</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t Root
" style="position: relative;">gc l -t Root
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Organisations::Root from aws                                                       │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: Root                                                                           │
│ managedByUs: NO                                                                      │
│ live:                                                                                │
│   Arn: arn:aws:organizations::840541460064:root/o-xs8pjirjbw/r-941x                  │
│   Id: r-941x                                                                         │
│   Name: Root                                                                         │
│   PolicyTypes: []                                                                    │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                 │
├─────────────────────┬───────────────────────────────────────────────────────────────┤
│ Organisations::Root │ Root                                                          │
└─────────────────────┴───────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Root&quot; executed in 7s, 117 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ 1 Organisations::Root from aws                                                       │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: Root                                                                           │
│ managedByUs: NO                                                                      │
│ live:                                                                                │
│   Arn: arn:aws:organizations::840541460064:root/o-xs8pjirjbw/r-941x                  │
│   Id: r-941x                                                                         │
│   Name: Root                                                                         │
│   PolicyTypes: []                                                                    │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                 │
├─────────────────────┬───────────────────────────────────────────────────────────────┤
│ Organisations::Root │ Root                                                          │
└─────────────────────┴───────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Root" executed in 7s, 117 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
