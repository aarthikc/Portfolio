const NAV = ["About", "Skills", "Projects", "Education", "Contact"];

export default function Navbar({ t, dark, setDark, scrolled, go }) {
  return (
    <nav className="navbar" style={{ background: scrolled ? t.navBg : "transparent", borderBottom: scrolled ? `1px solid ${t.navBorder}` : "none" }}>
      <div className="brand"><div className="brand-logo">AC</div><span style={{ color: t.logoColor }}>Aarthik C</span></div>
      <div className="nav-links">
        {NAV.map((item) => <button key={item} onClick={() => go(item)} style={{ color: t.navLinkColor }}>{item}</button>)}
        <button className="theme-toggle" onClick={() => setDark((value) => !value)}>{dark ? "☀️" : "🌙"}</button>
      </div>
    </nav>
  );
}
