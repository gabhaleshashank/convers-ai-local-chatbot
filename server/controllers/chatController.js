export const handleChat = async (req, res) => {
  // Default to gemma3:1b (smallest model, ~1GB RAM) - already installed
  // You can change this to 'llama3', 'phi3', 'mistral:7b', etc. based on your system
  // Available models on your system: gemma3:1b, llama3:latest
  const { prompt, model = 'gemma3:1b' } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  try {
    // Use Ollama's HTTP API (default port 11434)
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model,
        prompt: prompt,
        stream: false,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorData;
      try {
        errorData = JSON.parse(errorText);
      } catch {
        errorData = { error: errorText };
      }
      
      return res.status(500).json({
        error: 'Failed to get response from Ollama',
        details: errorData.error || errorText || `HTTP ${response.status}`,
        hint: errorData.error?.includes('memory') 
          ? 'Not enough system memory. Try using a smaller model like gemma3:1b or close other applications.'
          : errorData.error?.includes('not found')
          ? 'Model not found. Make sure the model is installed with: ollama pull <model-name>'
          : 'Check Ollama logs for more details.'
      });
    }

    const data = await response.json();
    res.json({ response: data.response || '' });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to communicate with Ollama',
      details: error.message,
      hint: 'Make sure Ollama is running. Start it by running: ollama serve',
    });
  }
};

