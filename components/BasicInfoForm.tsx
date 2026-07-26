"use client";

import { BasicInfo, PROJECT_TYPES, ProjectType } from "@/lib/types";
import { Card, CardDescription, CardTitle } from "./ui/Card";
import { Input, Textarea } from "./ui/Input";

interface BasicInfoFormProps {
  info: BasicInfo;
  onChange: (info: BasicInfo) => void;
}

export default function BasicInfoForm({ info, onChange }: BasicInfoFormProps) {
  const setField = <K extends keyof BasicInfo>(key: K, value: BasicInfo[K]) => {
    onChange({ ...info, [key]: value });
  };

  return (
    <Card>
      <CardTitle>基本資料</CardTitle>
      <CardDescription>填寫客戶與工程資訊</CardDescription>

      <div className="flex flex-col gap-4">
        <Input
          label="客戶名稱"
          value={info.customerName}
          onChange={(e) => setField("customerName", e.target.value)}
          placeholder="王先生"
        />
        <Input
          label="工程地址"
          value={info.siteAddress}
          onChange={(e) => setField("siteAddress", e.target.value)}
          placeholder="台北市大安區..."
        />
        <Textarea
          label="工程備註"
          value={info.note}
          onChange={(e) => setField("note", e.target.value)}
          placeholder="補充說明..."
          rows={3}
        />

        <div>
          <span className="mb-1.5 block text-sm font-medium text-ink-700">
            工程類型
          </span>
          <div className="flex flex-wrap gap-2">
            {PROJECT_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setField("projectType", type as ProjectType)}
                className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                  info.projectType === type
                    ? "border-primary-600 bg-primary-600 text-white"
                    : "border-ink-200 bg-white text-ink-700 hover:bg-ink-100"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
