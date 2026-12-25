// The directories which are never searched, and the examples which cannot run in any account
export const EXCLUDED = [
  "node_modules",
  "artifacts",
  "empty",
  "certificate",
  "appflow-redshift",

  "amplify-nextjs",
  "amplify_cognito_apigateway_lambda_envvariables", // Github token expires quickly
  "private-apigw-lambda-cdk", //  Too slow"

  "appstream-stack",
  "appstream-simple", // need to create an S3 object
  "backup-simple", //UpdateGlobalSettings AccessDeniedException: Insufficient privileges to perform this action.
  "directory-service-microsoft-ad", // multi account
  "globalcluster", // Too slow
  "msk-lambda-cdk", //  Too slow
  "transfer-ftps-s3", //TODO  create Transfer::Server Certificate type not supported
  "eks-workshop",
  "organisations-policy",
  "account-bulk",
  // Route53Domain only on main account
  "identity-provider",
  "apigw-mutualtls-lambda",
  "eks-load-balancer",
  "lightsail-wordpress",
  "route53-delegation-set",
  "lambda-vpc-interface-endpoints-secrets-manager", // slow
  // Bugs
  "memorydb-parameter-group-default", // "Subnets: [subnet-08ff91f6dbe67999c] are not in a supported availability zone. Supported availability zones are [us-east-1c, us-east-1d, us-east-1b]."
  "subscription-filter", // Could not execute the lambda function. Make sure you have given CloudWatch Logs permission to execute your function.
  "lake-formation", // "Insufficient Lake Formation permission(s): Required Create Tag on Catalog",
  "apprunner-github",
  "apprunner-leaderboard",
  "apprunner-simple",
  "apprunner-ngnix",
  "apprunner-secrets-manager",
  "retail-store-sample-app",
  "cloudfront-lambda-edge-cdk-python", // TODO
  "cloudfront-le-apigw-cdk", // TODO
  "cloudfront-lambda-url-java", //  Too slow
  "elemental-mediaconnect-medialive-mediapackage",
  "elemental-medialive-mediapackage-cdk-ts",
  "elemental-mediapackage-cloudfront-cdk-ts",
  "xray-lambdalayers-cdk-python",
  "lambda-layer-terraform",
  "redshift-simple", // uses Organisation, use the default profile
  "cognito-restapi-vpclink",
  "apigw-http-eventbridge-terraform",
  "s3-storage-lens", // Bug in the aws sdk js
  "eventbridge-codebuild-sns", // S3 "AccessDenied: Access Denied"
  "eventbridge-sfn-terraform",
  "cloudwatch-logs-subscription-lambda-cdk", //SubscriptionFilter: "Could not execute the lambda function. Make sure you have given CloudWatch Logs permission to execute your function.",
  "dynamodb-kinesis", // Table is not in a valid state to enable Kinesis Streaming Destination: KinesisStreamingDestination must be ACTIVE to perform DISABLE operation.
  "ec2-credit", // "This account cannot launch T2 instances with Unlimited enabled. Please contact AWS Support to enable this feature.",
  "fsx-openzfs", // Volume "1 validation error detected: Value null at 'openZFSConfiguration.parentVolumeId' failed to satisfy constraint: Member must not be null",
  "s3-object-lambda", //TODO
  "s3-s3-replication-cdk", //TODO
  "graphql",
  "auth0", //run as default profile due to certificate
  "http-lambda", //run as default profile due to certificate
  "load-balancer",
  "cloudfront-distribution",
  "website-https",
  "detective-simple",
  "cost-explorer-simple",
  "docker", // TODO move docker dir out of the example
  "kops",
  "aws-samples",
  "aws-cdk-examples",
  "terraform-backend-s3-dynamodb",
  "verified-access-simple",
  "kms-replica-key",
  "config-simple",
  "config-organization-custom-rule",
  "s3-multiregion-accesspoint",
  "cloud-wan",
  "next-sst-grucloud",
];

// The groups of examples which only run with --expensive
export const EXPENSIVE = [
  "CloudHSMv2",
  "DAX",
  "DMS",
  "DataSync",
  "DirectConnect",
  "DocDB",
  "DocDBElastic",
  "EMR",
  "EMRServerless",
  "ElastiCache",
  "FSx",
  "Kendra",
  "MQ",
  "MSK",
  "MWAA",
  "MemoryDB",
  "Neptune",
  "NetworkFirewall",
  "OpenSearch",
  "OpenSearchServerless",
  "RDS",
  "Redshift",
  "RedshiftServerless",
  "Route53RecoveryControlConfig",
  "Route53RecoveryReadiness",
  "SageMaker",
  "Transfer",
  "VpcLattice",
  "WAFv2",
  "WorkSpaces",
];
