import extractionAgent from "./agents/extractionAgent.js";
import envSetupAgent from "./agents/envSetupAgent.js";
import buildAgent from "./agents/buildAgents.js";
import deployAgent from "./agents/deployAgent.js";
import validationAgent from "./agents/validationAgent.js";
import reportingAgent from "./agents/reportingAgent.js";

const model = "bedrock";
process.env.baseUrl = process.env.LLM_BASE_URL || "http://localhost:11434";

export default async function orchestrator(input){
  console.log("Orchestrator started running...");
  let response = "";
    response += await extractionAgent(input, model) + "\\n";
    response += await envSetupAgent(model) + "\\n";
    response += await buildAgent(model) + "\\n";
    response += await deployAgent(model) + "\\n";
    response += await validationAgent(model) + "\\n";
    response += await reportingAgent(model) + "\\n";
  console.log("Orchestration completed.");
  return response;
}