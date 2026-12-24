// docs/Providers/AWS/resources/CloudFront/Function.md
var frontmatter = {
	"id": "Function",
	"title": "Function"
};
var toc = { "children": [
	{
		"value": "Sample Code",
		"id": "sample-code",
		"level": 2,
		"children": []
	},
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Properties",
			"id": "properties",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Used By",
		"id": "used-by",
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
var contentHtml = `<h1 id="function">Function</h1>
<p>Provides a CloudFront Function</p>
<h2 id="sample-code">Sample Code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Function&quot;,
    group: &quot;CloudFront&quot;,
    properties: ({}) => ({
      ContentType: &quot;application/octet-stream&quot;,
      FunctionCode:
        &quot;//A version of the homepage\\nvar X_Experiment_A = 'index.html';\\n//B version of the homepage\\nvar X_Experiment_B = 'index_b.html';\\n\\nfunction handler(event) {\\n    var request = event.request;\\n    if (Math.random() < 0.8) {\\n        request.uri = '/' + X_Experiment_A;\\n    } else {\\n        request.uri = '/' + X_Experiment_B;\\n    }\\n    //log which version is displayed\\n    console.log('X_Experiment_V ' + (request.uri == '/index.html' ? 'A_VERSION' : 'B_VERSION'));\\n    return request;\\n}&quot;,
      Name: &quot;us-east-1CloudfronS3CdkPythonStackFunction980062BC&quot;,
      FunctionConfig: {
        Runtime: &quot;cloudfront-js-1.0&quot;,
      },
      FunctionMetadata: {
        Stage: &quot;DEVELOPMENT&quot;,
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Function"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudFront"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ContentType</span>: <span class="hljs-string">"application/octet-stream"</span>,
      <span class="hljs-title class_">FunctionCode</span>:
        <span class="hljs-string">"//A version of the homepage\\nvar X_Experiment_A = 'index.html';\\n//B version of the homepage\\nvar X_Experiment_B = 'index_b.html';\\n\\nfunction handler(event) {\\n    var request = event.request;\\n    if (Math.random() &lt; 0.8) {\\n        request.uri = '/' + X_Experiment_A;\\n    } else {\\n        request.uri = '/' + X_Experiment_B;\\n    }\\n    //log which version is displayed\\n    console.log('X_Experiment_V ' + (request.uri == '/index.html' ? 'A_VERSION' : 'B_VERSION'));\\n    return request;\\n}"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"us-east-1CloudfronS3CdkPythonStackFunction980062BC"</span>,
      <span class="hljs-title class_">FunctionConfig</span>: {
        <span class="hljs-title class_">Runtime</span>: <span class="hljs-string">"cloudfront-js-1.0"</span>,
      },
      <span class="hljs-title class_">FunctionMetadata</span>: {
        <span class="hljs-title class_">Stage</span>: <span class="hljs-string">"DEVELOPMENT"</span>,
      },
    }),
  },
];
</code></pre>
<h2 id="examples">Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudFront/cloudfront-cff-s3-cdk-python">eventbridge-api-destinations zendesk</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cloudfront/interfaces/createfunctioncommandinput.html">CreateFunctionCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc list -t CloudFront::Function
" style="position: relative;">gc list -t CloudFront::Function
</code></pre>
<pre><code class="language-txt hljs" data-code="" style="position: relative;"></code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
