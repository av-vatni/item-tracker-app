import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

const region = process.env.AWS_REGION || 'ap-south-1';

const baseClient = new DynamoDBClient({
  region,
  // Credentials can be provided via env vars or shared config; env as per requirements
  credentials: process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY ? {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  } : undefined,
});

const marshallOptions = {
  removeUndefinedValues: true,
};

const unmarshallOptions = {
  wrapNumbers: false,
};

export const docClient = DynamoDBDocumentClient.from(baseClient, {
  marshallOptions,
  unmarshallOptions,
});

export const tableName = process.env.DYNAMODB_TABLE_NAME || 'Items';


