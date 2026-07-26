import pricingData from "@/data/pricing.json";
import { EstimateItem, ProjectType } from "./types";

type PricingEntry = { unit: string; price: number };
type PricingTable = Record<string, Record<string, PricingEntry>>;

const pricing = pricingData as PricingTable;

export function getProjectTypeItems(projectType: ProjectType | ""): PricingTable[string] | null {
  if (!projectType) return null;
  return pricing[projectType] ?? null;
}

/**
 * Build the starting estimate line items for a project type.
 * Quantities always start at 0 — the AI does not fabricate measurements,
 * a human fills those in on-site (see Step 5).
 */
export function buildInitialEstimate(projectType: ProjectType | ""): EstimateItem[] {
  const items = getProjectTypeItems(projectType);
  if (!items) return [];

  return Object.entries(items).map(([name, { unit, price }], index) => ({
    id: `${projectType}-${index}-${name}`,
    name,
    quantity: 0,
    unit,
    unitPrice: price,
  }));
}

export function createEmptyEstimateItem(): EstimateItem {
  return {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: "",
    quantity: 0,
    unit: "",
    unitPrice: 0,
  };
}
