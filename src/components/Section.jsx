/** A page section with a centered, invitation-style heading: numeral, title, small ornament. */
export default function Section({ id, numeral, title, children, className = '' }) {
  return (
    <section id={id} className={`relative py-24 sm:py-32 ${className}`}>
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <header className="reveal mb-14 sm:mb-20 text-center">
          <p className="eyebrow">{numeral}</p>
          <h2 className="mt-3 font-display italic font-light text-[2.75rem] sm:text-6xl leading-none">{title}</h2>
          <Ornament className="mt-6" />
        </header>
        {children}
      </div>
    </section>
  )
}

export function Ornament({ className = '' }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-3 text-faint ${className}`}>
      <span className="h-px w-12 bg-line" />
      <span className="text-[0.6rem] text-gold/70">◆</span>
      <span className="h-px w-12 bg-line" />
    </div>
  )
}

/**
 * Items separated by middle dots. The zero-width space after each dot gives the browser a
 * place to wrap, so long lists flow onto the next line instead of running off the page.
 */
export function DotList({ items }) {
  return items.map((t, i) => (
    <span key={t}>
      {i > 0 && (
        <>
          <span className="mx-2 text-faint">·</span>
          {'​'}
        </>
      )}
      <span className="whitespace-nowrap">{t}</span>
    </span>
  ))
}

/** Tech list set as quiet small caps separated by middle dots. */
export function TechLine({ items, className = '' }) {
  return (
    <p className={`eyebrow !tracking-[0.18em] leading-loose ${className}`}>
      <DotList items={items} />
    </p>
  )
}
