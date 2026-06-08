import Fade from "../../../components/Fade";

const icons = ["🌲", "🚇", "💰", "📚", "🧾"];

export default function Projects({ data, t }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Fade>
          <p className="section-label pink">Portfolio</p>
          <h2>Selected projects</h2>
        </Fade>
        <div className="project-grid">
          {data.projects.map((project, index) => (
            <Fade key={project.title} delay={index * 0.07}>
              <article className="project-card" style={{ '--card-bg': t.cardBg, '--project-color': project.color, borderColor: t.cardBorder, background: t.cardBg }}>
                <div className="project-top">
                  <div className="project-icon" style={{ background: project.color + "22", borderColor: project.color + "44" }}>{icons[index]}</div>
                  {!project.hideNote && <span style={{ color: project.color, background: project.color + "18" }}>{project.cat}</span>}
                </div>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="pill-wrap">{project.tech.map((tech) => <small key={tech}>{tech}</small>)}</div>
              </article>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
