// docs/Providers/AWS/resources/AwsResources.md
var frontmatter = {
	"id": "ResourcesList",
	"title": "Resources List"
};
var toc = { "children": [] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="resources-list">Resources List</h1>
<p>List of 785 resources in 157 services for provider aws:</p>
<ul>
<li>AccessAnalyzer:
<a href="./AccessAnalyzer/Analyzer.md">Analyzer</a>, <a href="./AccessAnalyzer/ArchiveRule.md">ArchiveRule</a></li>
<li>Account:
<a href="./Account/AlternateAccount.md">AlternateAccount</a>, <a href="./Account/ContactInformation.md">ContactInformation</a></li>
<li>ACM:
<a href="./ACM/Certificate.md">Certificate</a></li>
<li>ACMPCA:
<a href="./ACMPCA/CertificateAuthority.md">CertificateAuthority</a>, <a href="./ACMPCA/Permission.md">Permission</a>, <a href="./ACMPCA/Policy.md">Policy</a></li>
<li>Amplify:
<a href="./Amplify/App.md">App</a>, <a href="./Amplify/BackendEnvironment.md">BackendEnvironment</a>, <a href="./Amplify/Branch.md">Branch</a>, <a href="./Amplify/DomainAssociation.md">DomainAssociation</a>, <a href="./Amplify/Webhook.md">Webhook</a></li>
<li>APIGateway:
<a href="./APIGateway/Account.md">Account</a>, <a href="./APIGateway/ApiKey.md">ApiKey</a>, <a href="./APIGateway/Authorizer.md">Authorizer</a>, <a href="./APIGateway/ClientCertificate.md">ClientCertificate</a>, <a href="./APIGateway/RestApi.md">RestApi</a>, <a href="./APIGateway/RestApiPolicy.md">RestApiPolicy</a>, <a href="./APIGateway/RequestValidator.md">RequestValidator</a>, <a href="./APIGateway/Stage.md">Stage</a>, <a href="./APIGateway/UsagePlan.md">UsagePlan</a>, <a href="./APIGateway/UsagePlanKey.md">UsagePlanKey</a></li>
<li>ApiGatewayV2:
<a href="./ApiGatewayV2/Api.md">Api</a>, <a href="./ApiGatewayV2/ApiMapping.md">ApiMapping</a>, <a href="./ApiGatewayV2/Authorizer.md">Authorizer</a>, <a href="./ApiGatewayV2/Deployment.md">Deployment</a>, <a href="./ApiGatewayV2/DomainName.md">DomainName</a>, <a href="./ApiGatewayV2/Integration.md">Integration</a>, <a href="./ApiGatewayV2/IntegrationResponse.md">IntegrationResponse</a>, <a href="./ApiGatewayV2/Route.md">Route</a>, <a href="./ApiGatewayV2/RouteResponse.md">RouteResponse</a>, <a href="./ApiGatewayV2/Stage.md">Stage</a>, <a href="./ApiGatewayV2/VpcLink.md">VpcLink</a></li>
<li>AppConfig:
<a href="./AppConfig/Application.md">Application</a>, <a href="./AppConfig/ConfigurationProfile.md">ConfigurationProfile</a>, <a href="./AppConfig/Deployment.md">Deployment</a>, <a href="./AppConfig/DeploymentStrategy.md">DeploymentStrategy</a>, <a href="./AppConfig/Environment.md">Environment</a>, <a href="./AppConfig/Extension.md">Extension</a>, <a href="./AppConfig/ExtensionAssociation.md">ExtensionAssociation</a>, <a href="./AppConfig/HostedConfigurationVersion.md">HostedConfigurationVersion</a></li>
<li>Appflow:
<a href="./Appflow/Flow.md">Flow</a>, <a href="./Appflow/ConnectorProfile.md">ConnectorProfile</a></li>
<li>AppIntegrations:
<a href="./AppIntegrations/EventIntegration.md">EventIntegration</a>, <a href="./AppIntegrations/DataIntegration.md">DataIntegration</a></li>
<li>ApplicationAutoScaling:
<a href="./ApplicationAutoScaling/Policy.md">Policy</a>, <a href="./ApplicationAutoScaling/Target.md">Target</a></li>
<li>ApplicationInsights:
<a href="./ApplicationInsights/Application.md">Application</a></li>
<li>AppRunner:
<a href="./AppRunner/AutoScalingConfiguration.md">AutoScalingConfiguration</a>, <a href="./AppRunner/CustomDomain.md">CustomDomain</a>, <a href="./AppRunner/Connection.md">Connection</a>, <a href="./AppRunner/ObservabilityConfiguration.md">ObservabilityConfiguration</a>, <a href="./AppRunner/Service.md">Service</a>, <a href="./AppRunner/VpcConnector.md">VpcConnector</a>, <a href="./AppRunner/VpcIngressConnection.md">VpcIngressConnection</a></li>
<li>AppStream:
<a href="./AppStream/AppBlock.md">AppBlock</a>, <a href="./AppStream/Application.md">Application</a>, <a href="./AppStream/DirectoryConfig.md">DirectoryConfig</a>, <a href="./AppStream/Entitlement.md">Entitlement</a>, <a href="./AppStream/Fleet.md">Fleet</a>, <a href="./AppStream/ImageBuilder.md">ImageBuilder</a>, <a href="./AppStream/Stack.md">Stack</a>, <a href="./AppStream/User.md">User</a>, <a href="./AppStream/UsageReportSubscription.md">UsageReportSubscription</a>, <a href="./AppStream/UserStackAssociation.md">UserStackAssociation</a></li>
<li>AppSync:
<a href="./AppSync/DataSource.md">DataSource</a>, <a href="./AppSync/Function.md">Function</a>, <a href="./AppSync/GraphqlApi.md">GraphqlApi</a>, <a href="./AppSync/Resolver.md">Resolver</a></li>
<li>Aps:
<a href="./Aps/AlertManagerDefinition.md">AlertManagerDefinition</a>, <a href="./Aps/RuleGroupsNamespace.md">RuleGroupsNamespace</a>, <a href="./Aps/Workspace.md">Workspace</a></li>
<li>Athena:
<a href="./Athena/Database.md">Database</a>, <a href="./Athena/DataCatalog.md">DataCatalog</a>, <a href="./Athena/NamedQuery.md">NamedQuery</a>, <a href="./Athena/PreparedStatement.md">PreparedStatement</a>, <a href="./Athena/WorkGroup.md">WorkGroup</a></li>
<li>AuditManager:
<a href="./AuditManager/AccountRegistration.md">AccountRegistration</a>, <a href="./AuditManager/Assessment.md">Assessment</a>, <a href="./AuditManager/AssessmentDelegation.md">AssessmentDelegation</a>, <a href="./AuditManager/AssessmentReport.md">AssessmentReport</a>, <a href="./AuditManager/Control.md">Control</a>, <a href="./AuditManager/AssessmentFramework.md">AssessmentFramework</a>, <a href="./AuditManager/AssessmentFrameworkShare.md">AssessmentFrameworkShare</a>, <a href="./AuditManager/Settings.md">Settings</a>, <a href="./AuditManager/OrganizationAdminAccount.md">OrganizationAdminAccount</a></li>
<li>AutoScaling:
<a href="./AutoScaling/AutoScalingAttachment.md">AutoScalingAttachment</a>, <a href="./AutoScaling/AutoScalingGroup.md">AutoScalingGroup</a>, <a href="./AutoScaling/LaunchConfiguration.md">LaunchConfiguration</a>, <a href="./AutoScaling/Notification.md">Notification</a>, <a href="./AutoScaling/Policy.md">Policy</a>, <a href="./AutoScaling/ScheduledAction.md">ScheduledAction</a></li>
<li>AutoScalingPlans:
<a href="./AutoScalingPlans/ScalingPlan.md">ScalingPlan</a></li>
<li>Backup:
<a href="./Backup/BackupPlan.md">BackupPlan</a>, <a href="./Backup/BackupSelection.md">BackupSelection</a>, <a href="./Backup/BackupVault.md">BackupVault</a>, <a href="./Backup/BackupVaultLockConfiguration.md">BackupVaultLockConfiguration</a>, <a href="./Backup/BackupVaultNotification.md">BackupVaultNotification</a>, <a href="./Backup/BackupVaultPolicy.md">BackupVaultPolicy</a>, <a href="./Backup/Framework.md">Framework</a>, <a href="./Backup/GlobalSettings.md">GlobalSettings</a>, <a href="./Backup/RegionSettings.md">RegionSettings</a>, <a href="./Backup/RegionSettings.md">RegionSettings</a>, <a href="./Backup/ReportPlan.md">ReportPlan</a></li>
<li>Batch:
<a href="./Batch/ComputeEnvironment.md">ComputeEnvironment</a>, <a href="./Batch/JobDefinition.md">JobDefinition</a>, <a href="./Batch/JobQueue.md">JobQueue</a>, <a href="./Batch/SchedulingPolicy.md">SchedulingPolicy</a></li>
<li>Budgets:
<a href="./Budgets/Budget.md">Budget</a></li>
<li>CloudFormation:
<a href="./CloudFormation/Stack.md">Stack</a>, <a href="./CloudFormation/StackSet.md">StackSet</a>, <a href="./CloudFormation/Type.md">Type</a></li>
<li>CloudFront:
<a href="./CloudFront/ContinuousDeploymentPolicy.md">ContinuousDeploymentPolicy</a>, <a href="./CloudFront/CachePolicy.md">CachePolicy</a>, <a href="./CloudFront/Distribution.md">Distribution</a>, <a href="./CloudFront/Function.md">Function</a>, <a href="./CloudFront/KeyGroup.md">KeyGroup</a>, <a href="./CloudFront/MonitoringSubscription.md">MonitoringSubscription</a>, <a href="./CloudFront/OriginAccessControl.md">OriginAccessControl</a>, <a href="./CloudFront/OriginRequestPolicy.md">OriginRequestPolicy</a>, <a href="./CloudFront/OriginAccessIdentity.md">OriginAccessIdentity</a>, <a href="./CloudFront/PublicKey.md">PublicKey</a>, <a href="./CloudFront/ResponseHeadersPolicy.md">ResponseHeadersPolicy</a></li>
<li>CloudHSMV2:
<a href="./CloudHSMV2/Cluster.md">Cluster</a>, <a href="./CloudHSMV2/Hsm.md">Hsm</a></li>
<li>CloudTrail:
<a href="./CloudTrail/Trail.md">Trail</a>, <a href="./CloudTrail/Channel.md">Channel</a>, <a href="./CloudTrail/EventDataStore.md">EventDataStore</a></li>
<li>CloudWatch:
<a href="./CloudWatch/CompositeAlarm.md">CompositeAlarm</a>, <a href="./CloudWatch/Dashboard.md">Dashboard</a>, <a href="./CloudWatch/MetricAlarm.md">MetricAlarm</a>, <a href="./CloudWatch/MetricStream.md">MetricStream</a></li>
<li>CloudWatchEvents:
<a href="./CloudWatchEvents/ApiDestination.md">ApiDestination</a>, <a href="./CloudWatchEvents/Connection.md">Connection</a>, <a href="./CloudWatchEvents/EventBus.md">EventBus</a>, <a href="./CloudWatchEvents/Rule.md">Rule</a>, <a href="./CloudWatchEvents/Target.md">Target</a></li>
<li>CloudWatchLogs:
<a href="./CloudWatchLogs/Destination.md">Destination</a>, <a href="./CloudWatchLogs/DestinationPolicy.md">DestinationPolicy</a>, <a href="./CloudWatchLogs/LogGroup.md">LogGroup</a>, <a href="./CloudWatchLogs/MetricFilter.md">MetricFilter</a>, <a href="./CloudWatchLogs/QueryDefinition.md">QueryDefinition</a>, <a href="./CloudWatchLogs/ResourcePolicy.md">ResourcePolicy</a>, <a href="./CloudWatchLogs/LogStream.md">LogStream</a>, <a href="./CloudWatchLogs/SubscriptionFilter.md">SubscriptionFilter</a></li>
<li>CodeArtifact:
<a href="./CodeArtifact/Domain.md">Domain</a>, <a href="./CodeArtifact/DomainPermissionsPolicy.md">DomainPermissionsPolicy</a>, <a href="./CodeArtifact/Repository.md">Repository</a>, <a href="./CodeArtifact/RepositoryPermissionsPolicy.md">RepositoryPermissionsPolicy</a></li>
<li>CodeBuild:
<a href="./CodeBuild/Project.md">Project</a>, <a href="./CodeBuild/ReportGroup.md">ReportGroup</a></li>
<li>CodeCommit:
<a href="./CodeCommit/ApprovalRuleTemplate.md">ApprovalRuleTemplate</a>, <a href="./CodeCommit/ApprovalRuleTemplateAssociation.md">ApprovalRuleTemplateAssociation</a>, <a href="./CodeCommit/Repository.md">Repository</a>, <a href="./CodeCommit/RepositoryTriggers.md">RepositoryTriggers</a></li>
<li>CodeDeploy:
<a href="./CodeDeploy/Application.md">Application</a>, <a href="./CodeDeploy/DeploymentConfig.md">DeploymentConfig</a>, <a href="./CodeDeploy/DeploymentGroup.md">DeploymentGroup</a></li>
<li>CodePipeline:
<a href="./CodePipeline/CustomActionType.md">CustomActionType</a>, <a href="./CodePipeline/Pipeline.md">Pipeline</a>, <a href="./CodePipeline/Webhook.md">Webhook</a></li>
<li>CodeStarConnections:
<a href="./CodeStarConnections/Connection.md">Connection</a></li>
<li>CodeStarNotifications:
<a href="./CodeStarNotifications/NotificationRule.md">NotificationRule</a></li>
<li>Cognito:
<a href="./Cognito/IdentityPool.md">IdentityPool</a>, <a href="./Cognito/IdentityPoolProviderPrincipalTag.md">IdentityPoolProviderPrincipalTag</a>, <a href="./Cognito/IdentityPoolRolesAttachments.md">IdentityPoolRolesAttachments</a></li>
<li>CognitoIdentityServiceProvider:
<a href="./CognitoIdentityServiceProvider/Group.md">Group</a>, <a href="./CognitoIdentityServiceProvider/IdentityProvider.md">IdentityProvider</a>, <a href="./CognitoIdentityServiceProvider/ResourceServer.md">ResourceServer</a>, <a href="./CognitoIdentityServiceProvider/RiskConfiguration.md">RiskConfiguration</a>, <a href="./CognitoIdentityServiceProvider/UserPool.md">UserPool</a>, <a href="./CognitoIdentityServiceProvider/UserPoolClient.md">UserPoolClient</a>, <a href="./CognitoIdentityServiceProvider/UserPoolDomain.md">UserPoolDomain</a></li>
<li>Comprehend:
<a href="./Comprehend/DocumentClassifier.md">DocumentClassifier</a>, <a href="./Comprehend/EntityRecognizer.md">EntityRecognizer</a></li>
<li>Config:
<a href="./Config/AggregationAuthorization.md">AggregationAuthorization</a>, <a href="./Config/ConfigRule.md">ConfigRule</a>, <a href="./Config/ConfigurationAggregator.md">ConfigurationAggregator</a>, <a href="./Config/ConfigurationRecorder.md">ConfigurationRecorder</a>, <a href="./Config/ConfigurationRecorderStatus.md">ConfigurationRecorderStatus</a>, <a href="./Config/ConformancePack.md">ConformancePack</a>, <a href="./Config/DeliveryChannel.md">DeliveryChannel</a>, <a href="./Config/OrganizationConfigRule.md">OrganizationConfigRule</a>, <a href="./Config/OrganizationConformancePack.md">OrganizationConformancePack</a>, <a href="./Config/RemediationConfiguration.md">RemediationConfiguration</a></li>
<li>ControlTower:
<a href="./ControlTower/Control.md">Control</a></li>
<li>CostExplorer:
<a href="./CostExplorer/AnomalyMonitor.md">AnomalyMonitor</a>, <a href="./CostExplorer/AnomalySubscription.md">AnomalySubscription</a>, <a href="./CostExplorer/CostAllocationTag.md">CostAllocationTag</a>, <a href="./CostExplorer/CostCategory.md">CostCategory</a></li>
<li>DataSync:
<a href="./DataSync/LocationEfs.md">LocationEfs</a>, <a href="./DataSync/LocationFsxLustre.md">LocationFsxLustre</a>, <a href="./DataSync/LocationFsxOpenZfs.md">LocationFsxOpenZfs</a>, <a href="./DataSync/LocationFsxWindows.md">LocationFsxWindows</a>, <a href="./DataSync/LocationS3.md">LocationS3</a>, <a href="./DataSync/Task.md">Task</a></li>
<li>DAX:
<a href="./DAX/Cluster.md">Cluster</a>, <a href="./DAX/ParameterGroup.md">ParameterGroup</a>, <a href="./DAX/SubnetGroup.md">SubnetGroup</a></li>
<li>Detective:
<a href="./Detective/Graph.md">Graph</a>, <a href="./Detective/InvitationAccepter.md">InvitationAccepter</a>, <a href="./Detective/Member.md">Member</a>, <a href="./Detective/OrganizationAdminAccount.md">OrganizationAdminAccount</a>, <a href="./Detective/OrganizationConfiguration.md">OrganizationConfiguration</a></li>
<li>DirectConnect:
<a href="./DirectConnect/BGPPeer.md">BGPPeer</a>, <a href="./DirectConnect/Connection.md">Connection</a>, <a href="./DirectConnect/ConnectionAssociation.md">ConnectionAssociation</a>, <a href="./DirectConnect/Gateway.md">Gateway</a>, <a href="./DirectConnect/Lag.md">Lag</a>, <a href="./DirectConnect/MacSecKeyAssociation.md">MacSecKeyAssociation</a>, <a href="./DirectConnect/VirtualInterface.md">VirtualInterface</a></li>
<li>DirectoryService:
<a href="./DirectoryService/ConditionalForwarder.md">ConditionalForwarder</a>, <a href="./DirectoryService/Directory.md">Directory</a>, <a href="./DirectoryService/Region.md">Region</a>, <a href="./DirectoryService/SharedDirectory.md">SharedDirectory</a>, <a href="./DirectoryService/Trust.md">Trust</a></li>
<li>DMS:
<a href="./DMS/Certificate.md">Certificate</a>, <a href="./DMS/Endpoint.md">Endpoint</a>, <a href="./DMS/EventSubscription.md">EventSubscription</a>, <a href="./DMS/ReplicationInstance.md">ReplicationInstance</a>, <a href="./DMS/ReplicationSubnetGroup.md">ReplicationSubnetGroup</a>, <a href="./DMS/ReplicationTask.md">ReplicationTask</a></li>
<li>DocDB:
<a href="./DocDB/DBCluster.md">DBCluster</a>, <a href="./DocDB/DBClusterParameterGroup.md">DBClusterParameterGroup</a>, <a href="./DocDB/DBClusterSnapshot.md">DBClusterSnapshot</a>, <a href="./DocDB/DBInstance.md">DBInstance</a>, <a href="./DocDB/DBSubnetGroup.md">DBSubnetGroup</a>, <a href="./DocDB/EventSubscription.md">EventSubscription</a>, <a href="./DocDB/GlobalCluster.md">GlobalCluster</a></li>
<li>DocDBElastic:
<a href="./DocDBElastic/Cluster.md">Cluster</a></li>
<li>DynamoDB:
<a href="./DynamoDB/Table.md">Table</a>, <a href="./DynamoDB/TableItem.md">TableItem</a>, <a href="./DynamoDB/KinesisStreamingDestination.md">KinesisStreamingDestination</a></li>
<li>EC2:
<a href="./EC2/ClientVpnAuthorizationRule.md">ClientVpnAuthorizationRule</a>, <a href="./EC2/ClientVpnEndpoint.md">ClientVpnEndpoint</a>, <a href="./EC2/ClientVpnTargetNetwork.md">ClientVpnTargetNetwork</a>, <a href="./EC2/CoipPool.md">CoipPool</a>, <a href="./EC2/CustomerGateway.md">CustomerGateway</a>, <a href="./EC2/DhcpOptions.md">DhcpOptions</a>, <a href="./EC2/DhcpOptionsAssociation.md">DhcpOptionsAssociation</a>, <a href="./EC2/EgressOnlyInternetGateway.md">EgressOnlyInternetGateway</a>, <a href="./EC2/ElasticIpAddress.md">ElasticIpAddress</a>, <a href="./EC2/ElasticIpAddressAssociation.md">ElasticIpAddressAssociation</a>, <a href="./EC2/Fleet.md">Fleet</a>, <a href="./EC2/FlowLogs.md">FlowLogs</a>, <a href="./EC2/Instance.md">Instance</a>, <a href="./EC2/InternetGateway.md">InternetGateway</a>, <a href="./EC2/InternetGatewayAttachment.md">InternetGatewayAttachment</a>, <a href="./EC2/Ipam.md">Ipam</a>, <a href="./EC2/IpamPool.md">IpamPool</a>, <a href="./EC2/IpamPoolCidr.md">IpamPoolCidr</a>, <a href="./EC2/IpamResourceDiscovery.md">IpamResourceDiscovery</a>, <a href="./EC2/IpamResourceDiscoveryAssociation.md">IpamResourceDiscoveryAssociation</a>, <a href="./EC2/IpamScope.md">IpamScope</a>, <a href="./EC2/KeyPair.md">KeyPair</a>, <a href="./EC2/LaunchTemplate.md">LaunchTemplate</a>, <a href="./EC2/LocalGatewayRouteTable.md">LocalGatewayRouteTable</a>, <a href="./EC2/ManagedPrefixList.md">ManagedPrefixList</a>, <a href="./EC2/NatGateway.md">NatGateway</a>, <a href="./EC2/NetworkAcl.md">NetworkAcl</a>, <a href="./EC2/NetworkInsightsAccessScope.md">NetworkInsightsAccessScope</a>, <a href="./EC2/NetworkInsightsAnalysis.md">NetworkInsightsAnalysis</a>, <a href="./EC2/NetworkInsightsPath.md">NetworkInsightsPath</a>, <a href="./EC2/NetworkInterface.md">NetworkInterface</a>, <a href="./EC2/NetworkPerformanceMetricSubscription.md">NetworkPerformanceMetricSubscription</a>, <a href="./EC2/PlacementGroup.md">PlacementGroup</a>, <a href="./EC2/PublicIpv4Pool.md">PublicIpv4Pool</a>, <a href="./EC2/Route.md">Route</a>, <a href="./EC2/RouteTable.md">RouteTable</a>, <a href="./EC2/RouteTableAssociation.md">RouteTableAssociation</a>, <a href="./EC2/SecurityGroup.md">SecurityGroup</a>, <a href="./EC2/SecurityGroupRuleIngress.md">SecurityGroupRuleIngress</a>, <a href="./EC2/SecurityGroupRuleEgress.md">SecurityGroupRuleEgress</a>, <a href="./EC2/Subnet.md">Subnet</a>, <a href="./EC2/TrafficMirrorFilter.md">TrafficMirrorFilter</a>, <a href="./EC2/TrafficMirrorSession.md">TrafficMirrorSession</a>, <a href="./EC2/TrafficMirrorTarget.md">TrafficMirrorTarget</a>, <a href="./EC2/TransitGateway.md">TransitGateway</a>, <a href="./EC2/TransitGatewayAttachment.md">TransitGatewayAttachment</a>, <a href="./EC2/TransitGatewayPeeringAttachment.md">TransitGatewayPeeringAttachment</a>, <a href="./EC2/TransitGatewayRoute.md">TransitGatewayRoute</a>, <a href="./EC2/TransitGatewayRouteTable.md">TransitGatewayRouteTable</a>, <a href="./EC2/TransitGatewayRouteTableAssociation.md">TransitGatewayRouteTableAssociation</a>, <a href="./EC2/TransitGatewayRouteTablePropagation.md">TransitGatewayRouteTablePropagation</a>, <a href="./EC2/TransitGatewayVpcAttachment.md">TransitGatewayVpcAttachment</a>, <a href="./EC2/TransitGatewayVpnAttachment.md">TransitGatewayVpnAttachment</a>, <a href="./EC2/VerifiedAccessEndpoint.md">VerifiedAccessEndpoint</a>, <a href="./EC2/VerifiedAccessGroup.md">VerifiedAccessGroup</a>, <a href="./EC2/VerifiedAccessInstance.md">VerifiedAccessInstance</a>, <a href="./EC2/VerifiedAccessTrustProvider.md">VerifiedAccessTrustProvider</a>, <a href="./EC2/Volume.md">Volume</a>, <a href="./EC2/VolumeAttachment.md">VolumeAttachment</a>, <a href="./EC2/Vpc.md">Vpc</a>, <a href="./EC2/VpcEndpoint.md">VpcEndpoint</a>, <a href="./EC2/VpcEndpointService.md">VpcEndpointService</a>, <a href="./EC2/VpcIpv4CidrBlockAssociation.md">VpcIpv4CidrBlockAssociation</a>, <a href="./EC2/VpcPeeringConnection.md">VpcPeeringConnection</a>, <a href="./EC2/VpcPeeringConnectionAccepter.md">VpcPeeringConnectionAccepter</a>, <a href="./EC2/VpnConnection.md">VpnConnection</a>, <a href="./EC2/VpnConnectionRoute.md">VpnConnectionRoute</a>, <a href="./EC2/VpnGateway.md">VpnGateway</a>, <a href="./EC2/VpnGatewayAttachment.md">VpnGatewayAttachment</a>, <a href="./EC2/VpnGatewayRoutePropagation.md">VpnGatewayRoutePropagation</a></li>
<li>ECR:
<a href="./ECR/Registry.md">Registry</a>, <a href="./ECR/Repository.md">Repository</a></li>
<li>ECS:
<a href="./ECS/CapacityProvider.md">CapacityProvider</a>, <a href="./ECS/Cluster.md">Cluster</a>, <a href="./ECS/Service.md">Service</a>, <a href="./ECS/Task.md">Task</a>, <a href="./ECS/TaskSet.md">TaskSet</a>, <a href="./ECS/TaskDefinition.md">TaskDefinition</a></li>
<li>EFS:
<a href="./EFS/FileSystem.md">FileSystem</a>, <a href="./EFS/FileSystemPolicy.md">FileSystemPolicy</a>, <a href="./EFS/AccessPoint.md">AccessPoint</a>, <a href="./EFS/MountTarget.md">MountTarget</a></li>
<li>EKS:
<a href="./EKS/Addon.md">Addon</a>, <a href="./EKS/Cluster.md">Cluster</a>, <a href="./EKS/FargateProfile.md">FargateProfile</a>, <a href="./EKS/IdentityProviderConfig.md">IdentityProviderConfig</a>, <a href="./EKS/NodeGroup.md">NodeGroup</a></li>
<li>ElastiCache:
<a href="./ElastiCache/CacheCluster.md">CacheCluster</a>, <a href="./ElastiCache/CacheParameterGroup.md">CacheParameterGroup</a>, <a href="./ElastiCache/CacheSubnetGroup.md">CacheSubnetGroup</a>, <a href="./ElastiCache/GlobalReplicationGroup.md">GlobalReplicationGroup</a>, <a href="./ElastiCache/ReplicationGroup.md">ReplicationGroup</a>, <a href="./ElastiCache/User.md">User</a>, <a href="./ElastiCache/UserGroup.md">UserGroup</a></li>
<li>ElasticBeanstalk:
<a href="./ElasticBeanstalk/Application.md">Application</a>, <a href="./ElasticBeanstalk/ApplicationVersion.md">ApplicationVersion</a>, <a href="./ElasticBeanstalk/Environment.md">Environment</a></li>
<li>ElasticLoadBalancingV2:
<a href="./ElasticLoadBalancingV2/Listener.md">Listener</a>, <a href="./ElasticLoadBalancingV2/LoadBalancer.md">LoadBalancer</a>, <a href="./ElasticLoadBalancingV2/Rule.md">Rule</a>, <a href="./ElasticLoadBalancingV2/TargetGroup.md">TargetGroup</a>, <a href="./ElasticLoadBalancingV2/TargetGroupAttachments.md">TargetGroupAttachments</a></li>
<li>EMR:
<a href="./EMR/BlockPublicAccessConfiguration.md">BlockPublicAccessConfiguration</a>, <a href="./EMR/Cluster.md">Cluster</a>, <a href="./EMR/Studio.md">Studio</a>, <a href="./EMR/StudioSessionMapping.md">StudioSessionMapping</a></li>
<li>EMRContainers:
<a href="./EMRContainers/VirtualCluster.md">VirtualCluster</a></li>
<li>EMRServerless:
<a href="./EMRServerless/Application.md">Application</a></li>
<li>EventBridge:
<a href="./EventBridge/Endpoint.md">Endpoint</a></li>
<li>Firehose:
<a href="./Firehose/DeliveryStream.md">DeliveryStream</a></li>
<li>Fis:
<a href="./Fis/ExperimentTemplate.md">ExperimentTemplate</a></li>
<li>FMS:
<a href="./FMS/AdminAccount.md">AdminAccount</a>, <a href="./FMS/NotificationChannel.md">NotificationChannel</a>, <a href="./FMS/Policy.md">Policy</a>, <a href="./FMS/ProtocolsList.md">ProtocolsList</a></li>
<li>FSx:
<a href="./FSx/Backup.md">Backup</a>, <a href="./FSx/DataRepositoryAssociation.md">DataRepositoryAssociation</a>, <a href="./FSx/FileCache.md">FileCache</a>, <a href="./FSx/FileSystem.md">FileSystem</a>, <a href="./FSx/Snapshot.md">Snapshot</a>, <a href="./FSx/StorageVirtualMachine.md">StorageVirtualMachine</a>, <a href="./FSx/Volume.md">Volume</a></li>
<li>Glacier:
<a href="./Glacier/Vault.md">Vault</a></li>
<li>GlobalAccelerator:
<a href="./GlobalAccelerator/Accelerator.md">Accelerator</a>, <a href="./GlobalAccelerator/CustomRoutingAccelerator.md">CustomRoutingAccelerator</a>, <a href="./GlobalAccelerator/CustomRoutingEndpointGroup.md">CustomRoutingEndpointGroup</a>, <a href="./GlobalAccelerator/CustomRoutingListener.md">CustomRoutingListener</a>, <a href="./GlobalAccelerator/EndpointGroup.md">EndpointGroup</a>, <a href="./GlobalAccelerator/Listener.md">Listener</a></li>
<li>Glue:
<a href="./Glue/Classifier.md">Classifier</a>, <a href="./Glue/Connection.md">Connection</a>, <a href="./Glue/Crawler.md">Crawler</a>, <a href="./Glue/Database.md">Database</a>, <a href="./Glue/DevEndpoint.md">DevEndpoint</a>, <a href="./Glue/Job.md">Job</a>, <a href="./Glue/MLTransform.md">MLTransform</a>, <a href="./Glue/Partition.md">Partition</a>, <a href="./Glue/Registry.md">Registry</a>, <a href="./Glue/ResourcePolicy.md">ResourcePolicy</a>, <a href="./Glue/Schema.md">Schema</a>, <a href="./Glue/SecurityConfiguration.md">SecurityConfiguration</a>, <a href="./Glue/Table.md">Table</a>, <a href="./Glue/Trigger.md">Trigger</a>, <a href="./Glue/UserDefinedFunction.md">UserDefinedFunction</a>, <a href="./Glue/Workflow.md">Workflow</a></li>
<li>Grafana:
<a href="./Grafana/Workspace.md">Workspace</a></li>
<li>GuardDuty:
<a href="./GuardDuty/Detector.md">Detector</a>, <a href="./GuardDuty/Filter.md">Filter</a>, <a href="./GuardDuty/IPSet.md">IPSet</a>, <a href="./GuardDuty/Member.md">Member</a>, <a href="./GuardDuty/OrganizationAdminAccount.md">OrganizationAdminAccount</a>, <a href="./GuardDuty/OrganizationConfiguration.md">OrganizationConfiguration</a>, <a href="./GuardDuty/PublishingDestination.md">PublishingDestination</a>, <a href="./GuardDuty/ThreatIntelSet.md">ThreatIntelSet</a></li>
<li>IAM:
<a href="./IAM/Group.md">Group</a>, <a href="./IAM/GroupPolicy.md">GroupPolicy</a>, <a href="./IAM/InstanceProfile.md">InstanceProfile</a>, <a href="./IAM/OpenIDConnectProvider.md">OpenIDConnectProvider</a>, <a href="./IAM/Policy.md">Policy</a>, <a href="./IAM/Role.md">Role</a>, <a href="./IAM/SAMLProvider.md">SAMLProvider</a>, <a href="./IAM/User.md">User</a>, <a href="./IAM/UserPolicy.md">UserPolicy</a>, <a href="./IAM/VirtualMFADevice.md">VirtualMFADevice</a></li>
<li>IdentityStore:
<a href="./IdentityStore/GroupMembership.md">GroupMembership</a>, <a href="./IdentityStore/User.md">User</a>, <a href="./IdentityStore/Group.md">Group</a></li>
<li>Imagebuilder:
<a href="./Imagebuilder/Component.md">Component</a>, <a href="./Imagebuilder/ContainerRecipe.md">ContainerRecipe</a>, <a href="./Imagebuilder/DistributionConfiguration.md">DistributionConfiguration</a>, <a href="./Imagebuilder/Image.md">Image</a>, <a href="./Imagebuilder/ImagePipeline.md">ImagePipeline</a>, <a href="./Imagebuilder/ImageRecipe.md">ImageRecipe</a>, <a href="./Imagebuilder/InfrastructureConfiguration.md">InfrastructureConfiguration</a></li>
<li>Inspector2:
<a href="./Inspector2/DelegatedAdminAccount.md">DelegatedAdminAccount</a>, <a href="./Inspector2/Enabler.md">Enabler</a>, <a href="./Inspector2/OrganizationConfiguration.md">OrganizationConfiguration</a></li>
<li>InternetMonitor:
<a href="./InternetMonitor/Monitor.md">Monitor</a></li>
<li>IoT:
<a href="./IoT/Authorizer.md">Authorizer</a></li>
<li>IVS:
<a href="./IVS/Channel.md">Channel</a>, <a href="./IVS/PlaybackKeyPair.md">PlaybackKeyPair</a>, <a href="./IVS/RecordingConfiguration.md">RecordingConfiguration</a></li>
<li>Ivschat:
<a href="./Ivschat/Room.md">Room</a>, <a href="./Ivschat/LoggingConfiguration.md">LoggingConfiguration</a></li>
<li>Kendra:
<a href="./Kendra/DataSource.md">DataSource</a>, <a href="./Kendra/Experience.md">Experience</a>, <a href="./Kendra/Faq.md">Faq</a>, <a href="./Kendra/Index.md">Index</a>, <a href="./Kendra/QuerySuggestionsBlockList.md">QuerySuggestionsBlockList</a>, <a href="./Kendra/Thesaurus.md">Thesaurus</a></li>
<li>Keyspaces:
<a href="./Keyspaces/Keyspace.md">Keyspace</a>, <a href="./Keyspaces/Table.md">Table</a></li>
<li>Kinesis:
<a href="./Kinesis/Stream.md">Stream</a>, <a href="./Kinesis/StreamConsumer.md">StreamConsumer</a></li>
<li>KinesisAnalyticsV2:
<a href="./KinesisAnalyticsV2/Application.md">Application</a></li>
<li>KinesisVideo:
<a href="./KinesisVideo/Stream.md">Stream</a></li>
<li>KMS:
<a href="./KMS/Key.md">Key</a>, <a href="./KMS/ReplicaKey.md">ReplicaKey</a></li>
<li>LakeFormation:
<a href="./LakeFormation/DataLakeSettings.md">DataLakeSettings</a>, <a href="./LakeFormation/LFTag.md">LFTag</a>, <a href="./LakeFormation/Resource.md">Resource</a>, <a href="./LakeFormation/ResourceLFTags.md">ResourceLFTags</a></li>
<li>Lambda:
<a href="./Lambda/Alias.md">Alias</a>, <a href="./Lambda/EventSourceMapping.md">EventSourceMapping</a>, <a href="./Lambda/Function.md">Function</a>, <a href="./Lambda/Layer.md">Layer</a>, <a href="./Lambda/Permission.md">Permission</a></li>
<li>LexModelsV2:
<a href="./LexModelsV2/Bot.md">Bot</a>, <a href="./LexModelsV2/BotAlias.md">BotAlias</a>, <a href="./LexModelsV2/BotLocale.md">BotLocale</a>, <a href="./LexModelsV2/Intent.md">Intent</a></li>
<li>LicenseManager:
<a href="./LicenseManager/Association.md">Association</a>, <a href="./LicenseManager/Grant.md">Grant</a>, <a href="./LicenseManager/GrantAccepter.md">GrantAccepter</a>, <a href="./LicenseManager/License.md">License</a>, <a href="./LicenseManager/LicenseConfiguration.md">LicenseConfiguration</a></li>
<li>Lightsail:
<a href="./Lightsail/Bucket.md">Bucket</a>, <a href="./Lightsail/Certificate.md">Certificate</a>, <a href="./Lightsail/ContainerService.md">ContainerService</a>, <a href="./Lightsail/Database.md">Database</a>, <a href="./Lightsail/DatabaseSnapshot.md">DatabaseSnapshot</a>, <a href="./Lightsail/Disk.md">Disk</a>, <a href="./Lightsail/DiskAttachment.md">DiskAttachment</a>, <a href="./Lightsail/Instance.md">Instance</a>, <a href="./Lightsail/InstancePublicPorts.md">InstancePublicPorts</a>, <a href="./Lightsail/KeyPair.md">KeyPair</a>, <a href="./Lightsail/LoadBalancer.md">LoadBalancer</a>, <a href="./Lightsail/LoadBalancerAttachment.md">LoadBalancerAttachment</a>, <a href="./Lightsail/LoadBalancerCertificate.md">LoadBalancerCertificate</a>, <a href="./Lightsail/LoadBalancerCertificateAttachment.md">LoadBalancerCertificateAttachment</a>, <a href="./Lightsail/StaticIp.md">StaticIp</a>, <a href="./Lightsail/StaticIpAttachment.md">StaticIpAttachment</a></li>
<li>Location:
<a href="./Location/GeofenceCollection.md">GeofenceCollection</a>, <a href="./Location/Map.md">Map</a>, <a href="./Location/PlaceIndex.md">PlaceIndex</a>, <a href="./Location/RouteCalculator.md">RouteCalculator</a>, <a href="./Location/Tracker.md">Tracker</a>, <a href="./Location/TrackerAssociation.md">TrackerAssociation</a></li>
<li>Macie2:
<a href="./Macie2/Account.md">Account</a>, <a href="./Macie2/AllowList.md">AllowList</a>, <a href="./Macie2/ClassificationExportConfiguration.md">ClassificationExportConfiguration</a>, <a href="./Macie2/ClassificationJob.md">ClassificationJob</a>, <a href="./Macie2/CustomDataIdentifier.md">CustomDataIdentifier</a>, <a href="./Macie2/FindingsFilter.md">FindingsFilter</a>, <a href="./Macie2/InvitationAccepter.md">InvitationAccepter</a>, <a href="./Macie2/Member.md">Member</a>, <a href="./Macie2/OrganizationAdminAccount.md">OrganizationAdminAccount</a></li>
<li>MediaConnect:
<a href="./MediaConnect/Flow.md">Flow</a></li>
<li>MediaConvert:
<a href="./MediaConvert/JobTemplate.md">JobTemplate</a>, <a href="./MediaConvert/Preset.md">Preset</a>, <a href="./MediaConvert/Queue.md">Queue</a></li>
<li>MediaLive:
<a href="./MediaLive/Channel.md">Channel</a>, <a href="./MediaLive/Input.md">Input</a>, <a href="./MediaLive/InputSecurityGroup.md">InputSecurityGroup</a>, <a href="./MediaLive/Multiplex.md">Multiplex</a>, <a href="./MediaLive/MultiplexProgram.md">MultiplexProgram</a></li>
<li>MediaPackage:
<a href="./MediaPackage/Channel.md">Channel</a>, <a href="./MediaPackage/OriginEndpoint.md">OriginEndpoint</a></li>
<li>MediaStore:
<a href="./MediaStore/Container.md">Container</a></li>
<li>MediaTailor:
<a href="./MediaTailor/PlaybackConfiguration.md">PlaybackConfiguration</a></li>
<li>MemoryDB:
<a href="./MemoryDB/ACL.md">ACL</a>, <a href="./MemoryDB/Cluster.md">Cluster</a>, <a href="./MemoryDB/ParameterGroup.md">ParameterGroup</a>, <a href="./MemoryDB/SubnetGroup.md">SubnetGroup</a>, <a href="./MemoryDB/User.md">User</a></li>
<li>MQ:
<a href="./MQ/Broker.md">Broker</a>, <a href="./MQ/Configuration.md">Configuration</a></li>
<li>MSK:
<a href="./MSK/Configuration.md">Configuration</a>, <a href="./MSK/ClusterV2.md">ClusterV2</a></li>
<li>MWAA:
<a href="./MWAA/Environment.md">Environment</a></li>
<li>NetworkFirewall:
<a href="./NetworkFirewall/Firewall.md">Firewall</a>, <a href="./NetworkFirewall/LoggingConfiguration.md">LoggingConfiguration</a>, <a href="./NetworkFirewall/Policy.md">Policy</a>, <a href="./NetworkFirewall/RuleGroup.md">RuleGroup</a></li>
<li>NetworkManager:
<a href="./NetworkManager/CoreNetwork.md">CoreNetwork</a>, <a href="./NetworkManager/Device.md">Device</a>, <a href="./NetworkManager/GlobalNetwork.md">GlobalNetwork</a>, <a href="./NetworkManager/Link.md">Link</a>, <a href="./NetworkManager/Site.md">Site</a>, <a href="./NetworkManager/SiteToSiteVpnAttachment.md">SiteToSiteVpnAttachment</a>, <a href="./NetworkManager/TransitGatewayRegistration.md">TransitGatewayRegistration</a>, <a href="./NetworkManager/VpcAttachment.md">VpcAttachment</a></li>
<li>OAM:
<a href="./OAM/Link.md">Link</a>, <a href="./OAM/Sink.md">Sink</a>, <a href="./OAM/SinkPolicy.md">SinkPolicy</a></li>
<li>OpenSearch:
<a href="./OpenSearch/Domain.md">Domain</a>, <a href="./OpenSearch/OutboundConnection.md">OutboundConnection</a>, <a href="./OpenSearch/VpcEndpoint.md">VpcEndpoint</a></li>
<li>OpenSearchServerless:
<a href="./OpenSearchServerless/AccessPolicy.md">AccessPolicy</a>, <a href="./OpenSearchServerless/Collection.md">Collection</a>, <a href="./OpenSearchServerless/SecurityConfig.md">SecurityConfig</a>, <a href="./OpenSearchServerless/SecurityPolicy.md">SecurityPolicy</a>, <a href="./OpenSearchServerless/VpcEndpoint.md">VpcEndpoint</a></li>
<li>Organisations:
<a href="./Organisations/Account.md">Account</a>, <a href="./Organisations/Policy.md">Policy</a>, <a href="./Organisations/PolicyAttachment.md">PolicyAttachment</a>, <a href="./Organisations/Organisation.md">Organisation</a>, <a href="./Organisations/OrganisationalUnit.md">OrganisationalUnit</a>, <a href="./Organisations/Root.md">Root</a></li>
<li>OSIS:
<a href="./OSIS/Pipeline.md">Pipeline</a></li>
<li>Pipes:
<a href="./Pipes/Pipe.md">Pipe</a></li>
<li>QuickSight:
<a href="./QuickSight/AccountSubscription.md">AccountSubscription</a>, <a href="./QuickSight/Analysis.md">Analysis</a>, <a href="./QuickSight/Dashboard.md">Dashboard</a>, <a href="./QuickSight/DataSet.md">DataSet</a>, <a href="./QuickSight/DataSource.md">DataSource</a>, <a href="./QuickSight/Folder.md">Folder</a>, <a href="./QuickSight/FolderMembership.md">FolderMembership</a>, <a href="./QuickSight/IAMPolicyAssignment.md">IAMPolicyAssignment</a>, <a href="./QuickSight/Ingestion.md">Ingestion</a>, <a href="./QuickSight/Group.md">Group</a>, <a href="./QuickSight/GroupMembership.md">GroupMembership</a>, <a href="./QuickSight/RefreshSchedule.md">RefreshSchedule</a>, <a href="./QuickSight/Template.md">Template</a>, <a href="./QuickSight/TemplateAlias.md">TemplateAlias</a>, <a href="./QuickSight/Theme.md">Theme</a>, <a href="./QuickSight/User.md">User</a>, <a href="./QuickSight/VPCConnection.md">VPCConnection</a></li>
<li>RAM:
<a href="./RAM/Permission.md">Permission</a>, <a href="./RAM/PrincipalAssociation.md">PrincipalAssociation</a>, <a href="./RAM/ResourceAssociation.md">ResourceAssociation</a>, <a href="./RAM/ResourceShare.md">ResourceShare</a></li>
<li>Rbin:
<a href="./Rbin/Rule.md">Rule</a></li>
<li>RDS:
<a href="./RDS/DBCluster.md">DBCluster</a>, <a href="./RDS/DBClusterEndpoint.md">DBClusterEndpoint</a>, <a href="./RDS/DBClusterParameterGroup.md">DBClusterParameterGroup</a>, <a href="./RDS/DBClusterSnapshot.md">DBClusterSnapshot</a>, <a href="./RDS/DBEngineVersion.md">DBEngineVersion</a>, <a href="./RDS/DBInstance.md">DBInstance</a>, <a href="./RDS/DBProxy.md">DBProxy</a>, <a href="./RDS/DBProxyTargetGroup.md">DBProxyTargetGroup</a>, <a href="./RDS/DBSnapshot.md">DBSnapshot</a>, <a href="./RDS/DBSubnetGroup.md">DBSubnetGroup</a>, <a href="./RDS/EventSubscription.md">EventSubscription</a>, <a href="./RDS/ExportTask.md">ExportTask</a>, <a href="./RDS/GlobalCluster.md">GlobalCluster</a>, <a href="./RDS/OptionGroup.md">OptionGroup</a></li>
<li>Redshift:
<a href="./Redshift/Cluster.md">Cluster</a>, <a href="./Redshift/ClusterParameterGroup.md">ClusterParameterGroup</a>, <a href="./Redshift/ClusterSubnetGroup.md">ClusterSubnetGroup</a>, <a href="./Redshift/EndpointAccess.md">EndpointAccess</a>, <a href="./Redshift/EndpointAuthorization.md">EndpointAuthorization</a>, <a href="./Redshift/EventSubscription.md">EventSubscription</a>, <a href="./Redshift/Partner.md">Partner</a>, <a href="./Redshift/ScheduledAction.md">ScheduledAction</a>, <a href="./Redshift/UsageLimit.md">UsageLimit</a></li>
<li>RedshiftServerless:
<a href="./RedshiftServerless/EndpointAccess.md">EndpointAccess</a>, <a href="./RedshiftServerless/Namespace.md">Namespace</a>, <a href="./RedshiftServerless/Snapshot.md">Snapshot</a>, <a href="./RedshiftServerless/ResourcePolicy.md">ResourcePolicy</a>, <a href="./RedshiftServerless/UsageLimit.md">UsageLimit</a>, <a href="./RedshiftServerless/Workgroup.md">Workgroup</a></li>
<li>Rekognition:
<a href="./Rekognition/Collection.md">Collection</a>, <a href="./Rekognition/Project.md">Project</a>, <a href="./Rekognition/StreamProcessor.md">StreamProcessor</a></li>
<li>ResilienceHub:
<a href="./ResilienceHub/App.md">App</a>, <a href="./ResilienceHub/ResiliencyPolicy.md">ResiliencyPolicy</a></li>
<li>ResourceExplorer2:
<a href="./ResourceExplorer2/Index.md">Index</a>, <a href="./ResourceExplorer2/View.md">View</a></li>
<li>ResourceGroups:
<a href="./ResourceGroups/Group.md">Group</a></li>
<li>RolesAnywhere:
<a href="./RolesAnywhere/CRL.md">CRL</a>, <a href="./RolesAnywhere/Profile.md">Profile</a>, <a href="./RolesAnywhere/TrustAnchor.md">TrustAnchor</a></li>
<li>Route53:
<a href="./Route53/CidrCollection.md">CidrCollection</a>, <a href="./Route53/DelegationSet.md">DelegationSet</a>, <a href="./Route53/DNSSEC.md">DNSSEC</a>, <a href="./Route53/HealthCheck.md">HealthCheck</a>, <a href="./Route53/HostedZone.md">HostedZone</a>, <a href="./Route53/KeySigningKey.md">KeySigningKey</a>, <a href="./Route53/QueryLog.md">QueryLog</a>, <a href="./Route53/Record.md">Record</a>, <a href="./Route53/TrafficPolicy.md">TrafficPolicy</a>, <a href="./Route53/TrafficPolicyInstance.md">TrafficPolicyInstance</a>, <a href="./Route53/ZoneVpcAssociation.md">ZoneVpcAssociation</a>, <a href="./Route53/VpcAssociationAuthorization.md">VpcAssociationAuthorization</a></li>
<li>Route53Domains:
<a href="./Route53Domains/Domain.md">Domain</a></li>
<li>Route53RecoveryControlConfig:
<a href="./Route53RecoveryControlConfig/Cluster.md">Cluster</a>, <a href="./Route53RecoveryControlConfig/ControlPanel.md">ControlPanel</a>, <a href="./Route53RecoveryControlConfig/RoutingControl.md">RoutingControl</a>, <a href="./Route53RecoveryControlConfig/SafetyRule.md">SafetyRule</a></li>
<li>Route53RecoveryReadiness:
<a href="./Route53RecoveryReadiness/Cell.md">Cell</a>, <a href="./Route53RecoveryReadiness/ReadinessCheck.md">ReadinessCheck</a>, <a href="./Route53RecoveryReadiness/RecoveryGroup.md">RecoveryGroup</a>, <a href="./Route53RecoveryReadiness/ResourceSet.md">ResourceSet</a></li>
<li>Route53Resolver:
<a href="./Route53Resolver/Config.md">Config</a>, <a href="./Route53Resolver/DnssecConfig.md">DnssecConfig</a>, <a href="./Route53Resolver/Endpoint.md">Endpoint</a>, <a href="./Route53Resolver/FirewallConfig.md">FirewallConfig</a>, <a href="./Route53Resolver/FirewallDomainList.md">FirewallDomainList</a>, <a href="./Route53Resolver/FirewallRule.md">FirewallRule</a>, <a href="./Route53Resolver/FirewallRuleGroup.md">FirewallRuleGroup</a>, <a href="./Route53Resolver/FirewallRuleGroupAssociation.md">FirewallRuleGroupAssociation</a>, <a href="./Route53Resolver/QueryLogConfig.md">QueryLogConfig</a>, <a href="./Route53Resolver/QueryLogConfigAssociation.md">QueryLogConfigAssociation</a>, <a href="./Route53Resolver/Rule.md">Rule</a>, <a href="./Route53Resolver/RuleAssociation.md">RuleAssociation</a></li>
<li>RUM:
<a href="./RUM/AppMonitor.md">AppMonitor</a>, <a href="./RUM/MetricsDestination.md">MetricsDestination</a></li>
<li>S3:
<a href="./S3/Bucket.md">Bucket</a>, <a href="./S3/Object.md">Object</a></li>
<li>S3Control:
<a href="./S3Control/AccessPoint.md">AccessPoint</a>, <a href="./S3Control/MultiRegionAccessPoint.md">MultiRegionAccessPoint</a>, <a href="./S3Control/ObjectLambdaAccessPoint.md">ObjectLambdaAccessPoint</a>, <a href="./S3Control/StorageLensConfiguration.md">StorageLensConfiguration</a></li>
<li>SageMaker:
<a href="./SageMaker/App.md">App</a>, <a href="./SageMaker/AppImageConfig.md">AppImageConfig</a>, <a href="./SageMaker/CodeRepository.md">CodeRepository</a>, <a href="./SageMaker/DeviceFleet.md">DeviceFleet</a>, <a href="./SageMaker/DataQualityJobDefinition.md">DataQualityJobDefinition</a>, <a href="./SageMaker/Domain.md">Domain</a>, <a href="./SageMaker/Endpoint.md">Endpoint</a>, <a href="./SageMaker/EndpointConfig.md">EndpointConfig</a>, <a href="./SageMaker/FeatureGroup.md">FeatureGroup</a>, <a href="./SageMaker/FlowDefinition.md">FlowDefinition</a>, <a href="./SageMaker/HumanTaskUi.md">HumanTaskUi</a>, <a href="./SageMaker/Image.md">Image</a>, <a href="./SageMaker/ImageVersion.md">ImageVersion</a>, <a href="./SageMaker/Model.md">Model</a>, <a href="./SageMaker/ModelPackageGroup.md">ModelPackageGroup</a>, <a href="./SageMaker/ModelPackageGroupPolicy.md">ModelPackageGroupPolicy</a>, <a href="./SageMaker/MonitoringSchedule.md">MonitoringSchedule</a>, <a href="./SageMaker/NotebookInstance.md">NotebookInstance</a>, <a href="./SageMaker/NotebookInstanceLifecycleConfig.md">NotebookInstanceLifecycleConfig</a>, <a href="./SageMaker/Project.md">Project</a>, <a href="./SageMaker/ServiceCatalogPortfolio.md">ServiceCatalogPortfolio</a>, <a href="./SageMaker/Space.md">Space</a>, <a href="./SageMaker/StudioLifecycleConfig.md">StudioLifecycleConfig</a>, <a href="./SageMaker/UserProfile.md">UserProfile</a>, <a href="./SageMaker/Workforce.md">Workforce</a>, <a href="./SageMaker/Workteam.md">Workteam</a></li>
<li>Scheduler:
<a href="./Scheduler/Schedule.md">Schedule</a>, <a href="./Scheduler/ScheduleGroup.md">ScheduleGroup</a></li>
<li>Schemas:
<a href="./Schemas/Discoverer.md">Discoverer</a>, <a href="./Schemas/Registry.md">Registry</a>, <a href="./Schemas/RegistryPolicy.md">RegistryPolicy</a>, <a href="./Schemas/Schema.md">Schema</a></li>
<li>SecretsManager:
<a href="./SecretsManager/Secret.md">Secret</a>, <a href="./SecretsManager/SecretRotation.md">SecretRotation</a>, <a href="./SecretsManager/ResourcePolicy.md">ResourcePolicy</a></li>
<li>SecurityHub:
<a href="./SecurityHub/Account.md">Account</a>, <a href="./SecurityHub/ActionTarget.md">ActionTarget</a>, <a href="./SecurityHub/FindingAggregator.md">FindingAggregator</a>, <a href="./SecurityHub/Insight.md">Insight</a>, <a href="./SecurityHub/InviteAccepter.md">InviteAccepter</a>, <a href="./SecurityHub/Member.md">Member</a>, <a href="./SecurityHub/OrganizationAdminAccount.md">OrganizationAdminAccount</a>, <a href="./SecurityHub/OrganizationConfiguration.md">OrganizationConfiguration</a>, <a href="./SecurityHub/ProductSubscription.md">ProductSubscription</a>, <a href="./SecurityHub/StandardsControl.md">StandardsControl</a>, <a href="./SecurityHub/StandardsSubscription.md">StandardsSubscription</a></li>
<li>ServiceCatalog:
<a href="./ServiceCatalog/BudgetResourceAssociation.md">BudgetResourceAssociation</a>, <a href="./ServiceCatalog/Constraint.md">Constraint</a>, <a href="./ServiceCatalog/OrganizationsAccess.md">OrganizationsAccess</a>, <a href="./ServiceCatalog/Portfolio.md">Portfolio</a>, <a href="./ServiceCatalog/PortfolioShare.md">PortfolioShare</a>, <a href="./ServiceCatalog/Product.md">Product</a>, <a href="./ServiceCatalog/ProductPortfolioAssociation.md">ProductPortfolioAssociation</a>, <a href="./ServiceCatalog/PrincipalPortfolioAssociation.md">PrincipalPortfolioAssociation</a>, <a href="./ServiceCatalog/ProvisionedProduct.md">ProvisionedProduct</a>, <a href="./ServiceCatalog/ProvisioningArtifact.md">ProvisioningArtifact</a>, <a href="./ServiceCatalog/ServiceAction.md">ServiceAction</a>, <a href="./ServiceCatalog/ServiceActionAssociation.md">ServiceActionAssociation</a>, <a href="./ServiceCatalog/TagOption.md">TagOption</a>, <a href="./ServiceCatalog/TagOptionResourceAssociation.md">TagOptionResourceAssociation</a></li>
<li>ServiceDiscovery:
<a href="./ServiceDiscovery/HttpNamespace.md">HttpNamespace</a>, <a href="./ServiceDiscovery/Instance.md">Instance</a>, <a href="./ServiceDiscovery/PrivateDnsNamespace.md">PrivateDnsNamespace</a>, <a href="./ServiceDiscovery/PublicDnsNamespace.md">PublicDnsNamespace</a>, <a href="./ServiceDiscovery/Service.md">Service</a></li>
<li>ServiceQuotas:
<a href="./ServiceQuotas/ServiceQuota.md">ServiceQuota</a></li>
<li>SESV2:
<a href="./SESV2/ConfigurationSet.md">ConfigurationSet</a>, <a href="./SESV2/ConfigurationSetEventDestination.md">ConfigurationSetEventDestination</a>, <a href="./SESV2/ContactList.md">ContactList</a>, <a href="./SESV2/DedicatedIpPool.md">DedicatedIpPool</a>, <a href="./SESV2/DedicatedIp.md">DedicatedIp</a>, <a href="./SESV2/EmailIdentity.md">EmailIdentity</a>, <a href="./SESV2/EmailTemplate.md">EmailTemplate</a></li>
<li>Shield:
<a href="./Shield/Protection.md">Protection</a>, <a href="./Shield/ProtectionGroup.md">ProtectionGroup</a>, <a href="./Shield/ProtectionHealthCheckAssociation.md">ProtectionHealthCheckAssociation</a></li>
<li>Signer:
<a href="./Signer/SigningJob.md">SigningJob</a>, <a href="./Signer/SigningProfile.md">SigningProfile</a>, <a href="./Signer/SigningProfilePermission.md">SigningProfilePermission</a></li>
<li>SNS:
<a href="./SNS/PlatformApplication.md">PlatformApplication</a>, <a href="./SNS/Topic.md">Topic</a>, <a href="./SNS/Subscription.md">Subscription</a></li>
<li>SQS:
<a href="./SQS/Queue.md">Queue</a>, <a href="./SQS/QueueRedriveAllowPolicy.md">QueueRedriveAllowPolicy</a>, <a href="./SQS/QueueRedrivePolicy.md">QueueRedrivePolicy</a></li>
<li>SSM:
<a href="./SSM/Activation.md">Activation</a>, <a href="./SSM/Association.md">Association</a>, <a href="./SSM/Document.md">Document</a>, <a href="./SSM/MaintenanceWindow.md">MaintenanceWindow</a>, <a href="./SSM/MaintenanceWindowTarget.md">MaintenanceWindowTarget</a>, <a href="./SSM/MaintenanceWindowTask.md">MaintenanceWindowTask</a>, <a href="./SSM/Parameter.md">Parameter</a>, <a href="./SSM/PatchBaseline.md">PatchBaseline</a>, <a href="./SSM/ResourceDataSync.md">ResourceDataSync</a>, <a href="./SSM/ServiceSetting.md">ServiceSetting</a></li>
<li>SSMContacts:
<a href="./SSMContacts/Contact.md">Contact</a>, <a href="./SSMContacts/ContactChannel.md">ContactChannel</a>, <a href="./SSMContacts/Plan.md">Plan</a></li>
<li>SSMIncidents:
<a href="./SSMIncidents/ReplicationSet.md">ReplicationSet</a>, <a href="./SSMIncidents/ResponsePlan.md">ResponsePlan</a></li>
<li>SSOAdmin:
<a href="./SSOAdmin/AccountAssignment.md">AccountAssignment</a>, <a href="./SSOAdmin/Instance.md">Instance</a>, <a href="./SSOAdmin/InstanceAccessControlAttribute.md">InstanceAccessControlAttribute</a>, <a href="./SSOAdmin/PermissionSet.md">PermissionSet</a></li>
<li>StepFunctions:
<a href="./StepFunctions/Activity.md">Activity</a>, <a href="./StepFunctions/StateMachine.md">StateMachine</a></li>
<li>StorageGateway:
<a href="./StorageGateway/Cache.md">Cache</a>, <a href="./StorageGateway/Gateway.md">Gateway</a>, <a href="./StorageGateway/TapePool.md">TapePool</a>, <a href="./StorageGateway/Volume.md">Volume</a></li>
<li>Synthetics:
<a href="./Synthetics/Canary.md">Canary</a>, <a href="./Synthetics/Group.md">Group</a></li>
<li>Transfer:
<a href="./Transfer/Access.md">Access</a>, <a href="./Transfer/Server.md">Server</a>, <a href="./Transfer/User.md">User</a>, <a href="./Transfer/Workflow.md">Workflow</a></li>
<li>VpcLattice:
<a href="./VpcLattice/AccessLogSubscription.md">AccessLogSubscription</a>, <a href="./VpcLattice/AuthPolicy.md">AuthPolicy</a>, <a href="./VpcLattice/Listener.md">Listener</a>, <a href="./VpcLattice/Rule.md">Rule</a>, <a href="./VpcLattice/ResourcePolicy.md">ResourcePolicy</a>, <a href="./VpcLattice/Service.md">Service</a>, <a href="./VpcLattice/ServiceNetwork.md">ServiceNetwork</a>, <a href="./VpcLattice/ServiceNetworkServiceAssociation.md">ServiceNetworkServiceAssociation</a>, <a href="./VpcLattice/ServiceNetworkVpcAssociation.md">ServiceNetworkVpcAssociation</a>, <a href="./VpcLattice/TargetGroup.md">TargetGroup</a></li>
<li>WAFv2:
<a href="./WAFv2/IPSet.md">IPSet</a>, <a href="./WAFv2/LoggingConfiguration.md">LoggingConfiguration</a>, <a href="./WAFv2/RuleGroup.md">RuleGroup</a>, <a href="./WAFv2/RegexPatternSet.md">RegexPatternSet</a>, <a href="./WAFv2/WebACL.md">WebACL</a>, <a href="./WAFv2/WebACLCloudFront.md">WebACLCloudFront</a>, <a href="./WAFv2/WebACLAssociation.md">WebACLAssociation</a></li>
<li>WorkSpaces:
<a href="./WorkSpaces/Directory.md">Directory</a>, <a href="./WorkSpaces/IpGroup.md">IpGroup</a>, <a href="./WorkSpaces/Workspace.md">Workspace</a></li>
<li>WorkSpacesWeb:
<a href="./WorkSpacesWeb/BrowserSettings.md">BrowserSettings</a>, <a href="./WorkSpacesWeb/IdentityProvider.md">IdentityProvider</a>, <a href="./WorkSpacesWeb/NetworkSettings.md">NetworkSettings</a>, <a href="./WorkSpacesWeb/Portal.md">Portal</a>, <a href="./WorkSpacesWeb/TrustStore.md">TrustStore</a>, <a href="./WorkSpacesWeb/UserAccessLoggingSettings.md">UserAccessLoggingSettings</a>, <a href="./WorkSpacesWeb/UserSettings.md">UserSettings</a></li>
<li>XRay:
<a href="./XRay/EncryptionConfig.md">EncryptionConfig</a>, <a href="./XRay/Group.md">Group</a>, <a href="./XRay/ResourcePolicy.md">ResourcePolicy</a>, <a href="./XRay/SamplingRule.md">SamplingRule</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
