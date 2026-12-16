// Visible FAQ only. No FAQPage markup: Google limits FAQ rich results to
// government and health sites.
export default function Faq({ items, title = "Frequently asked questions" }) {
  return (
    <section aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-2xl font-bold text-neutral-900 sm:text-3xl">
        {title}
      </h2>
      <dl className="mt-6 space-y-6">
        {items.map(([q, a]) => (
          <div key={q}>
            <dt className="font-semibold text-neutral-900">{q}</dt>
            <dd className="mt-1 leading-7 text-neutral-600">{a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
