"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand } = require('@aws-sdk/lib-dynamodb');
const docClient = DynamoDBDocumentClient.from(new DynamoDBClient({}));
async function listNotes() {
    const params = {
        TableName: process.env.NOTES_TABLE,
    };
    try {
        const data = await docClient.send(new ScanCommand(params));
        return data.Items;
    }
    catch (err) {
        console.log('DynamoDB error: ', err);
        return null;
    }
}
exports.default = listNotes;
