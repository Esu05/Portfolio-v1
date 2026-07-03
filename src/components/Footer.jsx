import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 10,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 40px',
        fontSize: '12px',
        pointerEvents: 'auto',
        borderTop: '1px solid rgba(128,128,128,0.15)',
      }}
    >
      <div style={{ opacity: 0.8 }}>© {new Date().getFullYear()} Aditi. All rights reserved.
      </div>
      <p style={{ opacity: 0.8 }}>Made with ❤️</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <a
          href="https://github.com/Esu05"
          target="_blank"
          rel="noopener noreferrer"
          style={{ opacity: 0.8, transition: 'opacity 0.2s', color: 'inherit' }}
          onMouseEnter={e => e.currentTarget.style.opacity = 1}
          onMouseLeave={e => e.currentTarget.style.opacity = 0.5}
          aria-label="GitHub"
        >
          <FaGithub size={18} />
        </a>
        <a
          href="https://www.linkedin.com/in/aditi-kumari-ab6b37257/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ opacity: 0.8, transition: 'opacity 0.2s', color: 'inherit' }}
          onMouseEnter={e => e.currentTarget.style.opacity = 1}
          onMouseLeave={e => e.currentTarget.style.opacity = 0.5}
          aria-label="LinkedIn"
        >
          <FaLinkedin size={18} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;