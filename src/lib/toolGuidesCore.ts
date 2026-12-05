import type { ToolGuideProps } from "@/components/ToolGuide";

export const mergeGuide: ToolGuideProps = {
  id: "merge-guide",
  title: "How to merge PDF files",
  intro:
    "Combine two or more PDFs into one document without installing desktop software. Merging runs directly in your browser, so files stay on your device unless you are signed in and save a copy to your account.",
  steps: [
    "Add two or more PDFs by dropping them onto the upload box or selecting them from your device.",
    "Drag files up or down in the list to set the exact order in which each document should appear.",
    "Press Merge PDFs and wait for the browser to assemble the combined file.",
    "Download the merged PDF and open it once to confirm the page order before sharing.",
  ],
  uses: [
    "Students: combine a cover page, assignment chapters, and bibliography into one upload.",
    "Job seekers: package a cover letter, resume, and certificates into a single attachment.",
    "Office teams: join monthly receipts, bills, or scanned invoices into one expense pack.",
    "Forms & onboarding: group signed agreements with supporting ID pages in the requested sequence.",
  ],
  noteTitle: "How browser merging differs from server tools",
  note:
    "Many online PDF mergers upload your files to a remote server before joining them. Docunova joins pages locally in your browser; when you are signed in, the finished PDF is also saved to your private account storage with a job record. The trade-off is that speed depends on your device's memory, so combining dozens of heavy scanned PDFs on an older phone may run slowly or hit a memory limit.",
  troubleshooting: [
    {
      problem: "One of the PDFs refuses to load or triggers an error",
      fix: "Check whether that file requires a password to open. Remove the password first with Unlock PDF (you need the password), then add the unlocked copy here.",
    },
    {
      problem: "You need to move individual pages, not whole documents",
      fix: "Merge PDF reorders whole files. Merge the files first, then open the result in Organize PDF to drag single pages into a new sequence.",
    },
    {
      problem: "The browser slows down on a very large batch",
      fix: "Merge 3–5 files at a time into smaller parts, then merge those parts together. If the final PDF is too large to email, run it through Compress PDF.",
    },
  ],
  faqs: [
    { q: "Can I change the order of the files?", a: "Yes. Drag files up or down in the list before pressing Merge. The combined PDF follows the order shown. To move single pages inside a PDF, use Organize PDF after merging." },
    { q: "Are my files uploaded to a server?", a: "Merging runs in your browser. If you are signed in, the finished PDF is also uploaded to your private account storage and a job record is saved. Signed-out use does not save the result to an account." },
    { q: "Do I need an account?", a: "No. Merge PDF works without signing in." },
    { q: "Is there a file size or file count limit?", a: "We do not set a fixed cap. Very large or many files can be slow or fail on phones or older computers because of browser memory limits; merge in smaller groups if that happens." },
    { q: "Does merging lower the quality?", a: "No. Pages are copied as they are, so text stays selectable and images keep their original resolution. The merged size is roughly the sum of the originals." },
  ],
  nextSteps: [
    { label: "Compress PDF", to: "/compress", note: "shrink the combined file if it exceeds an email or portal size limit." },
    { label: "Organize PDF", to: "/organize-pdf", note: "reorder or remove individual pages inside the merged document." },
    { label: "Unlock PDF", to: "/unlock-pdf", note: "remove a known password before merging a locked file." },
  ],
};

