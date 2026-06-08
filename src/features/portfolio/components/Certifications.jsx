import Fade from "../../../components/Fade";

export default function Certifications({ data, t }) {
  return (
    <section className="section">
      <div className="container">
        <Fade>
          <p className="section-label pink">Certifications</p>
          <h2>Courses & certificates</h2>
        </Fade>
        <div className="cert-grid">
          {data.certs.map((cert) => (
            <div className="cert-item" key={cert.name} style={{ background: t.cardBg, borderColor: t.cardBorder }}>
              <strong>{cert.name}</strong>
              <span>{cert.org}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
