export const GROQ_API_KEY = process.env.GROQ_API_KEY;

type GroqMessage = {
  role: 'user' | 'assistant' | 'system';
  content: string;
};

type GroqOptions = {
  model?: string;
  temperature?: number;
  max_tokens?: number;
  response_format?: { type: 'json_object' };
};

export async function callGroq(
  messages: GroqMessage[],
  options: GroqOptions = {}
) {
  if (!GROQ_API_KEY) {
    throw new Error('GROQ_API_KEY is not set in environment variables.');
  }

  const {
    model = 'llama-3.3-70b-versatile', // High-performance model on Groq
    temperature = 0.7,
    max_tokens,
    response_format,
  } = options;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${GROQ_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages,
      temperature,
      max_tokens,
      ...(response_format ? { response_format } : {}),
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Groq API Error:', errorText);
    throw new Error(`Groq API responded with status: ${response.status}`);
  }

  const data = await response.json();
  return {
    content: data.choices[0].message.content,
    usage: data.usage || { total_tokens: 0 }
  };
}
