import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";

const docClient = DynamoDBDocumentClient.from(new DynamoDBClient({}));

export const handler = async (event) => {
  console.log(event);
  try {
    const { $metadata, ...data } = await docClient.send(
      new ScanCommand({ TableName: process.env.DYNAMODB })
    );
    return { statusCode: 200, body: JSON.stringify(data) };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Cannot read the table" }),
    };
  }
};
