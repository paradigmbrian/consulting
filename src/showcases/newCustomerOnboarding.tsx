import {
  FaBolt,
  FaCheck,
  FaClock,
  FaCalendarCheck,
  FaUserCircle,
  FaCheckCircle,
} from "react-icons/fa";
import "../demos/newCustomerOnboarding/onboarding.css";

import type { JSX } from "react";

/**
 * Static "product-shot" snippets for the new-customer-onboarding detail page.
 * Reuses the demo's real `.nco-*` classes (styled by onboarding.css, colored
 * by the enclosing .demo-scope) with fixed sample content: no provider, no
 * interactivity. One snippet per key.
 */

const Booking = () => (
  <div className="nco-booking">
    <div className="nco-booking-head">
      <FaBolt className="nco-booking-icon" aria-hidden="true" />
      <div className="nco-booking-headmeta">
        <p className="nco-booking-name">Dana Whitfield</p>
        <p className="nco-booking-address">2217 Pecan Hollow Ln</p>
      </div>
      <span className="nco-booking-via">Estimate accepted with Ray · Tue 4:12 PM</span>
    </div>

    <div className="nco-booking-service">
      <span className="nco-booking-label">Job</span>
      <span className="nco-booking-value">Panel upgrade, 100 amp to 200 amp</span>
    </div>

    <ul className="nco-facts">
      <li className="nco-fact">Price agreed with Ray in person</li>
      <li className="nco-fact">Panel is in the garage</li>
      <li className="nco-fact">City permit needed</li>
      <li className="nco-fact">Office set the visit: Thu, Jan 14</li>
    </ul>
  </div>
);

const Welcome = () => (
  <div className="nco-welcome">
    <p className="nco-welcome-greeting">Welcome to Voltline Electric, Dana.</p>
    <p className="nco-welcome-body">
      Thanks for choosing us for your panel upgrade. This is the job you and
      Ray agreed on at the estimate: a new 200 amp panel in the garage.
    </p>
    <p className="nco-welcome-body">
      Marco is your electrician. The office has set your visit for Thursday,
      Jan 14. Marco will arrive between 8:00 and 10:00 AM.
    </p>
    <div className="nco-expect">
      <p className="nco-expect-label">What to expect</p>
      <ul className="nco-expect-list">
        <li className="nco-expect-item">
          <FaCheck className="nco-expect-icon" aria-hidden="true" />
          <span>
            We file the city permit. It covers the panel replacement and the
            city inspection after the work.
          </span>
        </li>
        <li className="nco-expect-item">
          <FaCheck className="nco-expect-icon" aria-hidden="true" />
          <span>
            Power to the house will be off for about 6 to 8 hours that day.
            Please plan ahead for anything that needs power.
          </span>
        </li>
        <li className="nco-expect-item">
          <FaCheck className="nco-expect-icon" aria-hidden="true" />
          <span>
            Please keep about 3 feet clear in front of the panel. Reply with
            your gate code and tell us about any pets.
          </span>
        </li>
      </ul>
    </div>
  </div>
);

const Packet = () => (
  <div className="nco-packet">
    <div className="nco-packet-item">
      <div className="nco-packet-main">
        <span className="nco-packet-label">Signed estimate</span>
        <span className="nco-packet-detail">
          Scope and price agreed with Ray in person. Signed copy on file.
        </span>
      </div>
      <span className="nco-pill nco-pill-collected">
        <FaCheck aria-hidden="true" /> On file
      </span>
    </div>
    <div className="nco-packet-item">
      <div className="nco-packet-main">
        <span className="nco-packet-label">City permit</span>
        <span className="nco-packet-detail">
          Covers the panel replacement and the city inspection. Voltline files it.
        </span>
      </div>
      <span className="nco-pill nco-pill-ready">
        <FaCheck aria-hidden="true" /> Ready
      </span>
    </div>
    <div className="nco-packet-item">
      <div className="nco-packet-main">
        <span className="nco-packet-label">Power shutoff notice</span>
        <span className="nco-packet-detail">
          Power off for about 6 to 8 hours. Dana confirms she has read it.
        </span>
      </div>
      <span className="nco-pill nco-pill-requested">
        <FaClock aria-hidden="true" /> Asked
      </span>
    </div>
    <div className="nco-packet-item">
      <div className="nco-packet-main">
        <span className="nco-packet-label">Panel access, pets, gate code</span>
        <span className="nco-packet-detail">
          3 feet clear at the garage panel, any pets at home, and the gate code for Marco
        </span>
      </div>
      <span className="nco-pill nco-pill-requested">
        <FaClock aria-hidden="true" /> Asked
      </span>
    </div>
  </div>
);

const Schedule = () => (
  <div className="nco-schedule">
    <div className="nco-slot is-booked">
      <FaCalendarCheck className="nco-slot-icon" aria-hidden="true" />
      <div className="nco-slot-meta">
        <span className="nco-slot-when">Thursday, Jan 14 · 8:00 to 10:00 AM</span>
        <span className="nco-slot-tech">
          <FaUserCircle aria-hidden="true" /> Marco D.
        </span>
      </div>
      <span className="nco-slot-status">Confirmed</span>
    </div>

    <div className="nco-confirm is-shown">
      <FaCheckCircle className="nco-confirm-icon" aria-hidden="true" />
      <div>
        <p className="nco-confirm-title">Visit window confirmed with Dana: Thursday, 8:00 to 10:00 AM.</p>
        <p className="nco-confirm-detail">
          The office set this window when Dana accepted the estimate. Dana
          replied with the gate code and a note about her dog. Both are on
          Marco's job sheet, and Dana gets a reminder the day before.
        </p>
      </div>
    </div>
  </div>
);

const snippets: Record<string, JSX.Element> = {
  booking: <Booking />,
  welcome: <Welcome />,
  packet: <Packet />,
  schedule: <Schedule />,
};

const NewCustomerOnboardingShowcase = ({ snippet }: { snippet: string }) =>
  snippets[snippet] ?? null;

export default NewCustomerOnboardingShowcase;
