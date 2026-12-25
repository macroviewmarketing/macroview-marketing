/** Behind-the-scenes proof that clients fly the team out to film. */
export const OnSetAbroad = () => (
  <section id="abroad" className="funnel-section border-t border-[var(--f-border)]" aria-labelledby="abroad-title">
    <div className="funnel-wrap">
      <header className="funnel-intro">
        <p className="funnel-eyebrow">On set abroad</p>
        <h2 id="abroad-title" className="funnel-title">
          Clients don’t hire us to press record. <span className="funnel-accent">They fly us out.</span>
        </h2>
        <p className="funnel-sub">Podcast days, content days and full productions, directed on location for the brands we work with.</p>
      </header>
      <div className="abroad-grid">
        <figure className="abroad-tile abroad-wide">
          <img src="/portfolio/abroad/dubai-yacht.jpg" alt="Marc on a yacht with a client group in front of the Dubai Marina skyline, camera in hand" loading="lazy" />
        </figure>
        <figure className="abroad-tile abroad-tall">
          <video src="/portfolio/abroad/dubai-set-loop.mp4" poster="/portfolio/abroad/dubai-set-poster.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Cinema camera and teleprompter set up for a podcast in a Dubai high-rise studio" />
        </figure>
        <figure className="abroad-tile abroad-tall">
          <img src="/portfolio/abroad/dubai-podcast-set.jpg" alt="Behind the scenes of a two-person podcast shoot with softbox lighting and a cinema camera" loading="lazy" />
        </figure>
      </div>
      <p className="abroad-caption">Dubai · Podcast &amp; content days</p>
    </div>
  </section>
);
