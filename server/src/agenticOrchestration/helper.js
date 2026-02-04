import axios from "axios";

export const generateContent = async (prompt, caller, model) => {
    console.log("Caller: " + caller + " using model: " + model);
    const response = await axios.post(`${process.env.baseUrl}/api/chat`, {
        "model": model,
        "messages": [{
            "role": "user",
            "content": prompt
        }],
        "stream": false,
        "format": "json"
    });
    console.log("Response:", response.data.message.content);
    return JSON.parse(response.data.message.content);
}