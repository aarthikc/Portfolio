import Fade from "../../../components/Fade";

export default function Stats({ data, t }) {
  return (
    <section className="section compact">
      <div className="container">
        <Fade delay={0.1}>
          <div className="stats-row">
            {data.stats.map((item, index) => (
              <div 
                className="stat-card" 
                key={item.l} 
                style={{ 
                  background: t.statBg, 
                  borderColor: t.statBorder,
                  animationDelay: `${index * 0.3}s`
                }}
              >
                <strong>{item.n}</strong>
                <span>{item.l}</span>
              </div>
            ))}
          </div>
        </Fade>
      </div>
    </section>
  );
}
