import { MORE_TOOL_GUIDES } from "@/lib/toolGuidesMore";
import type { ToolGuideProps } from "@/components/ToolGuide";
import { pdfToExcelGuide, pdfToPowerPointGuide, comparePdfGuide, repairPdfGuide } from "@/lib/toolGuidesAdvanced";
import {
  mergeGuide,
  compressGuide,
  splitGuide,
  ocrGuide,
  imageToTextGuide,
} from "@/lib/toolGuidesCore";
import {
  pdfToImageGuide,
  imageToPdfGuide,
  pdfToWordGuide,
  wordToPdfGuide,
} from "@/lib/toolGuidesConvert";
import {
  protectPdfGuide,
  unlockPdfGuide,
  editPdfGuide,
  signPdfGuide,
} from "@/lib/toolGuidesEditSecurity";

export { mergeGuide, compressGuide, splitGuide, ocrGuide };

/** Slugs that mount their own ToolGuide / MergeGuide inside the page component. */
export const INLINE_GUIDE_SLUGS = new Set(["/merge", "/split", "/compress", "/ocr"]);

export const TOOL_GUIDES: Record<string, ToolGuideProps> = {
  ...MORE_TOOL_GUIDES,
  "/pdf-to-excel": pdfToExcelGuide,
  "/pdf-to-powerpoint": pdfToPowerPointGuide,
  "/compare-pdf": comparePdfGuide,
  "/repair-pdf": repairPdfGuide,
  "/merge": mergeGuide,
  "/compress": compressGuide,
  "/split": splitGuide,
  "/ocr": ocrGuide,
  "/image-to-text": imageToTextGuide,
  "/pdf-to-image": pdfToImageGuide,
  "/image-to-pdf": imageToPdfGuide,
  "/pdf-to-word": pdfToWordGuide,
  "/word-to-pdf": wordToPdfGuide,
  "/protect-pdf": protectPdfGuide,
  "/unlock-pdf": unlockPdfGuide,
  "/edit-pdf": editPdfGuide,
  "/sign-pdf": signPdfGuide,
};

export const getToolGuide = (slug: string): ToolGuideProps | undefined =>
  TOOL_GUIDES[slug];
