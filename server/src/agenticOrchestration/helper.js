export const generateContent = async (prompt, caller, model) => {
    console.log("Caller: " + caller + " using model: " + model);
    let responseJson = null;
    if (model === "qwen") {
        const res = await fetch(`${process.env.baseUrl}/api/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: "qwen3:0.6b",
                messages: [
                    {
                        role: "user",
                        content: prompt
                    }
                ],
                stream: false,
                format: "json"
            })
        });

        if (!res.ok) {
            const text = await res.text();
            throw new Error(`Request failed ${res.status}: ${text}`);
        }

        responseJson = await res.json();
        console.log("Response:", responseJson.message.content);
        return JSON.parse(responseJson.message.content);
    } else {
        // aws bedrock or other models can be added here
        const res = await (await fetch('', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt: prompt
            })
        })).json();
        console.log('Response:', res);
        return res;
    }

    
}