import type { ToolGuideProps } from "@/components/ToolGuide";

export const pdfToImageGuide: ToolGuideProps = {
  id: "pdf-to-image-guide",
  title: "How to convert PDF pages to images",
  intro:
    "Export every page of a PDF as a crisp PNG image right inside your browser. This is useful when you need to drop a slide, chart, or certificate page into a presentation, chat message, or document that only accepts image uploads.",
  steps: [
    "Upload a PDF file from your device using the drop zone.",
    "Wait while each page renders at 2× display resolution directly in your browser.",
    "Preview the rendered page images on screen.",
    "Download individual pages as PNG files, or press Download All to save every page.",
  ],
  uses: [
    "Presentations & reports: insert a single PDF chart or flyer page into slides or a blog post.",
    "Messaging & portals: share a certificate or receipt page where only PNG/JPG uploads are accepted.",
    "Proofreading & markup: save a page as an image so you can crop or annotate it in Photo Text Edit.",
  ],
  noteTitle: "Image format, resolution, and privacy",
  note:
    "PDF to Image renders each page locally at 2× scale into lossless PNG files (named page-1.png, page-2.png, and so on) so text and line art stay sharp without JPEG artefacts. No file is uploaded to a remote server. If you specifically need smaller JPG files instead of PNG, convert the saved PNGs with PNG to JPG.",
  troubleshooting: [
    {
      problem: "Download All only saves the first image",
      fix: "Some browsers block multiple automatic downloads from one click. Allow multiple downloads in your browser's address bar prompt, or click the individual Download button under each page.",
    },
    {
      problem: "The PNG files are larger than expected",
      fix: "PNG is lossless, so photo-heavy PDF pages create big images. Run the exported PNGs through Compress Image or PNG to JPG to shrink them.",
    },
    {
      problem: "A password-protected PDF will not render",
      fix: "Unlock the PDF first with Unlock PDF (using its password), then convert the unlocked copy to images.",
    },
  ],
  faqs: [
    { q: "What format are the exported page images?", a: "Each page is exported as a PNG image at 2× rendering scale for crisp text and diagrams." },
    { q: "Are my PDFs uploaded to a server?", a: "No. Rendering runs locally in your browser using canvas rendering." },
    { q: "Can I convert only one page instead of the whole PDF?", a: "Yes. After rendering finishes, click Download under only the specific page you want—or extract that page first with Split PDF if the document is very long." },
  ],
  nextSteps: [
    { label: "PNG to JPG", to: "/png-to-jpg", note: "turn exported PNG pages into smaller JPG files for web or email." },
    { label: "Compress Image", to: "/compress-image", note: "reduce image file size without changing dimensions." },
  ],
};

