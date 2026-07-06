import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useModal } from "../context/ModalContext";
import bgLight from "../assets/bg-light.webp";
import bgDark from "../assets/bg-dark.webp";

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 12)
    return { en: "Good morning,", jp: "おはようございます" };
  if (hour >= 12 && hour < 17)
    return { en: "Good afternoon,", jp: "こんにちは" };
  if (hour >= 17 && hour < 21) return { en: "Good evening,", jp: "こんばんは" };
  return { en: "Good night,", jp: "おやすみなさい" };
};

const Hero = () => {
  const { playSound, theme } = useTheme();
  const { openModal } = useModal();
  const isDark = theme === "dark";

  return (
    <main
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <motion.div
          animate={{ opacity: isDark ? 0 : 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${bgLight})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        <motion.div
          animate={{ opacity: isDark ? 1 : 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${bgDark})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
      </div>

      <motion.div
        animate={{
          background: isDark
            ? "linear-gradient(to right, rgba(10,41,71,0.75) 30%, rgba(10,41,71,0.15) 100%)"
            : "linear-gradient(to right, rgba(252,217,232,0.75) 30%, rgba(252,217,232,0.08) 100%)",
        }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        style={{ position: "absolute", inset: 0, zIndex: 1 }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 5vw",
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            fontSize: "13px",
            letterSpacing: "0.15em",
            opacity: 0.5,
            marginBottom: "4px",
            fontWeight: 400,
          }}
        >
          {getGreeting().jp}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{
            fontSize: "15px",
            letterSpacing: "0.05em",
            opacity: 0.6,
            marginBottom: "8px",
            fontWeight: 400,
          }}
        >
          {getGreeting().en}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            fontSize: "clamp(32px, 5vw, 64px)",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            marginBottom: "8px",
            color: "var(--text)",
          }}
        >
          I'm{" "}
          <span style={{ color: isDark ? "#f472b6" : "#be185d" }}>Aditi.</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{
            fontSize: "clamp(18px, 2.5vw, 28px)",
            fontWeight: 400,
            opacity: 0.8,
            marginBottom: "16px",
            letterSpacing: "-0.01em",
          }}
        >
          A Full Stack Developer &amp;{" "}
          <span
            style={{ color: isDark ? "#f472b6" : "#be185d", fontWeight: 600 }}
          >
            AI/ML Enthusiast
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          style={{
            fontSize: "15px",
            opacity: 0.65,
            lineHeight: 1.75,
            maxWidth: "480px",
            marginBottom: "36px",
          }}
        >
          Trying my utmost best to deliver the best possible experience to
          users. With all my curiosity in tech and creativity within, I keep
          exploring as much as I can, slowly but surely making my dreams come
          true, one project at a time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            marginBottom: "48px",
          }}
        >
          <button
            onClick={() => {
              openModal("projects");
            }}
            style={{
              padding: "12px 28px",
              borderRadius: "999px",
              border: "none",
              background: isDark ? "#be185d" : "#be185d",
              color: "#fff",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "transform 0.2s",
              letterSpacing: "0.01em",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.04)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Explore My Work →
          </button>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "12px 28px",
              borderRadius: "999px",
              border: `1.5px solid ${isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.25)"}`,
              background: "transparent",
              color: "var(--text)",
              fontSize: "14px",
              fontWeight: 500,
              cursor: "pointer",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              transition: "transform 0.2s",
              letterSpacing: "0.01em",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.04)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Download Resume ↓
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{
            alignSelf: "flex-start",
            display: "inline-block",
            padding: "12px 18px",
            borderRadius: "12px",
            background: isDark
              ? "rgba(255,255,255,0.06)"
              : "rgba(255,255,255,0.45)",
            backdropFilter: "blur(8px)",
            border: isDark
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid rgba(255,255,255,0.6)",
          }}
        >
          <p
            style={{
              fontSize: "12px",
              opacity: 0.6,
              letterSpacing: "0.08em",
              lineHeight: 1.8,
              margin: 0,
            }}
          >
            諦めてしまえば、夢も、その他のすべてが消え去ってしまいます。
          </p>
          <p
            style={{
              fontSize: "11px",
              opacity: 0.45,
              letterSpacing: "0.04em",
              marginTop: "4px",
              marginBottom: 0,
            }}
          >
            When you give up, your dreams and everything else, they're gone.
          </p>
          <span
            style={{
              fontSize: "11px",
              opacity: 0.45,
              letterSpacing: "0.04em",
              marginTop: "4px",
              marginBottom: 0,
              display: "block",
            }}
          >
            {" "}
            - Naruto{" "}
          </span>
        </motion.div>
      </div>
    </main>
  );
};

export default Hero;
