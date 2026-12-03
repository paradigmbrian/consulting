import "./startup.css";

interface HeroCardProps {
  label: string;
  title: string;
  items: string[];
  figure: string;
  figureUnit: string;
  note?: string;
}

/** The card beside the hero text: what the offer contains, and its price. */
const HeroCard = ({ label, title, items, figure, figureUnit, note }: HeroCardProps) => (
  <div className="su-hero-card">
    <div>
      <p className="su-hero-card-label">{label}</p>
      <p className="su-hero-card-title">{title}</p>
    </div>
    <ol>
      {items.map((item, i) => (
        <li key={item}>
          <span className="su-num" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          {item}
        </li>
      ))}
    </ol>
    <div className="su-hero-card-foot">
      <p className="su-hero-card-figure">
        {figure} <span className="su-price-unit">{figureUnit}</span>
      </p>
      {note && <p className="su-hero-card-note">{note}</p>}
    </div>
  </div>
);

export default HeroCard;
