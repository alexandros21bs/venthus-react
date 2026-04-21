import { Link } from "react-router-dom";
import { siteContent } from "../../data/siteContent";
import { contact } from "../../data/contact";

export default function Footer() {
	return (
		<footer style={{ padding: "48px 0 40px", color: "var(--color-text-soft)" }}>
			<div
				className="container"
				style={{
					borderTop: "1px solid rgba(10, 26, 47, 0.1)",
					paddingTop: 32,
					display: "flex",
					justifyContent: "space-between",
					gap: 28,
					flexWrap: "wrap",
					alignItems: "flex-start",
				}}
			>
				<div style={{ display: "grid", gap: 8, maxWidth: 300 }}>
					<strong style={{ fontSize: "1.05rem", color: "var(--color-primary)", letterSpacing: "-0.02em" }}>
						{siteContent.brandName}
					</strong>
					<p style={{ margin: "0 0 2px", fontSize: ".82rem", fontWeight: 600, color: "var(--color-secondary)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
						{siteContent.footerBrandLine}
					</p>
					<p style={{ margin: 0, lineHeight: 1.6 }}>{siteContent.footerShortStatement}</p>
					<a
						href={contact.emailHref}
						style={{ color: "var(--color-accent)", fontWeight: 600, textDecoration: "none", marginTop: 4 }}
					>
						{contact.email}
					</a>
				</div>

				<div style={{ display: "grid", gap: 10 }}>
					<div style={{ fontSize: ".8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-primary)" }}>Navigation</div>
					<div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
						<Link to="/about">About</Link>
						<Link to="/services">Services</Link>
						<Link to="/portfolio">Portfolio</Link>
						<Link to="/contact">Contact</Link>
					</div>
				</div>

				<div style={{ display: "grid", gap: 10 }}>
					<div style={{ fontSize: ".8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-primary)" }}>Work With Us</div>
					<div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
						<Link to="/contact">{siteContent.ctaPrimary}</Link>
						<Link to="/contact">{contact.consultationLabel}</Link>
						<Link to="/contact">{siteContent.ctaProject}</Link>
					</div>
				</div>
			</div>

			<div className="container" style={{ marginTop: 28, paddingTop: 16, borderTop: "1px solid rgba(10, 26, 47, 0.07)", fontSize: ".8rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
				<span>&copy; {new Date().getFullYear()} {siteContent.brandName}. All rights reserved.</span>
				<span>{contact.location}</span>
			</div>
		</footer>
	);
}
