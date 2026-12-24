// docs/Providers/AWS/resources/S3/Bucket.md
var frontmatter = {
	"id": "Bucket",
	"title": "Bucket"
};
var toc = { "children": [
	{
		"value": "Bucket Attributes",
		"id": "bucket-attributes",
		"level": 2,
		"children": [
			{
				"value": "Basic",
				"id": "basic",
				"level": 3,
				"children": []
			},
			{
				"value": "Acceleration",
				"id": "acceleration",
				"level": 3,
				"children": []
			},
			{
				"value": "CORS",
				"id": "cors",
				"level": 3,
				"children": []
			},
			{
				"value": "Encryption",
				"id": "encryption",
				"level": 3,
				"children": []
			},
			{
				"value": "Lifecycle",
				"id": "lifecycle",
				"level": 3,
				"children": []
			},
			{
				"value": "Logging",
				"id": "logging",
				"level": 3,
				"children": []
			},
			{
				"value": "Notification",
				"id": "notification",
				"level": 3,
				"children": [{
					"value": "Notification for SNS",
					"id": "notification-for-sns",
					"level": 4,
					"children": []
				}, {
					"value": "Notification for Lambda Function",
					"id": "notification-for-lambda-function",
					"level": 4,
					"children": []
				}]
			},
			{
				"value": "Policy",
				"id": "policy",
				"level": 3,
				"children": []
			},
			{
				"value": "Replication",
				"id": "replication",
				"level": 3,
				"children": []
			},
			{
				"value": "Request Payment",
				"id": "request-payment",
				"level": 3,
				"children": []
			},
			{
				"value": "Tags",
				"id": "tags",
				"level": 3,
				"children": []
			},
			{
				"value": "Versioning",
				"id": "versioning",
				"level": 3,
				"children": []
			},
			{
				"value": "Static Website",
				"id": "static-website",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "Examples Code",
		"id": "examples-code",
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	},
	{
		"value": "AWS CLI",
		"id": "aws-cli",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="bucket">Bucket</h1>
<p>Manages <a href="https://docs.aws.amazon.com/s3/index.html">S3 Buckets</a></p>
<h2 id="bucket-attributes">Bucket Attributes</h2>
<h3 id="basic">Basic</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  { type: &quot;Bucket&quot;, group: &quot;S3&quot;, name: &quot;yourgloballyuniquebucketnamehere&quot; },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  { <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>, <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"yourgloballyuniquebucketnamehere"</span> },
];
</code></pre>
<h3 id="acceleration">Acceleration</h3>
<p>Enable or disable the bucket acceleration.</p>
<p>See the <a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/interfaces/putbucketaccelerateconfigurationcommandinput.html">AccelerateConfiguration properties page</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,
    properties: () => ({
      Name: &quot;yourgloballyuniquebucketnamehere&quot;,
      AccelerateConfiguration: {
        Status: &quot;Enabled&quot;,
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"yourgloballyuniquebucketnamehere"</span>,
      <span class="hljs-title class_">AccelerateConfiguration</span>: {
        <span class="hljs-title class_">Status</span>: <span class="hljs-string">"Enabled"</span>,
      },
    }),
  },
];
</code></pre>
<h3 id="cors">CORS</h3>
<p>Set the CORS configuration for this bucket.</p>
<p>See the
<a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/interfaces/putbucketcorscommandinput.html">CORSConfiguration properties page</a> for a full list of supported options.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,
    properties: () => ({
      Name: &quot;yourgloballyuniquebucketnamehere&quot;,
      CORSConfiguration: {
        CORSRules: [
          {
            AllowedHeaders: [&quot;Authorization&quot;],
            AllowedMethods: [&quot;GET&quot;],
            AllowedOrigins: [&quot;*&quot;],
            MaxAgeSeconds: 3000,
          },
        ],
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"yourgloballyuniquebucketnamehere"</span>,
      <span class="hljs-title class_">CORSConfiguration</span>: {
        <span class="hljs-title class_">CORSRules</span>: [
          {
            <span class="hljs-title class_">AllowedHeaders</span>: [<span class="hljs-string">"Authorization"</span>],
            <span class="hljs-title class_">AllowedMethods</span>: [<span class="hljs-string">"GET"</span>],
            <span class="hljs-title class_">AllowedOrigins</span>: [<span class="hljs-string">"*"</span>],
            <span class="hljs-title class_">MaxAgeSeconds</span>: <span class="hljs-number">3000</span>,
          },
        ],
      },
    }),
  },
];
</code></pre>
<h3 id="encryption">Encryption</h3>
<p>Set the encryption configuration for this bucket.</p>
<p>See the
<a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/interfaces/putbucketencryptioncommandinput.html">ServerSideEncryptionConfiguration properties page</a> for a full list of supported options.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,
    properties: () => ({
      Name: &quot;yourgloballyuniquebucketnamehere&quot;,
      ServerSideEncryptionConfiguration: {
        Rules: [
          {
            ApplyServerSideEncryptionByDefault: {
              SSEAlgorithm: &quot;AES256&quot;,
            },
          },
        ],
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"yourgloballyuniquebucketnamehere"</span>,
      <span class="hljs-title class_">ServerSideEncryptionConfiguration</span>: {
        <span class="hljs-title class_">Rules</span>: [
          {
            <span class="hljs-title class_">ApplyServerSideEncryptionByDefault</span>: {
              <span class="hljs-title class_">SSEAlgorithm</span>: <span class="hljs-string">"AES256"</span>,
            },
          },
        ],
      },
    }),
  },
];
</code></pre>
<h3 id="lifecycle">Lifecycle</h3>
<p>Enable or disable the bucket lifecycle.</p>
<p>See the <a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/interfaces/putbucketlifecycleconfigurationcommandinput.html">LifecycleConfiguration properties page</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,
    properties: () => ({
      Name: &quot;yourgloballyuniquebucketnamehere&quot;,
      LifecycleConfiguration: {
        Rules: [
          {
            Expiration: {
              Days: 3650,
            },
            Filter: {
              Prefix: &quot;documents/&quot;,
            },
            ID: &quot;TestOnly&quot;,
            Status: &quot;Enabled&quot;,
            Transitions: [
              {
                Days: 365,
                StorageClass: &quot;GLACIER&quot;,
              },
            ],
          },
        ],
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"yourgloballyuniquebucketnamehere"</span>,
      <span class="hljs-title class_">LifecycleConfiguration</span>: {
        <span class="hljs-title class_">Rules</span>: [
          {
            <span class="hljs-title class_">Expiration</span>: {
              <span class="hljs-title class_">Days</span>: <span class="hljs-number">3650</span>,
            },
            <span class="hljs-title class_">Filter</span>: {
              <span class="hljs-title class_">Prefix</span>: <span class="hljs-string">"documents/"</span>,
            },
            <span class="hljs-attr">ID</span>: <span class="hljs-string">"TestOnly"</span>,
            <span class="hljs-title class_">Status</span>: <span class="hljs-string">"Enabled"</span>,
            <span class="hljs-title class_">Transitions</span>: [
              {
                <span class="hljs-title class_">Days</span>: <span class="hljs-number">365</span>,
                <span class="hljs-title class_">StorageClass</span>: <span class="hljs-string">"GLACIER"</span>,
              },
            ],
          },
        ],
      },
    }),
  },
];
</code></pre>
<h3 id="logging">Logging</h3>
<p>Enable logging of one bucket to another.</p>
<p>See <a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/interfaces/putbucketloggingcommandinput.html">BucketLoggingStatus</a> for as full list of properties.</p>
<blockquote>
<p>The destination bucket must have its <em>ACL</em> set to <em>log-delivery-write</em>.</p>
</blockquote>
<pre><code class="language-js hljs" data-code="const bucketLogDestination = \`yourgloballyuniquebucketnamehere-log-destination\`;

