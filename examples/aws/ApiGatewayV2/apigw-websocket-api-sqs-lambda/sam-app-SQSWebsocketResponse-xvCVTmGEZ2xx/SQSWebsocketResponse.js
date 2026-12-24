// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0

const {
    ApiGatewayManagementApiClient,
    PostToConnectionCommand
} = require("@aws-sdk/client-apigatewaymanagementapi");

// The endpoint needs a protocol, which is wss:// or missing in the one of the api
const endpoint = `https://${(process.env.ApiGatewayEndpoint ?? "").replace(/^\w+:\/\//, "")}`;
const apig = new ApiGatewayManagementApiClient({ endpoint });

exports.handler = async (event, context) => {
    //console.log("Event: ", JSON.stringify(event, null, 2));
    if (event.Records) {
        for (let r = 0; r < event.Records.length; r++) {
            try {
                let response = {
                    connectionId: event.Records[r].messageAttributes.connectionId.stringValue,
                    requestId: event.Records[r].messageAttributes.requestId.stringValue,
                    message: event.Records[r].body
                };
                await apig.send(new PostToConnectionCommand({ ConnectionId: event.Records[r].messageAttributes.connectionId.stringValue, Data: JSON.stringify(response) }));
            }
            catch (err) {
                console.error(err);
            }
        }
    }
    return {
        statusCode: 200
    };
};