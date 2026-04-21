import { useEffect } from "react";

/**
 * Sets document.title for the current page.
 * @param {string} pageTitle - Page-specific title (e.g. "About", "Services")
 */
export function usePageTitle(pageTitle) {
	useEffect(() => {
		const prev = document.title;
		document.title = pageTitle
			? `${pageTitle} — Venthus`
			: "Venthus — Premium Event Management & Creative Direction";
		return () => {
			document.title = prev;
		};
	}, [pageTitle]);
}