exports.createResources = () => [
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,
    properties: () => ({
      Name: bucketLogDestination,
      ACL: &quot;log-delivery-write&quot;,
    }),
  },
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,
    properties: () => ({
      Name: &quot;yourgloballyuniquebucketnamehere&quot;,
      BucketLoggingStatus: {
        LoggingEnabled: {
          TargetBucket: bucketLogDestination,
          TargetPrefix: &quot;MyBucketLogs/&quot;,
          TargetGrants: [
            {
              Grantee: {
                Type: &quot;Group&quot;,
                URI: &quot;http://acs.amazonaws.com/groups/global/AllUsers&quot;,
              },
              Permission: &quot;READ&quot;,
            },
          ],
        },
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-keyword">const</span> bucketLogDestination = <span class="hljs-string">\`yourgloballyuniquebucketnamehere-log-destination\`</span>;

<span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: bucketLogDestination,
      <span class="hljs-attr">ACL</span>: <span class="hljs-string">"log-delivery-write"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"yourgloballyuniquebucketnamehere"</span>,
      <span class="hljs-title class_">BucketLoggingStatus</span>: {
        <span class="hljs-title class_">LoggingEnabled</span>: {
          <span class="hljs-title class_">TargetBucket</span>: bucketLogDestination,
          <span class="hljs-title class_">TargetPrefix</span>: <span class="hljs-string">"MyBucketLogs/"</span>,
          <span class="hljs-title class_">TargetGrants</span>: [
            {
              <span class="hljs-title class_">Grantee</span>: {
                <span class="hljs-title class_">Type</span>: <span class="hljs-string">"Group"</span>,
                <span class="hljs-attr">URI</span>: <span class="hljs-string">"http://acs.amazonaws.com/groups/global/AllUsers"</span>,
              },
              <span class="hljs-title class_">Permission</span>: <span class="hljs-string">"READ"</span>,
            },
          ],
        },
      },
    }),
  },
];
</code></pre>
<h3 id="notification">Notification</h3>
<p>Set the notification configuration for this bucket.</p>
<p>See the
<a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/interfaces/putbucketnotificationconfigurationcommandinput.html">NotificationConfiguration properties page</a> for a full list of supported options.</p>
<h4 id="notification-for-sns">Notification for SNS</h4>
<pre><code class="language-js hljs" data-code="const topicId = &quot;123456789012&quot;;

