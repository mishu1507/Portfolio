import { motion, useReducedMotion } from "framer-motion";


// ── Steaming Coffee Mug Prop ──────────────────────────────────────────────────
function CoffeeMug() {
  // 3 steam trails with staggered delays
  const steamTrails = [0, 1, 2, 3];
  const reduce = useReducedMotion();

  return (
    <div style={{ position: "relative", width: 80, height: 90 }}>
      {/* Steam rising effect using Framer Motion loop */}
      <div style={{
        position: "absolute",
        top: -30,
        left: 20,
        width: 30,
        height: 35,
        display: "flex",
        justifyContent: "space-between",
        pointerEvents: "none",
        zIndex: 5,
      }}>
        {steamTrails.map((i) => (
          <motion.div
            key={i}
            initial={{ y: 5, opacity: 0, scale: 0.8 }}
            animate={reduce ? { opacity: 0 } : {
              x: [0, 5, -4, 9],
              y: [0, -16, -35, -55],
              opacity: [0, 0.7, 0.4, 0],
              scale: [0.8, 1.2, 1.5, 1.1],
              skewX: [0, i % 2 === 0 ? 12 : -12, 0],
            }}
            transition={{
              duration: 3.8,
              repeat: reduce ? 0 : Infinity,
              ease: "easeInOut",
              delay: i * 0.85,
            }}
            style={{
              width: 5,
              height: 30,
              background: "linear-gradient(to top, rgba(245,235,200,0.5), rgba(245,235,200,0.05))",
              borderRadius: "50%",
              filter: "blur(1.5px)",
            }}
          />
        ))}
      </div>

      {/* Mug Body container */}
      <motion.div
        whileHover={{ scale: 1.04 }}
        style={{
          width: 54,
          height: 48,
          background: "linear-gradient(105deg, #32170e 0%, #9a5437 24%, #6d3020 48%, #32150c 95%)", // warm coffee-red brown
          border: "2px solid #290f02",
          borderRadius: "0 0 16px 16px",
          position: "absolute",
          bottom: 12,
          left: 10,
          boxShadow: "8px 12px 15px rgba(0,0,0,0.65), inset 2px 0 4px rgba(255,220,170,0.22)",
          zIndex: 8,
        }}
      >
        {/* Mug Handle */}
        <div style={{
          position: "absolute",
          top: 8,
          left: -14,
          width: 16,
          height: 24,
          border: "2px solid #290f02",
          borderRadius: "10px 0 0 10px",
          background: "transparent",
          boxShadow: "inset 2px 0 2px #b36c46, -2px 2px 3px #241008",
          zIndex: -1,
        }} />

        {/* Mug Rim / Lip */}
        <div style={{
          position: "absolute",
          top: -3,
          left: -2,
          width: 54,
          height: 6,
          background: "#5a200c",
          border: "2px solid #290f02",
          borderRadius: "50%",
        }} />

        {/* Coffee level inside */}
        <div style={{
          position: "absolute",
          top: -1,
          left: 2,
          width: 46,
          height: 3,
          background: "#1c0d02",
          borderRadius: "50%",
        }} />

        {/* SECURE/SOC Stamped label */}
        <div style={{
          fontFamily: "'Courier Prime', monospace",
          fontSize: "0.45rem",
          fontWeight: 700,
          color: "#e8c442",
          letterSpacing: "0.08em",
          textAlign: "center",
          marginTop: 18,
          opacity: 0.7,
        }}>
          DECRYPT
        </div>
      </motion.div>

      {/* Coaster under mug */}
      <div style={{
        position: "absolute",
        bottom: 8,
        left: 2,
        width: 70,
        height: 6,
        background: "#4a3b2c",
        borderRadius: "50%",
        border: "1px solid #32251a",
        boxShadow: "0 1px 2px rgba(0,0,0,0.4)",
        zIndex: 2,
      }} />
    </div>
  );
}

// ── Main ForensicProps Wrapper Component ─────────────────────────────────────
export default function ForensicProps() {
  return (
    <>
      {/* Steaming Coffee Mug - resting next to the clock */}
      <div id="coffee-mug" className="absolute" style={{ top: 140, left: "calc(50% + 97px)", zIndex: 15 }}>
        <CoffeeMug />

      </div>
    </>
  );
}
