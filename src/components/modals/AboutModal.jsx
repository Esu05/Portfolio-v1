import Modal from '../Modal';
import { useTheme } from '../../context/ThemeContext';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { SiReact, SiNextdotjs, SiTypescript, SiNodedotjs, SiSupabase, SiTailwindcss, SiPython, SiFastapi } from 'react-icons/si';

const whatIDo = [
  { icon: '🌐', label: 'Full Stack Web Development' },
  { icon: '🤖', label: 'AI / ML Model Building' },
  { icon: '🔓', label: 'Open Source Contribution' },
  { icon: '🧩', label: 'Problem Solving & DSA' },
];

const bullets = [
  "I love making things that can be useful for others, while trying to give the best UI/UX I can.",
  "I am passionate about volunteering and always open to help others — so if you need anything, just reach out!",
  "I read a lot... like really a lot.",
  "I love travelling and exploring new places, but I also love staying at home with my parents.",
  "I play Genshin Impact — if you do too, let's play together sometime!",
  "In my free time I watch anime, listen to music, read manga, cook, paint, sketch UI concepts, or just do whatever random thing comes to mind.",
];

const AboutModal = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const pink = isDark ? '#f472b6' : '#be185d';

  const stack = [
    { icon: <SiReact size={12} color="#61DAFB" />, label: 'React' },
    { icon: <SiNextdotjs size={12} color={isDark ? '#ffffff' : '#000000'} />, label: 'Next.js' },
    { icon: <SiTypescript size={12} color="#3178C6" />, label: 'TypeScript' },
    { icon: <SiNodedotjs size={12} color="#539E43" />, label: 'Node.js' },
    { icon: <SiSupabase size={12} color="#3ECF8E" />, label: 'Supabase' },
    { icon: <SiTailwindcss size={12} color="#38BDF8" />, label: 'Tailwind' },
    { icon: <SiPython size={12} color="#F7C948" />, label: 'Python' },
    { icon: <SiFastapi size={12} color="#059669" />, label: 'FastAPI' },
  ];

  return (
    <Modal name="about-me" title="about me" wide>
      <div style={{ position: 'relative', overflow: 'hidden' }}>

    {[
  { top: '2%',  left: '4%',  size: 18, rotate: 15  },
  { top: '2%',  left: '48%', size: 14, rotate: -20 },
  { top: '2%',  left: '88%', size: 20, rotate: -30 },
  { top: '15%', left: '12%', size: 24, rotate: 45  },
  { top: '15%', left: '70%', size: 16, rotate: 30  },
  { top: '15%', left: '92%', size: 12, rotate: -45 },
  { top: '30%', left: '2%',  size: 20, rotate: 60  },
  { top: '30%', left: '40%', size: 16, rotate: -15 },
  { top: '30%', left: '88%', size: 22, rotate: 40  },
  { top: '45%', left: '8%',  size: 14, rotate: -30 },
  { top: '45%', left: '55%', size: 24, rotate: 20  },
  { top: '45%', left: '92%', size: 16, rotate: -50 },
  { top: '60%', left: '3%',  size: 22, rotate: 35  },
  { top: '60%', left: '30%', size: 14, rotate: -10 },
  { top: '60%', left: '75%', size: 26, rotate: 55  },
  { top: '60%', left: '92%', size: 14, rotate: -25 },
  { top: '75%', left: '15%', size: 20, rotate: 10  },
  { top: '75%', left: '50%', size: 16, rotate: -40 },
  { top: '75%', left: '85%', size: 22, rotate: 30  },
  { top: '88%', left: '5%',  size: 16, rotate: 50  },
  { top: '88%', left: '42%', size: 20, rotate: -20 },
  { top: '88%', left: '78%', size: 18, rotate: 15  },
].map((p, i) => (
  <span key={i} aria-hidden="true" style={{
    position: 'absolute', top: p.top, left: p.left,
    fontSize: `${p.size}px`,
    opacity: isDark ? 0.1 : 0.18,
    transform: `rotate(${p.rotate}deg)`,
    pointerEvents: 'none', userSelect: 'none', lineHeight: 1, zIndex: 0,
  }}>🌸</span>
))}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        <div style={{
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
        }}>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            flexShrink: 0,
            width: '90px',
          }}>
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              border: `2px solid ${isDark ? 'rgba(244,114,182,0.4)' : 'rgba(190,24,93,0.3)'}`,
              boxShadow: `0 0 14px ${isDark ? 'rgba(244,114,182,0.2)' : 'rgba(190,24,93,0.1)'}`,
              background: isDark ? '#1a1040' : '#fce7f3',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '36px',
            }}>
              🌸
            </div>

            <p style={{ fontSize: '13px', fontWeight: 700, margin: 0, textAlign: 'center' }}>Aditi</p>

            <div style={{ width: '28px', height: '2px', borderRadius: '999px', background: pink }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '3px', opacity: 0.5 }}>
              <FaMapMarkerAlt size={9} />
              <span style={{ fontSize: '10px' }}>India</span>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '2px 7px',
              borderRadius: '999px',
              background: 'rgba(34,197,94,0.08)',
              border: '1px solid rgba(34,197,94,0.3)',
            }}>
              <div style={{
                width: '5px', height: '5px', borderRadius: '50%',
                background: '#22c55e', animation: 'pulse 2s infinite',
              }} />
              <span style={{ fontSize: '10px', color: '#22c55e', fontWeight: 500 }}>Available</span>
            </div>
          </div>

          <div style={{ flex: 1, minWidth: '180px' }}>
            <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', color: isDark ? '#ffffff' : '#121214', marginBottom: '6px', textTransform: 'uppercase' }}>
              About Me
            </p>
            <p style={{ fontSize: '13px', lineHeight: 1.7, opacity: 0.7, margin: 0 }}>
              I'm a full-stack developer and AI enthusiast who loves building impactful products.
              I enjoy solving real-world problems and exploring new technologies.
            </p>
            <p style={{ fontSize: '12px', opacity: 0.55, marginTop: '8px', lineHeight: 1.6 }}>
              Currently seeking <strong>Software Engineer</strong> and <strong>Full Stack Developer</strong> roles.
            </p>

            <a
              href="https://www.linkedin.com/in/aditi-kumari-ab6b37257/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                marginTop: '12px',
                padding: '6px 14px',
                borderRadius: '999px',
                border: `1.5px solid ${pink}`,
                color: pink,
                fontSize: '11px',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = isDark ? 'rgba(244,114,182,0.1)' : 'rgba(190,24,93,0.06)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              View Full Profile ↗
            </a>
          </div>
        </div>

        <div style={{ height: '1px', background: 'currentColor', opacity: 0.08 }} />

        <div>
          <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', marginBottom: '10px', textTransform: 'uppercase', color: isDark ? '#ffffff' : '#121214' }}>
            A Little More
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {bullets.map((point, i) => (
              <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '12px', flexShrink: 0, marginTop: '1px' }}>🌸</span>
                <span style={{ fontSize: '12px', lineHeight: 1.65, opacity: 0.65 }}>{point}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: '1px', background: 'currentColor', opacity: 0.08 }} />

        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>

          <div style={{ flex: 1, minWidth: '160px' }}>
            <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', marginBottom: '8px', textTransform: 'uppercase', color: isDark ? '#ffffff' : '#121214'}}>
              What I Do
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {whatIDo.map(({ icon, label }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '13px' }}>{icon}</span>
                  <span style={{ fontSize: '12px', opacity: 0.65 }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: 1, minWidth: '160px' }}>
            <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', color: isDark ? '#ffffff' : '#121214', marginBottom: '8px', textTransform: 'uppercase' }}>
              Stack
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '14px' }}>
              {stack.map(({ icon, label }) => (
                <span key={label} style={{
                  display: 'inline-flex', alignItems: 'center', gap: '4px',
                  fontSize: '10px', padding: '2px 7px', borderRadius: '999px',
                  border: '1px solid currentColor',
                }}>
                  {icon} {label}
                </span>
              ))}
            </div>

            <p style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', color: isDark ? '#ffffff' : '#121214', marginBottom: '6px', textTransform: 'uppercase' }}>
              Education
            </p>
            <p style={{ fontSize: '11px', opacity: 0.6, lineHeight: 1.6, margin: 0 }}>
              B.Tech CS &amp; Engineering<br />
              GEC Palamu · CGPA 7.8 · 2022–2026
            </p>
          </div>
        </div>

      </div>
      </div>
    </Modal>
  );
};

export default AboutModal;