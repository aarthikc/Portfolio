import { useState } from "react";
import { techLogos } from "../../features/portfolio/data/techLogos";

export default function SkillPill({ name, t }) {
  const [hovered, setHovered] = useState(false);
  const logo = techLogos[name];

  return (
    <span
      className="skill-pill"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderColor: hovered ? "rgba(129,140,248,0.5)" : t.pillBorder,
        background: hovered ? "rgba(129,140,248,0.15)" : "transparent",
        color: hovered ? "#818cf8" : t.pillText,
        padding: logo ? (hovered ? "4px 12px" : "4px 23px") : "4px 12px",
      }}
    >
      {hovered && logo && (
        <img
          src={logo}
          alt={name}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      )}
      {name}
    </span>
  );
}
