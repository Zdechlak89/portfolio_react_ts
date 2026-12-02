import type { ReactElement } from "react";
import "./Footer.scss";
import {
  EMAIL_ADDRESS,
  EMAIL_HREF,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  PHONE_HREF,
  PHONE_NUMBER,
} from "../data/contact";

const CONTACT_LINKS = [
  {
    href: PHONE_HREF,
    label: PHONE_NUMBER,
    external: false,
  },
  {
    href: EMAIL_HREF,
    label: EMAIL_ADDRESS,
    external: false,
  },
];

const SOCIAL_LINKS = [
  { href: LINKEDIN_URL, label: "LinkedIn" },
  { href: INSTAGRAM_URL, label: "Instagram" },
];

const Footer = (): ReactElement => {
  return (
    <footer className="mobile-footer">
      <div className="mobile-footer__contact">
        {CONTACT_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
      <div className="mobile-footer__socials">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
