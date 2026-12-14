export default function SectionHead({ id, title, accent, text }: { id: string; title: string; accent: string; text: string }) {
  return (
    <header className="head">
      <h2 id={id}>
        {title} <span>{accent}</span>
      </h2>
      <p>{text}</p>
    </header>
  );
}
