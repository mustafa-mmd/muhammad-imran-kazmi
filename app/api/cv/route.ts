import { NextResponse } from "next/server";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

export async function GET() {
  const publicDir = path.join(process.cwd(), "public");
  let entries: string[];

  try {
    entries = await readdir(publicDir);
  } catch {
    return NextResponse.json(
      { error: "CV directory unavailable." },
      { status: 404 }
    );
  }

  const preferredPdf = entries.find((f) => f.toLowerCase() === "cv.pdf");
  const anyPdf = entries.find((f) => f.toLowerCase().endsWith(".pdf"));
  const anyDocx = entries.find((f) => f.toLowerCase().endsWith(".docx"));
  const target = preferredPdf ?? anyPdf ?? anyDocx;

  if (!target) {
    return NextResponse.json({ error: "CV file not found." }, { status: 404 });
  }

  const isPdf = target.toLowerCase().endsWith(".pdf");
  const filePath = path.join(publicDir, target);
  const buffer = await readFile(filePath);
  const downloadName = `Muhammad-Imran-Kazmi-CV.${isPdf ? "pdf" : "docx"}`;

  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": isPdf
        ? "application/pdf"
        : "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${downloadName}"`,
      "Content-Length": String(buffer.byteLength),
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
