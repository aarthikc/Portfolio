import Button from "../../../components/Button";
import resumePdf from "../../../assets/Aarthik_Resume.pdf";

export default function Hero({ data, t, go }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">Portfolio</p>
        <h1>{data.name}</h1>
        <h2>{data.role}</h2>
        <p className="hero-tagline">{data.tagline}</p>
        <div className="tag-row">{data.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="hero-actions">
          <Button onClick={() => go("Projects")}>View Work</Button>
          <Button variant="secondary" onClick={() => go("Contact")}>Get In Touch</Button>
        </div>
      </div>
    </section>
  );
}
