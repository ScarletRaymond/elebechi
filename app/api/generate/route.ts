import OpenAI from "openai";
import { NextResponse } from "next/server";
import { buildUserPrompt, SYSTEM_PROMPT } from "@/lib/prompt";
import type { PitchResult } from "@/lib/types";

const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

const responseSchema = {
  name: "elevator_pitch_result",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      ideaSummary: {
        type: "object",
        additionalProperties: false,
        properties: {
          what: { type: "string" },
          who: { type: "string" },
          problem: { type: "string" }
        },
        required: ["what", "who", "problem"]
      },
      professionalPitch: { type: "string" },
      casualPitch: { type: "string" }
    },
    required: ["ideaSummary", "professionalPitch", "casualPitch"]
  }
} as const;

function isValidRequestBody(body: unknown): body is {
  what: string;
  who: string;
  problem: string;
} {
  if (!body || typeof body !== "object") {
    return false;
  }

  const values = body as Record<string, unknown>;

  return ["what", "who", "problem"].every((key) => {
    const value = values[key];
    return typeof value === "string" && value.trim().length > 0;
  });
}

function isPitchResult(data: unknown): data is PitchResult {
  if (!data || typeof data !== "object") {
    return false;
  }

  const value = data as Record<string, unknown>;
  const summary = value.ideaSummary;

  return (
    typeof value.professionalPitch === "string" &&
    typeof value.casualPitch === "string" &&
    !!summary &&
    typeof summary === "object" &&
    typeof (summary as Record<string, unknown>).what === "string" &&
    typeof (summary as Record<string, unknown>).who === "string" &&
    typeof (summary as Record<string, unknown>).problem === "string"
  );
}

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "Generation failed. Please try again." },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();

    if (!isValidRequestBody(body)) {
      return NextResponse.json(
        { error: "Please complete all fields." },
        { status: 400 }
      );
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await client.chat.completions.create({
      model,
      temperature: 0.7,
      response_format: {
        type: "json_schema",
        json_schema: responseSchema
      },
      messages: [
        {
          role: "system",
          content: SYSTEM_PROMPT
        },
        {
          role: "user",
          content: buildUserPrompt(body)
        }
      ]
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error("Missing model content");
    }

    const parsed = JSON.parse(content) as unknown;

    if (!isPitchResult(parsed)) {
      throw new Error("Invalid response shape");
    }

    return NextResponse.json(parsed);
  } catch {
    return NextResponse.json(
      { error: "Generation failed. Please try again." },
      { status: 500 }
    );
  }
}
