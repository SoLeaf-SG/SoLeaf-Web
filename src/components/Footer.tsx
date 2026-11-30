import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { company } from '../data/company';
import { navItems } from '../data/navigation';
import { ExternalLink } from './ExternalLink';
import { Logo } from './Logo';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './Icons';

export function Footer() {
  const year = new Date().getFullYear();
  const { email, phone, address } = company.contact;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Logo />
            <p className="site-footer__about">
              {company.description}
            </p>
          </div>

          <nav className="site-footer__col" aria-label="Company">
            <h2 className="site-footer__heading">Company</h2>
            <ul role="list">
              {navItems
                .filter((n) => n.to !== '/' && n.to !== '/platform')
                .map((n) => (
                  <li key={n.to}>
                    <Link to={n.to}>{n.label}</Link>
                  </li>
                ))}
            </ul>
          </nav>

          <nav className="site-footer__col" aria-label="Our product">
            <h2 className="site-footer__heading">Our product</h2>
            <ul role="list">
              <li>
                <Link to="/platform">Evercrop</Link>
              </li>
              <li>
                <Link to="/technology#responsible-ai">Responsible AI</Link>
              </li>
              <li><Link to="/projects#meod-farm">Prototype history</Link></li>
            </ul>
          </nav>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Contact</h2>
            <ul role="list" className="site-footer__contact">
              {email && (
                <li>
                  <a href={`mailto:${email}`}>
                    <Mail size={16} aria-hidden /> {email}
                  </a>
                </li>
              )}
              <li>
                <ExternalLink href={company.social.linkedin}>
                  <LinkedInIcon size={16} /> LinkedIn
                </ExternalLink>
              </li>
              {company.social.instagram && (
                <li>
                  <ExternalLink href={company.social.instagram}>
                    <InstagramIcon size={16} /> Instagram
                  </ExternalLink>
                </li>
              )}
              {company.social.github && (
                <li>
                  <ExternalLink href={company.social.github}>
                    <GitHubIcon size={16} /> GitHub
                  </ExternalLink>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
                </li>
              )}
            </ul>
            {address && <address className="site-footer__address">{address}</address>}
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} {company.brandName}. All rights reserved.
          </p>
          <ul role="list" className="site-footer__legal">
            <li>
              <Link to="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms">Terms of Use</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
