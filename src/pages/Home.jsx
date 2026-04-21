import { usePageTitle } from "../hooks/usePageTitle";
import HeroSection from "../components/sections/HeroSection";
import AboutSection from "../components/sections/AboutSection";
import ServicesSection from "../components/sections/ServicesSection";
import PortfolioSection from "../components/sections/PortfolioSection";
import ProcessSection from "../components/sections/ProcessSection";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import ContactSection from "../components/sections/ContactSection";

export default function Home() {
	usePageTitle(null);
	return (
		<>
			<HeroSection />
			<AboutSection />
			<ServicesSection />
			<ProcessSection />
			<PortfolioSection />
			<TestimonialsSection />
			<ContactSection />
		</>
	);
}
