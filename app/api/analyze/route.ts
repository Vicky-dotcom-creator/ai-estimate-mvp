import { NextRequest, NextResponse } from "next/server";
import { PROJECT_TYPES } from "@/lib/types";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `你是一位台灣工程估價顧問，專門透過施工照片判斷工程狀況。

請嚴格遵守：
- 只根據照片中「實際看得到」的內容作答，不能推測、不能幻想沒有依據的細節。
- 如果照片模糊、角度不足、或無法明確判斷工程類型與狀況，請直接在 needsManualReview 填 true，並在 description 填寫「需要人工確認」，其餘欄位可簡短說明原因。
- 所有文字內容一律使用「繁體中文」。
- 工程類型（projectType）請盡量從以下列表中選一個最接近的：${PROJECT_TYPES.join("、")}。如果都不符合，請照實填寫或填「需要人工確認」。
- 只回傳 JSON，不要加任何說明文字、不要使用 markdown code block。

請回傳符合以下格式的 JSON：
{
  "projectType": "string",
  "description": "string，問題描述",
  "suggestedMethod": "string，建議施工方式",
  "suggestedMaterials": "string，建議材料",
  "cautions": "string，注意事項",
  "needsManualReview": boolean
}`;

interface AnalyzeRequestBody {
  images: string[]; // base64 data URLs
  note?: string;
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "伺服器尚未設定 OPENAI_API_KEY，請參考 README 設定環境變數。" },
      { status: 500 }
    );
  }

  let body: AnalyzeRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "請求格式錯誤" }, { status: 400 });
  }

  const { images, note } = body;
  if (!images || images.length === 0) {
    return NextResponse.json({ error: "請至少上傳一張施工照片" }, { status: 400 });
  }

  const userContent: Array<Record<string, unknown>> = [
    {
      type: "text",
      text: note
        ? `以下是施工照片，補充備註：${note}`
        : "以下是施工照片，請依系統指示分析。",
    },
    ...images.map((base64) => ({
      type: "image_url",
      image_url: { url: base64 },
    })),
  ];

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o",
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userContent },
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json(
        { error: `OpenAI API 錯誤：${errText}` },
        { status: 502 }
      );
    }

    const data = await response.json();
    const raw: string = data.choices?.[0]?.message?.content ?? "";

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      // Model didn't return valid JSON — treat as "needs manual review"
      // rather than guessing at a shape.
      return NextResponse.json({
        projectType: "",
        description: "需要人工確認",
        suggestedMethod: "",
        suggestedMaterials: "",
        cautions: "",
        needsManualReview: true,
      });
    }

    return NextResponse.json({
      projectType: parsed.projectType ?? "",
      description: parsed.description ?? "需要人工確認",
      suggestedMethod: parsed.suggestedMethod ?? "",
      suggestedMaterials: parsed.suggestedMaterials ?? "",
      cautions: parsed.cautions ?? "",
      needsManualReview: Boolean(parsed.needsManualReview),
    });
  } catch (err) {
    return NextResponse.json(
      { error: `無法連線至 OpenAI：${(err as Error).message}` },
      { status: 502 }
    );
  }
}
