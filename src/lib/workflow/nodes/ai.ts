interface AiNodeConfig {
  prompt: string;
  model?: string;
}

export async function executeAiNode(
  config: AiNodeConfig
) {
  const { prompt, model = "llama3.1" } = config;

  try {
    const res = await fetch(
      "http://localhost:11434/api/generate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          prompt,
          stream: false,
        }),
      }
    );

    // التحقق من نجاح الطلب
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text);
    }

    // تحويل الاستجابة إلى JSON
    const data = await res.json();

    return {
      success: true,
      output: data.response,
    };

  } catch (error: unknown) {

    const message =
      error instanceof Error
        ? error.message
        : "Unknown error";

    throw new Error(
      `AI Generation failed: ${message}`
    );
  }
}