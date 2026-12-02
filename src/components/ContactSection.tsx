import type { ReactElement } from "react";
import {
  EMAIL_ADDRESS,
  EMAIL_HREF,
  LINKEDIN_URL,
  PHONE_HREF,
  PHONE_NUMBER,
} from "../data/contact";

interface ContactChannel {
  label: string;
  value: string;
  note: string;
  href?: string;
  external?: boolean;
  wide?: boolean;
}

const CHANNELS: ContactChannel[] = [
  {
    label: "Email",
    value: EMAIL_ADDRESS,
    note: "The quickest way to reach me.",
    href: EMAIL_HREF,
    wide: true,
  },
  {
    label: "Phone",
    value: PHONE_NUMBER,
    note: "Call or text.",
    href: PHONE_HREF,
  },
  {
    label: "LinkedIn",
    value: "in/emil-augustynowicz",
    note: "Connect or send a message.",
    href: LINKEDIN_URL,
    external: true,
  },
  {
    label: "Location",
    value: "Lublin, Poland",
    note: "Available remotely or on-site.",
    wide: true,
  },
];

const ContactCard = ({
  label,
  value,
  note,
  href,
  external,
  wide,
}: ContactChannel): ReactElement => {
  const className = [
    "contact-card",
    href && "contact-card--link",
    wide && "contact-card--wide",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className="contact-card__label">{label}</span>
      <span className="contact-card__value">{value}</span>
      <span className="contact-card__note">{note}</span>
      {href && (
        <span className="contact-card__arrow" aria-hidden="true">
          {external ? "↗" : "→"}
        </span>
      )}
    </>
  );

  if (!href) {
    return <li className={className}>{content}</li>;
  }

  return (
    <li className={className}>
      <a
        href={href}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {content}
        {external && (
          <span className="visually-hidden"> (opens in a new tab)</span>
        )}
      </a>
    </li>
  );
};

const ContactSection = (): ReactElement => {
  return (
    <section id="contact" className="section-inner">
      <span className="eyebrow">03 — Contact</span>
      <div className="contact-layout">
        <div className="contact-intro">
          <h2>Let&rsquo;s create something great</h2>
          <p>
            I can&rsquo;t wait to dive into a new project — there&rsquo;s
            nothing quite like turning a blank page into something people
            actually use. If you&rsquo;ve got an idea sitting in a notebook, a
            product that needs an extra pair of hands, or a problem you
            haven&rsquo;t quite cracked yet, I&rsquo;d love to hear about it.
          </p>
          <a className="hero__cta contact-intro__cta" href={EMAIL_HREF}>
            Write to me
          </a>
        </div>
        <ul className="contact-cards">
          {CHANNELS.map((channel) => (
            <ContactCard key={channel.label} {...channel} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ContactSection;
