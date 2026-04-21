import { motion } from "framer-motion";
import { testimonials } from "../../data/testimonials";

export default function TestimonialsSection() {
	return (
		<section className="section">
			<div className="container">
				<div className="section-intro">
					<span className="badge" style={{ marginBottom: 14, display: "inline-flex" }}>Client Stories</span>
					<h2 className="section-title">Trusted by brands that expect precision and elegance.</h2>
				</div>
				<div className="grid-3">
					{testimonials.map((item, index) => (
						<motion.article
							key={item.id}
							className="card testimonial-card"
							style={{ padding: 28, display: "grid", gridTemplateRows: "auto 1fr auto" }}
							initial={{ opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.3 }}
							transition={{ duration: 0.45, delay: 0.06 * index, ease: "easeOut" }}
						>
							<div className="testimonial-quote">&ldquo;</div>
							<p style={{ margin: "0 0 22px", lineHeight: 1.8, color: "var(--color-text-soft)" }}>
								{item.text}
							</p>
							<div style={{ display: "flex", alignItems: "center", gap: 12, borderTop: "1px solid rgba(10,26,47,0.07)", paddingTop: 16 }}>
								<div
									style={{
										width: 38,
										height: 38,
										borderRadius: 999,
										background: "linear-gradient(135deg, var(--color-secondary), var(--color-accent))",
										display: "grid",
										placeItems: "center",
										color: "white",
										fontWeight: 700,
										fontSize: ".85rem",
										flexShrink: 0,
									}}
								>
									{item.name.charAt(0)}
								</div>
								<div>
									<strong style={{ display: "block", fontSize: ".92rem" }}>{item.name}</strong>
									<span style={{ color: "var(--color-text-soft)", fontSize: ".82rem" }}>{item.role}</span>
								</div>
							</div>
						</motion.article>
					))}
				</div>
			</div>
		</section>
	);
}
