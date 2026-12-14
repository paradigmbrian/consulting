import "../startup/startup.css";

interface SmbFaqProps {
  faq: { q: string; a: string }[];
  title?: string;
  /** The grey ground, where the section above is white. */
  alt?: boolean;
}

const SmbFaq = ({ faq, title = "Questions owners ask", alt = false }: SmbFaqProps) => (
  <section className={alt ? "su-section su-section-alt" : "su-section"}>
    <div className="container">
      <div className="su-inner su-objections-inner">
        <h2 className="su-title">{title}</h2>
        <div className="su-faq">
          {faq.map((item) => (
            <details key={item.q} className="su-faq-item">
              <summary className="su-faq-q">&ldquo;{item.q}&rdquo;</summary>
              <p className="su-faq-a">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default SmbFaq;
