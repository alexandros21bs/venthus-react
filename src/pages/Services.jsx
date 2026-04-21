import { motion } from "framer-motion";
import { CalendarClock, CheckCircle2, Clapperboard, Gem, Palette, Users, Zap } from "lucide-react";
import ContactSection from "../components/sections/ContactSection";
import { usePageTitle } from "../hooks/usePageTitle";
import { services } from "../data/services";
import { siteContent } from "../data/siteContent";

const iconMap = {
  CalendarClock,
  Clapperboard,
  Palette,
  Users,
  Zap,
  Gem,
};

const deliveryFramework = [
  "Dedicated producer assigned from brief to delivery",
  "Clear milestone structure with progress reporting",
  "Flexible collaboration model for brand, corporate, and private events",
  "Premium vendor network with quality-controlled partnerships",
  "Visual and operational alignment from first concept to final execution",
  "Post-event review and strategic debrief available on request",
];

export default function Services() {
  usePageTitle("Services");
  return (
    <>
      <section className="section page-hero" id="services">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <span className="badge">Services</span>
            <h1 className="section-title" style={{ marginTop: 14, maxWidth: 720 }}>
              Full-spectrum event services built for premium outcomes.
            </h1>
            <p className="section-text" style={{ maxWidth: 580 }}>
              Venthus combines strategic planning, creative direction, and production execution into one coordinated model — so nothing is fragmented, and nothing is left to chance.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2 service-grid-wide">
            {services.map((item, index) => {
              const Icon = iconMap[item.icon] || CalendarClock;
              return (
                <motion.article
                  key={item.id}
                  className="card service-card"
                  style={{ padding: 32 }}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.42, delay: 0.05 * index, ease: "easeOut" }}
                >
                  <div className="chip-icon">
                    <Icon size={18} />
                  </div>
                  <h3 style={{ margin: "14px 0 8px", fontSize: "1.2rem" }}>{item.title}</h3>
                  <p style={{ margin: "0 0 10px", lineHeight: 1.7, color: "var(--color-text-soft)", fontWeight: 500 }}>
                    {item.text}
                  </p>
                  <p style={{ margin: "0 0 16px", lineHeight: 1.75, color: "var(--color-text-soft)" }}>
                    {item.description}
                  </p>
                  {item.highlights && (
                    <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "grid", gap: 6 }}>
                      {item.highlights.map((h) => (
                        <li key={h} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                          <CheckCircle2 size={15} style={{ marginTop: 3, flexShrink: 0, color: "var(--color-accent)" }} />
                          <span style={{ fontSize: ".88rem", color: "var(--color-text-soft)", lineHeight: 1.6 }}>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div
            className="card"
            style={{ padding: 40 }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="section-intro">
              <h2 className="section-title" style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.3rem)" }}>
                What every Venthus project includes.
              </h2>
              <p className="section-text" style={{ marginTop: 0 }}>
                Beyond the scope of each service, every collaboration benefits from our standard delivery framework.
              </p>
            </div>
            <div className="grid-2">
              {deliveryFramework.map((point) => (
                <div key={point} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <CheckCircle2 size={18} style={{ marginTop: 3, flexShrink: 0, color: "var(--color-accent)" }} />
                  <p style={{ margin: 0, lineHeight: 1.7, color: "var(--color-text-soft)" }}>{point}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <ContactSection
        badge="Brief Us"
        title="Tell us about your next event."
        text="Share your brief — format, audience, objectives, and timeline. We’ll come back with a structured proposal and the right creative direction."
        ctaPrimary={siteContent.ctaPrimary}
      />
    </>
  );
}
