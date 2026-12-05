import type { ToolGuideProps } from "@/components/ToolGuide";

export const protectPdfGuide: ToolGuideProps = {
  id: "protect-pdf-guide",
  title: "How to password-protect a PDF",
  intro:
    "Lock a PDF with a password before emailing payslips, bank statements, contracts, or personal records. Encryption runs locally in your browser via a background worker so neither your file nor your password leaves your device.",
  steps: [
    "Drop an unprotected PDF onto the upload box or choose it from your device.",
    "Enter a strong password (at least 4 characters; longer mixed passwords are safer) and type it again to confirm.",
    "Click Protect PDF and wait for local encryption to finish.",
    "Download the protected file and test opening it in a PDF viewer to verify the password works.",
  ],
  uses: [
    "Finance & HR: protect salary slips, tax forms, or client invoices before sending over email.",
    "Legal & contracts: require a shared passphrase before opening signed agreements.",
    "Personal records: lock scanned IDs or medical reports stored in shared folders.",
  ],
  noteTitle: "Keep a safe copy of your password",
  note:
    "Because encryption happens entirely on your device, Docunova never sees or stores your password and cannot recover it if you forget it. Store the password in a password manager and share it with the recipient through a separate channel (for example, send the PDF by email and the password by SMS or chat).",
  troubleshooting: [
    {
      problem: "The Protect button stays disabled",
      fix: "Make sure both password fields match exactly and contain at least 4 characters.",
    },
    {
      problem: "Protecting a file that is already locked fails",
      fix: "Unlock the existing PDF first with Unlock PDF (using its current password), then apply your new password here.",
    },
  ],
  faqs: [
    { q: "Is my PDF or password sent to a server?", a: "No. Password protection runs locally in your browser using a background worker." },
    { q: "Can Docunova recover a forgotten password?", a: "No. Always keep your original unprotected copy or save the password in a password manager." },
    { q: "Will the protected PDF open on phones and desktop viewers?", a: "Yes. Standard PDF viewers on Windows, macOS, Android, iOS, and browsers will prompt for the password before displaying the document." },
  ],
  nextSteps: [
    { label: "Unlock PDF", to: "/unlock-pdf", note: "remove password protection later when you have the password." },
    { label: "Redact PDF", to: "/redact-pdf", note: "permanently black out sensitive lines before sharing." },
  ],
};

export const unlockPdfGuide: ToolGuideProps = {
  id: "unlock-pdf-guide",
  title: "How to unlock a password-protected PDF",
  intro:
    "Remove the password prompt from a PDF you are authorised to open—such as a monthly bank statement, credit card bill, or insurance policy—so you can print, archive, or merge it without re-entering the password every time.",
  steps: [
    "Upload the locked PDF from your computer or phone.",
    "Type the PDF's exact password (check uppercase letters, dates, or PAN/account formats used by banks).",
    "Click Unlock PDF to decrypt a fresh copy locally in your browser.",
    "Download the unlocked PDF and confirm it opens without a prompt.",
  ],
  uses: [
    "Bank & utility statements: remove repetitive date-of-birth passwords before archiving or merging.",
    "Printing & merging: prepare a locked PDF so it can be combined in Merge PDF or split in Split PDF.",
    "Team sharing: save an unlocked copy of a file you have permission to distribute internally.",
  ],
  noteTitle: "Authorised unlocking only",
  note:
    "Unlock PDF does not crack or bypass unknown passwords—you must enter the file's valid password. Decryption runs locally inside your browser worker so your password and document stay on your device.",
  troubleshooting: [
    {
      problem: "'Cannot unlock PDF. Check the password and try again.'",
      fix: "Double-check capitalisation, extra spaces copied from an email, and whether the issuer uses a pattern like first four letters of your name + DDMM.",
    },
    {
      problem: "The unlocked file needs to be merged with other statements",
      fix: "Download the unlocked copy first, then open Merge PDF and add the unlocked files together.",
    },
  ],
  faqs: [
    { q: "Can this tool unlock a PDF if I forgot the password?", a: "No. You must enter the valid password to decrypt and save an unprotected copy." },
    { q: "Are my password and PDF uploaded?", a: "No. Unlocking happens locally in your browser via a background worker." },
    { q: "Does unlocking change the pages or text?", a: "No. Page content remains intact; only the password requirement is removed from the new copy." },
  ],
  nextSteps: [
    { label: "Merge PDF", to: "/merge", note: "combine unlocked monthly statements into one yearly file." },
    { label: "Split PDF", to: "/split", note: "extract specific pages once the password is removed." },
  ],
};

