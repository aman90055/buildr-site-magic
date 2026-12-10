import type { ToolGuideProps } from "@/components/ToolGuide";

export const pdfToExcelGuide: ToolGuideProps = {
  id: "pdf-to-excel-guide",
  title: "Turn PDF text rows into a spreadsheet you can check",
  intro: "A PDF stores positioned text, not spreadsheet cells. PDF to Excel groups selectable text into approximate rows and exports an XLSX workbook. It is useful for a small statement or inventory list, but it is not a substitute for the original spreadsheet when you need formulas or exact column structure.",
  steps: [
    "Open the source PDF and try selecting a few words. Image-only scans need OCR rather than direct text extraction.",
    "Upload the PDF and choose Extract Data. Wait for the extracted rows to appear in the text preview.",
    "Compare the preview with the original: look for joined columns, missing rows and repeated headers before downloading.",
    "Choose Download Excel (.xlsx), open the workbook, and correct cells before sorting, calculating totals or sharing it.",
  ],
  uses: [
    "Expense preparation: move a selectable invoice list into a workbook, then reconcile each amount against the original receipt.",
    "Inventory cleanup: extract a short product list and manually separate item names, quantities and reference numbers.",
    "Research notes: collect rows from a report into a spreadsheet for checking and reorganising, while retaining the PDF as your source.",
  ],
  noteTitle: "What the workbook does and does not preserve",
  note: "Extraction runs in your browser. The output contains text values rather than recreated formulas, charts, merged cells or the PDF's visual design. For example, an account reference such as 00124 should be checked as text so leading zeros are not lost during later spreadsheet edits. Currency symbols, decimal separators and negative amounts also deserve a manual check. Keep the original PDF alongside the workbook; never rely on an unchecked extraction for accounting decisions.",
  troubleshooting: [
    { problem: "The preview is empty", fix: "Check whether the PDF is a scan or has no selectable text. Use OCR to obtain text, then organise that text into columns manually; OCR does not recover the original spreadsheet structure." },
    { problem: "Two columns appear in one cell", fix: "The source may position text too closely for reliable separation. Split the values manually in your spreadsheet and check several rows, not just the header." },
    { problem: "A long statement takes too much memory", fix: "Use Split PDF to extract the pages you need first. Smaller inputs reduce the amount of text the browser has to read." },
  ],
  faqs: [
    { q: "Is the download a real Excel file?", a: "Yes, Download Excel produces an XLSX workbook containing the extracted rows. The preview and Copy button show CSV-style text." },
    { q: "Will formulas be restored?", a: "No. A PDF normally contains displayed results rather than the spreadsheet formulas that produced them." },
    { q: "Can I extract tables from a scan?", a: "Not directly. This tool reads selectable PDF text; scans need recognition and manual table cleanup." },
  ],
  nextSteps: [
    { label: "Split PDF", to: "/split", note: "extract only the statement pages you need." },
    { label: "OCR", to: "/ocr", note: "recognise text in scanned pages before manual cleanup." },
  ],
};

export const pdfToPowerPointGuide: ToolGuideProps = {
  id: "pdf-to-powerpoint-guide",
  title: "Put PDF pages into a PowerPoint presentation",
  intro: "PDF to PowerPoint renders each PDF page as an image and puts those images into a PPTX presentation. Choose it when the page's visible appearance matters more than editable text—for example, presenting a report, poster or scanned worksheet. It does not reconstruct individual PowerPoint objects.",
  steps: [
    "Choose a readable PDF. Unlock a password-protected copy first if you are authorised and know the password.",
    "Click Convert to Slides and keep the page open while the browser renders the pages.",
    "Review the slide previews for orientation, clipped content and legibility. Each preview represents one PDF page.",
    "Choose Download PowerPoint (.pptx). Open the presentation and check how portrait or square pages fit on the slides.",
  ],
  uses: [
    "Classroom presentation: show a worksheet page and add separate explanation boxes in PowerPoint afterwards.",
    "Report review: present selected report pages without copying and rebuilding every chart.",
    "Design discussion: keep a poster or flyer intact on a slide so collaborators can review its appearance.",
  ],
  noteTitle: "Image-based slides versus editable slides",
  note: "Rendering and export run locally in your browser. Text, diagrams and pictures within each PDF page become one image: they cannot be selected as separate slide objects. Add new text boxes or annotations in PowerPoint instead of expecting to edit the page's original words. A portrait page may leave unused slide space. Image-heavy decks can be larger than the source PDF, and processing speed depends on page count and your device's memory; no fixed conversion time is promised.",
  troubleshooting: [
    { problem: "The presentation is too large", fix: "Extract only the pages you plan to present with Split PDF. Removing unnecessary pages before rendering avoids generating extra images." },
    { problem: "I cannot edit the slide text", fix: "This is expected for image-based slides. Use the original presentation for editable objects, or create new text boxes in PowerPoint." },
    { problem: "The browser struggles with a long document", fix: "Convert a smaller page selection and close other memory-heavy tabs. Download your results before starting another document." },
  ],
  faqs: [
    { q: "Is this a PPTX or a set of images?", a: "Download PowerPoint creates a PPTX containing one page image per slide. The individual Slide buttons save PNG images instead." },
    { q: "Can I use a scanned PDF?", a: "Yes, provided its pages can render. Recognition is not needed because the slides use page images." },
    { q: "Will transitions and animations be restored?", a: "No. Those features are not recovered from the PDF, and the tool does not recreate them." },
  ],
  nextSteps: [
    { label: "Split PDF", to: "/split", note: "pick the pages that belong in your presentation." },
    { label: "PDF to Image", to: "/pdf-to-image", note: "export standalone page pictures instead of a deck." },
  ],
};

