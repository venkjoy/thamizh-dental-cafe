export default function SectionTitle({ eyebrow, title, light = false, children }) {
  return <div className={`section-title ${light ? "light" : ""}`}>
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2>{title}</h2>
    {children && <div className="section-intro">{children}</div>}
  </div>;
}