// docs/Providers/AWS/resources/Organisations/OrganisationalUnit.md
var frontmatter = {
	"id": "OrganisationalUnit",
	"title": "Organisational Unit"
};
var toc = { "children": [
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
	},
	{
		"value": "List",
		"id": "list",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="organisational-unit">Organisational Unit</h1>
<p>List an <a href="https://console.aws.amazon.com/organizations/v2/home?#">Organisational Unit</a></p>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-organizations/interfaces/createorganizationalunitcommandinput.html">CreateOrganizationalUnitCommandInput</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../RAM/PrincipalAssociation.md">RAM Principal Association</a></li>
<li><a href="./PolicyAttachment.md">Organisations Policy Attachment</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t Organisations::OrganisationalUnit
" style="position: relative;">gc l -t Organisations::OrganisationalUnit
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ 2 Organisations::OrganisationalUnit from aws                                         │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-app                                                                   │
│ managedByUs: NO                                                                      │
│ live:                                                                                │
│   Arn: arn:aws:organizations::840541460064:ou/o-xs8pjirjbw/ou-941x-2jykk4xi          │
│   Id: ou-941x-2jykk4xi                                                               │
│   Name: grucloud-app                                                                 │
│   ParentId: r-941x                                                                   │
│                                                                                      │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: myapp-uat                                                                      │
│ managedByUs: NO                                                                      │
│ live:                                                                                │
│   Arn: arn:aws:organizations::840541460064:ou/o-xs8pjirjbw/ou-941x-kf4a0pm7          │
│   Id: ou-941x-kf4a0pm7                                                               │
│   Name: myapp-uat                                                                    │
│   ParentId: r-941x                                                                   │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                 │
├───────────────────────────────────┬─────────────────────────────────────────────────┤
│ Organisations::OrganisationalUnit │ grucloud-app                                    │
│                                   │ myapp-uat                                       │
└───────────────────────────────────┴─────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t Organisations::OrganisationalUnit&quot; executed in 6s, 112 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ 2 Organisations::OrganisationalUnit from aws                                         │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-app                                                                   │
│ managedByUs: NO                                                                      │
│ live:                                                                                │
│   Arn: arn:aws:organizations::840541460064:ou/o-xs8pjirjbw/ou-941x-2jykk4xi          │
│   Id: ou-941x-2jykk4xi                                                               │
│   Name: grucloud-app                                                                 │
│   ParentId: r-941x                                                                   │
│                                                                                      │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: myapp-uat                                                                      │
│ managedByUs: NO                                                                      │
│ live:                                                                                │
│   Arn: arn:aws:organizations::840541460064:ou/o-xs8pjirjbw/ou-941x-kf4a0pm7          │
│   Id: ou-941x-kf4a0pm7                                                               │
│   Name: myapp-uat                                                                    │
│   ParentId: r-941x                                                                   │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                 │
├───────────────────────────────────┬─────────────────────────────────────────────────┤
│ Organisations::OrganisationalUnit │ grucloud-app                                    │
│                                   │ myapp-uat                                       │
└───────────────────────────────────┴─────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t Organisations::OrganisationalUnit" executed in 6s, 112 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
