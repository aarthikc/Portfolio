import Fade from "../../../components/Fade";
import SkillPill from "../../../components/SkillPill";

export default function Skills({ data, t }) {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Fade>
          <p className="section-label green">Skills & Stack</p>
          <h2>What I work with</h2>
        </Fade>
        <div className="card-grid">
          {Object.entries(data.skills).map(([category, skills], index) => (
            <Fade key={category} delay={index * 0.06}>
              <div className="card" style={{ background: t.cardBg, borderColor: t.cardBorder }}>
                <h3>{category}</h3>
                <div className="pill-wrap">{skills.map((skill) => <SkillPill key={skill} name={skill} t={t} />)}</div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
