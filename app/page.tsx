import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm text-center">
        <p className="mb-3 text-sm font-medium tracking-wide text-primary-600">
          AI 工程估價助手
        </p>
        <h1 className="mb-4 text-2xl font-semibold leading-snug text-ink-900">
          拍照 → AI分析 → 自動估價 → PDF
        </h1>
        <p className="mb-10 text-sm leading-relaxed text-ink-500">
          上傳施工照片，AI 判斷工程類型並建議估價內容，
          修改後一鍵下載報價單。
        </p>

        <Link
          href="/estimate"
          className="inline-flex w-full items-center justify-center rounded-xl bg-primary-600 px-6 py-3.5 text-base font-medium text-white shadow-card transition-colors hover:bg-primary-700"
        >
          開始建立估價
        </Link>
      </div>
    </main>
  );
}
