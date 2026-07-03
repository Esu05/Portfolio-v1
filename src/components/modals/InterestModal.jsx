import Modal from '../Modal';
import { useTheme } from '../../context/ThemeContext';

const sections = [
  {
    heading: 'Makes me happy',
    emoji: '✨',
    items: [
      { label: 'AI / ML', emoji: '🤖' },
      { label: 'Hackathons', emoji: '💻' },
      { label: 'Volunteering', emoji: '🤝' },
      { label: 'Open Source', emoji: '🔓' },
      { label: 'Shipping Apps', emoji: '🚀' },
    ],
  },
  {
    heading: 'Keeps me sane',
    emoji: '🌸',
    items: [
      { label: 'Sketching', emoji: '✏️' },
      { label: 'Reading', emoji: '📚' },
      { label: 'Cooking', emoji: '🍳' },
      { label: 'Painting', emoji: '🖌️' },
      { label: 'Photography', emoji: '📸' },
      { label: 'Travelling', emoji: '✈️' },
      { label: 'Anime', emoji: '⛩️' },
      { label: 'Manga', emoji: '📖' },
      { label: 'Genshin Impact', emoji: '🎮' },
    ],
  },
  {
    heading: 'Being me',
    emoji: '🌿',
    items: [
      { label: 'Nature lover', emoji: '🌿' },
      { label: 'Naruto is Best', emoji: '🍥' },
      { label: 'INFJ — Advocate', emoji: '🔮' },
    ],
  },
];

const tagColors = [
  { bg: 'rgba(244,114,182,0.12)', border: 'rgba(244,114,182,0.3)',  text: '#f472b6' },
  { bg: 'rgba(236,72,153,0.10)',  border: 'rgba(236,72,153,0.25)',  text: '#ec4899' },
  { bg: 'rgba(190,24,93,0.08)',   border: 'rgba(190,24,93,0.2)',    text: '#be185d' },
  { bg: 'rgba(251,207,232,0.3)',  border: 'rgba(244,114,182,0.25)', text: '#db2777' },
];

const tagColorsDark = [
  { bg: 'rgba(244,114,182,0.1)',  border: 'rgba(244,114,182,0.25)', text: '#f472b6' },
  { bg: 'rgba(236,72,153,0.08)', border: 'rgba(236,72,153,0.2)',   text: '#ec4899' },
  { bg: 'rgba(255,182,217,0.08)',border: 'rgba(255,182,217,0.2)',  text: '#ffb6d9' },
  { bg: 'rgba(190,24,93,0.12)',  border: 'rgba(190,24,93,0.3)',    text: '#f9a8d4' },
];

const InterestsModal = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const pink = isDark ? '#f472b6' : '#be185d';
  const colors = isDark ? tagColorsDark : tagColors;

  return (
    <Modal name="interests" title="interests">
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

        {/* Intro */}
        <p style={{
          fontSize: '13px', opacity: 0.55, lineHeight: 1.7,
          marginBottom: '20px', position: 'relative', zIndex: 1,
        }}>
          Things that make me happy, keep me sane, and make me a better person.
        </p>

        {/* Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative', zIndex: 1 }}>
          {sections.map(({ heading, emoji, items }) => (
            <div key={heading}>

              {/* Section heading */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <span style={{ fontSize: '14px' }}>{emoji}</span>
                <p style={{
                  fontSize: '11px', fontWeight: 700,
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  color: pink, margin: 0,
                }}>
                  {heading}
                </p>
                <div style={{ flex: 1, height: '1px', background: pink, opacity: 0.2 }} />
              </div>

              {/* Tag cloud */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {items.map(({ label, emoji: itemEmoji }, i) => {
                  const c = colors[i % colors.length];
                  return (
                    <span
                      key={label}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        padding: '5px 12px',
                        borderRadius: '999px',
                        background: c.bg,
                        border: `1px solid ${c.border}`,
                        color: c.text,
                        fontSize: '12px',
                        fontWeight: 500,
                        letterSpacing: '0.01em',
                        transition: 'transform 0.15s, box-shadow 0.15s',
                        cursor: 'default',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = `0 4px 12px ${isDark ? 'rgba(244,114,182,0.2)' : 'rgba(190,24,93,0.15)'}`;
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <span style={{ fontSize: '13px' }}>{itemEmoji}</span>
                      {label}
                    </span>
                  );
                })}
              </div>

            </div>
          ))}
        </div>

      </div>
    </Modal>
  );
};

export default InterestsModal;