import Fade from "../../../components/Fade";

export default function About({ data, t }) {
  return (
    <section id="about" className="section">
      <div className="container">
        <Fade>
          <div className="about-grid">
            <div>
              <p className="section-label">About Me</p>
              <h2>Turning data into intelligent decisions</h2>
              <div className="line" />
            </div>
            <div>
              <p className="muted">{data.about}</p>
              <div className="info-list">
                <span>📍 {data.location}</span>
                <span>🎓 M.Sc. Data Science · Nehru Memorial College · 2023</span>
                <span>💼 Fresher · Entry-Level · Open to Opportunities</span>
              </div>
            </div>
          </div>
        </Fade>
      </div>
    </section>
  );
}