export const imageToPdfGuide: ToolGuideProps = {
  id: "image-to-pdf-guide",
  title: "How to convert images to a PDF",
  intro:
    "Turn one or more JPG or PNG photos into a single shareable PDF in your browser. You can upload existing photos or snap pages directly with your device camera, making it handy for homework sheets, receipts, and ID scans.",
  steps: [
    "Drop JPG or PNG images onto the upload box, pick them from your gallery, or capture pages with the camera button.",
    "Review the thumbnail list and remove any blurry or duplicate shots.",
    "Press Convert to PDF to pack each image onto its own page.",
    "Download images.pdf and check every page in a PDF viewer before sending.",
  ],
  example: {
    "title": "a two-sided document photographed on a phone",
    "scenario": "Suppose an application asks for the front and back of a document in one PDF. Prepare two upright JPG or PNG photos with all four corners visible; remove unrelated background and check glare before uploading.",
    "walkthrough": "Add the front first and the back second, then review the thumbnail list. This page embeds images in the displayed sequence; it does not offer page dragging. If the order is wrong, remove and add them again or use Organize PDF after conversion.",
    "check": "Open both pages and ensure small letters are readable. Pages follow the images’ dimensions rather than a guaranteed A4 layout, and the PDF contains images, not newly recognised selectable text. Keep the source photos if a recipient asks for a clearer copy."
  },
  outputChecks: [
    "Check the recipient’s requirements for page size, colour, resolution and file size; creating a PDF alone does not satisfy every portal.",
    "Rotate sideways photos before conversion. Embedding does not automatically straighten perspective or correct lighting.",
    "Photos are processed locally on this page. Do not assume all other tools use the same processing or storage behavior."
  ],
  uses: [
    "Students: bundle phone photos of handwritten homework or lab records into one PDF submission.",
    "Job & college forms: combine front and back photos of documents into a single PDF upload.",
    "Expense tracking: group paper bill photos into one neat monthly PDF.",
  ],
  noteTitle: "Page sizing and supported image formats",
  note:
    "Each PDF page is sized to match its image's exact pixel width and height, so photos are never stretched or clipped. JPG and PNG files embed directly in your browser without server uploads. If you have WebP or GIF images, convert them to JPG or PNG first so embedding succeeds cleanly.",
  troubleshooting: [
    {
      problem: "Conversion fails on a WebP, HEIC, or GIF image",
      fix: "Browser PDF embedding expects JPG or PNG bytes. Convert WebP files with WebP to JPG or WebP to PNG first, then add the converted images here.",
    },
    {
      problem: "The finished PDF is huge (10 MB or more)",
      fix: "Modern phone cameras capture very high-resolution photos. Run the finished images.pdf through Compress PDF (Recommended level) or resize photos with Compress Image first.",
    },
    {
      problem: "A photo is sideways inside the PDF",
      fix: "Rotate the image upright with Rotate Image before converting, or fix the page orientation afterwards with Rotate PDF.",
    },
  ],
  faqs: [
    { q: "Are my photos uploaded to a server?", a: "No. Images are embedded into the PDF directly inside your browser." },
    { q: "Will my images lose quality?", a: "No. Each JPG or PNG is embedded at its original dimensions without forced cropping." },
    { q: "Can I add photos from my phone camera?", a: "Yes. Use the camera capture button on the upload area to snap document pages directly." },
  ],
  nextSteps: [
    { label: "Compress PDF", to: "/compress", note: "shrink photo-heavy PDFs before uploading to portals or email." },
    { label: "WebP to JPG", to: "/webp-to-jpg", note: "convert WebP images before building a PDF." },
  ],
};

export const pdfToWordGuide: ToolGuideProps = {
  id: "pdf-to-word-guide",
  title: "How to convert PDF to Word (.docx)",
  intro:
    "Extract selectable text from a PDF into a real editable Word (.docx) document directly in your browser. You can preview the extracted text on screen, copy it immediately, or download a .docx file to edit in Microsoft Word, Google Docs, or LibreOffice.",
  steps: [
    "Upload a PDF that contains selectable text (not a flat camera scan).",
    "Wait for the browser to read the text rows from each page.",
    "Review the extracted text in the preview box to check reading order and line breaks.",
    "Click Download Word (.docx) or Copy Text to continue editing in your word processor.",
  ],
  example: {
    "title": "recovering paragraphs from an old report",
    "scenario": "Suppose the original Word draft is missing but you have a PDF with selectable paragraphs. This tool can recover text for editing; it cannot recreate the original designed report with all its pictures and formatting.",
    "walkthrough": "Try highlighting a sentence in the PDF first. Upload the file, inspect the extracted preview, then download DOCX. In your word processor, rebuild headings and paragraph spacing using styles, and remove repeated headers only after checking the source pages.",
    "check": "Compare the first and last paragraph of each section, footnotes, bullet order and special characters. Save the recovered document under a new name. If all pages are scans, recognise page images with OCR and paste the checked text into Word instead."
  },
  outputChecks: [
    "Check reading order on multi-column pages before editing; rearranged text can change the meaning of a paragraph.",
    "Do not expect images, table structure, original fonts or a legally significant signature to be reconstructed from extracted text.",
    "Retain the PDF as the source of record. A DOCX that opens successfully can still contain incomplete or misordered content."
  ],
  uses: [
    "Editing drafts: recover editable text from an old PDF report when you no longer have the original Word file.",
    "Reusing clauses: pull paragraphs from a contract template or policy document into a new draft.",
    "Study summaries: copy clean text out of lecture PDFs into Word or Google Docs.",
  ],
  noteTitle: "Honest expectations: text vs. original layout",
  note:
    "This converter builds a genuine .docx file from the PDF's selectable text in your browser without sending your document to an external conversion server. Because it focuses on text extraction, original embedded images, custom fonts, headers/footers, and complex multi-column magazine layouts are not reproduced. Keep the original PDF when exact visual layout matters.",
  troubleshooting: [
    {
      problem: "You see 'No text extracted' after uploading",
      fix: "Your PDF is likely a scanned image without an embedded text layer. Run it through OCR first to recognise the text, then paste the text into Word.",
    },
    {
      problem: "Columns or tables came out in a single stream",
      fix: "Multi-column PDFs do not store true Word columns. For tabular data, try PDF to Excel; for two-column articles, expect quick paragraph tidy-up in Word.",
    },
  ],
  faqs: [
    { q: "Does this create a real .docx file?", a: "Yes. It generates a standard Word .docx file that opens in Microsoft Word, Google Docs, Apple Pages, and LibreOffice Writer." },
    { q: "Why didn't images or styling carry over?", a: "Browser-side conversion extracts selectable text cleanly for privacy and speed, rather than rebuilding complex desktop-publishing layouts." },
    { q: "Does it work on scanned PDFs?", a: "Not directly. Scanned PDFs contain page images rather than selectable text—use our OCR tool first." },
  ],
  nextSteps: [
    { label: "OCR PDF & Images", to: "/ocr", note: "extract text from scanned PDFs that have no selectable text layer." },
    { label: "PDF to Excel", to: "/pdf-to-excel", note: "extract row-based tabular PDFs into a real .xlsx workbook." },
  ],
};

