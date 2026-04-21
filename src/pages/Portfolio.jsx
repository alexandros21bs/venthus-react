import { motion } from "framer-motion";
import ContactSection from "../components/sections/ContactSection";
import { usePageTitle } from "../hooks/usePageTitle";
import { portfolioItems } from "../data/portfolio";
import { siteContent } from "../data/siteContent";

export default function Portfolio() {
  usePageTitle("Portfolio");
  // Sort featured items first
  const sorted = [...portfolioItems].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  return (
    <>
      <section className="section page-hero" id="portfolio">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <span className="badge">Portfolio</span>
            <h1 className="section-title" style={{ marginTop: 14, maxWidth: 720 }}>
              Selected event productions — shaped by strategy and creative direction.
            </h1>
            <p className="section-text" style={{ maxWidth: 580 }}>
              Each project represents a distinct brief — approached with the same commitment to premium visual identity, operational precision, and lasting audience impact.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {sorted.map((item, index) => (
              <motion.article
                key={item.id}
                className="card portfolio-card"
                style={{ overflow: "hidden", position: "relative" }}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: 0.04 * index, ease: "easeOut" }}
              >
                <img
                  src={item.image}
                  alt={item.description || item.title}
                  style={{ width: "100%", height: 300, objectFit: "cover" }}
                />
                <div className="portfolio-overlay" style={{ padding: 24 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <div className="portfolio-label">{item.category}</div>
                    {item.featured && (
                      <span style={{
                        fontSize: ".72rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.07em",
                        color: "rgba(255,255,255,0.9)",
                        background: "rgba(46,123,207,0.55)",
                        borderRadius: 999,
                        padding: "3px 9px",
                      }}>Featured</span>
                    )}
                  </div>
                  <h3 style={{ margin: "0 0 6px", color: "white" }}>{item.title}</h3>
                  <p style={{ margin: "0 0 8px", color: "rgba(255,255,255,.7)", fontSize: ".83rem" }}>
                    {item.location} • {item.year}
                  </p>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <span style={{
                      fontSize: ".75rem",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      color: "rgba(255,255,255,0.6)",
                      borderLeft: "2px solid rgba(255,255,255,0.25)",
                      paddingLeft: 8,
                    }}>{item.tag}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <ContactSection
        badge="Start a Project"
        title="Inspired by our work? Let’s talk about yours."
        text="Every project begins with a conversation. Share your event brief and we’ll propose a clear creative and operational direction tailored to your goals."
        ctaPrimary={siteContent.ctaProject}
      />
    </>
  );
}