export const compressGuide: ToolGuideProps = {
  id: "compress-guide",
  title: "How to compress a PDF",
  intro:
    "Reduce a PDF's file size for email attachments, scholarship portals, and job applications. Choose between lossless structure cleanup and stronger image compression depending on whether your file is text-heavy or scan-heavy.",
  steps: [
    "Add a PDF by dropping it onto the upload area or choosing it from your device.",
    "Select a compression level: Less (structure only), Recommended (balanced), or Extreme (smallest size).",
    "Press Compress and compare the original and new file sizes before downloading.",
    "Open the downloaded PDF and zoom in on small text or stamps to confirm legibility.",
  ],
  uses: [
    "Students: bring an assignment or thesis under a university portal's MB cap.",
    "Job seekers: keep a resume and certificate bundle light enough for email and ATS uploads.",
    "Office work: shrink scanned contracts and reports before sharing on chat apps.",
  ],
  noteTitle: "Which compression level should I choose?",
  note:
    "Less compression only cleans up internal PDF structure, so text stays sharp and selectable and images are untouched; the size drop can be small or zero on already-optimised files. Recommended and Extreme re-encode page images more aggressively, which saves much more space on scanned PDFs and photo-heavy decks, but can make fine details look softer and turn image-heavy pages into raster images.",
  troubleshooting: [
    {
      problem: "The compressed PDF is almost the same size as the original",
      fix: "Text-only PDFs and files exported from modern tools are already tightly packed. Switch to Recommended or Extreme only if the PDF contains photos or scanned pages.",
    },
    {
      problem: "Text became slightly blurry or harder to select",
      fix: "Stronger compression levels prioritise file size over sharpness on image-heavy pages. Re-run with Less compression to preserve crisp selectable text.",
    },
    {
      problem: "The file is still over a strict upload limit",
      fix: "Remove unnecessary cover or appendix pages with Split PDF first, then compress the remaining pages.",
    },
  ],
  faqs: [
    { q: "Why did my file barely get smaller?", a: "The PDF may already be optimised or contain mostly plain text. Try Recommended or Extreme if it contains scans or high-resolution photos." },
    { q: "Is my file uploaded?", a: "Compression runs in your browser. Signed-in results are also saved to your private account storage with a job record. The optional AI level suggestion sends basic file statistics, not the PDF itself." },
    { q: "Will text still be selectable?", a: "With Less compression, yes. Stronger levels can convert image-heavy pages into compressed images, so always check the output if you need to copy text." },
    { q: "Is there a file size limit?", a: "We do not impose one, though very large multi-hundred-page scans can hit browser memory limits on phones." },
  ],
  nextSteps: [
    { label: "Split PDF", to: "/split", note: "extract only the pages you need if the full file is still too large." },
    { label: "Merge PDF", to: "/merge", note: "combine multiple documents before compressing the final pack." },
  ],
};

export const splitGuide: ToolGuideProps = {
  id: "split-guide",
  title: "How to split a PDF",
  intro:
    "Pull specific pages out of a long PDF into a clean new file without altering the original document. Everything runs locally in your browser.",
  steps: [
    "Upload a single PDF from your computer or phone.",
    "Review the page thumbnails and click each page you want to keep in the new PDF.",
    "Press Extract to build a new PDF containing only your selected pages.",
    "Download the extracted PDF and check the page count before sending.",
  ],
  uses: [
    "Students: extract one chapter or reading section from a long textbook PDF.",
    "Job seekers: pull a single degree certificate out of a combined academic packet.",
    "Office teams: separate one client invoice or signed sheet from a batch scan.",
  ],
  noteTitle: "Split vs. Organize vs. Remove Pages",
  note:
    "Split extracts the pages you select into one new PDF in their original order, leaving your source file untouched. If you want to drag pages into a different order, use Organize PDF. If you want to keep almost the entire file and drop just a couple of blank or cover pages, Remove Pages can be faster.",
  troubleshooting: [
    {
      problem: "Thumbnails do not appear for a protected file",
      fix: "Password-protected PDFs cannot be split directly. Unlock the file first with Unlock PDF using its password, then split the unlocked copy.",
    },
    {
      problem: "The extracted pages are in the wrong order",
      fix: "Split preserves the source document's original order. Open the extracted PDF in Organize PDF to drag pages into a custom sequence.",
    },
  ],
  faqs: [
    { q: "Are my files uploaded?", a: "Pages are extracted locally in your browser. When signed in, the resulting PDF is also uploaded to your private account storage with a job record." },
    { q: "Does splitting reduce quality?", a: "No. Selected pages are copied directly, so text remains selectable and images retain their original resolution." },
    { q: "Can I split a password-protected PDF?", a: "Remove the password first with Unlock PDF (you must know the password), then split the unlocked file." },
    { q: "Do I need an account?", a: "No, splitting works without signing in." },
  ],
  nextSteps: [
    { label: "Organize PDF", to: "/organize-pdf", note: "reorder pages inside the extracted file." },
    { label: "Merge PDF", to: "/merge", note: "combine extracted pages with another PDF." },
  ],
};

