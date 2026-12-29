import LegalPage from "@/components/LegalPage";
const Refund = () => (
  <LegalPage slug="refund" title="Refund Policy"
    description="Request an individual review of your Docunova payment. No fixed refund window or approval guarantee is offered."
    updated="2026-12-29"
    intro="Every refund request is reviewed individually using the payment details and circumstances of the purchase. Submitting a request does not automatically approve a refund."
    contactNote="Use the contact form with your account email and payment or order ID. Do not send passwords or full card details."
    sections={[
      { id: "review", heading: "Individual review", body: "There is no fixed refund window, unconditional money-back guarantee or automatic full-refund entitlement advertised by Docunova. We review each request on its own merits. Any applicable statutory consumer rights remain unaffected." },
      { id: "details", heading: "How to request a review", body: "Contact us using the account email associated with the payment. Include the order or payment ID, purchase date, amount and reason for your request. Describe a duplicate charge or service problem clearly. Do not send passwords, OTPs or complete card numbers." },
      { id: "decision", heading: "What happens next", body: "The payment details and circumstances are checked before a decision. A request alone does not change account access or reverse a payment. There is no guaranteed response or processing time; any approved refund and its method will be confirmed separately." },
      { id: "free", heading: "Free tools", body: "Public core PDF tools do not require payment. Optional support payments and purchases should not be confused with the ability to open those tools. Contact us with the payment reference if you need an individual review." },
    ]}
  />
);
export default Refund;
