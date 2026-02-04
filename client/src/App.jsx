import React, { useState } from 'react';
import orchestrator from '@dev-exp/server';

export default function App() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRunOrchestrator = async () => {
    if (!input.trim()) {
      setResponse('Please enter some text first');
      return;
    }
    setLoading(true);
    try {
      const result = await orchestrator(input);
      setResponse(result);
    } catch (error) {
      setResponse(`Error: ${error.message}`);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Welcome to the Dev-Exp App!</h1>
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="inputText" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Enter your request:
        </label>
        <textarea
          id="inputText"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your request here..."
          style={{
            width: '100%',
            padding: '10px',
            minHeight: '100px',
            fontSize: '14px',
            borderRadius: '4px',
            border: '1px solid #ccc'
          }}
        />
      </div>
      <button
        onClick={handleRunOrchestrator}
        disabled={loading}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: loading ? '#ccc' : '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: loading ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? 'Running...' : 'Run Orchestrator'}
      </button>
      {response && (
        <div style={{ marginTop: '20px' }}>
          <h3>Output:</h3>
          <pre style={{ padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px', overflow: 'auto' }}>
            {response}
          </pre>
        </div>
      )}
    </div>
  );
}