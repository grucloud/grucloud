"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, GetCommand } = require('@aws-sdk/lib-dynamodb');
const docClient = DynamoDBDocumentClient.from(new DynamoDBClient({}));
async function getNoteById(noteId) {
    const params = {
        TableName: process.env.NOTES_TABLE,
        Key: { id: noteId }
    };
    try {
        const { Item } = await docClient.send(new GetCommand(params));
        return Item;
    }
    catch (err) {
        console.log('DynamoDB error: ', err);
    }
}
exports.default = getNoteById;
