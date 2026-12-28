import AlternativeLanding from "@/components/AlternativeLanding";
const IlovepdfAlternative = () => <AlternativeLanding
  brand="iLovePDF" path="/ilovepdf-alternative"
  metaTitle="iLovePDF Alternative — Public PDF Tools | Docunova"
  metaDescription="Use public Merge, Split and Compress tools. Compare actual output limitations and understand signed-in file storage before choosing a workflow."
  h1="A browser-based alternative for everyday PDF jobs"
  intro={[
    "Choose a tool by the output you need, not by the number of features advertised. Docunova’s public Merge, Split and Compress tools work without an account. Start Free opens registration, but direct tool links remain public.",
    "PDF processing is local for these tools. When signed in, their finished PDFs are also uploaded to private account storage. AI features send submitted content online and have separate limits. We do not claim that every file stays only on your device.",
  ]}
  comparison={[]}
  tools={[
    {name:"Merge PDF",to:"/merge",blurb:"Reorder whole files and combine them. Use Organize for individual pages."},
    {name:"Split PDF",to:"/split",blurb:"Select pages and export one new PDF."},
    {name:"Compress PDF",to:"/compress",blurb:"Less stays lossless; stronger presets can rebuild pages as images."},
    {name:"PDF to Word",to:"/pdf-to-word",blurb:"Extract text into DOCX paragraphs; original layout is not reproduced."},
    {name:"Image to PDF",to:"/image-to-pdf",blurb:"Turn document photos into PDF pages."},
    {name:"Sign PDF",to:"/sign-pdf",blurb:"Add a visual signature, not a cryptographic certificate."},
  ]}
  sections={[
    {heading:"Choose the correct workflow",body:["Merge changes whole-file order. Organize changes page order inside one PDF. Split keeps selected pages in one output. A successful download still needs checks for page count, chapter boundaries, forms and existing signatures.","PDF-to-Word extracts paragraphs, PDF-to-Excel approximates rows and PDF-to-PowerPoint makes slides from page images. Use original Office documents when exact layout, formulas or editable slide objects matter."]},
    {heading:"When not to use a browser converter",body:["Device memory limits large PDF jobs even without an app-defined file-size cap. Keep originals and process a representative sample before a large batch. For archival compliance, certified digital signatures or professional print preparation, use tools documented for those requirements and independently validate the output."]},
  ]}
  faqs={[
    {q:"Do I need to register?",a:"Not for the public core PDF tools. Registration is separate; AI and account-saving features have different requirements."},
    {q:"Are you affiliated with iLovePDF?",a:"No. Docunova is independent. The name is used only to explain an alternative workflow; check the other service’s current terms directly."},
    {q:"Are files automatically deleted?",a:"No universal deletion deadline is promised. Signed-in results can remain in private account storage after a tab closes."},
  ]}
/>;
export default IlovepdfAlternative;
