import { motion, AnimatePresence } from "framer-motion";
import { useModal } from "../context/ModalContext";
import { useTheme } from "../context/ThemeContext";

const Modal = ({ name, title, children, wide = false }) => {
  const { activeModal, closeModal } = useModal();
  const { theme } = useTheme();
  const darkMode = theme === "dark";
  const isOpen = activeModal === name;
  

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeModal}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 10000,
              background: darkMode
                ? "rgba(10,41,71,0.6)"
                : "rgba(252,217,232,0.5)",
              backdropFilter: "blur(4px)",
            }}
          />

          <motion.div
            key="window"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 10001,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1rem",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                pointerEvents: "auto",
                width: "100%",
                maxWidth: wide ? "720px" : "480px",
                maxHeight: wide ? 'min(85vh, 500px)' : '85vh',
                display: "flex",
                flexDirection: "column",
                borderRadius: "12px",
                background: darkMode ? '#0A2947' : '#fce4ef',
                color: "var(--text)",
                border: "1px solid var(--border)",
                boxShadow: darkMode
                  ? "0 24px 60px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.3)"
                  : "0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)",
                overflow: "hidden",
              }}
            >

              <div
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 16px",
                  borderBottom: "1px solid var(--border)",
                  userSelect: "none",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    opacity: 0.6,
                    letterSpacing: "0.02em",
                  }}
                >
                  {title}
                </span>

                <button
                  onClick={closeModal}
                  style={{
                    position: "absolute",
                    right: "16px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "13px",
                    opacity: 0.4,
                    color: "inherit",
                    padding: "2px 4px",
                    fontFamily: "monospace",
                    transition: "opacity 0.15s",
                  }}
                  onMouseEnter={(e) => (e.target.style.opacity = 1)}
                  onMouseLeave={(e) => (e.target.style.opacity = 0.4)}
                >
                  x
                </button>
              </div>

              <div style={{ overflowY: "auto", overflowX: 'hidden', padding: "24px", flex: 1 }}>
                {children}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Modal;
