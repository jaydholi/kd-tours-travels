/** Two independently moving, seamless destination ribbons. */
export default function BigWords() {
  const firstLine = 'Kutch · Bhuj · Mandvi · White Rann · ';
  const secondLine = 'Explore · Travel · Discover · ';

  return (
    <section
      className="bigwords bigwords-continuous"
      aria-label="Kutch, Bhuj, Mandvi, White Rann. Explore, travel and discover."
    >
      <div className="bigwords-track" aria-hidden="true">
        <p>{firstLine}</p>
        <p>{firstLine}</p>
      </div>
      <div className="bigwords-track" aria-hidden="true">
        <p className="solid">{secondLine}</p>
        <p className="solid">{secondLine}</p>
      </div>
    </section>
  );
}