export const editPdfGuide: ToolGuideProps = {
  id: "edit-pdf-guide",
  title: "How to add text to a PDF",
  intro:
    "Stamp new text—such as a date, reference number, name, or short note—onto the first page of a PDF directly in your browser. Choose the exact X/Y position and font size (8 to 96 pt) and download an updated copy.",
  steps: [
    "Upload a PDF from your device.",
    "Enter the text you want to add in the text input field.",
    "Adjust the X Position, Y Position, and Font Size (8–96 pt) to place the text cleanly on page 1.",
    "Click Apply and download the edited PDF, then open it to verify placement.",
  ],
  uses: [
    "Quick labels: add an application ID, roll number, or received date to a cover sheet.",
    "Short annotations: place a header note or recipient name on the first page of a handout.",
    "Simple form lines: add a short line of text onto a flat first-page form.",
  ],
  noteTitle: "What Edit PDF does—and when to use another tool",
  note:
    "Edit PDF draws new black Helvetica text on top of page 1. It does not erase, reflow, or hide existing text underneath. If you need to fill interactive form fields across multiple pages, use PDF Filler. If you need to permanently remove confidential text from a PDF, use Redact PDF instead of placing text over it.",
  troubleshooting: [
    {
      problem: "The added text overlaps existing text or sits too high/low",
      fix: "PDF coordinates measure from the bottom-left corner of the page. Increase Y to move text higher, decrease Y to move it lower, and increase X to shift it right.",
    },
    {
      problem: "Special symbols or non-Latin scripts do not appear properly",
      fix: "Standard PDF Helvetica supports standard Latin characters. Keep added labels in plain Latin text and numbers.",
    },
  ],
  faqs: [
    { q: "Can Edit PDF delete or change existing text in a PDF?", a: "No. It adds a new text overlay on page 1. To permanently remove sensitive text, use Redact PDF; to edit a document's full text, convert it with PDF to Word." },
    { q: "Are my files uploaded to a server?", a: "No. Editing runs locally inside your browser." },
    { q: "How do I sign a PDF instead of adding plain text?", a: "Use Sign PDF to draw your handwritten signature on a canvas or place an italic typed signature." },
  ],
  nextSteps: [
    { label: "PDF Filler", to: "/pdf-filler", note: "fill multi-page PDF forms with interactive or flat fields." },
    { label: "Redact PDF", to: "/redact-pdf", note: "permanently black out sensitive lines instead of covering them." },
    { label: "Sign PDF", to: "/sign-pdf", note: "add a drawn or typed signature to a document." },
  ],
};

export const signPdfGuide: ToolGuideProps = {
  id: "sign-pdf-guide",
  title: "How to sign a PDF online",
  intro:
    "Add a visual signature to a PDF without printing, signing with a pen, and rescanning. Draw your signature with a mouse, trackpad, or touchscreen, or type your name in an italic signature style, all inside your browser.",
  steps: [
    "Upload the PDF document you need to sign.",
    "Draw your signature on the signature pad—or type your name if you prefer a typed italic signature.",
    "Clear and redraw until it looks clean, then apply it to the PDF.",
    "Download the signed PDF and inspect the page before sending it back.",
  ],
  uses: [
    "Offer letters & NDAs: sign routine onboarding paperwork without a printer or scanner.",
    "School & consent forms: add a quick signature to permission slips and acknowledgements.",
    "Freelance quotes & approvals: sign project estimates and delivery confirmations on your phone.",
  ],
  noteTitle: "Visual signature vs. cryptographic digital certificate",
  note:
    "Sign PDF embeds a visual drawn or typed signature onto the first page locally in your browser. It is not a cryptographic digital signature certificate (such as an Aadhaar eSign, USB DSC token, or PKI certificate with tamper-evident verification). For routine business, HR, and school forms a visual signature is usually accepted; for filings that legally require a certified DSC, use your mandated eSign provider.",
  troubleshooting: [
    {
      problem: "My drawn signature looks jagged on a laptop trackpad",
      fix: "Draw slowly in one smooth stroke, switch to a touchscreen phone for cleaner curves, or use the typed italic signature option.",
    },
    {
      problem: "I need to sign a password-protected agreement",
      fix: "Remove the password first with Unlock PDF (using its password), sign the unlocked file, and optionally re-lock it with Protect PDF.",
    },
  ],
  faqs: [
    { q: "Is my document or signature uploaded to a server?", a: "No. Drawing and embedding your signature onto the PDF run locally in your browser." },
    { q: "Is this legally equivalent to a DSC / Aadhaar eSign?", a: "No. This creates a visual signature image or italic text on the PDF, not a cryptographic certificate. Check with the recipient if a certified digital signature is required." },
    { q: "Can I type my signature instead of drawing it?", a: "Yes. Enter your name in the typed signature field to stamp it in an italic serif style." },
  ],
  nextSteps: [
    { label: "Protect PDF", to: "/protect-pdf", note: "password-protect your signed agreement before emailing it." },
    { label: "PDF Filler", to: "/pdf-filler", note: "fill in dates, names, and checkboxes before signing." },
  ],
};