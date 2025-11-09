# ConversAI Local Chatbot

A privacy-first, local AI chatbot built using React (frontend) + Node/Express (backend) + Ollama (local LLM engine).

## 🔍 Overview

### Goal:
Create a chatbot web app that communicates with local large language models (LLMs) like llama3, mistral, or phi3 through Ollama, running completely offline.

### Why Local?
- ✅ No API key required
- ✅ Full data privacy
- ✅ Zero cost per token
- ✅ Instant development flexibility

## 🏗️ Project Structure
```
conversai-local/
│
├── client/                # React Frontend (Vite + Tailwind)
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── MessageBubble.jsx
│   │   │   └── InputBox.jsx
│   │   ├── assets/
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── server/                # Node.js Backend
│   ├── index.js
│   ├── routes/
│   │   └── chatRoutes.js
│   ├── controllers/
│   │   └── chatController.js
│   ├── package.json
│
└── README.md
```

## 🧩 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React (Vite) | Chat UI |
| Styling | Tailwind CSS + Framer Motion | Modern, animated interface |
| Backend | Node.js (Express) | Middleware between UI & Ollama |
| AI Engine | Ollama (local models: llama3, mistral, etc.) | Natural language generation |
| Communication | REST API (JSON) | `/api/chat` endpoint |
| Storage (optional) | Local JSON or SQLite | Save chat history |

## 📋 Prerequisites

- **Node.js** 18+ (for native fetch API support)
- **Ollama** installed and running
- **npm** or **yarn** package manager

## ⚙️ Setup Instructions

### 🧩 1. Install & Setup Ollama

1. **Install Ollama:**
   - Visit https://ollama.com/download
   - Install for your OS

2. **Pull a free model:**
   
   **Recommended: Start with a smaller model** (especially if you have < 16GB RAM):
   ```bash
   ollama pull phi3         # Phi-3 mini (~4GB RAM) - RECOMMENDED
   ollama pull gemma:2b     # Gemma 2B (~2GB RAM) - Smallest
   ollama pull llama3:8b    # Llama3 8B (~8GB RAM) - Medium
   ollama pull llama3       # Llama3 full (~16GB+ RAM) - Large
   ```

   **Note:** The default model in the backend is set to `phi3`. If you want to use a different model, edit `server/controllers/chatController.js` and change the default model.

3. **Test the model:**
   ```bash
   ollama run phi3
   # Or: ollama run gemma:2b, ollama run llama3:8b, etc.
   ```
   Type any prompt — confirm it responds locally.

4. **Note:** Ollama runs a local server on port 11434 by default. The backend will communicate with Ollama via HTTP API.

### 🖥️ 2. Setup Backend (Express Server)

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Test the backend:**
   - Server should be running on `http://localhost:5000`
   - Use Postman or curl to test:
     ```bash
     curl -X POST http://localhost:5000/api/chat \
       -H "Content-Type: application/json" \
       -d '{"prompt": "Hello!"}'
     ```

### 🎨 3. Setup Frontend (React + Tailwind)

1. **Navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - Frontend should be running on `http://localhost:5173`
   - Open the URL in your browser

## 🚀 Running the Project

You need to run both server and client in separate terminals:

**Terminal 1 (Backend):**
```bash
cd server
npm start
```

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```

Then open 👉 http://localhost:5173/

## 🔧 Optional Improvements

| Feature | Description |
|---------|-------------|
| Chat History | Save messages to localStorage or SQLite |
| Model Selector | Dropdown to switch between llama3, mistral, phi3, etc. |
| Markdown Support | Use react-markdown for rich text rendering |
| Voice Mode | Use Web Speech API for text-to-speech |
| Prompt Templates | Predefined prompts (Summarize, Explain, Translate...) |
| Multi-turn Context | Maintain conversation history for deeper responses |

## 🧠 Example Interaction

**User:** "Explain how neural networks work."

**Bot (Llama3):**
> Neural networks are computational systems inspired by the human brain. They consist of layers of nodes called neurons that process information using weighted connections...

All generated locally — no internet, no API key.

## ✅ Summary

### Key Points:
- **Frontend:** React + Tailwind + Framer Motion
- **Backend:** ExpressJS → endpoint `/api/chat`
- **Local AI:** Ollama CLI command `ollama run model_name`
- **Communication:** `fetch()` POST JSON from React
- **No .env, no API key** — purely local stack
- **Architecture:** Modular, clear separation of concerns

## 🐛 Troubleshooting

### Ollama not found
- Make sure Ollama is installed and added to your PATH
- Test by running `ollama --version` in terminal

### Model not found
- Make sure you've pulled the model: `ollama pull llama3`
- Check available models: `ollama list`

### Connection errors
- Ensure backend is running on port 5000
- Check that Ollama is running (it starts automatically when you run `ollama run`, or manually start with `ollama serve`)
- Verify Ollama is accessible at `http://localhost:11434`
- Check that CORS is enabled in the backend
- Make sure Node.js version is 18+ (for native fetch support)

### Backend can't connect to Ollama
- Ollama should be running on port 11434 (default)
- Test Ollama API directly: `curl http://localhost:11434/api/tags` (should list available models)
- If Ollama is not running, start it: `ollama serve` (or it starts automatically when using `ollama run`)

### Memory/GPU Errors
If you see errors like "model requires more system memory than is currently available":
- **Problem:** The model (llama3) is too large for your available RAM/VRAM
- **Solutions:**
  1. **Use a smaller model:**
     ```bash
     ollama pull llama3:8b    # 8B parameter model (requires ~8GB RAM)
     ollama pull phi3         # Phi-3 mini (requires ~4GB RAM)
     ollama pull mistral:7b   # Mistral 7B (requires ~7GB RAM)
     ollama pull gemma:2b     # Gemma 2B (requires ~2GB RAM)
     ```
  2. **Update the default model in the backend** or pass it in the request:
     - Edit `server/controllers/chatController.js` and change `model = 'llama3'` to `model = 'phi3'` (or another smaller model)
     - Or send `{"prompt": "Hello", "model": "phi3"}` in the request body
  3. **Close other applications** to free up RAM
  4. **Check available RAM:** Make sure you have at least 8GB free for llama3, or 4GB for smaller models

## 📝 License

MIT

