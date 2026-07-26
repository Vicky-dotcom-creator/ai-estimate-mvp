'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import PdfDocument from './PdfDocument';

// 關閉 SSR 的 PDFDownloadLink
const PDFDownloadLink = dynamic(
  () => import('@react-pdf/renderer').then((mod) => mod.PDFDownloadLink),
  {
    ssr: false,
    loading: () => (
      <button className="w-full py-3 bg-blue-600 text-white font-medium rounded-lg opacity-70 cursor-not-allowed">
        載入元件中...
      </button>
    ),
  }
);

export default function PdfDownloadButton(props: any) {
  return (
    <PDFDownloadLink
      document={<PdfDocument {...props} />}
      fileName="工程估價單.pdf"
      className="block w-full text-center py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
    >
      下載 PDF
    </PDFDownloadLink>
  );
}
