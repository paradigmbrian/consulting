import { FaCheck } from "react-icons/fa";
import { retainer, tierCta, usd, type TierCell } from "../../data/offers";
import BookCallButton from "../BookCallButton";
import PayButton from "./PayButton";
import "./startup.css";

interface RetainerTiersProps {
  /** The heading level of a tier name: one below the heading above the tiers. */
  heading?: "h3" | "h4";
}

const Cell = ({ value }: { value: TierCell }) => {
  if (value === true) {
    return (
      <>
        <FaCheck className="su-tier-check" aria-hidden="true" />
        <span className="su-sr">Included</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <span className="su-tier-none" aria-hidden="true">
          –
        </span>
        <span className="su-sr">Not included</span>
      </>
    );
  }
  return <>{value}</>;
};

/**
 * The two retainer tiers, side by side; they stack as two cards on a phone.
 * The Lead Plus button follows `leadPlusAvailable` in data/offers.ts.
 */
const RetainerTiers = ({ heading: Heading = "h3" }: RetainerTiersProps) => (
  <div className="su-tiers-wrap">
    <div className="su-tiers">
      {retainer.tiers.map((tier) => {
        const cta = tierCta(tier);
        return (
          <div key={tier.key} className={`su-tier su-tier-${tier.key}`}>
            <div className="su-tier-head">
              <Heading className="su-tier-name">{tier.name}</Heading>
              <p className="su-tier-price">
                {usd(tier.monthlyPrice)} <span className="su-price-unit">/ month</span>
              </p>
            </div>
            {cta.flag && <p className="su-tier-flag">{cta.flag}</p>}
            <dl className="su-tier-rows">
              {retainer.rows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>
                    <Cell value={row[tier.key]} />
                  </dd>
                </div>
              ))}
            </dl>
            {cta.kind === "pay" ? (
              <PayButton href={cta.href} label={cta.label} />
            ) : (
              <div className="su-pay">
                <BookCallButton label={cta.label} />
              </div>
            )}
          </div>
        );
      })}
    </div>
    <p className="su-tier-note">{retainer.notIncluded}</p>
  </div>
);

export default RetainerTiers;
