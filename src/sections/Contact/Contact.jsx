import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { profile } from "../../data/portfolio";
import "./Contact.css";

export default function Contact({ onToast }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const updateField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !email || !message) {
      onToast("Please fill in all fields.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onToast("Your email application is opening with the message.");
  };

  return (
    <section className="section container" id="contact">
      <div className="section-heading reveal"><span className="eyebrow">05 / Get In Touch</span><h2>Let's build something remarkable</h2></div>
      <div className="contact-grid">
        <article className="spotlight-card contact-info reveal">
          <div>
            <p className="contact-intro">I'm open to Full-Stack, MERN, and React Developer opportunities, internships, and freelance collaborations. Drop a message or reach out directly!</p>
            <div className="contact-details">
              <div className="contact-detail"><span className="contact-icon teal-icon"><Mail size={20} /></span><div><small>EMAIL</small><button onClick={async () => { try { await navigator.clipboard.writeText(profile.email); onToast(`Copied: ${profile.email}`); } catch { window.location.href = `mailto:${profile.email}`; } }}>{profile.email}</button><em>Click to copy</em></div></div>
              <div className="contact-detail"><span className="contact-icon amber-icon"><MapPin size={20} /></span><div><small>LOCATION</small><strong>{profile.location}</strong></div></div>
            </div>
          </div>
          <div className="status-code"><span>status</span>: <strong>"available_for_hire"</strong>,<br /><span>response_time</span>: <b>"&lt; 24 hours"</b></div>
        </article>

        <article className="spotlight-card contact-form-card reveal">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label>Your Name<input name="name" value={form.name} onChange={updateField} placeholder="Enter your name" required /></label>
              <label>Email Address<input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" required /></label>
            </div>
            <label>Message<textarea name="message" rows="5" value={form.message} onChange={updateField} placeholder="Tell me about your project or opportunity..." required /></label>
            <button className="button button-primary button-large" type="submit">Send Message <Send size={16} /></button>
            <p className="form-note">This form opens your default email application; it does not submit to a server.</p>
          </form>
        </article>
      </div>
    </section>
  );
}
