import { motion } from "framer-motion";

const steps = [
	{
		title: "Discovery & Brief",
		text: "We align on your objectives, audience profile, and experience vision before any production or creative decision is made.",
	},
	{
		title: "Creative Direction",
		text: "Concept, visual language, mood, and spatial narrative are developed into a coherent and premium event identity.",
	},
	{
		title: "Production Planning",
		text: "Timelines, vendors, and operational structure are locked in with clarity — so execution is smooth and predictable.",
	},
	{
		title: "Execution & Delivery",
		text: "On-site coordination, live quality control, and production oversight guarantee the event performs to the highest standard.",
	},
];

export default function ProcessSection() {
	return (
		<section className="section">
			<div className="container">
				<div className="section-intro">
					<span className="badge" style={{ marginBottom: 14, display: "inline-flex" }}>How We Work</span>
					<h2 className="section-title">A clear system behind every premium event.</h2>
					<p className="section-text" style={{ marginTop: 0 }}>Four structured stages — each designed to maintain creative quality and operational control throughout.</p>
				</div>
				<div className="grid-2">
					{steps.map((step, index) => (
						<motion.div
							key={step.title}
							className="card process-card"
							style={{ padding: 32 }}
							initial={{ opacity: 0, y: 16 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.35 }}
							transition={{ duration: 0.45, delay: 0.05 * index, ease: "easeOut" }}
						>
							<div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
								<span
									style={{
										width: 44,
										height: 44,
										borderRadius: 999,
										display: "grid",
										placeItems: "center",
										background: "linear-gradient(135deg, rgba(46,123,207,0.18), rgba(18,58,99,0.12))",
										color: "var(--color-secondary)",
										fontWeight: 800,
										fontSize: ".95rem",
										flexShrink: 0,
									}}
								>
									0{index + 1}
								</span>
								<span style={{ fontSize: ".8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-text-soft)" }}>Phase {index + 1}</span>
							</div>
							<h3 style={{ margin: "0 0 10px", fontSize: "1.15rem" }}>{step.title}</h3>
							<p style={{ margin: 0, lineHeight: 1.75, color: "var(--color-text-soft)" }}>{step.text}</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
