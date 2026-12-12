import type { ToolGuideProps } from "@/components/ToolGuide";

export const mergeGuide: ToolGuideProps = {
  id: "merge-guide",
  title: "How to merge PDF files",
  intro:
    "Combine two or more PDFs into one document without installing desktop software. Merging runs directly in your browser. When you are signed in, the finished PDF is also saved to private account storage with a job record; signed-out results are not saved to an account.",
  steps: [
    "Add two or more PDFs by dropping them onto the upload box or selecting them from your device.",
    "Drag files up or down in the list to set the exact order in which each document should appear.",
    "Press Merge PDFs and wait for the browser to assemble the combined file.",
    "Download the merged PDF and open it once to confirm the page order before sharing.",
  ],
  example: {
    "title": "an assignment packet in the required order",
    "scenario": "Suppose your submission has a one-page cover, a six-page report and a two-page reference list in three PDFs. The goal is one nine-page file in that sequence, not a new layout or smaller images.",
    "walkthrough": "Add the three files and drag the cover above the report and the references below it. Read the filenames in the queue before merging. Whole-file order determines page order; selecting files in your device picker is not a substitute for checking the queue.",
    "check": "Open pages 1, 2, 7, 8 and 9 to inspect the boundaries between documents. Keep all three originals until the submission is accepted. If one reference page needs to move, organise the merged PDF afterwards."
  },
  outputChecks: [
    "Compare the final page count with the sum of your source documents; look for duplicate cover pages or missing appendices.",
    "Mixed portrait and landscape pages keep their own sizes. Inspect print preview if the recipient expects uniform paper.",
    "Do not assume bookmarks, interactive forms or existing digital signatures survive a new combined file unchanged. Check those separately or keep the signed original."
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
  example: {
    "title": "a scan for a portal with a size cap",
    "scenario": "Suppose a portal accepts files below 2 MB and your scanned application is larger. That is a target to check, not a promised compression result. Save an untouched original before trying a setting.",
    "walkthrough": "Try Less first when preserving selectable text matters. If the scan remains too large, try Recommended on the original and compare its displayed size and readability. Use Extreme only if smaller images are acceptable; repeatedly compressing the previous result can compound quality loss.",
    "check": "Confirm the actual downloaded size satisfies the portal limit, then inspect names, fine print, QR codes and stamps at normal reading size and zoomed in. If neither setting works, remove unnecessary pages or obtain a lower-resolution source scan."
  },
  outputChecks: [
    "A zero-percent reduction can be a valid outcome for an already optimised PDF; it is not proof that the tool failed.",
    "For a resume, check text selection and copying after compression. Choose Less if the recipient needs a text-readable document.",
    "Keep the smallest copy that is still readable, not merely the smallest copy. No fixed reduction or processing time applies to every file."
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
  example: {
    "title": "extracting a certificate from a document pack",
    "scenario": "Suppose a twelve-page pack contains a certificate on PDF pages 5 and 6. The printed page labels may differ from the viewer positions: a cover or unnumbered insert can shift the numbers.",
    "walkthrough": "Review the thumbnails, select the two certificate pages and use Extract. Selection builds one new PDF in source order; it does not create a separate download for each selected page. If you need two separate files, extract each page in a separate pass.",
    "check": "Open the two-page output and confirm that both sides of the certificate are present, with no unrelated personal records. The original twelve-page pack remains your source; do not replace it until you have checked the new file."
  },
  outputChecks: [
    "Check the visible page content rather than relying only on printed numbering or filenames.",
    "Inspect stamps and signatures near the page edges. Extraction preserves pages, but sending the wrong page can still disclose private information.",
    "Use Organize PDF for a custom sequence; selecting a later page first does not change the extracted order."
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
    "Turn images of printed handouts, receipts, and phone photos into editable plain text you can copy or download. This page accepts images, not PDF files. For a scanned PDF, export the pages with PDF to Image first and recognise one page image at a time.",
  steps: [
    "Upload a clear page image or capture a page with your device camera. Convert PDFs to page images first.",
    "Press Extract Text and wait while the image is processed for text recognition.",
    "Proofread names, dates, and numbers carefully in the output box.",
    "Copy the text to your clipboard or download it for editing in your word processor.",
  ],
  example: {
    "title": "recognising a photographed handout",
    "scenario": "Suppose you need editable notes from a printed handout rather than a photo pasted into a document. A page image is the input; if the handout is a PDF scan, export a page image first.",
    "walkthrough": "Take a straight-on photo with the whole text area in focus. Crop away unrelated notes before uploading, then extract the text once. Compare each paragraph against the image instead of assuming that fluent-looking output is correct. For columns, check where the reading order switches.",
    "check": "Pay special attention to 0/O, 1/l, minus signs and decimal points. Download the text, add missing line breaks manually and keep the source image available as a reference. Recognition does not recreate the original page layout."
  },
  outputChecks: [
    "Do not use unchecked recognised totals or account numbers for payments, accounting or official submissions.",
    "Upload only images you are authorised to send to an external AI service; this is not an offline recognition tool.",
    "A progress percentage does not measure recognition accuracy. Wait for an actual result or error, then proofread it."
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
      fix: "Read the error message. A temporary request limit may allow a later retry, while a daily AI allowance requires waiting for it to renew. Repeated clicks do not restore your allowance.",
    },
  ],
  faqs: [
    { q: "Can I recognise English or Hindi text?", a: "You can try either, but accuracy depends on the image and script. There is no guaranteed language count or accuracy score. Proofread the result against the source, especially for names and numbers." },
    { q: "Does OCR preserve tables and page layout?", a: "No. It returns plain text, so tables, columns, and styling will need light formatting after you copy the text." },
    { q: "When should I use OCR instead of PDF to Word?", a: "Use OCR when your PDF is a scan or photo where you cannot highlight text. If you can already highlight text in the PDF, PDF to Word extracts it directly in your browser." },
    { q: "Is there a usage limit?", a: "Yes. Recognition uses the shared daily AI allowance as well as temporary request limits. Follow the limit message shown by the tool; repeated retries do not bypass it." },
    { q: "Can I upload a PDF on this page?", a: "No. This page's upload control accepts images. Use PDF to Image first, then recognise the exported page images individually." },
  ],
  nextSteps: [
    { label: "Image to Text", to: "/image-to-text", note: "extract text from a single photo and download as TXT or JSON." },
    { label: "PDF to Image", to: "/pdf-to-image", note: "prepare page images from a scanned PDF before recognition." },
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
  example: {
    "title": "copying an error message from a screenshot",
    "scenario": "Suppose a colleague sends a screenshot of an error and you need the exact message for a help request. JPG, PNG or WebP is suitable; a PDF attachment needs conversion to an image first.",
    "walkthrough": "Crop to the relevant error without removing its code or punctuation. Remove private tokens or unrelated account details before uploading the image to the AI service. Extract the text, then compare every character of the error code and file path with the screenshot.",
    "check": "Use TXT for readable notes or JSON when you need the filename and extraction metadata alongside the text. JSON wraps the text; it does not automatically turn a receipt into verified expense categories or individual financial fields."
  },
  outputChecks: [
    "Check punctuation, capital letters and spaces in URLs, code and reference numbers before copying them elsewhere.",
    "Keep the original image when the exact source matters; plain text cannot prove how a screenshot originally looked.",
    "If you need invoice fields and categories, use Expenses and review its results rather than treating this generic text output as accounting data."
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