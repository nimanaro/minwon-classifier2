import { CATEGORIES } from "./constants";

const CATEGORY_LIST = Object.entries(CATEGORIES)
  .map(([key, value]) => `${key}: ${value}`)
  .join(", ");

export async function classifyComplaint(text: string): Promise<{
  label: number;
  category: string;
  reason: string;
}> {
  const apiKey = process.env.LLM_API_KEY;
  const apiEndpoint = process.env.LLM_API_ENDPOINT || "https://api.openai.com/v1/chat/completions";
  const model = process.env.LLM_MODEL || "gpt-3.5-turbo";

  if (!apiKey) {
    throw new Error("LLM_API_KEY is not set in environment variables");
  }

  const systemPrompt = `You are a complaint classification assistant. Classify the given complaint into one of these categories:
${CATEGORY_LIST}

Respond with a JSON object containing:
- label: the category number (0-7)
- category: the category name in Korean
- reason: brief explanation why this complaint belongs to this category (in Korean)

Example response:
{"label": 0, "category": "민원행정", "reason": "행정 절차와 관련된 민원입니다"}`;

  const response = await fetch(apiEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: text,
        },
      ],
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`LLM API Error: ${error.error?.message || "Unknown error"}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("No response from LLM API");
  }

  // Extract JSON from response
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Could not parse LLM response as JSON");
  }

  const result = JSON.parse(jsonMatch[0]);

  // Validate response format
  if (typeof result.label !== "number" || !Number.isInteger(result.label)) {
    throw new Error("Invalid label format in response");
  }

  if (result.label < 0 || result.label > 7) {
    throw new Error("Label must be between 0 and 7");
  }

  if (typeof result.category !== "string") {
    throw new Error("Invalid category format in response");
  }

  if (typeof result.reason !== "string") {
    throw new Error("Invalid reason format in response");
  }

  return result;
}
