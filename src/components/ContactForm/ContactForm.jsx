import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm({ t }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    subject: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const SERVICE_ID = "service_n5wnze8";
  const TEMPLATE_ID = "template_shyxsnd";
  const PUBLIC_KEY = "ySQTbcwbBrRqxxVPF";

  const validate = () => {
    const nextErrors = {};
    if (!form.firstName.trim()) nextErrors.firstName = "First name is required";
    if (!form.lastName.trim()) nextErrors.lastName = "Last name is required";
    if (!form.subject.trim()) nextErrors.subject = "Subject is required";
    if (!form.email.trim()) nextErrors.email = "Email is required";
    if (!form.message.trim()) nextErrors.message = "Message is required";
    return nextErrors;
  };

  const handleChange = (key, value) => {
    setForm((old) => ({ ...old, [key]: value }));
    setErrors((old) => ({ ...old, [key]: "" }));
  };

  const submit = async (e) => {
    e.preventDefault();

    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);

    const templateParams = {
      first_name: form.firstName,
      last_name: form.lastName,
      name: `${form.firstName} ${form.lastName}`,
      subject: form.subject,
      email: form.email,
      message: form.message,
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);

      setSent(true);
      setForm({
        firstName: "",
        lastName: "",
        subject: "",
        email: "",
        message: "",
      });
    } catch (error) {
      alert("Something went wrong. Please try again later.");
    }

    setIsSubmitting(false);
  };

  const inputStyle = (error) => ({
    background: t.inputBg,
    borderColor: error ? "#f87171" : t.inputBorder,
    color: t.text,
  });

  if (sent) {
    return <div className="success-box">✅ Message sent successfully.</div>;
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-grid">
        <input
          placeholder="First name"
          value={form.firstName}
          onChange={(e) => handleChange("firstName", e.target.value)}
          style={inputStyle(errors.firstName)}
        />

        <input
          placeholder="Last name"
          value={form.lastName}
          onChange={(e) => handleChange("lastName", e.target.value)}
          style={inputStyle(errors.lastName)}
        />
      </div>

      <input
        placeholder="Subject"
        value={form.subject}
        onChange={(e) => handleChange("subject", e.target.value)}
        style={inputStyle(errors.subject)}
      />

      <input
        placeholder="Email"
        type="email"
        value={form.email}
        onChange={(e) => handleChange("email", e.target.value)}
        style={inputStyle(errors.email)}
      />

      <textarea
        placeholder="Message"
        rows="5"
        value={form.message}
        onChange={(e) => handleChange("message", e.target.value)}
        style={inputStyle(errors.message)}
      />

      <button className="send-btn" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}