exports.createResources = () => [
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,
    properties: () => ({
      Name: &quot;yourgloballyuniquebucketnamehere&quot;,
      NotificationConfiguration: {
        TopicConfigurations: [
          {
            Events: [&quot;s3:ObjectCreated:*&quot;],
            TopicArn: \`arn:aws:sns:us-west-2:\${topicId}:s3-notification-topic\`,
          },
        ],
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-keyword">const</span> topicId = <span class="hljs-string">"123456789012"</span>;

<span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"yourgloballyuniquebucketnamehere"</span>,
      <span class="hljs-title class_">NotificationConfiguration</span>: {
        <span class="hljs-title class_">TopicConfigurations</span>: [
          {
            <span class="hljs-title class_">Events</span>: [<span class="hljs-string">"s3:ObjectCreated:*"</span>],
            <span class="hljs-title class_">TopicArn</span>: <span class="hljs-string">\`arn:aws:sns:us-west-2:<span class="hljs-subst">\${topicId}</span>:s3-notification-topic\`</span>,
          },
        ],
      },
    }),
  },
];
</code></pre>
<h4 id="notification-for-lambda-function">Notification for Lambda Function</h4>
<pre><code class="language-js hljs" data-code="const bucketName = &quot;yourgloballyuniquebucketnamehere&quot;;
const lambdaFunctionArn = &quot;123456789012&quot;;

exports.createResources = () => [
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,
    properties: () => ({
      Name: &quot;yourgloballyuniquebucketnamehere&quot;,
      NotificationConfiguration: {
        LambdaFunctionConfigurations: [
          {
            Events: [&quot;s3:ObjectCreated&quot;],
            LambdaFunctionArn,
          },
        ],
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-keyword">const</span> bucketName = <span class="hljs-string">"yourgloballyuniquebucketnamehere"</span>;
<span class="hljs-keyword">const</span> lambdaFunctionArn = <span class="hljs-string">"123456789012"</span>;

<span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"yourgloballyuniquebucketnamehere"</span>,
      <span class="hljs-title class_">NotificationConfiguration</span>: {
        <span class="hljs-title class_">LambdaFunctionConfigurations</span>: [
          {
            <span class="hljs-title class_">Events</span>: [<span class="hljs-string">"s3:ObjectCreated"</span>],
            <span class="hljs-title class_">LambdaFunctionArn</span>,
          },
        ],
      },
    }),
  },
];
</code></pre>
<h3 id="policy">Policy</h3>
<p>Set the policy configuration for this bucket.</p>
<p>See the
<a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/interfaces/putbucketpolicycommandinput.html">Policy properties page</a> for a full list of supported options.</p>
<pre><code class="language-js hljs" data-code="const bucketName = &quot;yourgloballyuniquebucketnamehere&quot;;

exports.createResources = () => [
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,
    properties: () => ({
      Name: bucketName,
      Policy: {
        Version: &quot;2012-10-17&quot;,
        Statement: [
          {
            Sid: &quot;IPAllow&quot;,
            Effect: &quot;Deny&quot;,
            Principal: &quot;*&quot;,
            Action: &quot;s3:*&quot;,
            Resource: \`arn:aws:s3:::\${bucketName}/*\`,
            Condition: {
              IpAddress: { &quot;aws:SourceIp&quot;: &quot;8.8.8.8/32&quot; },
            },
          },
        ],
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-keyword">const</span> bucketName = <span class="hljs-string">"yourgloballyuniquebucketnamehere"</span>;

<span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: bucketName,
      <span class="hljs-title class_">Policy</span>: {
        <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2012-10-17"</span>,
        <span class="hljs-title class_">Statement</span>: [
          {
            <span class="hljs-title class_">Sid</span>: <span class="hljs-string">"IPAllow"</span>,
            <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Deny"</span>,
            <span class="hljs-title class_">Principal</span>: <span class="hljs-string">"*"</span>,
            <span class="hljs-title class_">Action</span>: <span class="hljs-string">"s3:*"</span>,
            <span class="hljs-title class_">Resource</span>: <span class="hljs-string">\`arn:aws:s3:::<span class="hljs-subst">\${bucketName}</span>/*\`</span>,
            <span class="hljs-title class_">Condition</span>: {
              <span class="hljs-title class_">IpAddress</span>: { <span class="hljs-string">"aws:SourceIp"</span>: <span class="hljs-string">"8.8.8.8/32"</span> },
            },
          },
        ],
      },
    }),
  },
];
</code></pre>
<h3 id="replication">Replication</h3>
<p>Set the replication configuration for this bucket.</p>
<p>See the
<a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/interfaces/putbucketreplicationcommandinput.html">ReplicationConfiguration properties page</a> for a full list of supported options.</p>
<pre><code class="language-js hljs" data-code="const bucketName = &quot;yourgloballyuniquebucketnamehere&quot;;
const iamUser = &quot;1233445&quot;;

exports.createResources = () => [
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,
    properties: () => ({
      Name: bucketName,
      ReplicationConfiguration: {
        Role: \`arn:aws:iam::\${iamUser}:role/examplerole\`,
        Rules: [
          {
            Destination: {
              Bucket: &quot;arn:aws:s3:::destinationbucket&quot;,
              StorageClass: &quot;STANDARD&quot;,
            },
            Prefix: &quot;&quot;,
            Status: &quot;Enabled&quot;,
          },
        ],
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-keyword">const</span> bucketName = <span class="hljs-string">"yourgloballyuniquebucketnamehere"</span>;
<span class="hljs-keyword">const</span> iamUser = <span class="hljs-string">"1233445"</span>;

<span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: bucketName,
      <span class="hljs-title class_">ReplicationConfiguration</span>: {
        <span class="hljs-title class_">Role</span>: <span class="hljs-string">\`arn:aws:iam::<span class="hljs-subst">\${iamUser}</span>:role/examplerole\`</span>,
        <span class="hljs-title class_">Rules</span>: [
          {
            <span class="hljs-title class_">Destination</span>: {
              <span class="hljs-title class_">Bucket</span>: <span class="hljs-string">"arn:aws:s3:::destinationbucket"</span>,
              <span class="hljs-title class_">StorageClass</span>: <span class="hljs-string">"STANDARD"</span>,
            },
            <span class="hljs-title class_">Prefix</span>: <span class="hljs-string">""</span>,
            <span class="hljs-title class_">Status</span>: <span class="hljs-string">"Enabled"</span>,
          },
        ],
      },
    }),
  },
];
</code></pre>
<h3 id="request-payment">Request Payment</h3>
<p>Set the request payment option for this bucket.</p>
<p>See the
<a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/interfaces/putbucketrequestpaymentcommandinput.html">RequestPaymentConfiguration properties page</a> for a full list of supported options.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,

    properties: () => ({
      Name: bucketName,
      RequestPaymentConfiguration: { Payer: &quot;Requester&quot; },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,

    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: bucketName,
      <span class="hljs-title class_">RequestPaymentConfiguration</span>: { <span class="hljs-title class_">Payer</span>: <span class="hljs-string">"Requester"</span> },
    }),
  },
];
</code></pre>
<h3 id="tags">Tags</h3>
<p>Set bucket tags.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,
    properties: () => ({
      Name: bucketName,
      Tags: [
        {
          Key: &quot;Key1&quot;,
          Value: &quot;Value1&quot;,
        },
        {
          Key: &quot;Key2&quot;,
          Value: &quot;Value2&quot;,
        },
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: bucketName,
      <span class="hljs-title class_">Tags</span>: [
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"Key1"</span>,
          <span class="hljs-title class_">Value</span>: <span class="hljs-string">"Value1"</span>,
        },
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"Key2"</span>,
          <span class="hljs-title class_">Value</span>: <span class="hljs-string">"Value2"</span>,
        },
      ],
    }),
  },
];
</code></pre>
<h3 id="versioning">Versioning</h3>
<p>Enable or disable the bucket versioning.</p>
<p>See the <a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/interfaces/putbucketversioningcommandinput.html">VersioningConfiguration properties page</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,
    properties: () => ({
      Name: bucketName,
      VersioningConfiguration: {
        MFADelete: &quot;Disabled&quot;,
        Status: &quot;Enabled&quot;,
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: bucketName,
      <span class="hljs-title class_">VersioningConfiguration</span>: {
        <span class="hljs-title class_">MFADelete</span>: <span class="hljs-string">"Disabled"</span>,
        <span class="hljs-title class_">Status</span>: <span class="hljs-string">"Enabled"</span>,
      },
    }),
  },
];
</code></pre>
<h3 id="static-website">Static Website</h3>
<p>Set the S3 bucket as a website.</p>
<p>See the
<a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/interfaces/putbucketwebsitecommandinput.html">WebsiteConfiguration properties page</a> for a full list of supported options.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Bucket&quot;,
    group: &quot;S3&quot;,
    properties: () => ({
      Name: bucketName,
      ACL: &quot;public-read&quot;,
      WebsiteConfiguration: {
        ErrorDocument: {
          Key: &quot;error.html&quot;,
        },
        IndexDocument: {
          Suffix: &quot;index.html&quot;,
        },
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Bucket"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"S3"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: bucketName,
      <span class="hljs-attr">ACL</span>: <span class="hljs-string">"public-read"</span>,
      <span class="hljs-title class_">WebsiteConfiguration</span>: {
        <span class="hljs-title class_">ErrorDocument</span>: {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"error.html"</span>,
        },
        <span class="hljs-title class_">IndexDocument</span>: {
          <span class="hljs-title class_">Suffix</span>: <span class="hljs-string">"index.html"</span>,
        },
      },
    }),
  },
];
</code></pre>
<h2 id="examples-code">Examples Code</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/S3/s3/">S3 simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CodePipeline/code-pipeline-ecr">CodePipeline code-pipeline-ecr</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudTrail/cloudtrail-simple">CloudTrail simple example</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-s3/interfaces/createbucketcommandinput.html">CreateBucketCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Lambda/Function.md">Lambda Function</a></li>
<li><a href="../SNS/Topic.md">SNS Topic</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../Backup/ReportPlan.md">Backup Report Plan</a></li>
<li><a href="../CloudFront/Distribution.md">CloudFront Distribution</a></li>
<li><a href="../CloudFront/OriginAccessIdentity.md">CloudFront Origin Access Identity</a></li>
<li><a href="../CloudFront/Distribution.md">CloudFront Distribution</a></li>
<li><a href="../CloudTrail/Trail.md">CloudTrail Trail</a></li>
<li><a href="../CodePipeline/Pipeline.md">CodePipeline Pipeline</a></li>
<li><a href="../Config/DeliveryChannel.md">Config Delivery Channel</a></li>
<li><a href="../Config/ConformancePack.md">Config Conformance Pack</a></li>
<li><a href="../EC2/FlowLogs.md">EC2 Flow Logs</a></li>
<li><a href="../GlobalAccelerator/Accelerator.md">GlobalAccelerator Accelerator</a></li>
<li><a href="../Lambda/Function.md">Lambda Function</a></li>
<li><a href="../MQ/Broker.md">MQ Broker</a></li>
<li><a href="../MSK/ClusterV2.md">MSK ClusterV2</a></li>
<li><a href="../NetworkFirewall/LoggingConfiguration.md">NetworkFirewall Logging Configuration</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t S3::Bucket
" style="position: relative;">gc l -t S3::Bucket
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 9 S3::Bucket from aws                                                     │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-cors                                                       │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-cors                                                     │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-cors                                                │
│   CORSConfiguration:                                                      │
│     CORSRules:                                                            │
│       -                                                                   │
│         AllowedHeaders:                                                   │
│           - &quot;Authorization&quot;                                               │
│         AllowedMethods:                                                   │
│           - &quot;GET&quot;                                                         │
│         AllowedOrigins:                                                   │
│           - &quot;*&quot;                                                           │
│         MaxAgeSeconds: 3000                                               │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-encryption                                                 │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-encryption                                               │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-encryption                                          │
│   ServerSideEncryptionConfiguration:                                      │
│     Rules:                                                                │
│       - ApplyServerSideEncryptionByDefault:                               │
│           SSEAlgorithm: AES256                                            │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-lifecycleconfiguration                                     │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-lifecycleconfiguration                                   │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-lifecycleconfiguration                              │
│   LifecycleConfiguration:                                                 │
│     Rules:                                                                │
│       - Expiration:                                                       │
│           Days: 3650                                                      │
│         ID: TestOnly                                                      │
│         Filter:                                                           │
│           Prefix: documents/                                              │
│         Status: Enabled                                                   │
│         Transitions:                                                      │
│           -                                                               │
│             Days: 365                                                     │
│             StorageClass: GLACIER                                         │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-log-destination                                            │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-log-destination                                          │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-log-destination                                     │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-policy                                                     │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-policy                                                   │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-policy                                              │
│   Policy:                                                                 │
│     Version: 2012-10-17                                                   │
│     Statement:                                                            │
│       - Sid: IPAllow                                                      │
│         Effect: Deny                                                      │
│         Principal: *                                                      │
│         Action: s3:*                                                      │
│         Resource: arn:aws:s3:::grucloud-policy/*                          │
│         Condition:                                                        │
│           IpAddress:                                                      │
│             aws:SourceIp: 8.8.8.8/32                                      │
│   PolicyStatus:                                                           │
│     IsPublic: false                                                       │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-request-payment                                            │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-request-payment                                          │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-request-payment                                     │
│   RequestPaymentConfiguration:                                            │
│     Payer: Requester                                                      │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-tag                                                        │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-tag                                                      │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Key1                                                           │
│       Value: Value1                                                       │
│     - Key: Key2                                                           │
│       Value: Value2                                                       │
│     - Key: Name                                                           │
│       Value: grucloud-tag                                                 │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-test-basic.txt                                             │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-test-basic.txt                                           │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-test-basic.txt                                      │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-website                                                    │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-website                                                  │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-website                                             │
│   WebsiteConfiguration:                                                   │
│     ErrorDocument:                                                        │
│       Key: error.html                                                     │
│     IndexDocument:                                                        │
│       Suffix: index.html                                                  │
│   ACL: public-read                                                        │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────┬─────────────────────────────────────────────────────────────┤
│ S3::Bucket │ grucloud-cors                                               │
│            │ grucloud-encryption                                         │
│            │ grucloud-lifecycleconfiguration                             │
│            │ grucloud-log-destination                                    │
│            │ grucloud-policy                                             │
│            │ grucloud-request-payment                                    │
│            │ grucloud-tag                                                │
│            │ grucloud-test-basic.txt                                     │
│            │ grucloud-website                                            │
└────────────┴─────────────────────────────────────────────────────────────┘
9 resources, 1 type, 1 provider
Command &quot;gc l -t Bucket&quot; executed in 17s, 97 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 9 S3::Bucket from aws                                                     │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-cors                                                       │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-cors                                                     │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-cors                                                │
│   CORSConfiguration:                                                      │
│     CORSRules:                                                            │
│       -                                                                   │
│         AllowedHeaders:                                                   │
│           - "Authorization"                                               │
│         AllowedMethods:                                                   │
│           - "GET"                                                         │
│         AllowedOrigins:                                                   │
│           - "*"                                                           │
│         MaxAgeSeconds: 3000                                               │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-encryption                                                 │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-encryption                                               │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-encryption                                          │
│   ServerSideEncryptionConfiguration:                                      │
│     Rules:                                                                │
│       - ApplyServerSideEncryptionByDefault:                               │
│           SSEAlgorithm: AES256                                            │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-lifecycleconfiguration                                     │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-lifecycleconfiguration                                   │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-lifecycleconfiguration                              │
│   LifecycleConfiguration:                                                 │
│     Rules:                                                                │
│       - Expiration:                                                       │
│           Days: 3650                                                      │
│         ID: TestOnly                                                      │
│         Filter:                                                           │
│           Prefix: documents/                                              │
│         Status: Enabled                                                   │
│         Transitions:                                                      │
│           -                                                               │
│             Days: 365                                                     │
│             StorageClass: GLACIER                                         │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-log-destination                                            │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-log-destination                                          │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-log-destination                                     │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-policy                                                     │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-policy                                                   │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-policy                                              │
│   Policy:                                                                 │
│     Version: 2012-10-17                                                   │
│     Statement:                                                            │
│       - Sid: IPAllow                                                      │
│         Effect: Deny                                                      │
│         Principal: *                                                      │
│         Action: s3:*                                                      │
│         Resource: arn:aws:s3:::grucloud-policy/*                          │
│         Condition:                                                        │
│           IpAddress:                                                      │
│             aws:SourceIp: 8.8.8.8/32                                      │
│   PolicyStatus:                                                           │
│     IsPublic: false                                                       │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-request-payment                                            │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-request-payment                                          │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-request-payment                                     │
│   RequestPaymentConfiguration:                                            │
│     Payer: Requester                                                      │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-tag                                                        │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-tag                                                      │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Key1                                                           │
│       Value: Value1                                                       │
│     - Key: Key2                                                           │
│       Value: Value2                                                       │
│     - Key: Name                                                           │
│       Value: grucloud-tag                                                 │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-test-basic.txt                                             │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-test-basic.txt                                           │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-test-basic.txt                                      │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: grucloud-website                                                    │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Name: grucloud-website                                                  │
│   CreationDate: 2022-08-05T22:42:49.000Z                                  │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: @grucloud/example-aws-s3                                     │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: grucloud-website                                             │
│   WebsiteConfiguration:                                                   │
│     ErrorDocument:                                                        │
│       Key: error.html                                                     │
│     IndexDocument:                                                        │
│       Suffix: index.html                                                  │
│   ACL: public-read                                                        │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────┬─────────────────────────────────────────────────────────────┤
│ S3::Bucket │ grucloud-cors                                               │
│            │ grucloud-encryption                                         │
│            │ grucloud-lifecycleconfiguration                             │
│            │ grucloud-log-destination                                    │
│            │ grucloud-policy                                             │
│            │ grucloud-request-payment                                    │
│            │ grucloud-tag                                                │
│            │ grucloud-test-basic.txt                                     │
│            │ grucloud-website                                            │
└────────────┴─────────────────────────────────────────────────────────────┘
9 resources, 1 type, 1 provider
Command "gc l -t Bucket" executed in 17s, 97 MB
</code></pre>
<h2 id="aws-cli">AWS CLI</h2>
<p>List the S3 buckets for the current account:</p>
<pre><code data-code="aws s3 ls
" class="hljs" style="position: relative;">aws s3 ls
</code></pre>
<p>Remove the bucket and all its content:</p>
<pre><code data-code="aws s3 rb --force s3://yourbucketnamehere
" class="hljs" style="position: relative;">aws s3 rb --force s3://yourbucketnamehere
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
