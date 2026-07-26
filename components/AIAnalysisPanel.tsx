"use client";

import { useState } from "react";
import { analyzePhotos } from "@/lib/analyzeClient";
import { AIAnalysisResult, PhotoItem } from "@/lib/types";
import { Card, CardDescription, CardTitle } from "./ui/Card";
import Button from "./ui/Button";

interface AIAnalysisPanelProps {
  photos: PhotoItem[];
  note: string;
  result: AIAnalysisResult | null;
  onResult: (result: AIAnalysisResult) => void;
}

export default function AIAnalysisPanel({
  photos,
  note,
  result,
  onResult,
}: AIAnalysisPanelProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

 const runAnalysis = async () => {
  // 檢查是否超過 10 次上限
  const currentUsage = parseInt(localStorage.getItem('ai_usage_count') || '0', 10);
  if (currentUsage >= 10) {
    alert('您已達到 10 次免費試用上限！如需繼續使用請聯繫專人開通。');
    return;
  }
  localStorage.setItem('ai_usage_count', (currentUsage + 1).toString());

  setLoading(true);
  setError(null);
  try {

      const images = photos.map((p) => p.base64);
      const analysis = await analyzePhotos(images, note);
      onResult(analysis);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardTitle>AI 施工照片分析</CardTitle>
      <CardDescription>由 GPT Vision 分析照片中的工程狀況</CardDescription>

      {!result && (
        <Button onClick={runAnalysis} disabled={loading || photos.length === 0} className="w-full">
          {loading ? "分析中…" : "開始 AI 分析"}
        </Button>
      )}

      {error && (
        <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {error}
        </p>
      )}

      {result && (
        <div className="flex flex-col gap-4">
          {result.needsManualReview && (
            <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-700">
              AI 無法明確判斷此照片，需要人工確認。
            </p>
          )}

          <AnalysisRow label="AI辨識工程類型" value={result.projectType} />
          <AnalysisRow label="問題描述" value={result.description} />
          <AnalysisRow label="建議施工方式" value={result.suggestedMethod} />
          <AnalysisRow label="建議材料" value={result.suggestedMaterials} />
          <AnalysisRow label="注意事項" value={result.cautions} />

          <Button variant="secondary" onClick={runAnalysis} disabled={loading} className="w-full">
            {loading ? "重新分析中…" : "重新分析"}
          </Button>
        </div>
      )}
    </Card>
  );
}

function AnalysisRow({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div>
      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-ink-500">
        {label}
      </p>
      <p className="text-sm leading-relaxed text-ink-900">{value}</p>
    </div>
  );
}
