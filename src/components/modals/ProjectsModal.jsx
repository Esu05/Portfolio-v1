import { useState } from 'react';
import Modal from '../Modal';
import { useTheme } from '../../context/ThemeContext';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { SiReact, SiNodedotjs, SiMongodb, SiNextdotjs, SiTypescript, SiSupabase, SiFastapi, SiTensorflow, SiTailwindcss } from 'react-icons/si'
import neurostageImg from '../../assets/projects/neurostage.webp';
import studylensImg from '../../assets/projects/studylens.png';
import growtrackImg from '../../assets/projects/growtrack.png';
import quickstayImg from '../../assets/projects/quickstay.webp';
import bumblebeeImg from '../../assets/projects/bumblebee.webp';
import parallaxImg from '../../assets/projects/parallax.webp';
import tributeImg from '../../assets/projects/tribute.webp';


const techIcons = {
  'React':      <SiReact size={11} color="#61DAFB" />,
  'Node.js':    <SiNodedotjs size={11} color="#539E43" />,
  'MongoDB':    <SiMongodb size={11} color="#47A248" />,
  'Next.js':    <SiNextdotjs size={11} />,
  'TypeScript': <SiTypescript size={11} color="#3178C6" />,
  'Supabase':   <SiSupabase size={11} color="#3ECF8E" />,
  'FastAPI':    <SiFastapi size={11} color="#059669" />,
  'TensorFlow': <SiTensorflow size={11} color="#FF6F00" />,
  'TailwindCSS':<SiTailwindcss size={11} color="#38BDF8" />,
  'Groq API':   <span style={{ fontSize: '10px', fontWeight: 700, color: '#a855f7' }}>G</span>,
  'HTML/CSS':   <span style={{ fontSize: '10px', fontWeight: 700, color: '#e34c26' }}>H</span>,
  'JavaScript': <span style={{ fontSize: '10px', fontWeight: 700, color: '#f7df1e' }}>JS</span>,
};

const featured = [
  {
    id: 'neurostage',
    title: 'NeuroStage DSS',
    tag: 'AI / ML',
    stack: ['FastAPI', 'TensorFlow', 'React'],
    description: "Alzheimer's stage classification using a hybrid Dual-CNN + soft-voting ensemble achieving ~99% accuracy.",
    github: 'https://github.com/Esu05/Neurostage-DSS',
    live: 'https://neurostage-dss.vercel.app',
    image: neurostageImg
  },
  {
    id: 'studylens',
    title: 'StudyLens',
    tag: 'AI / Next.js',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Groq API'],
    description: 'AI-powered study planner with flashcards, MCQ quizzes, spaced repetition, and guest mode.',
    github: 'https://github.com/Esu05/StudyLens',
    live: 'https://study-lens-sage.vercel.app',
    image: studylensImg
  },
  {
    id: 'growtrack',
    title: 'GrowTrack',
    tag: 'Productivity',
    stack: ['React', 'Supabase', 'TailwindCSS'],
    description: 'Personal productivity dashboard — todos, hydration, expenses, mood, streaks, and real-time sync.',
    github: 'https://github.com/Esu05/GrowTrack',
    live: 'https://grow-track.vercel.app',
    image: growtrackImg
  },
];

const legacy = [
  {
    id: 'bumblebee',
    title: 'Bumblebee',
    description: 'Your coding companion.',
    stack: ['Next.js', 'tRPC', 'TanStack Query', 'TypeScript', 'Prisma + Neon Postgres', 'Clerk authentication', 'Inngest', 'E2B Sandbox', 'Docker'],
    github: 'https://github.com/Esu05/kindra',
    live: 'https://bumblebee-khaki.vercel.app',
    image: bumblebeeImg,
  },
  {
    id: 'quickstay',
    title: 'Quick Stay',
    description: 'Hotel Booking Website with seamless UI.',
    stack: ['React', 'Node', 'Express', 'MongoDB'],
    github: 'https://github.com/Esu05/Hotel-Booking-Mern-Stack',
    live: 'https://feel-home-seven.vercel.app',
    image: quickstayImg,
  },
  {
    id: 'parallax',
    title: 'Parallax',
    stack: ['HTML/CSS', 'JavaScript'],
    description: 'A parallax website showcasing the Seven Wonders of World.',
    github: 'https://github.com/Esu05/Parallax-of-Seven-Wonders',
    live: 'https://esu05.github.io/Parallax-of-Seven-Wonders/',
    image: parallaxImg,
  },
  {
    id: 'tribute',
    title: 'Tribute',
    stack: ['HTML/CSS',],
    description: 'A tribute page for Atal Bihari Vajpayee.',
    github: 'https://github.com/Esu05/Tribute-page',
    live: 'https://esu05.github.io/Tribute-page',
    image: tributeImg,
  },
];

