import React, { useState } from 'react';
import orchestrator from '@dev-exp/server';

export default function App() {
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRunOrchestrator = async () => {
    setLoading(true);
    try {
      const result = await orchestrator();
      setResponse(result);
    } catch (error) {
      setResponse(`Error: ${error.message}`);
    }
    setLoading(false);
  };

  return (
    <div>
      <h1>Welcome to the Dev-Exp App!</h1>
      <button onClick={handleRunOrchestrator} disabled={loading}>
        {loading ? 'Running...' : 'Run Orchestrator'}
      </button>
      {response && (
        <pre style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f0f0f0' }}>
          {response}
        </pre>
      )}
    </div>
  );
}