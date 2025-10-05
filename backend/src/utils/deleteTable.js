import dotenv from 'dotenv'
import { DynamoDBClient, DeleteTableCommand } from '@aws-sdk/client-dynamodb'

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

async function drop() {
  try {
    await client.send(new DeleteTableCommand({ TableName }))
    console.log(`[deleteTable] Deleting table '${TableName}' in ${region}...`)
  } catch (err) {
    console.error('[deleteTable] Failed:', err.message)
    process.exitCode = 1
  }
}

drop()


