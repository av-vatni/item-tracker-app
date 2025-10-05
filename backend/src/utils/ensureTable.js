import dotenv from 'dotenv'
import { DynamoDBClient, CreateTableCommand, DescribeTableCommand } from '@aws-sdk/client-dynamodb'

dotenv.config()

const region = process.env.AWS_REGION || 'ap-south-1'
const TableName = process.env.DYNAMODB_TABLE_NAME || 'Items'

const client = new DynamoDBClient({
  region,
  credentials: process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY ? {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  } : undefined,
})

async function ensure() {
  try {
    await client.send(new DescribeTableCommand({ TableName }))
    console.log(`[ensureTable] Table '${TableName}' already exists`)
    return
  } catch (err) {
    if (err.name !== 'ResourceNotFoundException') {
      console.error('[ensureTable] Describe failed:', err.message)
      process.exitCode = 1
      return
    }
  }

  const params = {
    TableName,
    AttributeDefinitions: [
      { AttributeName: 'id', AttributeType: 'S' },
    ],
    KeySchema: [
      { AttributeName: 'id', KeyType: 'HASH' },
    ],
    BillingMode: 'PAY_PER_REQUEST',
  }

  try {
    await client.send(new CreateTableCommand(params))
    console.log(`[ensureTable] Creating table '${TableName}' (on-demand) in ${region}...`)
  } catch (err) {
    console.error('[ensureTable] Create failed:', err.message)
    process.exitCode = 1
  }
}

ensure()


