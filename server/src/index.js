const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const OpenAI = require('openai');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  throw new Error('OPENAI_API_KEY is missing from environment variables.');
}

const openai = new OpenAI({ apiKey });

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json('Hello World!');
});

app.post('/api/generate-followup-questions', async (req, res) => {
  const { baseIdea } = req.body;

  try {
    const chatCompletion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant for designing PCBs.',
        },
        {
          role: 'user',
          content: `Generate 3 specific follow-up questions to gather requirements for this PCB idea: "${baseIdea}". Return only plain questions separated by newlines. Do not return JSON, brackets, or quotation marks.`,
        },
      ],
    });

    const content = chatCompletion.choices[0].message.content.trim();

    // Handle if content is returned as JSON array
    let questions = [];
    try {
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) {
        questions = parsed;
      } else {
        throw new Error();
      }
    } catch {
      // Fallback to splitting by lines
      questions = content
        .split('\n')
        .map((q) => q.replace(/^\d+[\.\)]?\s*/, '').trim())
        .filter((q) => q.length > 0);
    }

    res.json({ questions });
  } catch (err) {
    console.error('Error generating questions:', err.message);
    res.status(500).json({ error: 'Failed to generate questions' });
  }
});




// Generate system requirement document
app.post('/api/generate-pcb-spec', async (req, res) => {
  const { baseIdea, powerSupply, size, usageType } = req.body;

  const prompt = `Given the following PCB design details:
- Base Idea: ${baseIdea}
- Power Supply: ${powerSupply}
- PCB Size: ${size}
- Usage Type: ${usageType}

Generate a detailed system requirement specification for this PCB project in professional technical format.`;

  try {
    const chatCompletion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: 'You are a professional electronics engineer.' },
        { role: 'user', content: prompt },
      ],
    });

    const document = chatCompletion.choices[0].message.content;
    res.json({ document });
  } catch (err) {
    console.error('Error generating document:', err.message);
    res.status(500).json({ error: 'Failed to generate document' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
