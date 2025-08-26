// Configuración de proveedores de API
export const API_PROVIDERS = {
  LM_STUDIO: 'lm-studio',
  OPENAI: 'openai',
  OLLAMA: 'ollama',
  HUGGINGFACE: 'huggingface'
};

// Mapeo de modelos por proveedor
export const MODEL_MAP = {
  [API_PROVIDERS.LM_STUDIO]: {
    'Mistral': 'Mistral-7B-Instruct-v0.1',
    'DeepSeek': 'DeepSeek-Coder-1.3B', 
    'Phi': 'Phi-2',
  },
  [API_PROVIDERS.OPENAI]: {
    'GPT-3.5 Turbo': 'gpt-3.5-turbo',
    'GPT-4': 'gpt-4',
    'GPT-4 Turbo': 'gpt-4-turbo-preview'
  },
  [API_PROVIDERS.OLLAMA]: {
    'Llama 2': 'llama2',
    'Mistral': 'mistral',
    'Code Llama': 'codellama'
  },
  [API_PROVIDERS.HUGGINGFACE]: {
    'Mistral 7B': 'mistralai/Mistral-7B-Instruct-v0.2',
    'CodeGen': 'Salesforce/codegen-350M-mono'
  }
};

// Determinar el proveedor basado en la URL base
export const getApiProvider = () => {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  
  if (baseUrl.includes('openai')) return API_PROVIDERS.OPENAI;
  if (baseUrl.includes('ollama')) return API_PROVIDERS.OLLAMA;
  if (baseUrl.includes('huggingface')) return API_PROVIDERS.HUGGINGFACE;
  return API_PROVIDERS.LM_STUDIO; // Por defecto
};

// Obtener modelos disponibles para el proveedor actual
export const getAvailableModels = () => {
  const provider = getApiProvider();
  return MODEL_MAP[provider] || MODEL_MAP[API_PROVIDERS.LM_STUDIO];
};

// Construir el cuerpo de la solicitud según el proveedor
const buildRequestBody = (provider, model, prompt) => {
  const systemPrompt = "You are a senior web developer. Your only task is to generate clean and complete HTML code with internal CSS using Tailwind CSS via CDN. " +
    "Follow these strict rules:\n" +
    "1. Output ONLY valid HTML code. Do NOT include markdown syntax like ```html or explanations.\n" +
    "2. Use Tailwind CSS by including the CDN link inside the <head> tag.\n" +
    "3. Write fully functional and visually polished websites based on the user's description.\n" +
    "4. For placeholder images, use the URL format: https://placehold.co/[width]x[height]\n" +
    "5. Use semantic HTML tags and structure the code well with proper indentation.\n" +
    "6. The entire layout and content must be inside a single HTML file.\n" +
    "7. Add relevant sample content when necessary (text, images, buttons, etc.).\n" +
    "8. DO NOT include any JavaScript unless the user specifically requests it.\n" +
    "Always generate a complete and visually appealing website that matches the user's request.";

  const baseBody = {
    model: model,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: `Create a complete, responsive website based on the following description:\n\n${prompt}` }
    ],
    temperature: 0.7,
    max_tokens: 1800,
  };

  // Ajustes específicos por proveedor
  switch (provider) {
    case API_PROVIDERS.OPENAI:
      return baseBody;
    
    case API_PROVIDERS.OLLAMA:
      return {
        ...baseBody,
        stream: false
      };
    
    case API_PROVIDERS.HUGGINGFACE:
      return {
        ...baseBody,
        max_tokens: 2048,
        top_p: 0.9
      };
    
    default: // LM Studio y otros
      return baseBody;
  }
};

// Función para generar código HTML mediante la API
export const generateHTMLCode = async (modelKey, prompt) => {
  try {
    const provider = getApiProvider();
    const models = getAvailableModels();
    const model = models[modelKey] || Object.values(models)[0];
    
    const baseUrl = import.meta.env.VITE_API_BASE_URL;
    const apiKey = import.meta.env.VITE_API_KEY;

    const requestBody = buildRequestBody(provider, model, prompt);

    let endpoint = '/v1/chat/completions';
    
    // Endpoints específicos por proveedor
    if (provider === API_PROVIDERS.HUGGINGFACE) {
      endpoint = '/models/${model}/chat/completions';
    }

    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
        ...(provider === API_PROVIDERS.HUGGINGFACE && {
          "x-use-cache": "false"
        })
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    // Manejar diferentes formatos de respuesta
    let generatedText = '';
    if (provider === API_PROVIDERS.HUGGINGFACE) {
      generatedText = data.choices[0].message.content;
    } else {
      generatedText = data.choices[0].message.content;
    }

    return generatedText;
  } catch (error) {
    console.error("Error generating code:", error);
    throw new Error(`Error conectando con la API: ${error.message}`);
  }
};

// Función para limpiar el código generado
export const cleanGeneratedCode = (code) => {
  return code
    .replace(/```html/g, "")
    .replace(/```/g, "")
    .replace(/source\.unsplash\.com/g, "placehold.co")
    .replace(/(https:\/\/placehold\.co)\/(\d+)x(\d+)/g, "$1/$2x$3")
    .replace(/^.*?(<!DOCTYPE html>)/s, "$1") // Recorta todo antes del HTML real
    .trim();
};

// Función para verificar si la API está disponible
export const checkAPIStatus = async () => {
  try {
    const provider = getApiProvider();
    const baseUrl = import.meta.env.VITE_API_BASE_URL;
    const apiKey = import.meta.env.VITE_API_KEY;

    let endpoint = '/v1/models';
    if (provider === API_PROVIDERS.HUGGINGFACE) {
      endpoint = '/models';
    }

    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
      },
    });
    
    return response.ok;
  } catch (error) {
    return false;
  }
};