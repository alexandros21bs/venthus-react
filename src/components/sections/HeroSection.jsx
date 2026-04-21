import { motion } from "framer-motion";
import { ArrowRight, CalendarClock, Trophy, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { siteContent } from "../../data/siteContent";

const trustIcons = [Trophy, Users, CalendarClock];

export default function HeroSection() {
	return (
		<section className="section hero-shell">
			<div className="container">
				<motion.div
					initial={{ opacity: 0, y: 26 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.4 }}
					transition={{ duration: 0.65, ease: "easeOut" }}
					className="card hero-main"
					style={{
						padding: "42px",
						display: "grid",
						gridTemplateColumns: "1.15fr 0.85fr",
						gap: "28px",
						alignItems: "center",
						overflow: "hidden",
					}}
				>
					<div>
						<span
							className="badge"
							style={{
								display: "inline-flex",
								alignItems: "center",
								gap: 8,
								marginBottom: 18,
								padding: "10px 16px",
								borderRadius: 999,
								background: "rgba(46, 123, 207, 0.14)",
								color: "var(--color-secondary)",
								fontWeight: 700,
								fontSize: ".95rem",
							}}
						>
							<CalendarClock size={16} />
							{siteContent.tagline}
						</span>

						<h1 className="section-title" style={{ maxWidth: 740 }}>
							{siteContent.heroTitle}
						</h1>

						<p className="section-text">
							{siteContent.heroText}
						</p>

						<div style={{ display: "flex", gap: 14, marginTop: 28, flexWrap: "wrap" }}>
							<Link className="btn btn-primary" to="/contact">
								{siteContent.ctaPrimary} <ArrowRight size={18} />
							</Link>
							<Link className="btn btn-secondary" to="/portfolio">{siteContent.ctaSecondary}</Link>
						</div>
					</div>

					<div className="hero-image-wrap">
						<img
							src="/assets/placeholders/hero-event.jpg"
							alt="Venthus premium event production"
							style={{
								width: "100%",
								height: "100%",
								minHeight: 420,
								objectFit: "cover",
								borderRadius: 24,
							}}
						/>
					</div>
				</motion.div>

				<div className="hero-trust-grid">
					{siteContent.trustStats.map((item, index) => {
						const Icon = trustIcons[index] || Trophy;
						return (
						<motion.article
							key={item.label}
							className="card"
							initial={{ opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.4 }}
							transition={{ duration: 0.45, delay: 0.05 * index, ease: "easeOut" }}
							style={{ padding: 20 }}
						>
							<div className="chip-icon"><Icon size={18} /></div>
							<h3 style={{ margin: "12px 0 6px", fontSize: "1.05rem" }}>{item.value} {item.label}</h3>
							<p style={{ margin: 0, color: "var(--color-text-soft)" }}>{item.sub}</p>
						</motion.article>
						);
					})}
				</div>
			</div>
		</section>
	);
}
