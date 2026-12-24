// docs/Providers/AWS/resources/Account/AlternateAccount.md
var frontmatter = {
	"id": "AlternateAccount",
	"title": "Alternate Account"
};
var toc = { "children": [
	{
		"value": "Sample code",
		"id": "sample-code",
		"level": 2,
		"children": []
	},
	{
		"value": "Properties",
		"id": "properties",
		"level": 2,
		"children": []
	},
	{
		"value": "Full Examples",
		"id": "full-examples",
		"level": 2,
		"children": []
	},
	{
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="alternate-account">Alternate Account</h1>
<p>Manages an <a href="https://console.aws.amazon.com/billing/home&amp;skipRegion=true#/account">Alternate Account</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AlternateAccount&quot;,
    group: &quot;Account&quot;,
    properties: ({}) => ({
      AlternateContactType: &quot;BILLING&quot;,
      EmailAddress: &quot;frederic@mail.com&quot;,
      Name: &quot;Frederic&quot;,
      PhoneNumber: &quot;+33678912345&quot;,
      Title: &quot;Mr&quot;,
    }),
  },
  {
    type: &quot;AlternateAccount&quot;,
    group: &quot;Account&quot;,
    properties: ({}) => ({
      AlternateContactType: &quot;OPERATIONS&quot;,
      EmailAddress: &quot;frederic@mail.com&quot;,
      Name: &quot;Frederic&quot;,
      PhoneNumber: &quot;+33678912345&quot;,
      Title: &quot;Mr&quot;,
    }),
  },
  {
    type: &quot;AlternateAccount&quot;,
    group: &quot;Account&quot;,
    properties: ({}) => ({
      AlternateContactType: &quot;SECURITY&quot;,
      EmailAddress: &quot;frederic@mail.com&quot;,
      Name: &quot;Frederic&quot;,
      PhoneNumber: &quot;+33678912345&quot;,
      Title: &quot;Mr&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AlternateAccount"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Account"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">AlternateContactType</span>: <span class="hljs-string">"BILLING"</span>,
      <span class="hljs-title class_">EmailAddress</span>: <span class="hljs-string">"frederic@mail.com"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"Frederic"</span>,
      <span class="hljs-title class_">PhoneNumber</span>: <span class="hljs-string">"+33678912345"</span>,
      <span class="hljs-title class_">Title</span>: <span class="hljs-string">"Mr"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AlternateAccount"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Account"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">AlternateContactType</span>: <span class="hljs-string">"OPERATIONS"</span>,
      <span class="hljs-title class_">EmailAddress</span>: <span class="hljs-string">"frederic@mail.com"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"Frederic"</span>,
      <span class="hljs-title class_">PhoneNumber</span>: <span class="hljs-string">"+33678912345"</span>,
      <span class="hljs-title class_">Title</span>: <span class="hljs-string">"Mr"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AlternateAccount"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Account"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">AlternateContactType</span>: <span class="hljs-string">"SECURITY"</span>,
      <span class="hljs-title class_">EmailAddress</span>: <span class="hljs-string">"frederic@mail.com"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"Frederic"</span>,
      <span class="hljs-title class_">PhoneNumber</span>: <span class="hljs-string">"+33678912345"</span>,
      <span class="hljs-title class_">Title</span>: <span class="hljs-string">"Mr"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-account/interfaces/putalternatecontactcommandinput.html">PutAlternateContactCommandInput</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Account/account-simple">account-simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Account::AlternateAccount
" style="position: relative;">gc l -t Account::AlternateAccount
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────┐
│ 3 Account::AlternateAccount from aws                                  │
├───────────────────────────────────────────────────────────────────────┤
│ name: BILLING                                                         │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   AlternateContactType: BILLING                                       │
│   EmailAddress: frederic@mail.com                                     │
│   Name: Frederic                                                      │
│   PhoneNumber: +33678912345                                           │
│   Title: Mr                                                           │
│                                                                       │
├───────────────────────────────────────────────────────────────────────┤
│ name: OPERATIONS                                                      │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   AlternateContactType: OPERATIONS                                    │
│   EmailAddress: frederic@mail.com                                     │
│   Name: Frederic                                                      │
│   PhoneNumber: +33678912345                                           │
│   Title: Mr                                                           │
│                                                                       │
├───────────────────────────────────────────────────────────────────────┤
│ name: SECURITY                                                        │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   AlternateContactType: SECURITY                                      │
│   EmailAddress: frederic@mail.com                                     │
│   Name: Frederic                                                      │
│   PhoneNumber: +33678912345                                           │
│   Title: Mr                                                           │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────┐
│ aws                                                                  │
├───────────────────────────┬──────────────────────────────────────────┤
│ Account::AlternateAccount │ BILLING                                  │
│                           │ OPERATIONS                               │
│                           │ SECURITY                                 │
└───────────────────────────┴──────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command &quot;gc l -t Account::AlternateAccount&quot; executed in 2s, 105 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────┐
│ 3 Account::AlternateAccount from aws                                  │
├───────────────────────────────────────────────────────────────────────┤
│ name: BILLING                                                         │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   AlternateContactType: BILLING                                       │
│   EmailAddress: frederic@mail.com                                     │
│   Name: Frederic                                                      │
│   PhoneNumber: +33678912345                                           │
│   Title: Mr                                                           │
│                                                                       │
├───────────────────────────────────────────────────────────────────────┤
│ name: OPERATIONS                                                      │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   AlternateContactType: OPERATIONS                                    │
│   EmailAddress: frederic@mail.com                                     │
│   Name: Frederic                                                      │
│   PhoneNumber: +33678912345                                           │
│   Title: Mr                                                           │
│                                                                       │
├───────────────────────────────────────────────────────────────────────┤
│ name: SECURITY                                                        │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   AlternateContactType: SECURITY                                      │
│   EmailAddress: frederic@mail.com                                     │
│   Name: Frederic                                                      │
│   PhoneNumber: +33678912345                                           │
│   Title: Mr                                                           │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────┐
│ aws                                                                  │
├───────────────────────────┬──────────────────────────────────────────┤
│ Account::AlternateAccount │ BILLING                                  │
│                           │ OPERATIONS                               │
│                           │ SECURITY                                 │
└───────────────────────────┴──────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command "gc l -t Account::AlternateAccount" executed in 2s, 105 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
