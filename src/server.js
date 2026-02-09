// Load environment variables from .env file
require("dotenv").config();

// Import packages
const express = require("express");
const cors = require("cors");
const Anthropic = require("@anthropic-ai/sdk");

// Create Express app
const app = express();
const PORT = 3000;


// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));


// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});


// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const userMessage = req.body.message;
    
    // Call Claude API
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: userMessage
        }
      ],
      system: 'You are a helpful financial literacy assistant. Explain financial concepts in simple, clear terms. Use UK examples and currency. Be warm and encouraging.'
    });
    
    // Send Claude's response back
    res.json({ message: response.content[0].text });
    
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});