import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { contact } from "../../data/contact";
import { siteContent } from "../../data/siteContent";

export default function ContactSection({
	badge = "Start a Conversation",
	title = siteContent.finalCtaTitle,
	text = siteContent.finalCtaText,
	ctaPrimary = siteContent.ctaPrimary,
	ctaSecondary = null,
}) {
	return (
		<section className="section" id="contact">
			<div className="container">
				<motion.div
					className="card contact-cta"
					style={{ padding: 52 }}
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.55, ease: "easeOut" }}
				>
					<span className="badge" style={{ marginBottom: 16, display: "inline-flex" }}>{badge}</span>
					<h2 className="section-title" style={{ marginBottom: 14 }}>
						{title}
					</h2>
					<p className="section-text" style={{ marginBottom: 32, maxWidth: 520 }}>
						{text}
					</p>
					<div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
						<Link className="btn btn-primary" to="/contact">{ctaPrimary}</Link>
						<a className="btn btn-secondary" href={ctaSecondary || contact.emailHref}>{ctaSecondary || contact.email}</a>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
