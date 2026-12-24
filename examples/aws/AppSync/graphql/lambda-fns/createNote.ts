const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');
const docClient = DynamoDBDocumentClient.from(new DynamoDBClient({}));
import Note from './Note'

async function createNote(note: Note) {
    const params = {
        TableName: process.env.NOTES_TABLE,
        Item: note
    }
    try {
        await docClient.send(new PutCommand(params));
        return note;
    } catch (err) {
        console.log('DynamoDB error: ', err);
        return null;
    }
}

export default createNote;