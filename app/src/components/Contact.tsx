import portfolioData from '../data/portfolio.json';
import ContactForm from './ContactForm';
import { useEntranceAnimation } from '../hooks/useEntranceAnimation';
import SectionHeader from './SectionHeader';
import { ArrowUpRight, Linkedin, Mail, MessageCircle, Phone } from './icons';

export default function Contact() {
  const { personal, contact } = portfolioData;
  const currentYear = new Date().getFullYear();
  const { ref, isVisible } = useEntranceAnimation();
  const v = isVisible ? 'visible' : '';

  const channels = [
    { icon: <Mail />, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
    { icon: <Phone />, label: 'Phone', value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, '')}` },
    {
      icon: <MessageCircle />,
      label: 'WhatsApp',
      value: personal.whatsapp,
      href: `https://wa.me/${personal.whatsapp.replace(/\+/g, '')}`,
      external: true,
    },
    { icon: <Linkedin />, label: 'LinkedIn', value: 'arjunnair0404', href: personal.linkedin, external: true },
  ];

  return (
    <>
      <section id="contact" className="section" ref={ref as React.RefObject<HTMLElement>}>
        <div className="container">
          <SectionHeader index="06" title="Contact" subtitle={contact.description2} className={`animate-in ${v}`} />

          <div className={`contact-grid animate-in ${v}`} style={{ transitionDelay: '60ms' }}>
            <div className="contact-info">
              <h3>{contact.title}</h3>
              <p>{contact.description}</p>
              <ul className="channels">
                {channels.map((c) => (
                  <li key={c.label}>
                    <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                      {c.icon}
                      <span className="channel-label">{c.label}</span>
                      <span className="channel-value">{c.value}</span>
                      <ArrowUpRight className="arrow" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {currentYear} {personal.name}</span>
          <span>{personal.role}</span>
        </div>
      </footer>
    </>
  );
}
