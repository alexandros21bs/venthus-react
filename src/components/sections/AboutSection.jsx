import { motion } from "framer-motion";
import { siteContent } from "../../data/siteContent";

export default function AboutSection() {
	return (
		<section className="section" id="about">
			<div className="container grid-2" style={{ alignItems: "center", gap: 36 }}>
				<motion.div
					initial={{ opacity: 0, y: 24 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.55, ease: "easeOut" }}
				>
					<span className="badge" style={{ marginBottom: 14, display: "inline-flex" }}>Who We Are</span>
					<h2 className="section-title" style={{ fontSize: "clamp(2rem, 3vw, 3rem)", marginBottom: 14 }}>
						{siteContent.aboutTitle}
					</h2>
					<p className="section-text" style={{ marginTop: 0, marginBottom: 12 }}>
						{siteContent.aboutSummary}
					</p>
					<p className="section-text" style={{ margin: 0 }}>
					{siteContent.aboutStatement}
					</p>
				</motion.div>
				<motion.div
					initial={{ opacity: 0, y: 24 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
				>
					<img
						src="/assets/placeholders/about-team.jpg"
						alt="Venthus event management team at work"
						style={{ borderRadius: 24, minHeight: 420, objectFit: "cover", width: "100%" }}
					/>
				</motion.div>
			</div>
		</section>
	);
}
