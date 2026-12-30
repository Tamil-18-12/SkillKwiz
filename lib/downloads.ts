export function downloadUrl(url: string, filename: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

/**
 * Generates and downloads a valid minimal PDF file on the client
 * without any external PDF library dependencies.
 */
export function downloadGeneratedPdf(
  filename: string,
  title: string,
  lines: string[]
) {
  const contentParts: string[] = [
    "BT",
    "/F1 18 Tf",
    "50 750 Td",
    `(${escapePdfText(title)}) Tj`,
    "/F1 11 Tf",
    "0 -28 Td",
  ];

  for (const line of lines) {
    contentParts.push(`(${escapePdfText(line)}) Tj`);
    contentParts.push("0 -18 Td");
  }
  contentParts.push("ET");

  const stream = contentParts.join("\n");
  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R >> >> /MediaBox [0 0 612 792] /Contents 5 0 R >>\nendobj\n",
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    `5 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefPos = pdf.length;
  pdf += `xref\n0 ${offsets.length}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;

  const blob = new Blob([pdf], { type: "application/pdf" });
  const blobUrl = URL.createObjectURL(blob);
  downloadUrl(blobUrl, filename);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
}

export interface CandidateReportData {
  name: string;
  company: string;
  skills: string[];
  percentile: number;
  location: string;
}

export function downloadCandidateReport(candidate: CandidateReportData) {
  const safeSlug = candidate.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const dateStr = new Date().toISOString().split("T")[0];

  downloadGeneratedPdf(
    `skillkwiz-report-${safeSlug || "candidate"}.pdf`,
    `SkillKwiz Verified Skill Report`,
    [
      `Candidate Name: ${candidate.name}`,
      `Organization: ${candidate.company}`,
      `Location: ${candidate.location}`,
      `Assessment Date: ${dateStr}`,
      `Verification Status: Biometric & Government ID Verified`,
      "",
      `Evaluated Skills: ${candidate.skills.join(", ")}`,
      `Overall Percentile Score: ${candidate.percentile}th Percentile`,
      "",
      "Section Summary:",
      `- Core Technical Competency: ${Math.min(99, candidate.percentile + 2)}%`,
      `- Practical Problem Solving: ${candidate.percentile}%`,
      `- Best Practices & Quality: ${Math.max(50, candidate.percentile - 3)}%`,
      "",
      "Recommendation: Recommended for hiring manager review.",
      "",
      "Issued by SkillKwiz - Verified Skills, Simplified Hiring",
      "Contact: info@skillkwiz.com | +91-9740377330",
      "Note: Dummy sample report generated for demonstration purposes.",
    ]
  );
}
