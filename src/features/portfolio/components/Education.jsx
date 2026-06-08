import Fade from "../../../components/Fade";

export default function Education({ data, t }) {
  return (
    <section id="education" className="section">
      <div className="container">
        <Fade>
          <p className="section-label green">Background</p>
          <h2>Education</h2>
        </Fade>
        <div className="timeline">
          {data.education.map((item, index) => (
            <Fade key={item.deg} delay={index * 0.1}>
              <div className="timeline-card" style={{ background: t.cardBg, borderColor: t.cardBorder }}>
                <div>
                  <h3>{item.deg}</h3>
                  <p>{item.school}</p>
                  <small>{item.note}</small>
                </div>
                <strong>{item.year}</strong>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
