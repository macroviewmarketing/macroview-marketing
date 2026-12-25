import { PenTool, Video, Scissors, LineChart } from "lucide-react";
import { ENGINE_STEPS } from "@/data/funnel";

const STEP_ICONS = [PenTool, Video, Scissors, LineChart];
import { BRAND_NAME } from "@/data/config";
import { CtaRow } from "./BookCallButton";
import { SectionIntro } from "./SectionIntro";

export const EngineSection = () => (
  <section id="engine" className="funnel-section funnel-glow-top border-t border-[var(--f-border)]">
    <div className="funnel-wrap">
      <SectionIntro
        eyebrow="How it works"
        title={
          <>
            Meet the <span className="funnel-accent">{BRAND_NAME} Engine.</span>
          </>
        }
      >
        You bring the expertise. We handle everything between the idea and the post.
      </SectionIntro>

      <ol className="funnel-steps">
        {ENGINE_STEPS.map((step, i) => {
          const Icon = STEP_ICONS[i % STEP_ICONS.length];
          return (
          <li key={step.title} className="funnel-step">
            <span className="funnel-step-mark" aria-hidden>
              <span className="funnel-step-num funnel-step-icon"><Icon strokeWidth={1.6} /></span>
            </span>
            <div className="funnel-step-body">
              <p className="funnel-step-index">Step {String(i + 1).padStart(2, "0")}</p>
              <h3 className="funnel-step-title">{step.title}</h3>
              <p className="funnel-step-text">{step.body}</p>
              <p className="funnel-step-tags">{step.tags.join(" · ")}</p>
            </div>
          </li>
          );
        })}
      </ol>

      <CtaRow />
    </div>
  </section>
);
