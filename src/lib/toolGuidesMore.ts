import type { ToolGuideProps } from "@/components/ToolGuide";
import notes from "@/data/toolEditorialNotes.json";
import { TOOL_STEPS, toolPrivacy } from "@/lib/toolInstructions";

/** Individually written scenarios, checked against each tool's current controls. */
const PRIORITY_ROUTES = [
  "/remove-pages", "/extract-pages", "/organize-pdf", "/rotate-pdf", "/add-page-numbers",
  "/add-watermark", "/crop-pdf", "/pdf-metadata", "/pdf-filler", "/redact-pdf",
  "/pdf-to-text", "/pdf-to-epub", "/excel-to-pdf", "/powerpoint-to-pdf",
  "/compress-image", "/resize-image", "/remove-background", "/invoice-generator",
  "/certificate-maker", "/grayscale-pdf",
] as const;
export const MORE_TOOL_GUIDES: Record<string, ToolGuideProps> = Object.fromEntries(
  PRIORITY_ROUTES.map(route => {
    const note = notes[route];
    return [route, {
      id: `${route.slice(1)}-guide`, title: note.title,
      intro: note.preparation, steps: TOOL_STEPS[route],
      uses: [note.title], noteTitle: "What this tool does not guarantee", note: note.limitation,
      outputChecks: [note.checks],
      faqs: [{ q: "Where is this operation processed?", a: toolPrivacy(route) }],
      nextSteps: [{ label: "Continue with a related tool", to: note.next, note: "Read its inputs and limitations before starting the next operation." }],
    } satisfies ToolGuideProps];
  }),
);
