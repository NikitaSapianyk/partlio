import { CONTACT } from "../data";
import { GitHubIcon, LinkedInIcon, MailIcon, TelegramIcon } from "./Icons";

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/NikitaSapianyk",
    Icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nikita-sapianyk-3b67403a3/",
    Icon: LinkedInIcon,
  },
  {
    label: "Telegram",
    href: "https://t.me/nikita_sapianyk",
    Icon: TelegramIcon,
  },
];

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-wrap reveal">
          <div className="contact-inner">
            <div className="contact-main">
              <span className="section-label">05 — Contact</span>

              <h2 className="section-title">
                Let's create something <span>memorable.</span>
              </h2>

              <p>
                I'm open to Front-End Developer opportunities, freelance
                collaborations and product-focused web work.
              </p>

              <div className="contact-actions">
                <a className="btn btn--primary" href={`mailto:${CONTACT.email}`}>
                  Email me
                  <MailIcon />
                </a>
                <a className="btn btn--ghost" href={CONTACT.phoneHref}>
                  Call me
                </a>
              </div>
            </div>

            <aside className="contact-sidebar">
              <div>
                <div className="contact-item__label">Email</div>
                <a className="contact-item__value" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
              </div>

              <div>
                <div className="contact-item__label">Phone</div>
                <a className="contact-item__value" href={CONTACT.phoneHref}>
                  {CONTACT.phone}
                </a>
              </div>

              <div>
                <div className="contact-item__label">Social</div>
                <div className="social-row">
                  {SOCIALS.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      className="social-link"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon />
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
