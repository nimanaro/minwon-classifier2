import { NextRequest, NextResponse } from "next/server";
import { classifyComplaint } from "@/lib/llm";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text } = body;

    // Validate input
    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { error: "텍스트를 입력해주세요" },
        { status: 400 }
      );
    }

    const trimmedText = text.trim();
    if (trimmedText.length === 0) {
      return NextResponse.json(
        { error: "공백이 아닌 텍스트를 입력해주세요" },
        { status: 400 }
      );
    }

    // Classify using LLM
    const result = await classifyComplaint(trimmedText);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Classification error:", error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "요청 형식이 올바르지 않습니다" },
        { status: 400 }
      );
    }

    if (error instanceof Error) {
      // Check if it's a validation error
      if (error.message.includes("Invalid") || error.message.includes("Could not parse")) {
        return NextResponse.json(
          { error: "분류 결과를 파싱할 수 없습니다: " + error.message },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      { error: "분류 중 오류가 발생했습니다" },
      { status: 500 }
    );
  }
}
