import "./PathwayAnimation.css";

const nodes = [
  { x: 30,  y: 320, label: "O/L",        icon: "📘", d: 0.2, lx: 30,  ly: 352 },
  { x: 130, y: 275, label: "Courses",    icon: "📚", d: 0.9, lx: 130, ly: 307 },
  { x: 230, y: 230, label: "A/L",        icon: "✏️", d: 1.6, lx: 230, ly: 262 },
  { x: 331, y: 176, label: "University", icon: "🏛️", d: 2.3, lx: 331, ly: 208 },
  { x: 440, y: 70,  label: "Career",     icon: "🚀", d: 3.0, lx: 440, ly: 102 },
];

export default function PathwayAnimation() {
  return (
    <div className="pw-wrap">
      <svg viewBox="0 0 480 380" className="pw-svg" role="img"
           aria-label="A student walking along a pathway from O/L to a career">
        {/* road */}
        <path
          id="pwRoad"
          d="M30 320 C130 320 130 230 230 230 S330 140 440 70"
          className="pw-road"
          fill="none"
        />

        {/* milestones */}
        {nodes.map((n) => (
          <g key={n.label} className="pw-node" style={{ "--d": `${n.d}s` }}>
            <circle cx={n.x} cy={n.y} r="22" className="pw-ring" />
            <circle cx={n.x} cy={n.y} r="20" className="pw-dot" />
            <text x={n.x} y={n.y + 6} textAnchor="middle" fontSize="18">{n.icon}</text>
            <text x={n.lx} y={n.ly} textAnchor="middle" className="pw-label">{n.label}</text>
          </g>
        ))}

        {/* walking student */}
        <g className="pw-student">
          <text fontSize="28" textAnchor="middle" y="-26">🧑‍🎓</text>
          <animateMotion dur="9s" repeatCount="indefinite" rotate="0" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
            <mpath href="#pwRoad" />
          </animateMotion>
        </g>

        {/* floating stars */}
        <text x="70"  y="60"  className="pw-float f1">✨</text>
        <text x="380" y="250" className="pw-float f2">⭐</text>
        <text x="200" y="110" className="pw-float f3">💡</text>
      </svg>
    </div>
  );
}