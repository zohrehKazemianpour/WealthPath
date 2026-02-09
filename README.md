# 💬 WealthPath

An AI-powered financial literacy chatbot that makes understanding money accessible to everyone.

## About

Financial literacy is a critical life skill, yet many people lack access to clear, approachable financial education. WealthPath bridges this gap by providing an interactive AI assistant that explains financial concepts in simple, UK-focused terms.

## Tech Stack

Built with Node.js and Express on the backend, vanilla JavaScript on the frontend, and powered by Anthropic's Claude API (Sonnet 4). Uses CORS and dotenv for configuration.

## Current Status

🚧 This project is in active development.

Right now, the app has a working chat interface with AI-powered financial advice focused on UK users. I'm currently building out conversation memory, topic suggestions, educational frameworks, budget calculators, and preparing for deployment.

## Setup

Clone the repo and install dependencies:

```bash
git clone <repository-url>
cd cf_ai_wealthpath
npm install
```

Create a `.env` file in the root with your Anthropic API key:

```
ANTHROPIC_API_KEY=your_api_key_here
```

Start the server:

```bash
node src/server.js
```

Open `http://localhost:3000` in your browser.

## 💡 Why This Project?

Years ago, a colleague at school told me she was opting out of the pension scheme to get more money in her paycheck. I knew it was wrong that she was losing out on employer contributions and long-term financial security but I didn't have the knowledge or tools to explain it clearly to her.

That conversation stayed with me. Now, as a software engineer, I have the skills to build something that could help people like her make informed financial decisions. WealthPath is for everyday people who need accessible financial guidance but don't know where to start.

As someone transitioning from education and social sciences into software engineering, I'm passionate about building technology that serves real human needs. Financial literacy can be transformative, not just for individuals, but for entire communities.


Built by Zohreh Kazemianpour
