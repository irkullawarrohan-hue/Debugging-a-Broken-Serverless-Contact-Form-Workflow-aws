## Debugging a Broken Serverless Contact Form Workflow

## Overview of Project

## Scenario:

A media company recently reported a critical issue in their production
environment. Their contact form, previously working fine, has suddenly
stopped sending email notifications and storing messages in their database.
This contact form is part of a serverless architecture using API Gateway, AWS
Lambda, DynamoDB, and Amazon SNS. Since the issue started, the company
has missed several important client messages, risking customer trust and
reputation.


## Solution:

Taking the role of a Cloud Support Engineer, the broken serverless workflow
was investigated. Using AWS tools like CloudWatch, IAM, and the AWS Console,
the issue was diagnosed by tracing the flow of data and identifying where the
failure occurred. Fixes were then applied to restore full functionality, ensuring
that form submissions were stored in DynamoDB and email notifications were
sent via SNS.


## About Project:

As a Cloud Support Engineer, the responsibility was to identify and resolve
issues in production serverless workflows. In this project, a real-world support
ticket was simulated by investigating a broken contact form integration.
CloudWatch logs for Lambda functions were explored, API Gateway
configuration was verified, and IAM permissions, DynamoDB status, and SNS
subscription health were checked. The project strengthened understanding of
how different AWS services interact and built practical debugging skills in
cloud-based environments.


## Steps Performed:

1. Deployed the Broken CloudFormation Stack
2. Reproduced the Contact Form Issue
3. Investigated the Lambda Logs
4. Traced and Verified the Full Architecture
5. Applied Fixes to Restore Functionality
6. Wrote a Professional Support Response


## Services Used:

- **Amazon API Gateway**: Exposes the contact form as an HTTP endpoint
- **AWS Lambda**: Handles the incoming form submission and processes the
data
- **Amazon DynamoDB**: Stores user-submitted form data
- **Amazon SNS**: Sends email notifications to the support team
- **Amazon CloudWatch**: Monitors Lambda execution and logs errors
- **AWS IAM**: Controls permissions for services to interact with each other


## Architectural diagram for the project:

<img width="925" height="402" alt="image" src="https://github.com/user-attachments/assets/eabe4523-03d1-4ace-b390-f4d5c02f45d9" />


## Final Result:

A fully functional serverless contact form workflow that demonstrates:

- Smooth integration between API Gateway, Lambda, DynamoDB, and SNS
- End-to-end debugging using CloudWatch Logs
- Fixing permission issues and subscription confirmation problems
- A professional support response documenting root cause and resolution


**This project gave me hands-on troubleshooting experience across multiple
AWS service essential for any Cloud Support Engineer working in a production
support role.**
