import express from 'express';
import cors from 'cors';
import { BedrockRuntimeClient, InvokeModelCommand } from '@aws-sdk/client-bedrock-runtime';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Bedrock client
const bedrockClient = new BedrockRuntimeClient({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY ? {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  } : undefined, // Will use default AWS credentials if not provided
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Bedrock API server is running' });
});

// Bedrock API endpoint
app.post('/api/bedrock/invoke', async (req, res) => {
  try {
    const { prompt, modelId = 'anthropic.claude-3-sonnet-20240229-v1:0' } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    // Prepare the request body for Claude
    const body = JSON.stringify({
      anthropic_version: "bedrock-2023-05-31",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: prompt
        }
      ]
    });

    const command = new InvokeModelCommand({
      modelId: modelId,
      contentType: "application/json",
      accept: "application/json",
      body: body,
    });

    const response = await bedrockClient.send(command);
    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    
    const result = responseBody.content[0].text;

    res.json({
      success: true,
      response: result,
      usage: responseBody.usage
    });

  } catch (error) {
    console.error('Bedrock API Error:', error);
    res.status(500).json({
      error: 'Failed to invoke Bedrock model',
      message: error.message,
      details: error.name === 'AccessDeniedException' 
        ? 'Check your AWS credentials and permissions'
        : error.message
    });
  }
});

// List available models endpoint
app.get('/api/bedrock/models', async (req, res) => {
  // Common Bedrock model IDs
  const models = [
    {
      id: 'anthropic.claude-3-sonnet-20240229-v1:0',
      name: 'Claude 3 Sonnet',
      provider: 'Anthropic'
    },
    {
      id: 'anthropic.claude-3-haiku-20240307-v1:0',
      name: 'Claude 3 Haiku',
      provider: 'Anthropic'
    },
    {
      id: 'anthropic.claude-3-opus-20240229-v1:0',
      name: 'Claude 3 Opus',
      provider: 'Anthropic'
    },
    {
      id: 'amazon.titan-text-lite-v1',
      name: 'Amazon Titan Text Lite',
      provider: 'Amazon'
    },
    {
      id: 'amazon.titan-text-express-v1',
      name: 'Amazon Titan Text Express',
      provider: 'Amazon'
    }
  ];

  res.json({ models });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 Bedrock API endpoint: http://localhost:${PORT}/api/bedrock/invoke`);
});

