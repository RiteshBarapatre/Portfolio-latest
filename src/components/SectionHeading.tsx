interface SectionHeadingProps { number: string; label: string; title: string; description?: string }

export default function SectionHeading({ number, label, title, description }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <div className="section-kicker"><span>{number}</span><span>{label}</span></div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  )
}
