import Fade from "../../../components/Fade";
import ContactForm from "../../../components/ContactForm";
import emailjs from "@emailjs/browser";

const PUBLIC_KEY = "ySQTbcwbBrRqxxVPF";
const SERVICE_ID = "service_n5wnze8";
const TEMPLATE_ID = "template_shyxsnd";

export default function Contact({ data, t }) {
  const contacts = [
    { icon: "📞", label: "Phone", value: data.phone, href: `tel:${data.phone}` },
    { icon: "✉️", label: "Email", value: data.email, href: `mailto:${data.email}` },
    { icon: "📍", label: "Address", value: data.address },
  ];

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <Fade>
          <p className="section-label">Let's Connect</p>
          <h2>Let's Connect!</h2>
          <p className="muted">Looking for Data Science, AI/ML, or Full Stack roles. Let's build something meaningful together.</p>
        </Fade>
        <div className="contact-grid">
          <ContactForm t={t} />
          <div className="contact-list">
            {contacts.map((item) => (
              <div className="contact-item" key={item.label}>
                <div className="contact-icon">{item.icon}</div>
                <div>
                  <small>{item.label}</small>
                  {Array.isArray(item.value) ? item.value.map((line) => <p key={line}>{line}</p>) : <a href={item.href}>{item.value}</a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
