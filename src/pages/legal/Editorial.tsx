import LegalPage from "@/components/LegalPage";

const Editorial = () => (
  <LegalPage slug="editorial-policy" title="Editorial Policy"
    description="How Docunova prepares tool guides, discloses AI assistance and handles corrections."
    updated="2026-12-25"
    intro="Useful guidance should describe the tool you can actually use, not promise capabilities that have not been checked."
    sections={[
      { id: "ownership", heading: "Who maintains this content", body: "Docunova is maintained by Aman Vishwakarma. Guides and articles may be drafted or revised with AI assistance. We do not claim that a second human editor reviewed every article, or that every page has been independently certified." },
      { id: "evidence", heading: "What guides are based on", body: "Tool instructions use the current controls, processing code and output limitations. Examples are illustrative workflows, not customer testimonials or measured performance results. A content-review date records a content check; it does not imply every browser, file type and possible input was tested." },
      { id: "limits", heading: "Accuracy and limitations", body: "Guides explain input formats, conversion trade-offs, device-memory constraints and checks to make before sharing a download. AI output can be wrong and must be compared with the source. No guide guarantees AdSense approval, search ranking, legal compliance or acceptance by an upload portal." },
      { id: "privacy", heading: "Processing and storage", body: "Browser processing and private account storage are different. Signed-in result-saving tools can upload finished files even when the operation ran locally. AI features send submitted content online. See Privacy & File Processing for the current details; there is no universal automatic deletion deadline." },
      { id: "updates", heading: "Updates and corrections", body: "Substantial changes are recorded in the public changelog. Content-review dates are not reset merely because the website was rebuilt. Report a misleading statement with its page address, the affected section and the result you observed through Contact. Avoid attaching confidential documents or passwords." },
      { id: "commercial", heading: "Promotions and reader feedback", body: "Sponsored homepage cards are labelled separately from tool guidance. Tool ratings come from submitted reviews; empty review lists are not testimonials. No guaranteed response time, traffic level or independent review programme is advertised here." },
    ]}
  />
);
export default Editorial;