export const wordToPdfGuide: ToolGuideProps = {
  id: "word-to-pdf-guide",
  title: "How to convert Word to PDF",
  intro:
    "Turn a Word (.docx), plain text (.txt), or Markdown (.md) file—or text you paste directly—into a readable PDF in your browser without uploading your draft to an external server.",
  steps: [
    "Upload a .docx, .txt, or .md file, or paste your document text directly into the editor.",
    "Review the extracted text preview and make any quick wording edits you need.",
    "Click Convert to PDF to generate paginated PDF pages locally.",
    "Download the finished PDF and check page breaks from start to finish.",
  ],
  example: {
    "title": "sharing a plain meeting note",
    "scenario": "Suppose you have a short DOCX containing meeting notes and want a readable PDF without installing a word processor. This workflow suits text-first content; a branded letterhead, image-heavy report or formal table needs the original application’s PDF export.",
    "walkthrough": "Upload DOCX or paste the text, check the preview for missing paragraphs and edit the wording before converting. Older DOC files must be saved as DOCX elsewhere first. The generated pages are image-based, so visible text does not imply that search and copy will work in a PDF viewer.",
    "check": "Read the first and last line of every page and check long words, headings and non-Latin characters. If selectable text, accessible reading order or exact pagination is required, export from Word, Google Docs or LibreOffice instead."
  },
  outputChecks: [
    "Check line breaks and page boundaries in the downloaded file rather than judging only the text preview.",
    "Verify whether the recipient requires searchable or accessible text; image-based pages are not a replacement for a tagged, text-based PDF.",
    "Keep the editable source separately. Password protection later does not restore missing pictures or original Word formatting."
  ],
  uses: [
    "Quick sharing: send a clean, non-editable PDF copy of a text draft, notice, or meeting note.",
    "Browser-only workflow: generate a PDF from a .docx file on a Chromebook or phone without Microsoft Word installed.",
    "Plain-text archiving: turn .txt or .md notes into printable PDF pages.",
  ],
  noteTitle: "Important limitations on formatting and .doc files",
  note:
    "Word to PDF reads the text from your .docx file locally and renders clean image-based PDF pages. Original Word themes, embedded pictures, footnotes, and intricate tables are not preserved. If you need pixel-exact Word formatting for a formal submission, export directly from Microsoft Word, Google Docs, or LibreOffice. Older binary .doc files must be saved as .docx first.",
  troubleshooting: [
    {
      problem: "My older .doc file is not accepted",
      fix: "Only modern .docx, .txt, and .md files are supported. Open the .doc file in Word, Google Docs, or LibreOffice and save a copy as .docx first.",
    },
    {
      problem: "Images or custom fonts from my Word file are missing",
      fix: "This browser converter extracts text content rather than rendering full Word layout engines. Use native Word/Docs PDF export when exact styling or embedded graphics are required.",
    },
  ],
  faqs: [
    { q: "Which file types work?", a: "It accepts .docx, .txt, and .md files, as well as pasted text." },
    { q: "Is my Word document uploaded to a server?", a: "No. Reading the .docx file and creating the PDF both happen locally in your browser." },
    { q: "Is the output PDF text selectable?", a: "Pages are currently rendered as image-based PDF pages for consistent display across devices; check the downloaded file if you need selectable text." },
  ],
  nextSteps: [
    { label: "Merge PDF", to: "/merge", note: "combine your new PDF with cover pages or certificates." },
    { label: "Protect PDF", to: "/protect-pdf", note: "add a password before emailing a confidential PDF." },
  ],
};