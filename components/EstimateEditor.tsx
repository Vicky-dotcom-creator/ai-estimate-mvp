"use client";

import { EstimateItem, estimateTotal } from "@/lib/types";
import { createEmptyEstimateItem } from "@/lib/pricing";
import { Card, CardDescription, CardTitle } from "./ui/Card";
import Button from "./ui/Button";

interface EstimateEditorProps {
  items: EstimateItem[];
  onChange: (items: EstimateItem[]) => void;
}

export default function EstimateEditor({ items, onChange }: EstimateEditorProps) {
  const updateItem = (id: string, patch: Partial<EstimateItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  const addItem = () => {
    onChange([...items, createEmptyEstimateItem()]);
  };

  const total = estimateTotal(items);

  return (
    <Card>
      <CardTitle>估價內容</CardTitle>
      <CardDescription>可修改項目、數量、單位、單價，總金額即時更新</CardDescription>

      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-ink-200 p-3"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <input
                value={item.name}
                onChange={(e) => updateItem(item.id, { name: e.target.value })}
                placeholder="項目名稱"
                className="w-full rounded-lg border border-transparent bg-transparent px-1 text-sm font-medium text-ink-900 focus:border-primary-500 focus:bg-white"
              />
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                className="shrink-0 text-xs text-ink-500 hover:text-red-600"
                aria-label="刪除項目"
              >
                刪除
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <Field label="數量">
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    updateItem(item.id, { quantity: Number(e.target.value) || 0 })
                  }
                  className="w-full rounded-lg border border-ink-200 px-2 py-1.5 text-sm"
                />
              </Field>
              <Field label="單位">
                <input
                  value={item.unit}
                  onChange={(e) => updateItem(item.id, { unit: e.target.value })}
                  className="w-full rounded-lg border border-ink-200 px-2 py-1.5 text-sm"
                />
              </Field>
              <Field label="單價">
                <input
                  type="number"
                  value={item.unitPrice}
                  onChange={(e) =>
                    updateItem(item.id, { unitPrice: Number(e.target.value) || 0 })
                  }
                  className="w-full rounded-lg border border-ink-200 px-2 py-1.5 text-sm"
                />
              </Field>
            </div>

            <p className="mt-2 text-right text-sm text-ink-500">
              小計 NT$ {(item.quantity * item.unitPrice).toLocaleString()}
            </p>
          </div>
        ))}

        <Button variant="secondary" onClick={addItem} className="w-full">
          + 新增項目
        </Button>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-ink-200 pt-4">
        <span className="text-sm font-medium text-ink-700">總金額</span>
        <span className="text-xl font-semibold text-primary-600">
          NT$ {total.toLocaleString()}
        </span>
      </div>
    </Card>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-ink-500">{label}</span>
      {children}
    </label>
  );
}
