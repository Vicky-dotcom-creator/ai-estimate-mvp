import { Document, Page, Text, View, Image, StyleSheet, Font } from "@react-pdf/renderer";
import { AIAnalysisResult, BasicInfo, EstimateItem, estimateTotal } from "@/lib/types";

// Register a Traditional-Chinese-capable font so 中文 renders correctly in
// the PDF. react-pdf does not ship with CJK glyphs, so a font file must be
// provided. See README.md for how to add /public/fonts/NotoSansTC-Regular.ttf
// and /public/fonts/NotoSansTC-Bold.ttf.
Font.register({
  family: "NotoSansTC",
  fonts: [
    { src: "/fonts/NotoSansTC-Regular.ttf", fontWeight: "normal" },
    { src: "/fonts/NotoSansTC-Bold.ttf", fontWeight: "bold" },
  ],
});

const styles = StyleSheet.create({
  page: {
    fontFamily: "NotoSansTC",
    fontSize: 10,
    padding: 32,
    color: "#0f172a",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: 8,
    color: "#94a3b8",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 9,
    color: "#64748b",
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#1d4ed8",
  },
  infoRow: {
    flexDirection: "row",
    marginBottom: 3,
  },
  infoLabel: {
    width: 70,
    color: "#64748b",
  },
  infoValue: {
    flex: 1,
  },
  photoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  photo: {
    width: 100,
    height: 100,
    borderRadius: 4,
    objectFit: "cover",
  },
  table: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 4,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  tableHeaderRow: {
    flexDirection: "row",
    backgroundColor: "#f1f5f9",
  },
  cellName: { flex: 3, padding: 6 },
  cellQty: { flex: 1, padding: 6, textAlign: "right" },
  cellUnit: { flex: 1, padding: 6, textAlign: "center" },
  cellPrice: { flex: 1.4, padding: 6, textAlign: "right" },
  cellSubtotal: { flex: 1.4, padding: 6, textAlign: "right" },
  headerCell: { fontWeight: "bold", color: "#334155" },
  totalRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#0f172a",
  },
  totalLabel: {
    fontSize: 12,
    fontWeight: "bold",
    marginRight: 12,
  },
  totalValue: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#1d4ed8",
  },
  footer: {
    position: "absolute",
    bottom: 24,
    left: 32,
    right: 32,
    fontSize: 8,
    color: "#94a3b8",
    textAlign: "center",
  },
});

interface PdfDocumentProps {
  basicInfo: BasicInfo;
  analysis: AIAnalysisResult | null;
  items: EstimateItem[];
  photoDataUrls: string[];
  issueDate: string;
}

export default function PdfDocument({
  basicInfo,
  analysis,
  items,
  photoDataUrls,
  issueDate,
}: PdfDocumentProps) {
  const total = estimateTotal(items);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>工程估價單</Text>
            <Text style={styles.subtitle}>日期：{issueDate}</Text>
          </View>
          <View style={styles.logoBox}>
            <Text style={styles.logoText}>LOGO</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>客戶資訊</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>客戶名稱</Text>
            <Text style={styles.infoValue}>{basicInfo.customerName || "-"}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>工程地址</Text>
            <Text style={styles.infoValue}>{basicInfo.siteAddress || "-"}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>工程類型</Text>
            <Text style={styles.infoValue}>{basicInfo.projectType || "-"}</Text>
          </View>
          {basicInfo.note ? (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>工程備註</Text>
              <Text style={styles.infoValue}>{basicInfo.note}</Text>
            </View>
          ) : null}
        </View>

        {photoDataUrls.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>施工照片</Text>
            <View style={styles.photoGrid}>
              {photoDataUrls.slice(0, 6).map((src, i) => (
                // eslint-disable-next-line jsx-a11y/alt-text
                <Image key={i} src={src} style={styles.photo} />
              ))}
            </View>
          </View>
        )}

        {analysis && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>AI 分析摘要</Text>
            {analysis.description ? (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>問題描述</Text>
                <Text style={styles.infoValue}>{analysis.description}</Text>
              </View>
            ) : null}
            {analysis.suggestedMethod ? (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>建議工法</Text>
                <Text style={styles.infoValue}>{analysis.suggestedMethod}</Text>
              </View>
            ) : null}
            {analysis.suggestedMaterials ? (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>建議材料</Text>
                <Text style={styles.infoValue}>{analysis.suggestedMaterials}</Text>
              </View>
            ) : null}
            {analysis.cautions ? (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>注意事項</Text>
                <Text style={styles.infoValue}>{analysis.cautions}</Text>
              </View>
            ) : null}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>估價明細</Text>
          <View style={styles.table}>
            <View style={styles.tableHeaderRow}>
              <Text style={[styles.cellName, styles.headerCell]}>項目</Text>
              <Text style={[styles.cellQty, styles.headerCell]}>數量</Text>
              <Text style={[styles.cellUnit, styles.headerCell]}>單位</Text>
              <Text style={[styles.cellPrice, styles.headerCell]}>單價</Text>
              <Text style={[styles.cellSubtotal, styles.headerCell]}>小計</Text>
            </View>
            {items.map((item) => (
              <View key={item.id} style={styles.tableRow}>
                <Text style={styles.cellName}>{item.name || "-"}</Text>
                <Text style={styles.cellQty}>{item.quantity}</Text>
                <Text style={styles.cellUnit}>{item.unit || "-"}</Text>
                <Text style={styles.cellPrice}>
                  {item.unitPrice.toLocaleString()}
                </Text>
                <Text style={styles.cellSubtotal}>
                  {(item.quantity * item.unitPrice).toLocaleString()}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>總金額</Text>
            <Text style={styles.totalValue}>NT$ {total.toLocaleString()}</Text>
          </View>
        </View>

        <Text style={styles.footer}>本報價單由 AI 工程估價助手 產生，僅供估算參考</Text>
      </Page>
    </Document>
  );
}