const ProjectsModal = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const pink = isDark ? '#f472b6' : '#be185d';
  const [lightbox, setLightbox] = useState(null);

  return (
    <Modal name="projects" title="projects" wide>
      <div style={{ position: 'relative', overflow: 'hidden' }}>

     {[
  { top: '2%',  left: '4%',  size: 16, rotate: 15  },
  { top: '2%',  left: '48%', size: 12, rotate: -20 },
  { top: '2%',  left: '88%', size: 18, rotate: -30 },
  { top: '15%', left: '10%', size: 20, rotate: 45  },
  { top: '15%', left: '65%', size: 14, rotate: 30  },
  { top: '15%', left: '93%', size: 12, rotate: -45 },
  { top: '30%', left: '2%',  size: 18, rotate: 60  },
  { top: '30%', left: '38%', size: 14, rotate: -15 },
  { top: '30%', left: '88%', size: 20, rotate: 40  },
  { top: '48%', left: '6%',  size: 12, rotate: -30 },
  { top: '48%', left: '52%', size: 22, rotate: 20  },
  { top: '48%', left: '93%', size: 14, rotate: -50 },
  { top: '63%', left: '3%',  size: 20, rotate: 35  },
  { top: '63%', left: '28%', size: 12, rotate: -10 },
  { top: '63%', left: '72%', size: 24, rotate: 55  },
  { top: '63%', left: '93%', size: 12, rotate: -25 },
  { top: '78%', left: '14%', size: 18, rotate: 10  },
  { top: '78%', left: '48%', size: 14, rotate: -40 },
  { top: '78%', left: '84%', size: 20, rotate: 30  },
  { top: '92%', left: '5%',  size: 14, rotate: 50  },
  { top: '92%', left: '40%', size: 18, rotate: -20 },
  { top: '92%', left: '76%', size: 16, rotate: 15  },
].map((p, i) => (
  <span key={i} aria-hidden="true" style={{
    position: 'absolute', top: p.top, left: p.left,
    fontSize: `${p.size}px`,
    opacity: isDark ? 0.1 : 0.18,
    transform: `rotate(${p.rotate}deg)`,
    pointerEvents: 'none', userSelect: 'none', lineHeight: 1, zIndex: 0,
  }}>🌸</span>
))}

      <p style={{
        fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em',
        textTransform: 'uppercase', color: isDark ? '#fff' : '#121214',
        marginBottom: '14px',
      }}>
        ✦ Featured Projects
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '14px',
        marginBottom: '28px',
      }}>
        {featured.map(p => (
          <div
            key={p.id}
            style={{
              borderRadius: '10px',
              overflow: 'hidden',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}`,
              background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.6)',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = isDark
                ? '0 12px 32px rgba(0,0,0,0.4)'
                : '0 12px 32px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
           
            <div style={{ position: 'relative', overflow: 'hidden', borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}`}}>
              <img
                src={p.image}
                alt={p.title}
                style={{
                  width: '100%',
                  height: '120px',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.3s',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
           
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    position: 'absolute', inset: 0,
                    background: 'rgba(0,0,0,0.55)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    opacity: 0, transition: 'opacity 0.25s',
                    textDecoration: 'none',
                    gap: '6px',
                    color: '#fff', fontSize: '12px', fontWeight: 600,
                  }}
                  onMouseEnter={e => e.currentTarget.style.opacity = 1}
                  onMouseLeave={e => e.currentTarget.style.opacity = 0}
                >
                  <FaExternalLinkAlt size={12} /> Visit Site
                </a>
              )}
            </div>

            <div style={{ padding: '10px 12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <span style={{ fontWeight: 600, fontSize: '13px' }}>{p.title}</span>
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer"
                    style={{ color: 'inherit', opacity: 0.45, transition: 'opacity 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.opacity = 1}
                    onMouseLeave={e => e.currentTarget.style.opacity = 0.45}
                  >
                    <FaGithub size={13} />
                  </a>
                )}
              </div>
              <p style={{ fontSize: '11px', opacity: 0.6, lineHeight: 1.55, margin: '0 0 8px 0' }}>
                {p.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                {p.stack.map(t => (
                  <span key={t} style={{
                    display: 'inline-flex', alignItems: 'center', gap: '3px',
                    fontSize: '10px', padding: '1px 6px', borderRadius: '999px',
                    border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}`,
                    opacity: 0.75,
                  }}>
                    {techIcons[t]} {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: '1px', background: 'currentColor', opacity: 0.08, marginBottom: '20px' }} />

      <p style={{
        fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em',
        textTransform: 'uppercase', color: isDark ? '#fff' : '#121214',
        marginBottom: '14px',
      }}>
        ◇ Legacy Projects
      </p>

    <div style={{
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
  gap: '12px',
}}>
  {legacy.map(p => (
    <div
      key={p.id}
      style={{
        borderRadius: '8px',
        overflow: 'hidden',
        border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}`,
        background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.6)',
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
     
      <div style={{ position: 'relative', overflow: 'hidden', borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}` }}>
        <img
          src={p.image}
          alt={p.title}
          style={{
            width: '100%', height: '90px', objectFit: 'cover', display: 'block',
            transition: 'transform 0.3s',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        />
        {p.live && (
          <a
            href={p.live}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              position: 'absolute', inset: 0,
              background: 'rgba(0,0,0,0.55)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              opacity: 0, transition: 'opacity 0.25s',
              textDecoration: 'none',
              gap: '6px',
              color: '#fff', fontSize: '11px', fontWeight: 600,
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = 1}
            onMouseLeave={e => e.currentTarget.style.opacity = 0}
          >
            <FaExternalLinkAlt size={11} /> Visit Site
          </a>
        )}
      </div>

      <div style={{ padding: '8px 10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
          <span style={{ fontWeight: 600, fontSize: '12px' }}>{p.title}</span>
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', opacity: 0.45, transition: 'opacity 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.opacity = 1}
              onMouseLeave={e => e.currentTarget.style.opacity = 0.45}
            >
              <FaGithub size={12} />
            </a>
          )}
        </div>
        <p style={{ fontSize: '10px', opacity: 0.6, lineHeight: 1.5, margin: '0 0 6px 0' }}>
          {p.description}
        </p>
        <div style={{ display: 'flex', gap: '3px', flexWrap: 'wrap' }}>
          {p.stack.map(t => (
            <span key={t} style={{
              display: 'inline-flex', alignItems: 'center', gap: '3px',
              fontSize: '9px', padding: '1px 5px', borderRadius: '999px',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}`,
              opacity: 0.7,
            }}>
               {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  ))}
</div>
</div>

    </Modal>
  );
};

export default ProjectsModal;