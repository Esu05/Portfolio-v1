import Modal from '../Modal';
import { useTheme } from '../../context/ThemeContext';
import { FaEnvelope, FaLinkedin, FaGithub, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const ContactModal = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const pink = isDark ? '#f472b6' : '#be185d';

  const contacts = [
    { icon: <FaEnvelope size={13} />,     label: 'aditigecp@gmail.com',  href: 'https://mail.google.com/mail/?view=cm&to=aditigecp@gmail.com' },
    { icon: <FaLinkedin size={13} />,     label: 'LinkedIn',             href: 'https://www.linkedin.com/in/aditi-kumari-ab6b37257/' },
    { icon: <FaGithub size={13} />,       label: 'GitHub',               href: 'https://github.com/Esu05' },
    { icon: <FaMapMarkerAlt size={13} />, label: 'India',                href: null },
  ];

  return (
    <Modal name="contact" title="contact">
      <div style={{ position: 'relative' }}>

  {[
  { top: '3%',  left: '6%',  size: 18, rotate: 15  },
  { top: '3%',  left: '45%', size: 14, rotate: -20 },
  { top: '3%',  left: '82%', size: 20, rotate: -30 },
  { top: '18%', left: '15%', size: 24, rotate: 45  },
  { top: '18%', left: '60%', size: 16, rotate: 30  },
  { top: '18%', left: '88%', size: 12, rotate: -45 },
  { top: '35%', left: '3%',  size: 28, rotate: 60  },
  { top: '35%', left: '35%', size: 18, rotate: -15 },
  { top: '35%', left: '75%', size: 22, rotate: 40  },
  { top: '52%', left: '10%', size: 16, rotate: -30 },
  { top: '52%', left: '50%', size: 26, rotate: 20  },
  { top: '52%', left: '85%', size: 14, rotate: -50 },
  { top: '68%', left: '5%',  size: 20, rotate: 35  },
  { top: '68%', left: '30%', size: 12, rotate: -10 },
  { top: '68%', left: '70%', size: 28, rotate: 55  },
  { top: '68%', left: '90%', size: 16, rotate: -25 },
  { top: '83%', left: '18%', size: 22, rotate: 10  },
  { top: '83%', left: '55%', size: 18, rotate: -40 },
  { top: '83%', left: '82%', size: 24, rotate: 30  },
  { top: '95%', left: '8%',  size: 14, rotate: 50  },
  { top: '95%', left: '42%', size: 20, rotate: -20 },
  { top: '95%', left: '75%', size: 16, rotate: 15  },
].map((p, i) => (
  <span key={i} aria-hidden="true" style={{
    position: 'absolute',
    top: p.top, left: p.left,
    fontSize: `${p.size}px`,
    opacity: isDark ? 0.1 : 0.18,
    transform: `rotate(${p.rotate}deg)`,
    pointerEvents: 'none',
    userSelect: 'none',
    lineHeight: 1,
    zIndex: 0,
  }}>🌸</span>
))}

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: '20px',
          position: 'relative',
          zIndex: 1,
        }}>
          
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: isDark ? 'rgba(244,114,182,0.1)' : 'rgba(190,24,93,0.07)',
            border: `2px solid ${isDark ? 'rgba(244,114,182,0.35)' : 'rgba(190,24,93,0.25)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '14px',
            boxShadow: `0 0 28px ${isDark ? 'rgba(244,114,182,0.2)' : 'rgba(190,24,93,0.1)'}`,
            position: 'relative',
          }}>

            <div style={{
              position: 'absolute',
              inset: '6px',
              borderRadius: '50%',
              border: `1px solid ${isDark ? 'rgba(244,114,182,0.2)' : 'rgba(190,24,93,0.15)'}`,
            }} />
            <FaEnvelope size={30} color={pink} />
          </div>

          <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 6px 0' }}>
            Let's connect!
          </h3>
          <p style={{ fontSize: '13px', opacity: 0.55, textAlign: 'center', maxWidth: '240px', lineHeight: 1.6, margin: 0 }}>
            I'm always open to discussing new opportunities or interesting projects.
          </p>
        </div>

        <div style={{ height: '1px', background: 'currentColor', opacity: 0.08, marginBottom: '16px' }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', position: 'relative', zIndex: 1 }}>
          {contacts.map(({ icon, label, href }) => {
            const row = (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '9px 12px',
                borderRadius: '8px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)'}`,
                background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.55)',
                transition: 'border-color 0.2s, transform 0.2s',
              }}>
                <span style={{ color: pink, flexShrink: 0, display: 'flex' }}>{icon}</span>
                <span style={{ fontSize: '13px', opacity: 0.7 }}>{label}</span>
                {href && <span style={{ marginLeft: 'auto', opacity: 0.3, fontSize: '12px' }}>↗</span>}
              </div>
            );

            return href ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                onMouseEnter={e => {
                  const el = e.currentTarget.firstChild;
                  el.style.borderColor = pink;
                  el.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget.firstChild;
                  el.style.borderColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)';
                  el.style.transform = 'translateX(0)';
                }}
              >
                {row}
              </a>
            ) : (
              <div key={label}>{row}</div>
            );
          })}
        </div>

      </div>
    </Modal>
  );
};

export default ContactModal;