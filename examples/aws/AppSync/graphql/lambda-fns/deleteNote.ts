const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, DeleteCommand } = require('@aws-sdk/lib-dynamodb');
const docClient = DynamoDBDocumentClient.from(new DynamoDBClient({}));

async function deleteNote(noteId: String) {
    const params = {
        TableName: process.env.NOTES_TABLE,
        Key: {
          id: noteId
        }
    }
    try {
        await docClient.send(new DeleteCommand(params))
        return noteId
    } catch (err) {
        console.log('DynamoDB error: ', err)
        return null
    }
}

export default deleteNote;