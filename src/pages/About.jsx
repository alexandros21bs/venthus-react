import { motion } from "framer-motion";
import { Compass, Gem, Sparkles } from "lucide-react";
import ContactSection from "../components/sections/ContactSection";
import { usePageTitle } from "../hooks/usePageTitle";
import { siteContent } from "../data/siteContent";

const strengths = [
  {
    icon: Sparkles,
    title: "Curated Creative Direction",
    text: "A cohesive visual and experiential narrative defined at concept stage — ensuring every touchpoint reflects a consistent and premium brand language.",
  },
  {
    icon: Compass,
    title: "Operational Precision",
    text: "Structured planning, transparent communication, and quality checkpoints from pre-production through delivery — so execution is always controlled.",
  },
  {
    icon: Gem,
    title: "Uncompromising Standards",
    text: "High-end design decisions, carefully selected partners, and rigorous quality control — shaped around your brand’s level of expectation.",
  },
];

export default function About() {
  usePageTitle("About");
  return (
    <>
      <section className="section page-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <span className="badge">About Venthus</span>
            <h1 className="section-title" style={{ marginTop: 14, maxWidth: 720 }}>
              We build event experiences around strategic clarity and creative precision.
            </h1>
            <p className="section-text" style={{ maxWidth: 600 }}>
              {siteContent.aboutSummary}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: "center", gap: 32 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="badge" style={{ marginBottom: 14, display: "inline-flex" }}>Our Philosophy</span>
            <h2 className="section-title" style={{ fontSize: "clamp(1.8rem, 3.2vw, 2.8rem)" }}>
              {siteContent.philosophyTitle}
            </h2>
            <p className="section-text" style={{ marginTop: 0 }}>
              {siteContent.philosophyText}
            </p>
            <p className="section-text" style={{ marginBottom: 0 }}>
              {siteContent.philosophySupport}
            </p>
          </motion.div>

          <motion.div
            className="card"
            style={{ overflow: "hidden" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          >
            <img
              src="/assets/placeholders/about-team.jpg"
              alt="Venthus event management team in production"
              style={{ width: "100%", minHeight: 420, objectFit: "cover" }}
            />
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro">
            <span className="badge" style={{ marginBottom: 14, display: "inline-flex" }}>Why Venthus</span>
            <h2 className="section-title">The standards that define our work.</h2>
            <p className="section-text" style={{ marginTop: 0 }}>
              Three principles that shape every project we take on — from the first brief to the final moment.
            </p>
          </div>
          <div className="grid-3">
            {strengths.map((item, index) => (
              <motion.article
                key={item.title}
                className="card"
                style={{ padding: 28 }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.42, delay: 0.05 * index, ease: "easeOut" }}
              >
                <div className="chip-icon">
                  <item.icon size={18} />
                </div>
                <h3 style={{ margin: "14px 0 10px" }}>{item.title}</h3>
                <p style={{ margin: 0, lineHeight: 1.7, color: "var(--color-text-soft)" }}>{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <ContactSection
        badge="Work With Us"
        title="Let’s plan something exceptional together."
        text="Tell us about your event — objectives, scale, and audience. We’ll propose the right creative and operational framework to make it happen."
        ctaPrimary={siteContent.ctaPrimary}
      />
    </>
  );
}
