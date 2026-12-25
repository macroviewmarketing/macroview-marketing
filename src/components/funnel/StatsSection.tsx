import { ExperienceStats } from "./ExperienceStats";
import { STATS } from "@/data/funnel";
import { CtaRow } from "./BookCallButton";

export const StatsSection = () => (
  <section id="results" className="funnel-stats-section">
    <div className="funnel-wrap">
      <ExperienceStats />
      <div className="result-row">
        {STATS.map((s) => (
          <div key={s.value} className="result-item">
            <p className="experience-number result-number">{s.value}</p>
            <p className="result-label">{s.label}</p>
            <a className="result-client" href={`https://www.instagram.com/${s.profile.handle}/`} target="_blank" rel="noopener noreferrer" aria-label={`${s.profile.name} on Instagram, ${s.profile.followers} followers`}>
              <span className="funnel-client-portrait"><img src={s.profile.image} alt="" loading="lazy" /></span>
              <span className="result-client-text">
                <span className="result-client-name">{s.profile.name}</span>
                <span className="result-client-meta">@{s.profile.handle} · {s.profile.followers} followers</span>
              </span>
            </a>
          </div>
        ))}
      </div>
      <p className="funnel-results-source">Results shared by our clients in their video testimonials.</p>
      <CtaRow />
    </div>
  </section>
);