export const ocrGuide: ToolGuideProps = {
  id: "ocr-guide",
  title: "How to extract text from scans and images (OCR)",
  intro:
    "Turn scanned PDFs, printed handouts, receipts, and phone photos into editable plain text you can copy, search, or save. Optical character recognition (OCR) reads the letters in an image so you do not have to retype them.",
  steps: [
    "Upload a scanned PDF or image, or capture a page directly with your device camera.",
    "Press Extract Text and wait while the image is processed for text recognition.",
    "Proofread names, dates, and numbers carefully in the output box.",
    "Copy the text to your clipboard or download it for editing in your word processor.",
  ],
  uses: [
    "Students: copy study notes from a whiteboard photo or printed textbook page.",
    "Office work: turn a paper letter, delivery slip, or printed form into editable text.",
    "Research: grab quotes from scanned archive pages before running PDF to Word.",
  ],
  noteTitle: "Privacy and accuracy: how OCR works here",
  note:
    "Unlike local PDF tools, OCR sends your uploaded image or rendered page to an AI service to read the text. Review Privacy & File Processing for provider handling, and avoid uploading sensitive third-party documents you are not authorised to share (such as someone else's ID card). Clear, straight, evenly lit photos produce far better accuracy than tilted or shadowy shots.",
  troubleshooting: [
    {
      problem: "Words are misread or lines look jumbled",
      fix: "Retake the photo straight-on in good light, crop out desk borders or background clutter with Crop Image, and try again. Multi-column pages may read across columns and need light manual sorting.",
    },
    {
      problem: "Handwritten notes have missing words",
      fix: "Printed fonts are recognised much more reliably than cursive or rushed handwriting. Always proofread numbers, email addresses, and proper nouns.",
    },
    {
      problem: "A request is temporarily paused",
      fix: "AI OCR endpoints apply rate limits to prevent abuse. Wait a moment before submitting the next image.",
    },
  ],
  faqs: [
    { q: "Which languages work best?", a: "Common languages including English and Hindi are recognised well. Rare scripts, decorative fonts, and tiny footnotes can produce lower accuracy." },
    { q: "Does OCR preserve tables and page layout?", a: "No. It returns plain text, so tables, columns, and styling will need light formatting after you copy the text." },
    { q: "When should I use OCR instead of PDF to Word?", a: "Use OCR when your PDF is a scan or photo where you cannot highlight text. If you can already highlight text in the PDF, PDF to Word extracts it directly in your browser." },
    { q: "Is there a usage limit?", a: "AI OCR requests are rate-limited to keep the service reliable; very frequent bursts may pause briefly." },
  ],
  nextSteps: [
    { label: "Image to Text", to: "/image-to-text", note: "extract text from a single photo and download as TXT or JSON." },
    { label: "PDF to Word", to: "/pdf-to-word", note: "convert already-selectable text PDFs directly into DOCX." },
  ],
};

export const imageToTextGuide: ToolGuideProps = {
  id: "image-to-text-guide",
  title: "How to convert an image to text",
  intro:
    "Pull editable text out of screenshots, receipts, book pages, and signs without retyping. Image to Text prepares your photo and sends it to the AI OCR service, then lets you copy the text or export it as a TXT or JSON file.",
  steps: [
    "Choose or drop an image file (JPG, PNG, or WebP) showing clear, readable text.",
    "Click Extract Text and wait a few seconds for the recognised text to appear.",
    "Check the character count and proofread numbers, links, and names.",
    "Use Copy, Download TXT, or Download JSON depending on where you need the text.",
  ],
  uses: [
    "Screenshots: copy error messages, code snippets, or slide bullet points from an image.",
    "Study & notes: digitise printed handouts, flashcards, or whiteboard summaries.",
    "Receipts & records: capture vendor names, dates, and totals into plain text or JSON.",
  ],
  noteTitle: "What gets sent and what you get back",
  note:
    "Before recognition, your image is resized in the browser for faster upload and then sent to Docunova's AI OCR service. The output is plain text (also downloadable as structured JSON with filename, timestamp, and character count). Do not upload confidential IDs or private records you are not allowed to share with an external AI service.",
  troubleshooting: [
    {
      problem: "No text was detected in the image",
      fix: "Make sure the image is right-side up (use Rotate Image if sideways), well-lit, and not heavily blurred or compressed.",
    },
    {
      problem: "Extra background text was picked up",
      fix: "Trim the photo to just the paragraph or label you need using Crop Image before running Image to Text.",
    },
  ],
  faqs: [
    { q: "Which file formats can I upload?", a: "Standard image formats such as JPG, PNG, and WebP work. For multi-page PDFs, use the OCR tool or convert pages with PDF to Image first." },
    { q: "What is inside the JSON download?", a: "The JSON file includes the original filename, extraction timestamp, character count, and the extracted text string for easy import into scripts or notes." },
    { q: "Does it keep bold, italics, or columns?", a: "No. Output is plain text, so styled layouts and tables may need quick manual cleanup." },
  ],
  nextSteps: [
    { label: "Crop Image", to: "/crop-image", note: "trim busy borders so OCR focuses only on the text you need." },
    { label: "Rotate Image", to: "/rotate-image", note: "straighten sideways photos before extracting text." },
  ],
};