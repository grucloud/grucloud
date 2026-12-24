// docs/Providers/AWS/resources/APIGateway/RestApi.md
var frontmatter = {
	"id": "RestApi",
	"title": "RestApi"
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
		"value": "Dependencies",
		"id": "dependencies",
		"level": 2,
		"children": []
	},
	{
		"value": "Used By",
		"id": "used-by",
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
var contentHtml = `<h1 id="rest-api">RestApi</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">API Gateway RestAPI</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;RestApi&quot;,
    group: &quot;APIGateway&quot;,
    properties: ({}) => ({
      name: &quot;PetStore&quot;,
      apiKeySource: &quot;HEADER&quot;,
      endpointConfiguration: {
        types: [&quot;REGIONAL&quot;],
      },
      schemaFile: &quot;PetStore.oas30.json&quot;,
      deployment: {
        stageName: &quot;dev&quot;,
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"RestApi"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"APIGateway"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">name</span>: <span class="hljs-string">"PetStore"</span>,
      <span class="hljs-attr">apiKeySource</span>: <span class="hljs-string">"HEADER"</span>,
      <span class="hljs-attr">endpointConfiguration</span>: {
        <span class="hljs-attr">types</span>: [<span class="hljs-string">"REGIONAL"</span>],
      },
      <span class="hljs-attr">schemaFile</span>: <span class="hljs-string">"PetStore.oas30.json"</span>,
      <span class="hljs-attr">deployment</span>: {
        <span class="hljs-attr">stageName</span>: <span class="hljs-string">"dev"</span>,
      },
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<p>The property <em>schemaFile</em> specifies the Swagger 2.0 or OpenAPI 3.0 api specification.</p>
<p>Every time a new schema is modified and updated, a new deployment is created with property <a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-api-gateway/interfaces/createdeploymentcommandinput.html">deployment</a></p>
<p>The remaining input properties:</p>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-api-gateway/interfaces/createrestapicommandinput.html">CreateRestApiCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../IAM/Role.md">IAM Role</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Authorizer.md">Authorizer</a></li>
<li><a href="./Stage.md">Stage</a></li>
<li><a href="./UsagePlan.md">UsagePlan</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/restapi-lambda">restapi-lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/apigw-rest-api-dynamodb">serverless-patterns apigw-rest-api-dynamodb</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/apigw-rest-api-eventbridge-terraform">serverless-patterns apigw-rest-api-eventbridge-terraform</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/sfn-apigw">serverless-patterns sfn-apigw</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/WAFv2/wafv2-apigateway-rest">wafv2-apigateway-rest</a></li>
</ul>
<h2 id="list">List</h2>
<p>The RestApis can be filtered with the <em>RestApi</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t RestApi
" style="position: relative;">gc l -t RestApi
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 APIGateway::RestApi from aws                                                                                │
├───────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: PetStore                                                                                                │
│ managedByUs: Yes                                                                                              │
│ live:                                                                                                         │
│   id: j55ho2k105                                                                                              │
│   name: PetStore                                                                                              │
│   description: Your first API with Amazon API Gateway. This is a sample API that integrates via HTTP with ou… │
│   createdDate: 2021-10-08T19:43:13.000Z                                                                       │
│   apiKeySource: HEADER                                                                                        │
│   endpointConfiguration:                                                                                      │
│     types:                                                                                                    │
│       - &quot;REGIONAL&quot;                                                                                            │
│   tags:                                                                                                       │
│     Name: PetStore                                                                                            │
│     gc-created-by-provider: aws                                                                               │
│     gc-managed-by: grucloud                                                                                   │
│     gc-project-name: @grucloud/example-aws-api-gateway-restapi-lambda                                         │
│     gc-stage: dev                                                                                             │
│   disableExecuteApiEndpoint: false                                                                            │
│   deployments:                                                                                                │
│     - id: msuo33                                                                                              │
│       createdDate: 2021-10-08T19:43:18.000Z                                                                   │
│   schema:                                                                                                     │
│     openapi: 3.0.1                                                                                            │
│     info:                                                                                                     │
│       description: Your first API with Amazon API Gateway. This is a sample API that integrates via HTTP wit… │
│       title: PetStore                                                                                         │
│     paths:                                                                                                    │
│       /:                                                                                                      │
│         get:                                                                                                  │
│           responses:                                                                                          │
│             200:                                                                                              │
│               description: 200 response                                                                       │
│               headers:                                                                                        │
│                 Content-Type:                                                                                 │
│                   type: string                                                                                │
│           x-amazon-apigateway-integration:                                                                    │
│             type: MOCK                                                                                        │
│             requestTemplates:                                                                                 │
│               application/json: {&quot;statusCode&quot;: 200}                                                           │
│             passthroughBehavior: WHEN_NO_MATCH                                                                │
│             responses:                                                                                        │
│               default:                                                                                        │
│                 statusCode: 200                                                                               │
│                 responseParameters:                                                                           │
│                   method.response.header.Content-Type: 'text/html'                                            │
│                 responseTemplates:                                                                            │
│                   text/html: <html>                                                                           │
│     <head>                                                                                                    │
│         <style>                                                                                               │
│         body {                                                                                                │
│             color: #333;                                                                                      │
│             font-family: Sans-serif;                                                                          │
│             max-width: 800px;                                                                                 │
│             margin: auto;                                                                                     │
│         }                                                                                                     │
│         </style>                                                                                              │
│     </head>                                                                                                   │
│     <body>                                                                                                    │
│         <h1>Welcome to your Pet Store API</h1>                                                                │
│         <p>                                                                                                   │
│             You have successfully deployed your first API. You are seeing this HTML page because the <code>G… │
│         </p>                                                                                                  │
│         <p>                                                                                                   │
│             The Pet Store API contains the <code>/pets</code> and <code>/pets/{petId}</code> resources. By m… │
│         </p>                                                                                                  │
│         <p>                                                                                                   │
│             You can use a REST client such as <a href=&quot;https://www.getpostman.com/&quot; target=&quot;_blank&quot;>Postman<… │
│         </p>                                                                                                  │
│         <pre>                                                                                                 │
│ {                                                                                                             │
│     &quot;type&quot; : &quot;cat&quot;,                                                                                           │
│     &quot;price&quot; : 123.11                                                                                          │
│ }                                                                                                             │
│         </pre>                                                                                                │
│     </body>                                                                                                   │
│ </html>                                                                                                       │
│       /pets:                                                                                                  │
│         get:                                                                                                  │
│           parameters:                                                                                         │
│             - name: page                                                                                      │
│               in: query                                                                                       │
│               required: true                                                                                  │
│               schema:                                                                                         │
│                 type: string                                                                                  │
│             - name: type                                                                                      │
│               in: query                                                                                       │
│               required: true                                                                                  │
│               schema:                                                                                         │
│                 type: string                                                                                  │
│           responses:                                                                                          │
│             200:                                                                                              │
│               description: 200 response                                                                       │
│               headers:                                                                                        │
│                 Access-Control-Allow-Origin:                                                                  │
│                   type: string                                                                                │
│               content:                                                                                        │
│                 application/json:                                                                             │
│                   schema:                                                                                     │
│                     \$ref: #/components/schema/Pets                                                            │
│           x-amazon-apigateway-integration:                                                                    │
│             type: HTTP                                                                                        │
│             httpMethod: GET                                                                                   │
│             uri: http://petstore.execute-api.eu-west-2.amazonaws.com/petstore/pets                            │
│             requestParameters:                                                                                │
│               integration.request.querystring.page: method.request.querystring.page                           │
│               integration.request.querystring.type: method.request.querystring.type                           │
│             passthroughBehavior: WHEN_NO_MATCH                                                                │
│             responses:                                                                                        │
│               default:                                                                                        │
│                 statusCode: 200                                                                               │
│                 responseParameters:                                                                           │
│                   method.response.header.Access-Control-Allow-Origin: '*'                                     │
│         options:                                                                                              │
│           responses:                                                                                          │
│             200:                                                                                              │
│               description: 200 response                                                                       │
│               headers:                                                                                        │
│                 Access-Control-Allow-Headers:                                                                 │
│                   type: string                                                                                │
│                 Access-Control-Allow-Methods:                                                                 │
│                   type: string                                                                                │
│                 Access-Control-Allow-Origin:                                                                  │
│                   type: string                                                                                │
│               content:                                                                                        │
│                 application/json:                                                                             │
│                   schema:                                                                                     │
│                     \$ref: #/components/schema/Empty                                                           │
│           x-amazon-apigateway-integration:                                                                    │
│             type: MOCK                                                                                        │
│             requestTemplates:                                                                                 │
│               application/json: {&quot;statusCode&quot;: 200}                                                           │
│             passthroughBehavior: WHEN_NO_MATCH                                                                │
│             responses:                                                                                        │
│               default:                                                                                        │
│                 statusCode: 200                                                                               │
│                 responseParameters:                                                                           │
│                   method.response.header.Access-Control-Allow-Headers: 'Content-Type,X-Amz-Date,Authorizatio… │
│                   method.response.header.Access-Control-Allow-Methods: 'POST,GET,OPTIONS'                     │
│                   method.response.header.Access-Control-Allow-Origin: '*'                                     │
│         post:                                                                                                 │
│           operationId: CreatePet                                                                              │
│           requestBody:                                                                                        │
│             content:                                                                                          │
│               application/json:                                                                               │
│                 schema:                                                                                       │
│                   \$ref: #/components/schemas/NewPet                                                           │
│             required: true                                                                                    │
│           responses:                                                                                          │
│             200:                                                                                              │
│               description: 200 response                                                                       │
│               headers:                                                                                        │
│                 Access-Control-Allow-Origin:                                                                  │
│                   type: string                                                                                │
│               content:                                                                                        │
│                 application/json:                                                                             │
│                   schema:                                                                                     │
│                     \$ref: #/components/schema/NewPetResponse                                                  │
│           x-amazon-apigateway-integration:                                                                    │
│             type: HTTP                                                                                        │
│             httpMethod: POST                                                                                  │
│             uri: http://petstore.execute-api.eu-west-2.amazonaws.com/petstore/pets                            │
│             passthroughBehavior: WHEN_NO_MATCH                                                                │
│             responses:                                                                                        │
│               default:                                                                                        │
│                 statusCode: 200                                                                               │
│                 responseParameters:                                                                           │
│                   method.response.header.Access-Control-Allow-Origin: '*'                                     │
│       /pets/{petId}:                                                                                          │
│         get:                                                                                                  │
│           operationId: GetPet                                                                                 │
│           parameters:                                                                                         │
│             - name: petId                                                                                     │
│               in: path                                                                                        │
│               required: true                                                                                  │
│               schema:                                                                                         │
│                 type: string                                                                                  │
│           responses:                                                                                          │
│             200:                                                                                              │
│               description: 200 response                                                                       │
│               headers:                                                                                        │
│                 Access-Control-Allow-Origin:                                                                  │
│                   type: string                                                                                │
│               content:                                                                                        │
│                 application/json:                                                                             │
│                   schema:                                                                                     │
│                     \$ref: #/components/schema/Pet                                                             │
│           x-amazon-apigateway-integration:                                                                    │
│             type: HTTP                                                                                        │
│             httpMethod: GET                                                                                   │
│             uri: http://petstore.execute-api.eu-west-2.amazonaws.com/petstore/pets/{petId}                    │
│             requestParameters:                                                                                │
│               integration.request.path.petId: method.request.path.petId                                       │
│             passthroughBehavior: WHEN_NO_MATCH                                                                │
│             responses:                                                                                        │
│               default:                                                                                        │
│                 statusCode: 200                                                                               │
│                 responseParameters:                                                                           │
│                   method.response.header.Access-Control-Allow-Origin: '*'                                     │
│         options:                                                                                              │
│           parameters:                                                                                         │
│             - name: petId                                                                                     │
│               in: path                                                                                        │
│               required: true                                                                                  │
│               type: string                                                                                    │
│           responses:                                                                                          │
│             200:                                                                                              │
│               description: 200 response                                                                       │
│               headers:                                                                                        │
│                 Access-Control-Allow-Headers:                                                                 │
│                   type: string                                                                                │
│                 Access-Control-Allow-Methods:                                                                 │
│                   type: string                                                                                │
│                 Access-Control-Allow-Origin:                                                                  │
│                   type: string                                                                                │
│               content:                                                                                        │
│                 application/json:                                                                             │
│                   schema:                                                                                     │
│                     \$ref: #/components/schema/Empty                                                           │
│           x-amazon-apigateway-integration:                                                                    │
│             type: MOCK                                                                                        │
│             requestTemplates:                                                                                 │
│               application/json: {&quot;statusCode&quot;: 200}                                                           │
│             passthroughBehavior: WHEN_NO_MATCH                                                                │
│             responses:                                                                                        │
│               default:                                                                                        │
│                 statusCode: 200                                                                               │
│                 responseParameters:                                                                           │
│                   method.response.header.Access-Control-Allow-Headers: 'Content-Type,X-Amz-Date,Authorizatio… │
│                   method.response.header.Access-Control-Allow-Methods: 'GET,OPTIONS'                          │
│                   method.response.header.Access-Control-Allow-Origin: '*'                                     │
│     components:                                                                                               │
│       schemas:                                                                                                │
│         Empty:                                                                                                │
│           type: object                                                                                        │
│         NewPet:                                                                                               │
│           type: object                                                                                        │
│           properties:                                                                                         │
│             type:                                                                                             │
│               \$ref: #/components/PetType                                                                      │
│             price:                                                                                            │
│               type: number                                                                                    │
│         NewPetResponse:                                                                                       │
│           type: object                                                                                        │
│           properties:                                                                                         │
│             pet:                                                                                              │
│               \$ref: #/components/Pet                                                                          │
│             message:                                                                                          │
│               type: string                                                                                    │
│         Pet:                                                                                                  │
│           type: object                                                                                        │
│           properties:                                                                                         │
│             id:                                                                                               │
│               type: integer                                                                                   │
│             type:                                                                                             │
│               type: string                                                                                    │
│             price:                                                                                            │
│               type: number                                                                                    │
│         Pets:                                                                                                 │
│           type: array                                                                                         │
│           items:                                                                                              │
│             \$ref: #/components/Pet                                                                            │
│         PetType:                                                                                              │
│           type: string                                                                                        │
│           enum:                                                                                               │
│             - &quot;dog&quot;                                                                                           │
│             - &quot;cat&quot;                                                                                           │
│             - &quot;fish&quot;                                                                                          │
│             - &quot;bird&quot;                                                                                          │
│             - &quot;gecko&quot;                                                                                         │
│                                                                                                               │
└───────────────────────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                                          │
├─────────────────────┬────────────────────────────────────────────────────────────────────────────────────────┤
│ APIGateway::RestApi │ PetStore                                                                               │
└─────────────────────┴────────────────────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 APIGateway::RestApi from aws                                                                                │
├───────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: PetStore                                                                                                │
│ managedByUs: Yes                                                                                              │
│ live:                                                                                                         │
│   id: j55ho2k105                                                                                              │
│   name: PetStore                                                                                              │
│   description: Your first API with Amazon API Gateway. This is a sample API that integrates via HTTP with ou… │
│   createdDate: 2021-10-08T19:43:13.000Z                                                                       │
│   apiKeySource: HEADER                                                                                        │
│   endpointConfiguration:                                                                                      │
│     types:                                                                                                    │
│       - "REGIONAL"                                                                                            │
│   tags:                                                                                                       │
│     Name: PetStore                                                                                            │
│     gc-created-by-provider: aws                                                                               │
│     gc-managed-by: grucloud                                                                                   │
│     gc-project-name: @grucloud/example-aws-api-gateway-restapi-lambda                                         │
│     gc-stage: dev                                                                                             │
│   disableExecuteApiEndpoint: false                                                                            │
│   deployments:                                                                                                │
│     - id: msuo33                                                                                              │
│       createdDate: 2021-10-08T19:43:18.000Z                                                                   │
│   schema:                                                                                                     │
│     openapi: 3.0.1                                                                                            │
│     info:                                                                                                     │
│       description: Your first API with Amazon API Gateway. This is a sample API that integrates via HTTP wit… │
│       title: PetStore                                                                                         │
│     paths:                                                                                                    │
│       /:                                                                                                      │
│         get:                                                                                                  │
│           responses:                                                                                          │
│             200:                                                                                              │
│               description: 200 response                                                                       │
│               headers:                                                                                        │
│                 Content-Type:                                                                                 │
│                   type: string                                                                                │
│           x-amazon-apigateway-integration:                                                                    │
│             type: MOCK                                                                                        │
│             requestTemplates:                                                                                 │
│               application/json: {"statusCode": 200}                                                           │
│             passthroughBehavior: WHEN_NO_MATCH                                                                │
│             responses:                                                                                        │
│               default:                                                                                        │
│                 statusCode: 200                                                                               │
│                 responseParameters:                                                                           │
│                   method.response.header.Content-Type: 'text/html'                                            │
│                 responseTemplates:                                                                            │
│                   text/html: &lt;html&gt;                                                                           │
│     &lt;head&gt;                                                                                                    │
│         &lt;style&gt;                                                                                               │
│         body {                                                                                                │
│             color: #333;                                                                                      │
│             font-family: Sans-serif;                                                                          │
│             max-width: 800px;                                                                                 │
│             margin: auto;                                                                                     │
│         }                                                                                                     │
│         &lt;/style&gt;                                                                                              │
│     &lt;/head&gt;                                                                                                   │
│     &lt;body&gt;                                                                                                    │
│         &lt;h1&gt;Welcome to your Pet Store API&lt;/h1&gt;                                                                │
│         &lt;p&gt;                                                                                                   │
│             You have successfully deployed your first API. You are seeing this HTML page because the &lt;code&gt;G… │
│         &lt;/p&gt;                                                                                                  │
│         &lt;p&gt;                                                                                                   │
│             The Pet Store API contains the &lt;code&gt;/pets&lt;/code&gt; and &lt;code&gt;/pets/{petId}&lt;/code&gt; resources. By m… │
│         &lt;/p&gt;                                                                                                  │
│         &lt;p&gt;                                                                                                   │
│             You can use a REST client such as &lt;a href="https://www.getpostman.com/" target="_blank"&gt;Postman&lt;… │
│         &lt;/p&gt;                                                                                                  │
│         &lt;pre&gt;                                                                                                 │
│ {                                                                                                             │
│     "type" : "cat",                                                                                           │
│     "price" : 123.11                                                                                          │
│ }                                                                                                             │
│         &lt;/pre&gt;                                                                                                │
│     &lt;/body&gt;                                                                                                   │
│ &lt;/html&gt;                                                                                                       │
│       /pets:                                                                                                  │
│         get:                                                                                                  │
│           parameters:                                                                                         │
│             - name: page                                                                                      │
│               in: query                                                                                       │
│               required: true                                                                                  │
│               schema:                                                                                         │
│                 type: string                                                                                  │
│             - name: type                                                                                      │
│               in: query                                                                                       │
│               required: true                                                                                  │
│               schema:                                                                                         │
│                 type: string                                                                                  │
│           responses:                                                                                          │
│             200:                                                                                              │
│               description: 200 response                                                                       │
│               headers:                                                                                        │
│                 Access-Control-Allow-Origin:                                                                  │
│                   type: string                                                                                │
│               content:                                                                                        │
│                 application/json:                                                                             │
│                   schema:                                                                                     │
│                     \$ref: #/components/schema/Pets                                                            │
│           x-amazon-apigateway-integration:                                                                    │
│             type: HTTP                                                                                        │
│             httpMethod: GET                                                                                   │
│             uri: http://petstore.execute-api.eu-west-2.amazonaws.com/petstore/pets                            │
│             requestParameters:                                                                                │
│               integration.request.querystring.page: method.request.querystring.page                           │
│               integration.request.querystring.type: method.request.querystring.type                           │
│             passthroughBehavior: WHEN_NO_MATCH                                                                │
│             responses:                                                                                        │
│               default:                                                                                        │
│                 statusCode: 200                                                                               │
│                 responseParameters:                                                                           │
│                   method.response.header.Access-Control-Allow-Origin: '*'                                     │
│         options:                                                                                              │
│           responses:                                                                                          │
│             200:                                                                                              │
│               description: 200 response                                                                       │
│               headers:                                                                                        │
│                 Access-Control-Allow-Headers:                                                                 │
│                   type: string                                                                                │
│                 Access-Control-Allow-Methods:                                                                 │
│                   type: string                                                                                │
│                 Access-Control-Allow-Origin:                                                                  │
│                   type: string                                                                                │
│               content:                                                                                        │
│                 application/json:                                                                             │
│                   schema:                                                                                     │
│                     \$ref: #/components/schema/Empty                                                           │
│           x-amazon-apigateway-integration:                                                                    │
│             type: MOCK                                                                                        │
│             requestTemplates:                                                                                 │
│               application/json: {"statusCode": 200}                                                           │
│             passthroughBehavior: WHEN_NO_MATCH                                                                │
│             responses:                                                                                        │
│               default:                                                                                        │
│                 statusCode: 200                                                                               │
│                 responseParameters:                                                                           │
│                   method.response.header.Access-Control-Allow-Headers: 'Content-Type,X-Amz-Date,Authorizatio… │
│                   method.response.header.Access-Control-Allow-Methods: 'POST,GET,OPTIONS'                     │
│                   method.response.header.Access-Control-Allow-Origin: '*'                                     │
│         post:                                                                                                 │
│           operationId: CreatePet                                                                              │
│           requestBody:                                                                                        │
│             content:                                                                                          │
│               application/json:                                                                               │
│                 schema:                                                                                       │
│                   \$ref: #/components/schemas/NewPet                                                           │
│             required: true                                                                                    │
│           responses:                                                                                          │
│             200:                                                                                              │
│               description: 200 response                                                                       │
│               headers:                                                                                        │
│                 Access-Control-Allow-Origin:                                                                  │
│                   type: string                                                                                │
│               content:                                                                                        │
│                 application/json:                                                                             │
│                   schema:                                                                                     │
│                     \$ref: #/components/schema/NewPetResponse                                                  │
│           x-amazon-apigateway-integration:                                                                    │
│             type: HTTP                                                                                        │
│             httpMethod: POST                                                                                  │
│             uri: http://petstore.execute-api.eu-west-2.amazonaws.com/petstore/pets                            │
│             passthroughBehavior: WHEN_NO_MATCH                                                                │
│             responses:                                                                                        │
│               default:                                                                                        │
│                 statusCode: 200                                                                               │
│                 responseParameters:                                                                           │
│                   method.response.header.Access-Control-Allow-Origin: '*'                                     │
│       /pets/{petId}:                                                                                          │
│         get:                                                                                                  │
│           operationId: GetPet                                                                                 │
│           parameters:                                                                                         │
│             - name: petId                                                                                     │
│               in: path                                                                                        │
│               required: true                                                                                  │
│               schema:                                                                                         │
│                 type: string                                                                                  │
│           responses:                                                                                          │
│             200:                                                                                              │
│               description: 200 response                                                                       │
│               headers:                                                                                        │
│                 Access-Control-Allow-Origin:                                                                  │
│                   type: string                                                                                │
│               content:                                                                                        │
│                 application/json:                                                                             │
│                   schema:                                                                                     │
│                     \$ref: #/components/schema/Pet                                                             │
│           x-amazon-apigateway-integration:                                                                    │
│             type: HTTP                                                                                        │
│             httpMethod: GET                                                                                   │
│             uri: http://petstore.execute-api.eu-west-2.amazonaws.com/petstore/pets/{petId}                    │
│             requestParameters:                                                                                │
│               integration.request.path.petId: method.request.path.petId                                       │
│             passthroughBehavior: WHEN_NO_MATCH                                                                │
│             responses:                                                                                        │
│               default:                                                                                        │
│                 statusCode: 200                                                                               │
│                 responseParameters:                                                                           │
│                   method.response.header.Access-Control-Allow-Origin: '*'                                     │
│         options:                                                                                              │
│           parameters:                                                                                         │
│             - name: petId                                                                                     │
│               in: path                                                                                        │
│               required: true                                                                                  │
│               type: string                                                                                    │
│           responses:                                                                                          │
│             200:                                                                                              │
│               description: 200 response                                                                       │
│               headers:                                                                                        │
│                 Access-Control-Allow-Headers:                                                                 │
│                   type: string                                                                                │
│                 Access-Control-Allow-Methods:                                                                 │
│                   type: string                                                                                │
│                 Access-Control-Allow-Origin:                                                                  │
│                   type: string                                                                                │
│               content:                                                                                        │
│                 application/json:                                                                             │
│                   schema:                                                                                     │
│                     \$ref: #/components/schema/Empty                                                           │
│           x-amazon-apigateway-integration:                                                                    │
│             type: MOCK                                                                                        │
│             requestTemplates:                                                                                 │
│               application/json: {"statusCode": 200}                                                           │
│             passthroughBehavior: WHEN_NO_MATCH                                                                │
│             responses:                                                                                        │
│               default:                                                                                        │
│                 statusCode: 200                                                                               │
│                 responseParameters:                                                                           │
│                   method.response.header.Access-Control-Allow-Headers: 'Content-Type,X-Amz-Date,Authorizatio… │
│                   method.response.header.Access-Control-Allow-Methods: 'GET,OPTIONS'                          │
│                   method.response.header.Access-Control-Allow-Origin: '*'                                     │
│     components:                                                                                               │
│       schemas:                                                                                                │
│         Empty:                                                                                                │
│           type: object                                                                                        │
│         NewPet:                                                                                               │
│           type: object                                                                                        │
│           properties:                                                                                         │
│             type:                                                                                             │
│               \$ref: #/components/PetType                                                                      │
│             price:                                                                                            │
│               type: number                                                                                    │
│         NewPetResponse:                                                                                       │
│           type: object                                                                                        │
│           properties:                                                                                         │
│             pet:                                                                                              │
│               \$ref: #/components/Pet                                                                          │
│             message:                                                                                          │
│               type: string                                                                                    │
│         Pet:                                                                                                  │
│           type: object                                                                                        │
│           properties:                                                                                         │
│             id:                                                                                               │
│               type: integer                                                                                   │
│             type:                                                                                             │
│               type: string                                                                                    │
│             price:                                                                                            │
│               type: number                                                                                    │
│         Pets:                                                                                                 │
│           type: array                                                                                         │
│           items:                                                                                              │
│             \$ref: #/components/Pet                                                                            │
│         PetType:                                                                                              │
│           type: string                                                                                        │
│           enum:                                                                                               │
│             - "dog"                                                                                           │
│             - "cat"                                                                                           │
│             - "fish"                                                                                          │
│             - "bird"                                                                                          │
│             - "gecko"                                                                                         │
│                                                                                                               │
└───────────────────────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                                          │
├─────────────────────┬────────────────────────────────────────────────────────────────────────────────────────┤
│ APIGateway::RestApi │ PetStore                                                                               │
└─────────────────────┴────────────────────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
