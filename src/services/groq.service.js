const Groq = require('groq-sdk');

const client = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const MODELS = {
    llama3: 'openai/gpt-oss-120b',      
    llama3fast: 'openai/gpt-oss-20b'    
}

async function modelResponse(model,messages) {
    const response = await client.chat.completions.create({
        model: MODELS[model],
        messages
    })
    
    return response.choices[0].message.content;
}

module.exports = modelResponse;

