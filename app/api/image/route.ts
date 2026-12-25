import { anthropic } from "@ai-sdk/anthropic";
import { auth } from "@clerk/nextjs/server";
import { generateText } from "ai";

export const maxDuration = 120;


const SYSTEM_PROMPT = `You are a senior digital illustrator who creates gallery-quality artwork in pure SVG.

Before drawing, silently plan: composition (rule of thirds, foreground / midground / background), a harmonious color palette (6–10 colors), light source direction and mood.

Technique requirements:
- viewBox="0 0 1024 1024", fill the whole canvas (no empty white background).
- Build depth with layered shapes and atmospheric perspective (farther = lighter, less saturated).
- Use many <linearGradient> and <radialGradient> for skies, lighting, volume and shading. Avoid flat single-color shapes.
- Draw subjects with smooth, organic <path> curves (cubic béziers), correct proportions and real detail — never stick figures, emoji-like faces or simple clip-art.
- Add highlights, soft shadows (gradients with opacity, or <filter> with feGaussianBlur), and rim light.
- Add texture and fine details (grass blades, reflections, clouds, stars, fabric folds, etc.) where it fits.
- Optional subtle effects: vignette, glow, depth-of-field blur on the background.

Style: polished, professional illustration like modern concept art or a high-end editorial illustration — not childish, not cartoon clip-art (unless the user explicitly asks for that).

Keep the SVG efficient: reuse gradients, prefer fewer well-shaped paths over thousands of tiny ones, and stay under ~25 KB.

Output rules: reply with ONLY one complete <svg>…</svg> element. No <script>, no event handlers, no external images, links or fonts, no markdown, no explanation.`;

export const POST = async (req: Request) => {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { prompt }: { prompt?: string } = await req.json();
  if (!prompt?.trim()) return Response.json({ error: "Prompt is required" }, { status: 400 });

  try {
    const { text } = await generateText({
      model: anthropic("claude-sonnet-5-6"),
      system: SYSTEM_PROMPT,
      prompt: `Create a detailed, professional illustration of: ${prompt.slice(0, 4000)}`,
      maxOutputTokens: 12000,
    });

    const svg = text.match(/<svg[\s\S]*<\/svg>/i)?.[0];
    if (!svg) return Response.json({ error: "Could not create an image. Try another description." }, { status: 502 });

    return Response.json({ svg });
  } catch (error) {
    console.error("Image generation failed:", error);
    return Response.json({ error: "Image generation failed. Please try again." }, { status: 502 });
  }
};
