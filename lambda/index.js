const AWS = require('aws-sdk');
const dynamo = new AWS.DynamoDB.DocumentClient();
const sns = new AWS.SNS();
const uuidv4 = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

exports.handler = async (event) => {
  try {
    // Parse the incoming request body
    const body = JSON.parse(event.body);
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'Name, email, and message are required' }),
        headers: { 'Content-Type': 'application/json' }
      };
    }

    // Create a unique ID for the submission
    const id = uuidv4();

    // Store the submission in DynamoDB
    await dynamo.put({
      TableName: 'ContactFormSubmissions',
      Item: {
        id,
        name,
        email,
        message,
        timestamp: new Date().toISOString()
      }
    }).promise();

    // Send notification via SNS
    await sns.publish({
      TopicArn: process.env.SNS_TOPIC_ARN,
      Subject: `New Contact Form Submission from ${name}`,
      Message: `
        Name: ${name}
        Email: ${email}
        Message: ${message}
        Timestamp: ${new Date().toISOString()}
      `
    }).promise();

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Form submitted successfully' }),
      headers: { 'Content-Type': 'application/json' }
    };
  } catch (error) {
    console.error('Error processing contact form:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Internal server error' }),
      headers: { 'Content-Type': 'application/json' }
    };
  }
};

