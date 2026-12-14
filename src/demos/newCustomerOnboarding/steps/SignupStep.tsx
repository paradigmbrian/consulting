import { FaBolt } from "react-icons/fa";
import type { WorkflowProvider } from "../types";

const SignupStep = ({ provider }: { provider: WorkflowProvider }) => {
  const business = provider.getBusiness();
  const signup = provider.getSignup();

  return (
    <div className="nco-step">
      <h3 className="nco-heading">
        A customer just agreed to a panel upgrade
      </h3>
      <p className="nco-sub">
        {signup.customerName} accepted an estimate from {business.name}. The
        owner agreed the price with her in person, and the office set the visit
        day. All the office has is a name, an address and a few facts. Getting
        her ready for the visit used to take about 20 minutes of typing.
      </p>

      <div className="nco-booking">
        <div className="nco-booking-head">
          <FaBolt className="nco-booking-icon" aria-hidden="true" />
          <div className="nco-booking-headmeta">
            <p className="nco-booking-name">{signup.customerName}</p>
            <p className="nco-booking-address">{signup.address}</p>
          </div>
          <span className="nco-booking-via">{signup.bookedVia}</span>
        </div>

        <div className="nco-booking-service">
          <span className="nco-booking-label">Job</span>
          <span className="nco-booking-value">{signup.serviceBooked}</span>
        </div>

        <ul className="nco-facts">
          {signup.intakeFacts.map((f) => (
            <li key={f} className="nco-fact">
              {f}
            </li>
          ))}
        </ul>
      </div>

      <p className="nco-note">
        This is where a new job usually goes quiet until the day of the visit.
      </p>
    </div>
  );
};

export default SignupStep;
