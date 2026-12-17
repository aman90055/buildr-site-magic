import type { CSSProperties } from "react";
import {
  Merge, Scissors, Minimize2, ArrowLeftRight, ScanText, FileText, Image,
  PenTool, Lock, Unlock, Signature, ShieldOff, Files, ListOrdered, RotateCw,
  RotateCcw, FileMinus, FileOutput, ScanLine, Wrench, Crop, Layers, Droplets,
  Hash, Info, Columns2, Maximize2, Eraser, Sparkles, Languages, AlignLeft,
  SpellCheck, RefreshCw, Database, Mail, Code, Calculator, Lightbulb, Video,
  MessageCircle, SearchCheck, Receipt, Award, Briefcase, BookOpen, Globe,
  Table2, Presentation, FileCheck, type LucideIcon,
} from "lucide-react";
import type { ToolMeta } from "@/lib/toolRegistry";

const operationIcons: Record<string, LucideIcon> = {
  "/merge": Merge, "/split": Scissors, "/compress": Minimize2, "/convert": ArrowLeftRight,
  "/ocr": ScanText, "/pdf-filler": ListOrdered, "/edit-pdf": PenTool,
  "/protect-pdf": Lock, "/unlock-pdf": Unlock, "/sign-pdf": Signature, "/redact-pdf": ShieldOff,
  "/remove-pages": FileMinus, "/extract-pages": FileOutput, "/organize-pdf": Files,
  "/scan-to-pdf": ScanLine, "/reverse-pdf": RotateCcw, "/repair-pdf": Wrench,
  "/rotate-pdf": RotateCw, "/add-page-numbers": Hash, "/add-watermark": Droplets,
  "/crop-pdf": Crop, "/flatten-pdf": Layers, "/grayscale-pdf": Droplets,
  "/pdf-metadata": Info, "/compare-pdf": Columns2,
  "/compress-image": Minimize2, "/resize-image": Maximize2, "/crop-image": Crop,
  "/rotate-image": RotateCw, "/remove-background": Eraser, "/image-to-text": ScanText,
  "/ai-image-enhance": Sparkles, "/ai-summarizer": AlignLeft, "/ai-translator": Languages,
  "/ai-grammar-check": SpellCheck, "/ai-rewriter": RefreshCw, "/ai-data-extractor": Database,
  "/ai-cover-letter": Briefcase, "/ai-email-writer": Mail, "/ai-blog-writer": BookOpen,
  "/ai-code-explainer": Code, "/ai-math-solver": Calculator, "/ai-idea-generator": Lightbulb,
  "/ai-hashtag-generator": Hash, "/ai-youtube-titles": Video, "/ai-tweet-generator": MessageCircle,
  "/ai-resume-analyzer": SearchCheck, "/resume-builder": Briefcase, "/invoice-generator": Receipt,
  "/certificate-maker": Award, "/letter-writer": Mail, "/expenses": Receipt,
};
const formatIcons: Record<string, LucideIcon> = {
  word: FileText, excel: Table2, powerpoint: Presentation, image: Image, png: Image,
  jpg: Image, webp: Image, html: Globe, svg: PenTool, markdown: Code, text: AlignLeft,
  epub: BookOpen, pdfa: FileCheck, pdf: FileText,
};
const formatLabels: Record<string, string> = { powerpoint: "PPT", markdown: "MD", image: "IMG", word: "DOC", excel: "XLS", text: "TXT", pdfa: "PDF/A" };
const tones: Record<string, string> = {
  organize: "var(--color-blue)", convert: "var(--color-green)", edit: "var(--color-orange)",
  security: "var(--color-blue)", image: "var(--color-cyan)", ai: "var(--color-purple)", documents: "var(--color-pink)",
};

export default function ToolIcon3D({ tool, spotlight = false }: { tool: ToolMeta; spotlight?: boolean }) {
  const formats = tool.slug.slice(1).split("-to-");
  const isConversion = formats.length === 2;
  const Icon = operationIcons[tool.slug] ?? formatIcons[formats[1]] ?? FileText;
  const label = isConversion
    ? formats.map(value => formatLabels[value] ?? value.toUpperCase()).join(" → ")
    : null;
  return (
    <span aria-hidden="true" data-testid={`tool-icon-${tool.slug.slice(1)}`} className={`tool-icon-3d mb-4 ${spotlight ? "tool-icon-3d-spotlight" : ""}`} style={{ "--tool-tone": tones[tool.category] } as CSSProperties}>
      <span className="tool-icon-3d-face"><Icon className="tool-icon-3d-symbol" strokeWidth={2.2} /></span>
      {label && <span className="tool-icon-3d-format">{label}</span>}
    </span>
  );
}