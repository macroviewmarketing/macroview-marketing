const FILMS = [
  { title: "Hita ko nga ga luha kwarta", role: "Editor · Colorist" },
  { title: "Princeasar", role: "Editor · Colorist" },
  { title: "Sa luyo sang kalayo", role: "Editor · Colorist" },
];

/** Short-film credits: proof the grade and the cut come from narrative work. */
export const FilmCredits = () => (
  <div className="film-credits">
    <p className="funnel-eyebrow">Film credits</p>
    <ul>
      {FILMS.map((f) => (
        <li key={f.title}>
          <span className="film-title">{f.title}</span>
          <span className="film-role">{f.role}</span>
        </li>
      ))}
    </ul>
  </div>
);
