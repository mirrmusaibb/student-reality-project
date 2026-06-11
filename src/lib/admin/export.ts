import type { ResponseSummary } from "@/types/admin";

function escapeCsv(value: unknown) {
  const text = value === null || value === undefined ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

export function responsesToCsv(responses: ResponseSummary[]) {
  const headers = [
    "sessionId",
    "status",
    "startedAt",
    "submittedAt",
    "examType",
    "ageRange",
    "completionPercent",
    "pressureLoad",
    "emotionalBurden",
    "burnoutRisk",
    "supportGap",
    "digitalDysregulation"
  ];

  const rows = responses.map((response) => [
    response.sessionId,
    response.status,
    response.startedAt,
    response.submittedAt,
    response.segment?.examType,
    response.segment?.ageRange,
    response.qualitySignals?.completionPercent,
    response.derivedIndices?.pressureLoad,
    response.derivedIndices?.emotionalBurden,
    response.derivedIndices?.burnoutRisk,
    response.derivedIndices?.supportGap,
    response.derivedIndices?.digitalDysregulation
  ]);

  return [headers, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
}

export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
