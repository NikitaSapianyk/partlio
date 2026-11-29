export default function SectionHeading({ label, title, accent }) {
  return (
    <div className="section-heading reveal">
      <div>
        <span className="section-label">{label}</span>
        <h2 className="section-title">
          {title} <span>{accent}</span>
        </h2>
      </div>
    </div>
  );
}
