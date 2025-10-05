import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { GetCommand, PutCommand, ScanCommand, UpdateCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';
import { docClient, tableName } from '../aws/dynamo.js';

const router = Router();

// GET /items — fetch all items
router.get('/', async (req, res, next) => {
  try {
    const result = await docClient.send(new ScanCommand({ TableName: tableName }));
    res.json(result.Items || []);
  } catch (err) {
    err.status = 500;
    next(err);
  }
});

// GET /items/:id — fetch a single item by id
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await docClient.send(new GetCommand({ TableName: tableName, Key: { id } }));
    if (!result.Item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json(result.Item);
  } catch (err) {
    err.status = 500;
    next(err);
  }
});

// POST /items — create a new item (id, name, description)
router.post('/', async (req, res, next) => {
  try {
    const { name, description, id: incomingId } = req.body || {};
    if (!name || !description) {
      return res.status(400).json({ error: 'name and description are required' });
    }
    const id = incomingId || uuidv4();
    const item = { id, name, description };
    await docClient.send(new PutCommand({ TableName: tableName, Item: item, ConditionExpression: 'attribute_not_exists(id)' }));
    res.status(201).json(item);
  } catch (err) {
    if (err.name === 'ConditionalCheckFailedException') {
      err.status = 409;
      err.message = 'Item with given id already exists';
    } else {
      err.status = 500;
    }
    next(err);
  }
});

// PUT /items/:id — update an item by id
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body || {};
    if (!name && !description) {
      return res.status(400).json({ error: 'At least one of name or description is required' });
    }
    const updateExpressions = [];
    const attributeNames = {};
    const attributeValues = {};

    if (typeof name === 'string') {
      updateExpressions.push('#name = :name');
      attributeNames['#name'] = 'name';
      attributeValues[':name'] = name;
    }
    if (typeof description === 'string') {
      updateExpressions.push('#description = :description');
      attributeNames['#description'] = 'description';
      attributeValues[':description'] = description;
    }

    const result = await docClient.send(new UpdateCommand({
      TableName: tableName,
      Key: { id },
      UpdateExpression: 'SET ' + updateExpressions.join(', '),
      ExpressionAttributeNames: attributeNames,
      ExpressionAttributeValues: attributeValues,
      ConditionExpression: 'attribute_exists(id)',
      ReturnValues: 'ALL_NEW',
    }));

    res.json(result.Attributes);
  } catch (err) {
    if (err.name === 'ConditionalCheckFailedException') {
      err.status = 404;
      err.message = 'Item not found';
    } else {
      err.status = 500;
    }
    next(err);
  }
});

// DELETE /items/:id — delete an item by id
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    await docClient.send(new DeleteCommand({
      TableName: tableName,
      Key: { id },
      ConditionExpression: 'attribute_exists(id)'
    }));
    res.status(204).send();
  } catch (err) {
    if (err.name === 'ConditionalCheckFailedException') {
      err.status = 404;
      err.message = 'Item not found';
    } else {
      err.status = 500;
    }
    next(err);
  }
});

export default router;


