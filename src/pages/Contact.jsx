import { motion } from "framer-motion";
import { CalendarClock, Mail, MapPin, Phone } from "lucide-react";
import { usePageTitle } from "../hooks/usePageTitle";
import { siteContent } from "../data/siteContent";
import { contact } from "../data/contact";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: contact.email,
    href: contact.emailHref,
  },
  {
    icon: Phone,
    title: "Phone",
    value: contact.phone,
    href: contact.phoneHref,
  },
  {
    icon: MapPin,
    title: "Location",
    value: contact.location,
    href: null,
  },
  {
    icon: CalendarClock,
    title: "Availability",
    value: contact.officeHours,
    href: null,
  },
];

export default function Contact() {
  usePageTitle("Contact");
  return (
    <>
      <section className="section page-hero" id="contact">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <span className="badge">Contact</span>
            <h1 className="section-title" style={{ marginTop: 14, maxWidth: 720 }}>
              Let's plan your next event — with strategy, clarity, and creative direction.
            </h1>
            <p className="section-text" style={{ maxWidth: 560 }}>
              {siteContent.contactIntro}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: "start", gap: 32 }}>
          <div style={{ display: "grid", gap: 16 }}>
            <div className="grid-2">
              {contactInfo.map((item, index) => (
                <motion.article
                  key={item.title}
                  className="card"
                  style={{ padding: 22 }}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.42, delay: 0.04 * index, ease: "easeOut" }}
                >
                  <div className="chip-icon">
                    <item.icon size={18} />
                  </div>
                  <h3 style={{ margin: "12px 0 6px", fontSize: "1rem" }}>{item.title}</h3>
                  {item.href ? (
                    <a href={item.href} style={{ color: "var(--color-accent)", fontWeight: 500, textDecoration: "none" }}>{item.value}</a>
                  ) : (
                    <p style={{ margin: 0, color: "var(--color-text-soft)" }}>{item.value}</p>
                  )}
                </motion.article>
              ))}
            </div>

            <motion.div
              className="card"
              style={{ padding: 24 }}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.42, delay: 0.16, ease: "easeOut" }}
            >
              <h3 style={{ margin: "0 0 10px", fontSize: "1rem" }}>What to expect</h3>
              <p style={{ margin: "0 0 8px", lineHeight: 1.75, color: "var(--color-text-soft)" }}>
                {contact.responseTime}
              </p>
              <p style={{ margin: 0, lineHeight: 1.75, color: "var(--color-text-soft)" }}>
                {contact.availabilityText}
              </p>
            </motion.div>
          </div>

          <motion.form
            className="card form-shell"
            style={{ padding: 32 }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            onSubmit={(event) => event.preventDefault()}
          >
            <h2 style={{ marginTop: 0, marginBottom: 6, fontSize: "1.4rem" }}>Project Inquiry</h2>
            <p style={{ margin: "0 0 20px", color: "var(--color-text-soft)", fontSize: ".92rem" }}>
              Share the essentials and our team will follow up with a structured response.
            </p>
            <div className="form-grid">
              <label>
                Full Name
                <input type="text" placeholder="Your full name" autoComplete="name" />
              </label>
              <label>
                Company / Brand
                <input type="text" placeholder="Company or brand name" autoComplete="organization" />
              </label>
              <label>
                Email Address
                <input type="email" placeholder="you@company.com" autoComplete="email" />
              </label>
              <label>
                Phone <span style={{ fontWeight: 400, color: "var(--color-text-soft)" }}>(optional)</span>
                <input type="tel" placeholder="+30 ..." autoComplete="tel" />
              </label>
              <label>
                Event Type
                <input type="text" placeholder="Corporate forum, product launch, gala, private..." />
              </label>
              <label>
                Event Date
                <input type="text" placeholder="Approximate month and year" />
              </label>
              <label>
                Event Location
                <input type="text" placeholder="City or venue, if known" />
              </label>
              <label>
                Estimated Scope
                <input type="text" placeholder="Audience size, budget range, or scale" />
              </label>
              <label className="form-full">
                Message
                <textarea
                  rows="4"
                  placeholder="Describe your objectives, any creative references, and what you’d like Venthus to bring to this project."
                />
              </label>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}>
              <button className="btn btn-primary" type="submit">Send Inquiry</button>
              <a className="btn btn-secondary" href={contact.emailHref}>{siteContent.ctaConsultation}</a>
            </div>
          </motion.form>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div
            className="card contact-cta"
            style={{ padding: 44 }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="badge" style={{ marginBottom: 16, display: "inline-flex" }}>Strategy First</span>
            <h2 className="section-title" style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}>
              {siteContent.consultationTitle}
            </h2>
            <p className="section-text" style={{ marginTop: 0, maxWidth: 540 }}>
              {siteContent.consultationText}
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a className="btn btn-primary" href={`${contact.emailHref}?subject=Consultation Request`}>{siteContent.ctaConsultation}</a>
              <a className="btn btn-secondary" href={contact.emailHref}>{contact.email}</a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
