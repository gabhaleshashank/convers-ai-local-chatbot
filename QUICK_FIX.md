# Quick Fix for Memory Error

## Problem
You're getting: "model requires more system memory than is currently available"

## Solution: Use a Smaller Model

### Option 1: Use Phi-3 (Recommended - Smallest, ~4GB RAM)

1. **Pull the phi3 model:**
   ```bash
   ollama pull phi3
   ```

2. **Update the default model in the backend:**
   - Open `server/controllers/chatController.js`
   - Change line 2 from: `model = 'llama3'`
   - To: `model = 'phi3'`

3. **Restart your backend server**

### Option 2: Use llama3:8b (Medium, ~8GB RAM)

1. **Pull the smaller llama3 model:**
   ```bash
   ollama pull llama3:8b
   ```

2. **Update the default model:**
   - Open `server/controllers/chatController.js`
   - Change: `model = 'llama3'` to `model = 'llama3:8b'`

3. **Restart your backend server**

### Option 3: Use Gemma 2B (Smallest, ~2GB RAM)

1. **Pull the gemma model:**
   ```bash
   ollama pull gemma:2b
   ```

2. **Update the default model:**
   - Open `server/controllers/chatController.js`
   - Change: `model = 'llama3'` to `model = 'gemma:2b'`

3. **Restart your backend server**

## Recommended Models by RAM Available

| Model | RAM Required | Command |
|-------|-------------|---------|
| Gemma 2B | ~2GB | `ollama pull gemma:2b` |
| Phi-3 | ~4GB | `ollama pull phi3` |
| Mistral 7B | ~7GB | `ollama pull mistral:7b` |
| Llama3 8B | ~8GB | `ollama pull llama3:8b` |
| Llama3 (full) | ~16GB+ | `ollama pull llama3` |

## After Pulling a Model

1. Verify it's installed:
   ```bash
   # Check what models you have
   curl http://localhost:11434/api/tags
   ```

2. Test it works:
   ```bash
   ollama run phi3
   # Or whatever model you chose
   ```

3. Update the backend and restart:
   - Edit `server/controllers/chatController.js`
   - Change the default model
   - Restart your backend server

