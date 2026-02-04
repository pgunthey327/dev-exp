import express from 'express';
import orchestrator from './src/agenticOrchestration/orchestrator.js';


const index = express();
index.get('/api/runAgents', async (req, res) => {

  const response = await orchestrator();
  res.status(200).json({ message: response });
});

const PORT = process.env.PORT || 3002;
index.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default index;