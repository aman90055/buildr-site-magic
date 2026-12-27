import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, FileText, Shield, Zap, CreditCard, MessageSquare } from "lucide-react";

const FAQ = () => {
  const faqCategories = [
    {
      title: "General Questions",
      icon: HelpCircle,
      faqs: [
        {
          question: "What is Document Editor?",
          answer: "Docunova provides PDF, image and document tools including merge, page extraction, compression, conversion and OCR. Individual pages explain the available controls and output limitations."
        },
        {
          question: "Is Document Editor free to use?",
          answer: "Yes! All core PDF tools are free to use, including compression, conversion, merge, split, editing, and batch workflows. There are no file-size limits."
        },
        {
          question: "Do I need to create an account?",
          answer: "Public PDF tools work without an account. When signed in, Merge, Split, Compress and other result-saving tools save finished PDFs and job records to your account. AI features may require sign-in and have request limits."
        },
        {
          question: "What file formats do you support?",
          answer: "Supported inputs vary by tool. Office imports accept modern DOCX, XLSX and PPTX; save older DOC, XLS and PPT files in the newer format first. Check the selected converter for image formats and layout limitations."
        }
      ]
    },
    {
      title: "PDF Tools & Features",
      icon: FileText,
      faqs: [
        {
          question: "How does PDF compression work?",
          answer: "Less compression rewrites the PDF without turning pages into images; the result may be the same size or larger. Stronger settings may rebuild pages as images, affecting quality and selectable text. Savings depend on the source PDF and settings, not a guaranteed percentage. Compare the original and downloaded copy before sharing."
        },
        {
          question: "Can I merge PDFs with different page sizes?",
          answer: "Yes! Our merge tool handles PDFs with different page sizes, orientations, and formats. The resulting document preserves the original dimensions of each page."
        },
        {
          question: "What is OCR and how accurate is it?",
          answer: "OCR recognises text in photos and scanned pages using an AI service. Clear, straight images work best. Handwriting, small print and complex tables may be misread; proofread the result."
        },
        {
          question: "Can I edit text directly in a PDF?",
          answer: "Edit PDF adds text or graphics over pages; it is not a full replacement editor for existing PDF text. OCR can extract text from a scan, but does not itself replace the original page text."
        },
        {
          question: "How do I remove pages from a PDF?",
          answer: "Use our Remove Pages tool. Upload your PDF, select the pages you want to remove (by page positions or ranges), and download the modified document. You can also use our Split tool to extract specific pages."
        }
      ]
    },
    {
      title: "Security & Privacy",
      icon: Shield,
      faqs: [
        {
          question: "Is my data secure?",
          answer: "Most PDF processing happens locally in your browser. Signed-in Merge, Split, Compress and other result-saving tools results are also saved to private account storage. AI features send submitted content to an AI service. See Privacy & File Processing for details."
        },
        {
          question: "How long do you keep my files?",
          answer: "When signed in, Merge, Split, Compress and other result-saving tools upload the finished PDF to private account storage and save a job record. Closing the tab or signing out does not delete those saved results. No universal automatic deletion deadline has been verified. Contact support from your account email to request deletion; delete downloaded files and locally saved projects on your own device."
        },
        {
          question: "Can I password-protect my PDFs?",
          answer: "Protect PDF adds an open password locally. Keep the password somewhere safe and test the downloaded file. Unlock PDF requires a known password; it does not crack unknown passwords."
        },
        {
          question: "What is PDF redaction?",
          answer: "This redaction tool blacks out complete lines containing exact matching text and rebuilds pages as images. It does not recognise scanned text. Inspect every page visually and check the output before sharing."
        },
        {
          question: "Are you GDPR compliant?",
          answer: "We cannot substantiate a claim of GDPR compliance and do not advertise GDPR certification. Browser-based processing alone does not establish compliance. Our Privacy Policy describes the data we handle and how to request access, correction or deletion; contact support for privacy questions."
        }
      ]
    },
    {
      title: "Performance & Limits",
      icon: Zap,
      faqs: [
        {
          question: "What is the maximum file size I can upload?",
          answer: "There is no fixed file-size limit. Large files are processed in your browser, so actual performance depends on your device memory and browser."
        },
        {
          question: "How fast is the processing?",
          answer: "Processing time depends on file contents, settings and device memory. AI tools also depend on online service availability. There is no universal completion-time guarantee."
        },
        {
          question: "Can I process multiple files at once?",
          answer: "Yes! Batch processing is available to all users for supported tools like merge, image conversion, and page workflows."
        },
        {
          question: "What browsers are supported?",
          answer: "Document Editor works on all modern browsers including Chrome, Firefox, Safari, Edge, and Opera. For the best experience, we recommend using the latest version of your preferred browser."
        }
      ]
    },
    {
      title: "Pricing & Plans",
      icon: CreditCard,
      faqs: [
        {
          question: "What's included in the free plan?",
          answer: "The free plan includes all core PDF tools, AI-assisted compression, conversions, editing utilities, and supported batch processing with no file-size cap."
        },
        {
          question: "Can I cancel my subscription anytime?",
          answer: "Contact support about an existing payment or plan. Available access and billing terms depend on the plan shown on your account; do not assume recurring billing or unverified premium benefits."
        },
        {
          question: "Do you offer refunds?",
          answer: "There is no blanket 14-day refund or money-back guarantee. Eligibility depends on the purchased plan, its conditions and the applicable Refund Policy. Contact support with your account email, payment or order ID and reason for the request. Do not send passwords or full card details."
        },
        {
          question: "Are there discounts for teams or businesses?",
          answer: "Contact support with your requirements. Team discounts, SSO and dedicated integrations are not advertised here as verified available benefits."
        }
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>FAQ - Document Editor | Frequently Asked Questions</title>
        <meta name="description" content="Answers about Docunova AI PDF tools, features, pricing & security — merging, compressing, converting and more." />
        <link rel="canonical" href="https://docunova.online/faq" />
        <meta property="og:title" content="FAQ - Document Editor | Frequently Asked Questions" />
        <meta property="og:description" content="Answers to common questions about Document Editor's PDF tools, features, pricing, and security." />
        <meta property="og:url" content="https://docunova.online/faq" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqCategories.flatMap(c => c.faqs).map(f => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer }
          }))
        })}</script>
      </Helmet>

      
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        
        <main className="flex-1 pt-24">
          {/* Hero Section */}
          <section className="py-16 md:py-24">
            <div className="container max-w-4xl mx-auto px-4">
              <div className="text-center mb-12">
                <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
                  <HelpCircle className="w-3 h-3 mr-1" />
                  Help Center
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
                  Frequently Asked Questions
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                  Find answers to common questions about our PDF tools and platform. 
                  Can't find what you're looking for? Contact us!
                </p>
              </div>
            </div>
          </section>

          {/* FAQ Categories */}
          <section className="pb-20">
            <div className="container max-w-4xl mx-auto px-4">
              <div className="space-y-8">
                {faqCategories.map((category, categoryIndex) => (
                  <Card key={categoryIndex} className="bg-card/50 backdrop-blur-sm border-border/50">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <category.icon className="w-5 h-5 text-primary" />
                        </div>
                        <h2 className="text-xl font-bold">{category.title}</h2>
                      </div>
                      
                      <Accordion type="single" collapsible className="w-full">
                        {category.faqs.map((faq, faqIndex) => (
                          <AccordionItem 
                            key={faqIndex} 
                            value={`${categoryIndex}-${faqIndex}`}
                            className="border-border/50"
                          >
                            <AccordionTrigger className="text-left hover:no-underline hover:text-primary">
                              {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">
                              {faq.answer}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Still Have Questions */}
          <section className="py-16 bg-muted/30">
            <div className="container max-w-2xl mx-auto px-4 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
              <p className="text-muted-foreground mb-8">
                Can't find the answer you're looking for? Our team is here to help!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <Link to="/contact">Contact Support</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/blog">Read Our Blog</Link>
                </Button>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default FAQ;