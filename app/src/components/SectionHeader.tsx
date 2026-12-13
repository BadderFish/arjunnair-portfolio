interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
  className?: string;
}

/** Section title set like a drawing-sheet index: number, hairline rule, title */
export default function SectionHeader({ index, title, subtitle, className = '' }: SectionHeaderProps) {
  return (
    <div className={`section-head ${className}`}>
      <div className="sheet" aria-hidden="true">
        <span className="sheet-index">{index}</span>
        <span className="sheet-rule" />
      </div>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
