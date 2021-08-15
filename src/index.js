const express = require('express');
const { OpenAI } = require('openai');
const path = require('path');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

app.post('/api/convert-code', async (req, res) => {
  const { code, targetLanguage } = req.body;

  if (!code || !targetLanguage) {
    return res.status(400).json({ error: 'Code and target language are required.' });
  }

  // Security Edge Case: Enforce max 5,000 chars on backend too
  if (code.length > 5000) {
    return res.status(400).json({ error: 'Code exceeds 5,000 character limit.' });
  }

  if (!openai) {
    return res.status(500).json({ error: 'OpenAI API key not configured.' });
  }

  try {
    const systemInstruction = `You are an expert polyglot programmer. 
Your task is to translate the provided code into ${targetLanguage}.
CRITICAL INSTRUCTIONS:
1. Do NOT translate the code literally if the target language has a more idiomatic way of doing it (e.g., use list comprehensions in Python, Array.map in JavaScript, idiomatic error handling in Go/Rust).
2. ONLY output the raw translated code. 
3. DO NOT include markdown formatting (like \`\`\`python). Just the code itself.
4. Ensure the output compiles or runs natively in ${targetLanguage}.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemInstruction },
        { role: 'user', content: code }
      ]
    });

    let result = completion.choices[0].message.content;
    
    // Strip markdown if the LLM ignores instruction 3
    if (result.startsWith('```')) {
      const lines = result.split('\n');
      if (lines[0].startsWith('```')) lines.shift();
      if (lines[lines.length - 1].startsWith('```')) lines.pop();
      result = lines.join('\n');
    }

    res.json({ translatedCode: result });
  } catch (error) {
    console.error('OpenAI API error:', error);
    res.status(500).json({ error: 'Failed to convert code.' });
  }
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`AI Code Converter UI running at http://localhost:${port}`);
  });
}

module.exports = app;
