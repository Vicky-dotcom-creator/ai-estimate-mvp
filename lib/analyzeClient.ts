import { AIAnalysisResult } from "./types";

export async function analyzePhotos(
  images: string[],
  note?: string
): Promise<AIAnalysisResult> {
  const res = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ images, note }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error ?? "分析失敗，請稍後再試");
  }

  return data as AIAnalysisResult;
}
