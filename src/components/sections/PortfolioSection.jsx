import { motion } from "framer-motion";
import { portfolioItems } from "../../data/portfolio";

export default function PortfolioSection() {
	return (
		<section className="section" id="portfolio">
			<div className="container">
				<div className="section-intro">
					<span className="badge" style={{ marginBottom: 14, display: "inline-flex" }}>Selected Work</span>
					<h2 className="section-title">A curated selection of event productions.</h2>
					<p className="section-text" style={{ marginTop: 0 }}>
						Premium event concepts shaped by strategy, creative direction, and precise execution.
					</p>
				</div>

				<div className="grid-3">
					{portfolioItems.map((item, index) => (
						<motion.article
							key={item.id}
							className="card portfolio-card"
							style={{ overflow: "hidden", position: "relative" }}
							initial={{ opacity: 0, y: 18 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.3 }}
							transition={{ duration: 0.45, delay: 0.05 * index, ease: "easeOut" }}
						>
							<img
								src={item.image}
								alt={item.description || item.title}
								style={{ width: "100%", height: 230, objectFit: "cover" }}
							/>
							<div className="portfolio-overlay" style={{ padding: 22 }}>
								<div className="portfolio-label" style={{ marginBottom: 6 }}>{item.category}</div>
								<h3 style={{ margin: "0 0 4px", color: "white" }}>{item.title}</h3>
								<span style={{ fontSize: ".78rem", color: "rgba(255,255,255,0.6)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>{item.tag}</span>
							</div>
						</motion.article>
					))}
				</div>
			</div>
		</section>
	);
}
