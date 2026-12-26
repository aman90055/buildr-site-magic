import { CONTENT_REVIEW_DATE } from "@/lib/contentPolicy";
import { Link } from "react-router-dom";

export interface ToolGuideTrouble {
  problem: string;
  fix: string;
}

export interface ToolGuideNextStep {
  label: string;
  to: string;
  note: string;
}

export interface ToolGuideProps {
  id: string;
  title: string;
  intro?: string;
  steps: string[];
  uses: string[];
  noteTitle: string;
  note: string;
  example?: { title: string; scenario: string; walkthrough: string; check: string };
  outputChecks?: string[];
  troubleshooting?: ToolGuideTrouble[];
  faqs: { q: string; a: string }[];
  nextSteps?: ToolGuideNextStep[];
}

const ToolGuide = ({
  id,
  title,
  intro,
  steps,
  uses,
  noteTitle,
  note,
  example,
  outputChecks,
  troubleshooting,
  faqs,
  nextSteps,
}: ToolGuideProps) => (
  <section className="border-t border-border" aria-labelledby={id}>
    <div className="container mx-auto max-w-3xl px-6 py-10 space-y-8">
      <div>
        <h2 id={id} className="text-2xl font-bold mb-3">{title}</h2>
        <p className="text-xs text-muted-foreground mb-4">Content reviewed {CONTENT_REVIEW_DATE} · Maintained by <Link to="/about" className="text-primary hover:underline">Aman Vishwakarma</Link> · Examples are illustrative.</p>
        {intro && <p className="text-muted-foreground leading-relaxed mb-4">{intro}</p>}
        <ol className="list-decimal pl-5 space-y-1 text-muted-foreground">
          {steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2">Common uses</h3>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          {uses.map((u) => <li key={u}>{u}</li>)}
        </ul>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2">{noteTitle}</h3>
        <p className="text-muted-foreground leading-relaxed">{note}</p>
      </div>
      {example && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Worked example: {example.title}</h3>
          <p className="text-xs text-muted-foreground">Illustrative workflow, not a measured result or customer testimonial.</p>
          <p className="text-muted-foreground leading-relaxed">{example.scenario}</p>
          <p className="text-muted-foreground leading-relaxed">{example.walkthrough}</p>
          <p className="text-muted-foreground leading-relaxed"><strong className="text-foreground">Check the result: </strong>{example.check}</p>
        </div>
      )}
      {outputChecks && outputChecks.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-2">Before you share the result</h3>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
            {outputChecks.map((check) => <li key={check}>{check}</li>)}
          </ul>
        </div>
      )}
      {troubleshooting && troubleshooting.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Troubleshooting common issues</h3>
          <div className="space-y-3">
            {troubleshooting.map((item) => (
              <div key={item.problem}>
                <p className="font-medium">{item.problem}</p>
                <p className="text-muted-foreground">{item.fix}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      <div>
        <h3 className="text-lg font-semibold mb-3">Frequently asked questions</h3>
        <div className="space-y-4">
          {faqs.map((f) => (
            <div key={f.q}>
              <p className="font-medium">{f.q}</p>
              <p className="text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
      {nextSteps && nextSteps.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-2">Useful next steps</h3>
          <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
            {nextSteps.map((step) => (
              <li key={step.to}>
                <Link to={step.to} className="text-primary font-medium hover:underline">
                  {step.label}
                </Link>{" "}
                — {step.note}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  </section>
);

export default ToolGuide;
