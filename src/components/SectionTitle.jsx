/**
 * SectionTitle — reusable eyebrow + heading + intro block.
 *
 * Props:
 *   eyebrow  {string}  — small all-caps label above heading
 *   title    {node}    — h2 content (can include JSX / <em>)
 *   light    {boolean} — applies light-on-dark palette for dark section backgrounds
 *   children {node}    — optional intro paragraph(s) below heading
 */
export default function SectionTitle({ eyebrow, title, light = false, children }) {
  return (
    <div className={`section-title${light ? " light" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {children && <div className="section-intro">{children}</div>}
    </div>
  );
}
