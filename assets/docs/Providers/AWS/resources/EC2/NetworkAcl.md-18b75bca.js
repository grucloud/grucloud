// docs/Providers/AWS/resources/EC2/NetworkAcl.md
var frontmatter = {
	"id": "NetworkAcl",
	"title": "Network Access Control List"
};
var toc = { "children": [{
	"value": "List",
	"id": "list",
	"level": 2,
	"children": []
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="network-access-control-list">Network Access Control List</h1>
<p>List <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html">Network Access Control List</a></p>
<h2 id="list">List</h2>
<p>List only the Network ACL with the <em>NetworkAcl</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t NetworkAcl
" style="position: relative;">gc l -t NetworkAcl
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkAcl from aws                                                                 │
├──────────────┬─────────────────────────────────────────────────────────────────┬──────┤
│ Name         │ Data                                                            │ Our  │
├──────────────┼─────────────────────────────────────────────────────────────────┼──────┤
│ acl-f57a5a9d │ Associations:                                                   │ NO   │
│              │   - NetworkAclAssociationId: aclassoc-0fce9c09b0776e224         │      │
│              │     NetworkAclId: acl-f57a5a9d                                  │      │
│              │     SubnetId: subnet-0f6f085fc384bf8ce                          │      │
│              │ Entries:                                                        │      │
│              │   - CidrBlock: 0.0.0.0/0                                        │      │
│              │     Egress: true                                                │      │
│              │     Protocol: -1                                                │      │
│              │     RuleAction: allow                                           │      │
│              │     RuleNumber: 100                                             │      │
│              │   - CidrBlock: 0.0.0.0/0                                        │      │
│              │     Egress: true                                                │      │
│              │     Protocol: -1                                                │      │
│              │     RuleAction: deny                                            │      │
│              │     RuleNumber: 32767                                           │      │
│              │   - CidrBlock: 0.0.0.0/0                                        │      │
│              │     Egress: false                                               │      │
│              │     Protocol: -1                                                │      │
│              │     RuleAction: allow                                           │      │
│              │     RuleNumber: 1                                               │      │
│              │   - CidrBlock: 0.0.0.0/0                                        │      │
│              │     Egress: false                                               │      │
│              │     Protocol: -1                                                │      │
│              │     RuleAction: allow                                           │      │
│              │     RuleNumber: 100                                             │      │
│              │   - CidrBlock: 0.0.0.0/0                                        │      │
│              │     Egress: false                                               │      │
│              │     Protocol: -1                                                │      │
│              │     RuleAction: deny                                            │      │
│              │     RuleNumber: 32767                                           │      │
│              │ IsDefault: true                                                 │      │
│              │ NetworkAclId: acl-f57a5a9d                                      │      │
│              │ Tags: []                                                        │      │
│              │ VpcId: vpc-bbbafcd3                                             │      │
│              │ OwnerId: 840541460064                                           │      │
│              │                                                                 │      │
└──────────────┴─────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                  │
├────────────────────┬─────────────────────────────────────────────────────────────────┤
│ NetworkAcl         │ acl-f57a5a9d                                                    │
└────────────────────┴─────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t NetworkAcl&quot; executed in 2s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkAcl from aws                                                                 │
├──────────────┬─────────────────────────────────────────────────────────────────┬──────┤
│ Name         │ Data                                                            │ Our  │
├──────────────┼─────────────────────────────────────────────────────────────────┼──────┤
│ acl-f57a5a9d │ Associations:                                                   │ NO   │
│              │   - NetworkAclAssociationId: aclassoc-0fce9c09b0776e224         │      │
│              │     NetworkAclId: acl-f57a5a9d                                  │      │
│              │     SubnetId: subnet-0f6f085fc384bf8ce                          │      │
│              │ Entries:                                                        │      │
│              │   - CidrBlock: 0.0.0.0/0                                        │      │
│              │     Egress: true                                                │      │
│              │     Protocol: -1                                                │      │
│              │     RuleAction: allow                                           │      │
│              │     RuleNumber: 100                                             │      │
│              │   - CidrBlock: 0.0.0.0/0                                        │      │
│              │     Egress: true                                                │      │
│              │     Protocol: -1                                                │      │
│              │     RuleAction: deny                                            │      │
│              │     RuleNumber: 32767                                           │      │
│              │   - CidrBlock: 0.0.0.0/0                                        │      │
│              │     Egress: false                                               │      │
│              │     Protocol: -1                                                │      │
│              │     RuleAction: allow                                           │      │
│              │     RuleNumber: 1                                               │      │
│              │   - CidrBlock: 0.0.0.0/0                                        │      │
│              │     Egress: false                                               │      │
│              │     Protocol: -1                                                │      │
│              │     RuleAction: allow                                           │      │
│              │     RuleNumber: 100                                             │      │
│              │   - CidrBlock: 0.0.0.0/0                                        │      │
│              │     Egress: false                                               │      │
│              │     Protocol: -1                                                │      │
│              │     RuleAction: deny                                            │      │
│              │     RuleNumber: 32767                                           │      │
│              │ IsDefault: true                                                 │      │
│              │ NetworkAclId: acl-f57a5a9d                                      │      │
│              │ Tags: []                                                        │      │
│              │ VpcId: vpc-bbbafcd3                                             │      │
│              │ OwnerId: 840541460064                                           │      │
│              │                                                                 │      │
└──────────────┴─────────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                  │
├────────────────────┬─────────────────────────────────────────────────────────────────┤
│ NetworkAcl         │ acl-f57a5a9d                                                    │
└────────────────────┴─────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t NetworkAcl" executed in 2s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
