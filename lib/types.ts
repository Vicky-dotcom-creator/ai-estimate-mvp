export const PROJECT_TYPES = [
  "防水",
  "水電",
  "油漆",
  "泥作",
  "木工",
  "鐵工",
  "拆除",
  "清潔",
  "冷氣",
  "抓漏",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export interface PhotoItem {
  id: string;
  file: File;
  previewUrl: string;
  /** base64 data URL, used when sending to the Vision API */
  base64: string;
}

export interface BasicInfo {
  customerName: string;
  siteAddress: string;
  note: string;
  projectType: ProjectType | "";
}

/**
 * Raw shape returned by GPT Vision. Every field is a plain string so the
 * model can honestly reply "需要人工確認" when it isn't confident, instead
 * of being forced into a rigid structure it has to fabricate.
 */
export interface AIAnalysisResult {
  projectType: string;
  description: string;
  suggestedMethod: string;
  suggestedMaterials: string;
  cautions: string;
  needsManualReview: boolean;
}

export interface EstimateItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

export function estimateTotal(items: EstimateItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
}
