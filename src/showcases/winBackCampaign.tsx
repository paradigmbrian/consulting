import {
  FaUserSlash,
  FaSnowflake,
  FaCommentDots,
  FaReply,
  FaCalendarCheck,
} from "react-icons/fa";
import "../demos/winBackCampaign/winback.css";

import type { JSX } from "react";

/**
 * Static "product-shot" snippets for the win-back-campaigns detail page.
 * Reuses the demo's real `.wb-*` classes (styled by winback.css, colored by
 * the enclosing .demo-scope) with fixed sample content: no provider, no
 * interactivity. The figures repeat src/demos/winBackCampaign/script.ts. One snippet per key.
 */

const Segments = () => (
  <div>
    <div className="wb-segments">
      <div className="wb-segment">
        <p className="wb-segment-count">388</p>
        <p className="wb-segment-label">AC tune-up overdue</p>
        <p className="wb-segment-crit">Last tune-up 12 months ago or more. Not on a maintenance plan.</p>
      </div>
      <div className="wb-segment">
        <p className="wb-segment-count">72</p>
        <p className="wb-segment-label">New system, no tune-up since</p>
        <p className="wb-segment-crit">We installed the system. No maintenance visit after that.</p>
      </div>
    </div>
    <div className="wb-dropped">
      <FaUserSlash className="wb-dropped-icon" />
      <div>
        <p className="wb-dropped-count">960 set aside</p>
        <ul className="wb-dropped-reasons">
          <li>Had a tune-up in the last 12 months, or is on a maintenance plan</li>
          <li>No working phone number or email on file</li>
          <li>Asked not to get texts or email from us</li>
        </ul>
      </div>
    </div>
  </div>
);

const Offer = () => (
  <div>
    <div className="wb-offer">
      <FaSnowflake className="wb-offer-icon" />
      <div>
        <p className="wb-offer-headline">$89 AC tune-up before summer</p>
        <p className="wb-offer-detail">
          The owner set this price and the end date, May 31. The message has
          no booking link. A reply goes to the office, and a person calls to
          set the time.
        </p>
        <p className="wb-offer-channel">Channel: Text, or email when there is no mobile number</p>
      </div>
    </div>
    <div className="wb-message">
      <div className="wb-message-head">
        <FaCommentDots />
        <span>Draft text for one customer. The owner approves it first.</span>
      </div>
      <p className="wb-message-body">
        Hi Ray, this is Summit Air &amp; Plumbing. It has been over a year
        since your last AC tune-up. We have an $89 tune-up to get you ready
        for summer, good through May 31. Reply YES and our office will call
        you to set a time. Reply STOP to opt out.
      </p>
    </div>
  </div>
);

const ReplyBooking = () => (
  <div>
    <div className="wb-reply-card is-shown">
      <div className="wb-reply-head">
        <FaReply className="wb-reply-icon" />
        <div>
          <p className="wb-reply-from">Ray Castillo</p>
          <p className="wb-reply-channel">Text</p>
        </div>
      </div>
      <p className="wb-reply-body">
        Yes. The AC is already running most of the day. Can someone come
        Thursday afternoon?
      </p>
    </div>
    <div className="wb-booking is-shown">
      <FaCalendarCheck className="wb-booking-icon" />
      <div>
        <p className="wb-booking-title">
          Carla at the office called and booked: AC tune-up
        </p>
        <p className="wb-booking-meta">Thu 2:30 PM · $89 tune-up · Tech: Luis</p>
      </div>
    </div>
  </div>
);

const Results = () => (
  <div>
    <div className="wb-tally">
      <div className="wb-tally-item">
        <span className="wb-tally-num">460</span>
        <span className="wb-tally-label">Contacted</span>
      </div>
      <div className="wb-tally-item">
        <span className="wb-tally-num">446</span>
        <span className="wb-tally-label">Delivered</span>
      </div>
      <div className="wb-tally-item">
        <span className="wb-tally-num">41</span>
        <span className="wb-tally-label">Replied</span>
      </div>
      <div className="wb-tally-item wb-tally-item-hl">
        <span className="wb-tally-num">22</span>
        <span className="wb-tally-label">Booked by the office</span>
      </div>
    </div>
    <p className="wb-revenue">$1,958 in tune-ups booked</p>
    <p className="wb-takeaway">
      22 past customers booked an $89 tune-up from one spring run. The office
      booked every visit. These are example numbers for a made-up business,
      not a client result.
    </p>
  </div>
);

const snippets: Record<string, JSX.Element> = {
  segments: <Segments />,
  offer: <Offer />,
  reply: <ReplyBooking />,
  results: <Results />,
};

const WinBackCampaignShowcase = ({ snippet }: { snippet: string }) =>
  snippets[snippet] ?? null;

export default WinBackCampaignShowcase;
