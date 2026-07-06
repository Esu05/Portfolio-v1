import { createContext, useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const saved = localStorage.getItem('theme');

    if (saved) {
      setTheme(saved);
    } else {
      setTheme(
        window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
      );
    }
  }, []);

  const playSound = (soundFile) => {
    const audio = new Audio(`/sounds/${soundFile}`);
    audio.volume = 0.1;
    audio.play().catch(() => {});
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';

    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);

    playSound('switch.mp3');
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        playSound,
      }}
    >
      <div
  data-theme={theme}
  className="theme-root"
  style={{ minHeight: '100vh', position: 'relative' }}
>
  <AnimatePresence>
    {theme === 'dark' && (
      <motion.div
        key="dark-ripple"
        initial={{ clipPath: 'circle(0% at calc(100% - 4rem) 3rem)' }}
        animate={{ clipPath: 'circle(150% at calc(100% - 4rem) 3rem)' }}
        exit={{ clipPath: 'circle(0% at calc(100% - 4rem) 3rem)' }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="fixed inset-0 pointer-events-none"
        style={{
          background: '#0A2947',
          zIndex: 9998,
        }}
      />
    )}
  </AnimatePresence>

  <div
    style={{
      position: 'relative',
      zIndex: 9999,
    }}
  >
    {children}
  </div>
</div>
    </ThemeContext.Provider>
  );
};