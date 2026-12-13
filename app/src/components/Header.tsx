import { useState, useEffect, useRef } from 'react';
import portfolioData from '../data/portfolio.json';
import DarkModeToggle from './DarkModeToggle';
import { Menu, X } from './icons';

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);
  const preventHideRef = useRef(false);

  const { personal } = portfolioData;

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
    { href: '#leadership', label: 'Leadership' },
  ];

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScroll = window.pageYOffset;

          if (currentScroll <= 100) {
            setHeaderHidden(false);
          } else if (currentScroll < lastScroll) {
            setHeaderHidden(false);
          } else if (currentScroll > lastScroll && currentScroll > 200 && !preventHideRef.current) {
            setHeaderHidden(true);
          }

          setLastScroll(currentScroll);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScroll]);

  // Listen for custom scroll events from Hero CTAs or other components
  useEffect(() => {
    const handleScrollToSection = () => {
      setHeaderHidden(false);
      preventHideRef.current = true;
      setTimeout(() => {
        preventHideRef.current = false;
      }, 1000);
    };

    window.addEventListener('scrollToSection', handleScrollToSection);
    return () => window.removeEventListener('scrollToSection', handleScrollToSection);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      setHeaderHidden(false);
      preventHideRef.current = true;
      setTimeout(() => {
        preventHideRef.current = false;
      }, 1000);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', href);
      setMobileMenuOpen(false);
    }
  };

  const handleBrandClick = () => {
    setHeaderHidden(false);
    preventHideRef.current = true;
    setTimeout(() => {
      preventHideRef.current = false;
    }, 1000);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.pushState(null, '', window.location.pathname);
  };

  return (
    <header className={`site-header ${headerHidden ? 'hidden' : ''}`}>
      <div className="container header-inner">
        <button type="button" className="brand" onClick={handleBrandClick} aria-label={`${personal.name}, back to top`}>
          <span className="brand-mark" aria-hidden="true">{personal.initials}</span>
          <span className="brand-name">{personal.name}</span>
        </button>

        <nav className="nav" aria-label="Sections">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}
              aria-current={activeSection === link.href.slice(1) ? 'true' : undefined}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <DarkModeToggle />
          <a
            href="#contact"
            className="btn small contact-btn"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Contact
          </a>
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <div className="container">
          {[...navLinks, { href: '#contact', label: 'Contact' }].map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
