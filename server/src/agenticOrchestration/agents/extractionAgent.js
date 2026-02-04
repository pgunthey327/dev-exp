import { generateContent } from "../helper.js";
export default async function extractionAgent(input,model){
    console.log("Extraction Agent: Starting data extraction... using model: ", model);
    console.log("Input received:", input);
    const response = await generateContent("Generate a prompt to extract data from input find out the requirement and create the infra using those requirements. INPUT : " + input, "extractionAgent", model);
    console.log("Extraction Agent: Data extracted:", response);
    return JSON.stringify(response);
}