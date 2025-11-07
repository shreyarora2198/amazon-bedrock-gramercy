# AWS Bedrock AI Assistant 🤖

A modern, beautiful web application for interacting with AWS Bedrock AI models. Built for the Amazon Bedrock Hackathon by the Gramercy team.

## Features

- 🎨 **Modern UI**: Beautiful gradient design with smooth animations
- 🚀 **Fast & Responsive**: Built with React and Vite for optimal performance
- 🤖 **Multiple Models**: Support for Claude 3 (Sonnet, Haiku, Opus) and Amazon Titan models
- 📊 **Usage Tracking**: View token usage for each request
- 🔒 **Secure**: Backend API handles AWS credentials securely

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- AWS Account with Bedrock access
- AWS credentials configured (Access Key ID and Secret Access Key)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd amazon-bedrock-gramercy
```

### 2. Configure AWS Credentials

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add your AWS credentials:

```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here
PORT=3001
```

**Note**: Make sure your AWS credentials have permissions to invoke Bedrock models. You can also use AWS IAM roles or default credential chain if configured.

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 5. Start the Application

You'll need to run both the backend and frontend servers:

**Terminal 1 - Backend Server:**
```bash
cd backend
npm start
# or for development with auto-reload:
npm run dev
```

**Terminal 2 - Frontend Server:**
```bash
cd frontend
npm run dev
```

### 6. Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001

## Project Structure

```
amazon-bedrock-gramercy/
├── backend/
│   ├── server.js          # Express server with Bedrock integration
│   ├── package.json
│   └── .env.example       # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main React component
│   │   ├── App.css        # Styling
│   │   ├── main.jsx       # React entry point
│   │   └── index.css      # Global styles
│   ├── index.html
│   ├── vite.config.js     # Vite configuration
│   └── package.json
├── .gitignore
└── README.md
```

## API Endpoints

### POST `/api/bedrock/invoke`
Invoke a Bedrock model with a prompt.

**Request Body:**
```json
{
  "prompt": "Your question or prompt here",
  "modelId": "anthropic.claude-3-sonnet-20240229-v1:0"
}
```

**Response:**
```json
{
  "success": true,
  "response": "Model response text",
  "usage": {
    "input_tokens": 10,
    "output_tokens": 20
  }
}
```

### GET `/api/bedrock/models`
Get list of available Bedrock models.

### GET `/health`
Health check endpoint.

## Available Models

- **Claude 3 Sonnet** (default): Balanced performance and speed
- **Claude 3 Haiku**: Fastest, most cost-effective
- **Claude 3 Opus**: Most capable, best quality
- **Amazon Titan Text Lite**: Lightweight Amazon model
- **Amazon Titan Text Express**: Full-featured Amazon model

## Troubleshooting

### AWS Credentials Issues

If you see "AccessDeniedException":
1. Verify your AWS credentials are correct
2. Ensure your IAM user/role has `bedrock:InvokeModel` permission
3. Check that the model you're trying to use is available in your region
4. Make sure you've enabled the model in the AWS Bedrock console

### CORS Errors

The backend is configured to allow requests from `localhost:3000`. If you change the frontend port, update the CORS settings in `backend/server.js`.

### Port Already in Use

If port 3000 or 3001 is already in use:
- Backend: Change `PORT` in `backend/.env`
- Frontend: Change `port` in `frontend/vite.config.js`

## Development

### Backend Development
```bash
cd backend
npm run dev  # Auto-reload on file changes
```

### Frontend Development
```bash
cd frontend
npm run dev  # Vite dev server with hot reload
```

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
```

The built files will be in `frontend/dist/`.

## Deployment

### Backend Deployment
- Deploy to AWS Lambda, EC2, or Elastic Beanstalk
- Ensure environment variables are set in your deployment environment
- Configure CORS for your frontend domain

### Frontend Deployment
- Build the frontend: `npm run build`
- Deploy `dist/` folder to S3, CloudFront, Netlify, Vercel, etc.
- Update `VITE_API_URL` environment variable to point to your backend URL

## Team

Gramercy Team - AWS Bedrock Hackathon

## License

MIT
