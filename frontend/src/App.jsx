import { useState, useRef, useEffect } from 'react';
import './App.css';

// Backend API URL - COMMENTED OUT FOR LOCAL FRONTEND ONLY
// const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// Mock models data (backend commented out)
const MOCK_MODELS = [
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

function App() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [modelId, setModelId] = useState('anthropic.claude-3-sonnet-20240229-v1:0');
  const [models, setModels] = useState(MOCK_MODELS);
  const [usage, setUsage] = useState(null);
  const responseEndRef = useRef(null);

  // Backend API call commented out - using mock data instead
  // useEffect(() => {
  //   fetchModels();
  // }, []);

  useEffect(() => {
    if (responseEndRef.current) {
      responseEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [response]);

  // Backend API call commented out - using mock data instead
  // const fetchModels = async () => {
  //   try {
  //     const res = await fetch(`${API_URL}/api/bedrock/models`);
  //     const data = await res.json();
  //     setModels(data.models || []);
  //   } catch (err) {
  //     console.error('Failed to fetch models:', err);
  //   }
  // };

  // Mock response generator
  const generateMockResponse = (userPrompt) => {
    const promptLower = userPrompt.toLowerCase();
    
    if (promptLower.includes('hello') || promptLower.includes('hi')) {
      return `Hello! I'm a mock AI assistant running in demo mode. The backend API is currently commented out, so I'm providing this simulated response.\n\nHow can I help you today?`;
    } else if (promptLower.includes('quantum')) {
      return `Quantum computing is a fascinating field! Here's a simple explanation:\n\nQuantum computers use quantum bits (qubits) instead of classical bits. Unlike classical bits that are either 0 or 1, qubits can exist in a "superposition" of both states simultaneously. This allows quantum computers to process vast amounts of information in parallel.\n\nKey concepts:\n- Superposition: Qubits can be in multiple states at once\n- Entanglement: Qubits can be correlated in ways that classical bits cannot\n- Quantum interference: Used to amplify correct answers and cancel wrong ones\n\nNote: This is a mock response. Connect the backend to get real AI responses from AWS Bedrock!`;
    } else if (promptLower.includes('python') || promptLower.includes('fibonacci')) {
      return `Here's a Python function to calculate Fibonacci numbers:\n\n\`\`\`python\ndef fibonacci(n):\n    """Calculate the nth Fibonacci number."""\n    if n <= 1:\n        return n\n    \n    a, b = 0, 1\n    for _ in range(2, n + 1):\n        a, b = b, a + b\n    return b\n\n# Example usage\nfor i in range(10):\n    print(f"F({i}) = {fibonacci(i)}")\n\`\`\`\n\nThis function uses an iterative approach which is more efficient than recursion for large numbers.\n\nNote: This is a mock response. Connect the backend to get real AI responses from AWS Bedrock!`;
    } else {
      return `This is a mock response from the AI assistant. The backend API is currently commented out.\n\nYou asked: "${userPrompt}"\n\nTo get real AI responses:\n1. Uncomment the backend API calls in App.jsx\n2. Set up your AWS Bedrock credentials\n3. Start the backend server\n\nFor now, this is a simulated response to demonstrate the UI!`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError('');
    setResponse('');
    setUsage(null);

    // Backend API call commented out - using mock response instead
    // try {
    //   const res = await fetch(`${API_URL}/api/bedrock/invoke`, {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({ prompt, modelId }),
    //   });
    //
    //   const data = await res.json();
    //
    //   if (!res.ok) {
    //     throw new Error(data.message || data.error || 'Failed to get response');
    //   }
    //
    //   setResponse(data.response);
    //   setUsage(data.usage);
    // } catch (err) {
    //   setError(err.message || 'An error occurred');
    //   console.error('Error:', err);
    // } finally {
    //   setLoading(false);
    // }

    // Mock API call with delay to simulate real API
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockResponse = generateMockResponse(prompt);
      setResponse(mockResponse);
      setUsage({
        input_tokens: Math.floor(prompt.length / 4),
        output_tokens: Math.floor(mockResponse.length / 4)
      });
    } catch (err) {
      setError('Mock error occurred');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setPrompt('');
    setResponse('');
    setError('');
    setUsage(null);
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div className="header-content">
            <h1 className="title">
              <span className="title-icon">🤖</span>
              AWS Bedrock AI Assistant
            </h1>
            <p className="subtitle">Powered by Amazon Bedrock & Claude • Demo Mode (Backend Commented Out)</p>
          </div>
        </header>

        <div className="main-content">
          <div className="input-section">
            <form onSubmit={handleSubmit} className="prompt-form">
              <div className="model-selector">
                <label htmlFor="model">Model:</label>
                <select
                  id="model"
                  value={modelId}
                  onChange={(e) => setModelId(e.target.value)}
                  className="model-select"
                  disabled={loading}
                >
                  {models.map((model) => (
                    <option key={model.id} value={model.id}>
                      {model.name} ({model.provider})
                    </option>
                  ))}
                </select>
              </div>

              <div className="input-wrapper">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ask me anything... Try: 'Explain quantum computing in simple terms' or 'Write a Python function to calculate fibonacci numbers'"
                  className="prompt-input"
                  rows="4"
                  disabled={loading}
                />
                <div className="button-group">
                  <button
                    type="submit"
                    className="submit-btn"
                    disabled={loading || !prompt.trim()}
                  >
                    {loading ? (
                      <>
                        <span className="spinner"></span>
                        Processing...
                      </>
                    ) : (
                      <>
                        <span>🚀</span>
                        Send
                      </>
                    )}
                  </button>
                  {(prompt || response) && (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="clear-btn"
                      disabled={loading}
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>

          <div className="response-section">
            {error && (
              <div className="error-message">
                <span className="error-icon">⚠️</span>
                <div>
                  <strong>Error:</strong> {error}
                </div>
              </div>
            )}

            {loading && (
              <div className="loading-state">
                <div className="loading-animation">
                  <div className="dot"></div>
                  <div className="dot"></div>
                  <div className="dot"></div>
                </div>
                <p>Thinking...</p>
              </div>
            )}

            {response && (
              <div className="response-content">
                <div className="response-header">
                  <h3>Response</h3>
                  {usage && (
                    <div className="usage-info">
                      <span>Tokens: {usage.input_tokens + usage.output_tokens}</span>
                    </div>
                  )}
                </div>
                <div className="response-text">
                  {response.split('\n').map((line, i) => (
                    <p key={i}>{line || '\u00A0'}</p>
                  ))}
                </div>
                <div ref={responseEndRef} />
              </div>
            )}

            {!loading && !response && !error && (
              <div className="empty-state">
                <div className="empty-icon">💡</div>
                <h3>Ready to chat!</h3>
                <p>Enter a prompt above to start a conversation with AWS Bedrock</p>
              </div>
            )}
          </div>
        </div>

        <footer className="footer">
          <p>Built for AWS Bedrock Hackathon • Gramercy Team</p>
        </footer>
      </div>
    </div>
  );
}

export default App;

