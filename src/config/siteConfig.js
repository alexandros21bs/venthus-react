const mode = import.meta.env.MODE;
const appEnv = import.meta.env.VITE_APP_ENV || mode;

const isStaging = appEnv === "staging";
const isProduction = appEnv === "production";
const isDevelopment = appEnv === "development";

const noindexFromEnv = import.meta.env.VITE_NOINDEX === "true";

export const siteConfig = {
  mode,
  appEnv,
  isDevelopment,
  isStaging,
  isProduction,
  siteLabel: import.meta.env.VITE_SITE_LABEL || (isProduction ? "Venthus" : `Venthus (${appEnv})`),
  siteUrl: import.meta.env.VITE_SITE_URL || "",
  noindex: noindexFromEnv || isStaging,
};

export function applyRuntimeMetaTags() {
  if (typeof document === "undefined") {
    return;
  }

  const robots = document.querySelector("meta[name='robots']") || document.createElement("meta");
  robots.setAttribute("name", "robots");
  robots.setAttribute("content", siteConfig.noindex ? "noindex, nofollow" : "index, follow");

  if (!robots.parentElement) {
    document.head.appendChild(robots);
  }
}
