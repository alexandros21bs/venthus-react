import { motion } from "framer-motion";
import { CalendarClock, Clapperboard, Gem, Palette, Users, Zap } from "lucide-react";
import { services } from "../../data/services";

const iconMap = {
	CalendarClock,
	Clapperboard,
	Palette,
	Users,
	Zap,
	Gem,
};

export default function ServicesSection() {
	return (
		<section className="section" id="services">
			<div className="container">
				<div className="section-intro">
					<span className="badge" style={{ marginBottom: 14, display: "inline-flex" }}>Core Services</span>
					<h2 className="section-title">Full-spectrum services for high-end event outcomes.</h2>
					<p className="section-text" style={{ marginTop: 0 }}>
						From strategic planning and creative direction to production execution — every service is designed to keep your event premium, structured, and memorable.
					</p>
				</div>

				<div className="grid-3">
					{services.map((item, index) => {
						const Icon = iconMap[item.icon] || CalendarClock;
						return (
						<motion.article
							key={item.id}
							className="card service-card"
							style={{ padding: 28 }}
							initial={{ opacity: 0, y: 18 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.35 }}
							transition={{ duration: 0.45, delay: 0.06 * index, ease: "easeOut" }}
						>
							<div className="chip-icon"><Icon size={18} /></div>
							<h3 style={{ marginTop: 14, marginBottom: 10, fontSize: "1.12rem" }}>{item.title}</h3>
							<p style={{ margin: 0, lineHeight: 1.7, color: "var(--color-text-soft)" }}>
								{item.text}
							</p>
						</motion.article>
						);
					})}
				</div>
			</div>
		</section>
	);
}
