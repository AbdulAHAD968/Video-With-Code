import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateVideoContent(prompt) {
  const response = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: `You are a world-class creative director specializing in cinematic product launch videos.
Transform the user's prompt into a structured video script.
Return ONLY a valid JSON object with this exact structure:
{
  "title": "Brand or product name (max 4 words)",
  "subtitle": "Cinematic headline or tagline (max 10 words)",
  "body": "One powerful sentence describing the core value proposition (max 20 words)",
  "tagline": "Closing tagline shown in the outro (max 8 words)",
  "accentColor": "A hex color that fits the brand mood (e.g. #0055cc, #003c33, #1863dc, #ff7759)"
}
No markdown, no explanation — only the JSON object.`,
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    response_format: { type: 'json_object' },
  });

  return JSON.parse(response.choices[0].message.content);
}
