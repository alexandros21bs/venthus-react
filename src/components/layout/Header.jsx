import { Link, NavLink } from "react-router-dom";
import { siteContent } from "../../data/siteContent";

export default function Header() {
	return (
		<header style={{ position: "sticky", top: 0, zIndex: 40 }}>
			<div
				style={{
					backdropFilter: "blur(14px)",
					background: "rgba(238, 245, 251, 0.8)",
					borderBottom: "1px solid rgba(10, 26, 47, 0.1)",
					boxShadow: "0 6px 24px rgba(10, 26, 47, 0.04)",
				}}
			>
				<div
					className="container"
					style={{
						minHeight: 84,
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: 16,
					}}
				>
					<div style={{ display: "grid" }}>
						<Link to="/" style={{ display: "grid", gap: 1 }}>
							<strong style={{ fontSize: "1.15rem", letterSpacing: "-0.03em", color: "var(--color-primary)" }}>
								{siteContent.brandName}
							</strong>
							<span style={{ fontSize: ".8rem", color: "var(--color-text-soft)" }}>{siteContent.tagline}</span>
						</Link>
					</div>

					<div className="header-nav-wrap">
						<nav className="header-nav" style={{ color: "var(--color-text-soft)", fontWeight: 600 }}>
							<NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link is-active" : "nav-link")}>Home</NavLink>
							<NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link is-active" : "nav-link")}>About</NavLink>
							<NavLink to="/services" className={({ isActive }) => (isActive ? "nav-link is-active" : "nav-link")}>Services</NavLink>
							<NavLink to="/portfolio" className={({ isActive }) => (isActive ? "nav-link is-active" : "nav-link")}>Portfolio</NavLink>
							<NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link is-active" : "nav-link")}>Contact</NavLink>
						</nav>
						<Link className="btn btn-primary header-cta" to="/contact">
							{siteContent.ctaPrimary}
						</Link>
					</div>
				</div>
			</div>
		</header>
	);
}
