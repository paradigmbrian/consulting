import type { ReactNode } from "react";
import "./startup.css";

interface IconCardProps {
  icon: ReactNode;
  /** Zero-based position; the card shows it as 01, 02, … */
  index: number;
  title: string;
  children: ReactNode;
  as?: "li" | "div";
}

/** A numbered card with an icon tile: the pains, the deliverables. */
const IconCard = ({ icon, index, title, children, as: Tag = "li" }: IconCardProps) => (
  <Tag className="su-icon-card">
    <div className="su-icon-card-top" aria-hidden="true">
      <span className="su-icon-tile">{icon}</span>
      <span className="su-icon-card-index">{String(index + 1).padStart(2, "0")}</span>
    </div>
    <h3>{title}</h3>
    <p>{children}</p>
  </Tag>
);

export default IconCard;
