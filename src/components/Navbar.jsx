import { useEffect, useRef, useState } from "react";
import { useWindowScroll } from "react-use";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import gsap from "gsap";
import { useTheme } from "../context/ThemeContext";
import { useModal } from "../context/ModalContext";
import { Link } from 'react-router-dom';

const navItems = ["About Me", "Projects", "Contact", "Interests"];

const NavBar = () => {
  const themeContext = useTheme();
  const { theme, toggleTheme, playSound } = themeContext;
  const darkMode = theme === "dark";

  const { openModal } = useModal();

  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const audioElementRef = useRef(null);
  const navContainerRef = useRef(null);

  const { y: currentScrollY } = useWindowScroll();
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prev) => !prev);
    setIsIndicatorActive((prev) => !prev);
  };

  useEffect(() => {
    if (isAudioPlaying) audioElementRef.current.play().catch(() => {});
    else audioElementRef.current.pause();
  }, [isAudioPlaying]);

  useEffect(() => {
    gsap.set(navContainerRef.current, { y: 0, opacity: 1 });
  }, []);

  useEffect(() => {
    if (!navContainerRef.current) return;
    if (currentScrollY === 0) {
      setIsNavVisible(true);
      navContainerRef.current.classList.remove("floating-nav");
    } else if (currentScrollY > lastScrollY) {
      setIsNavVisible(false);
      navContainerRef.current.classList.add("floating-nav");
    } else {
      setIsNavVisible(true);
      navContainerRef.current.classList.add("floating-nav");
    }
    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  useEffect(() => {
    if (!navContainerRef.current) return;
    gsap.to(navContainerRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.2,
    });
  }, [isNavVisible]);

  return (
    <>
      <div
        ref={navContainerRef}
        className="fixed inset-x-0 top-4 z-50 h-16 sm:inset-x-6"
      >
        <header className="absolute top-1/2 w-full -translate-y-1/2">
          <nav className="relative flex items-center justify-between px-5 h-16">

            <Link
              to="/"
              style={{ textDecoration: 'none', color: 'inherit' }}
              className="font-bold tracking-tight text-xl cursor-pointer z-10"
              onMouseEnter={() => playSound("pop.mp3")}
              onClick={() => {
                playSound("click.mp3");
                setMenuOpen(false);
              }}
            >
              Aditi
            </Link>

            <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center space-x-8 text-sm font-medium">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    playSound("click.mp3");
                    openModal(item.toLowerCase().replace(/\s+/g, "-"));
                  }}
                  onMouseEnter={() => playSound("tick.mp3")}
                  style={{ color: "inherit", background: "none", border: "none" }}
                  className="opacity-70 hover:opacity-100 transition-opacity relative group cursor-pointer text-sm font-medium"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-current transition-all group-hover:w-full" />
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4 z-10">

              <button
                onClick={toggleAudioIndicator}
                className="flex items-end space-x-0.5 opacity-70 hover:opacity-100 transition-opacity h-5"
                aria-label="Toggle background ambiance"
              >
                <audio
                  ref={audioElementRef}
                  className="hidden"
                  src="/audio/landscape.mp3"
                  loop
                />
                {[0.0, 0.15, 0.1, 0.2].map((delay, i) => (
                  <div
                    key={i}
                    className={clsx(
                      "w-0.5 bg-current rounded-sm origin-bottom transition-all duration-300",
                      isIndicatorActive ? "animate-audioBar" : "h-2",
                    )}
                    style={{ animationDelay: `${delay}s` }}
                  />
                ))}
              </button>

              <button
                onClick={toggleTheme}
                className="p-2 rounded-full border border-current/20 hover:border-current/60 transition-colors"
                aria-label="Toggle Theme"
              >
                <motion.div
                  animate={{ rotate: darkMode ? 180 : 0 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  {darkMode ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.243 17.657l.707.707M7.757 6.343l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  )}
                </motion.div>
              </button>

              <button
                className="md:hidden flex flex-col gap-1.25 cursor-pointer"
                onClick={() => setMenuOpen(prev => !prev)}
                aria-label="Toggle menu"
              >
                {[0, 1, 2].map(i => (
                  <span
                    key={i}
                    style={{
                      display: 'block',
                      width: '20px',
                      height: '2px',
                      borderRadius: '2px',
                      background: 'currentColor',
                      transition: 'transform 0.2s, opacity 0.2s',
                      opacity: menuOpen && i === 1 ? 0 : 1,
                      transform: menuOpen
                        ? i === 0 ? 'rotate(45deg) translate(5px, 5px)'
                        : i === 2 ? 'rotate(-45deg) translate(5px, -5px)'
                        : 'none'
                        : 'none',
                    }}
                  />
                ))}
              </button>

            </div>
          </nav>
        </header>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: '72px',
              left: '16px',
              right: '16px',
              zIndex: 49,
              borderRadius: '12px',
              border: `1px solid ${darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}`,
              background: darkMode ? 'rgba(10,41,71,0.95)' : 'rgba(252,217,232,0.95)',
              backdropFilter: 'blur(12px)',
              padding: '8px',
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
            }}
          >
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  playSound('click.mp3');
                  openModal(item.toLowerCase().replace(/\s+/g, '-'));
                  setMenuOpen(false);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'inherit',
                  textAlign: 'left',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'background 0.15s',
                  width: '100%',
                }}
                onMouseEnter={e => e.currentTarget.style.background = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)'}
                onMouseLeave={e => e.currentTarget.style.background = 'none'}
              >
                {item}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;