export const comparePdfGuide: ToolGuideProps = {
  id: "compare-pdf-guide",
  title: "Review changed PDF pages without assuming what changed",
  intro: "Compare PDF checks extracted text and rendered page appearance between two documents. Its report points you to changed pages; it is not a tracked-changes editor or a legal opinion. Use the report to decide which pages to inspect in the originals, rather than treating every flag as a meaningful content change.",
  steps: [
    "Upload the older document as First PDF and the revised version as Second PDF.",
    "Choose Compare PDFs and wait for text and appearance checks to finish locally in your browser.",
    "Read the page counts and difference report. Check whether inserted or removed pages have shifted later content.",
    "Open each flagged page in both originals and record the actual changes before approving or sending a revision.",
  ],
  uses: [
    "Assignment review: identify pages to recheck after a revised submission, then compare the actual paragraphs yourself.",
    "Invoice verification: locate a changed invoice page and inspect amounts, recipient details and dates in both copies.",
    "Design proofing: find visible changes to a report or flyer, including image-only pages that lack selectable text.",
  ],
  noteTitle: "What a difference report proves",
  note: "A flagged page can reflect text, images or visible layout differences. Moving a page, changing a font or rendering the same content differently can also trigger a flag. Conversely, no reported differences means the tested text and rendered appearance matched—not that the files have identical metadata, attachments, signatures or internal structure. Comparison does not use AI and does not label changes as correct or safe. For important documents, keep both originals and perform a human review.",
  troubleshooting: [
    { problem: "Many pages are flagged after one insertion", fix: "An added page can change page-to-page alignment. Compare corresponding sections in the originals rather than assuming all later text changed." },
    { problem: "The documents cannot be opened", fix: "Confirm both PDFs render in a viewer. Unlock protected copies with their passwords before comparing; unreadable files cannot produce a reliable comparison." },
    { problem: "The check is slow on scanned reports", fix: "Scans require visual rendering. Use Split PDF to compare the relevant section, especially on a phone with limited memory." },
  ],
  faqs: [
    { q: "Does it highlight each changed word?", a: "No. The report flags differences at page level. Open the originals for a detailed review." },
    { q: "Can it compare scans?", a: "Yes, readable scanned pages can be checked through their rendered appearance; extracted text may be empty." },
    { q: "Are the PDFs sent to an AI service?", a: "No. This comparison uses local text extraction and page rendering in the browser." },
  ],
  nextSteps: [
    { label: "Split PDF", to: "/split", note: "isolate a section before comparing large documents." },
    { label: "PDF to Image", to: "/pdf-to-image", note: "save page previews for a manual visual review." },
  ],
};

export const repairPdfGuide: ToolGuideProps = {
  id: "repair-pdf-guide",
  title: "Recover readable PDF pages and understand what is lost",
  intro: "Repair PDF tries to render the pages of a damaged document and rebuild them into a new image-only PDF. This can help when a viewer still reads the pages but another application rejects the original. It cannot recover content that is missing from the file or guarantee that every damaged document will open.",
  steps: [
    "Keep an untouched copy of the original. If the download was interrupted, try downloading it again before repair.",
    "Upload the damaged PDF and choose Repair PDF. The browser attempts to render its pages.",
    "Download the rebuilt PDF if recovery succeeds. A successful download alone does not prove every page is complete.",
    "Check page count, order, legibility and important details against the source or another known copy before sharing.",
  ],
  uses: [
    "Viewer compatibility: rebuild visible pages when one reader can display a file that another rejects.",
    "Readable-copy recovery: preserve the appearance of a report whose editable structure is no longer useful.",
    "Document triage: establish whether the browser can still render a damaged file before requesting a replacement from its sender.",
  ],
  noteTitle: "Recovery creates a new document, not the original structure",
  note: "The output uses page images. Selectable text, interactive forms, links and original attachments are not retained, and original digital signatures do not carry over as valid signatures on the rebuilt file. Output size may increase. This is local page recovery, not AI reconstruction or forensic repair. For signed agreements or records requiring authenticity, ask the sender for a fresh original rather than using a rebuilt copy as proof. If the viewer cannot render the source, this tool cannot manufacture the missing pages.",
  troubleshooting: [
    { problem: "Repair fails immediately", fix: "The file may be truncated, unreadable or protected. Obtain a fresh download or an authorised unlocked copy. Renaming a non-PDF file to .pdf does not make it readable." },
    { problem: "I cannot select text in the result", fix: "That is expected: recovery produces page images. Use OCR separately if you need recognised text, and proofread the output." },
    { problem: "The recovered copy is larger", fix: "Images can take more space than the original text and objects. Try Compress PDF on a copy and inspect readability before replacing your recovery result." },
  ],
  faqs: [
    { q: "Can all corrupted PDFs be repaired?", a: "No. Recovery depends on the PDF viewer being able to render the source pages." },
    { q: "Will form fields and signatures still work?", a: "No. The output preserves rendered appearance as images, not interactive fields or valid original digital signatures." },
    { q: "Does repair upload the PDF?", a: "Page recovery runs in your browser. Keep the original and download the new copy before leaving." },
  ],
  nextSteps: [
    { label: "OCR", to: "/ocr", note: "recognise text from the recovered page images." },
    { label: "Compress PDF", to: "/compress", note: "check whether a recovered copy can be made smaller." },
  ],
};