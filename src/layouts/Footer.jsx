export default function Footer({ t, dark }) {
  // Placeholder for CV_BASE64 until defined
  const CV_BASE64 = "";

  return (
    <footer style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", justifyContent: "center", alignItems: "center",
        padding: "0.85rem 2rem",
        background: "transparent",
        transition: "all 0.3s",
        pointerEvents: "none" // allow clicking through empty footer space
      }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "10px",
          background: dark
            ? "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%)"
            : "linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.45) 100%)",
          border: `1px solid ${dark ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.9)"}`,
          borderRadius: "999px",
          padding: "6px",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          boxShadow: dark
            ? "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.2)"
            : "0 8px 32px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,1)",
          pointerEvents: "auto" // re-enable clicking on the pill itself
        }}>
          {/* Download CV */}
          <a
            href={CV_BASE64 || "#"}
            download="Aarthik_Chandrasekaran_Resume.pdf"
            onClick={e => {
              if (!CV_BASE64) {
                e.preventDefault();
                alert("CV_BASE64 is not set yet!");
                return;
              }
              e.preventDefault();
              const link = document.createElement("a");
              link.href = CV_BASE64;
              link.download = "Aarthik_Chandrasekaran_Resume.pdf";
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
            style={{
              display: "inline-flex", alignItems: "center", gap: "7px",
              background: "linear-gradient(135deg, var(--accent), #f472b6)",
              color: "#fff", fontWeight: 700, fontSize: "0.82rem",
              padding: "8px 18px", borderRadius: "999px",
              letterSpacing: "0.02em", whiteSpace: "nowrap",
              textDecoration: "none", cursor: "pointer",
            }}
          >
            Download CV
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/aarthik-chandrasekaran/"
            target="_blank"
            rel="noreferrer"
            title="LinkedIn"
            style={{
              width: "36px", height: "36px", borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: `1px solid ${dark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)"}`,
              color: t.text, transition: "all 0.2s", textDecoration: "none",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
          </a>

          {/* Email */}
          <a
            href="mailto:aarthikck@gmail.com?subject=Hello%20Aarthik%20-%20Opportunity&body=Hi%20Aarthik%2C%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect%20with%20you%20regarding%20an%20opportunity.%0A%0ALooking%20forward%20to%20hearing%20from%20you!%0A%0ABest%20regards%2C"
            title="Send Email"
            style={{
              width: "36px", height: "36px", borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: `1px solid ${dark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)"}`,
              color: t.text, transition: "all 0.2s", textDecoration: "none",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/></svg>
          </a>

          {/* Phone */}
          <a
            href="tel:+916380396988"
            title="Call Aarthik"
            style={{
              width: "36px", height: "36px", borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: `1px solid ${dark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)"}`,
              color: t.text, transition: "all 0.2s", textDecoration: "none",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.01 2.22 2 2 0 012 .04h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
          </a>
        </div>
      </footer>
  );
}
