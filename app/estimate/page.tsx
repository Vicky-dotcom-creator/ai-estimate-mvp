"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import StepIndicator from "@/components/StepIndicator";
import PhotoUpload from "@/components/PhotoUpload";
import BasicInfoForm from "@/components/BasicInfoForm";
import AIAnalysisPanel from "@/components/AIAnalysisPanel";
import EstimateEditor from "@/components/EstimateEditor";
import PdfDownloadButton from "@/components/PdfDownloadButton";
import Button from "@/components/ui/Button";
import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import {
  AIAnalysisResult,
  BasicInfo,
  EstimateItem,
  PhotoItem,
  ProjectType,
  estimateTotal,
} from "@/lib/types";
import { buildInitialEstimate } from "@/lib/pricing";

const STEPS = ["上傳照片", "基本資料", "AI 分析", "估價內容", "確認送出"];

export default function EstimatePage() {
  const [step, setStep] = useState(1);
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [basicInfo, setBasicInfo] = useState<BasicInfo>({
    customerName: "",
    siteAddress: "",
    note: "",
    projectType: "",
  });
  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null);
  const [items, setItems] = useState<EstimateItem[]>([]);

  const total = useMemo(() => estimateTotal(items), [items]);

  const handleAnalysisResult = (result: AIAnalysisResult) => {
    setAnalysis(result);

    // If AI recognised a valid project type and none was chosen yet,
    // auto-select it and seed the estimate — the user can still edit everything.
    const matchedType = result.projectType as ProjectType;
    const isKnownType = [
      "防水", "水電", "油漆", "泥作", "木工", "鐵工", "拆除", "清潔", "冷氣", "抓漏",
    ].includes(matchedType);

    if (isKnownType) {
      setBasicInfo((prev) => ({
        ...prev,
        projectType: prev.projectType || matchedType,
      }));
      if (items.length === 0) {
        setItems(buildInitialEstimate(basicInfo.projectType as ProjectType));
      }
    }
  };

  const goNext = () => setStep((s) => Math.min(s + 1, STEPS.length));
  const goBack = () => setStep((s) => Math.max(s - 1, 1));

  const canProceedFromStep1 = photos.length > 0;
  const canProceedFromStep2 = basicInfo.customerName.trim() !== "" && basicInfo.projectType !== "";

  return (
    <main className="mx-auto min-h-screen max-w-lg px-4 pb-28 pt-6">
      <div className="mb-4 flex items-center justify-between">
        <Link href="/" className="text-sm text-ink-500 hover:text-ink-700">
          ← 返回首頁
        </Link>
      </div>

      <StepIndicator steps={STEPS} currentStep={step} />

      <div className="flex flex-col gap-4">
        {step === 1 && <PhotoUpload photos={photos} onChange={setPhotos} />}

        {step === 2 && <BasicInfoForm info={basicInfo} onChange={setBasicInfo} />}

        {step === 3 && (
          <AIAnalysisPanel
            photos={photos}
            note={basicInfo.note}
            result={analysis}
            onResult={handleAnalysisResult}
          />
        )}

        {step === 4 && (
          <>
            {items.length === 0 && (
              <Card>
                <CardTitle>尚未有估價項目</CardTitle>
                <CardDescription>
                  請先在「基本資料」選擇工程類型，系統會自動帶入常用項目，你也可以自行新增。
                </CardDescription>
                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={() => setItems(buildInitialEstimate(basicInfo.projectType))}
                  disabled={!basicInfo.projectType}
                >
                  帶入「{basicInfo.projectType || "尚未選擇"}」常用項目
                </Button>
              </Card>
            )}
            <EstimateEditor items={items} onChange={setItems} />
          </>
        )}

        {step === 5 && (
          <Card>
            <CardTitle>確認並下載</CardTitle>
            <CardDescription>確認資訊無誤後，下載 PDF 報價單</CardDescription>

            <div className="mb-4 flex flex-col gap-2 text-sm">
              <SummaryRow label="客戶名稱" value={basicInfo.customerName || "-"} />
              <SummaryRow label="工程地址" value={basicInfo.siteAddress || "-"} />
              <SummaryRow label="工程類型" value={basicInfo.projectType || "-"} />
              <SummaryRow label="照片數量" value={`${photos.length} 張`} />
              <SummaryRow label="估價項目" value={`${items.length} 項`} />
              <div className="mt-2 flex items-center justify-between border-t border-ink-200 pt-3">
                <span className="font-medium text-ink-700">總金額</span>
                <span className="text-lg font-semibold text-primary-600">
                  NT$ {total.toLocaleString()}
                </span>
              </div>
            </div>

            <PdfDownloadButton
              basicInfo={basicInfo}
              analysis={analysis}
              items={items}
              photoDataUrls={photos.map((p) => p.base64)}
            />
          </Card>
        )}
      </div>

      {/* Sticky bottom navigation — mobile-first */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-ink-200 bg-white/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-lg gap-3">
          {step > 1 && (
            <Button variant="secondary" onClick={goBack} className="flex-1">
              上一步
            </Button>
          )}
          {step < STEPS.length && (
            <Button
              onClick={goNext}
              className="flex-1"
              disabled={
                (step === 1 && !canProceedFromStep1) ||
                (step === 2 && !canProceedFromStep2)
              }
            >
              下一步
            </Button>
          )}
        </div>
      </div>
    </main>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-ink-500">{label}</span>
      <span className="text-ink-900">{value}</span>
    </div>
  );
}
