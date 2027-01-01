import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Professional standard-Mandarin broadcast voice: clear, steady and suitable
// for pronunciation lessons and documentary-style narration.
const MANDARIN_TEACHER_VOICE_ID = "2I36mEahS1u7ZnTKUoaB";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { text?: unknown };
    const text = typeof body.text === "string" ? body.text.trim() : "";
    if (!text) {
      return NextResponse.json({ error: "Text is required." }, { status: 400 });
    }
    if (text.length > 2000) {
      return NextResponse.json({ error: "Text is too long. Please use 2,000 characters or fewer." }, { status: 413 });
    }

    const apiKey = process.env.ELEVENLABS_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "ElevenLabs TTS is not configured. Use the browser voice fallback." },
        { status: 503 }
      );
    }

    const response = await fetch(
      "https://api.elevenlabs.io/v1/text-to-speech/" + encodeURIComponent(MANDARIN_TEACHER_VOICE_ID) + "?output_format=mp3_44100_128",
      {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json",
          Accept: "audio/mpeg"
        },
        body: JSON.stringify({
          text,
          model_id: process.env.ELEVENLABS_TTS_MODEL || "eleven_multilingual_v2",
          language_code: "zh"
        }),
        cache: "no-store"
      }
    );

    if (!response.ok) {
      const detail = await response.text();
      console.error("ElevenLabs TTS failed:", response.status, detail.slice(0, 500));
      return NextResponse.json({ error: "The speech provider could not generate audio." }, { status: 502 });
    }

    const audio = await response.arrayBuffer();
    return new Response(audio, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "private, max-age=3600",
        "Content-Length": String(audio.byteLength)
      }
    });
  } catch (error) {
    console.error("Speech route error:", error);
    return NextResponse.json({ error: "Unable to generate speech right now." }, { status: 500 });
  }
}
