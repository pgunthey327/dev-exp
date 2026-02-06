import express from 'express';
import orchestrator from './src/agenticOrchestration/orchestrator.js';


const index = express();

// Middleware to parse JSON request bodies
index.use(express.json());

index.post('/api/runAgents', async (req, res) => {
  try {
    const text = req.body.text || req.body.prompt;
    const response = await orchestrator(text);
    res.status(200).json({ message: response });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3002;
index.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default index;