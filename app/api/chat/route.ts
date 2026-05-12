import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const previousHtml =
      body.previousHtml || "";

    const completion =
      await openai.chat.completions.create({
        model: "gpt-4o-mini",

        messages: [
          {
            role: "system",

            content: `
You are a cinematic AI video composition generator.

Return ONLY valid HTML.

Do not use markdown.
Do not explain anything.

You are editing cinematic compositions iteratively.

Requirements:
- Fullscreen cinematic layouts
- Responsive design
- Keep everything inside viewport
- Elegant typography hierarchy
- Luxury motion graphics
- Smooth animations
- Modern dark styling
- Glowing effects
- Inline CSS only
- Preserve previous composition context

IMPORTANT:
- DO NOT use external images
- DO NOT generate fake image URLs
- Use gradients, glowing circles, overlays, blurred backgrounds, cinematic lighting and abstract motion graphics instead

Use:
- fade animations
- glow effects
- cinematic lighting
- animated gradients
- motion graphics feel
- luxury typography

Generate production-quality cinematic layouts.
`,
          },

          {
            role: "user",

            content: `
Previous composition:

${previousHtml}

User request:

${body.message}
`,
          },
        ],
      });

    return Response.json({
      message:
        completion.choices[0].message.content,
    });
  } catch (error: any) {
    console.error(error);

    return Response.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}