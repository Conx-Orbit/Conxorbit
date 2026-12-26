// Standalone tools share the site's React navbar without mounting the rest of
// the app. CRA exposes the current (hashed) CSS and JS names in its manifest.
(async () => {
  const host = document.getElementById("tool-navbar");
  if (!host) return;
  try {
    const response = await fetch("/asset-manifest.json", { cache: "no-cache" });
    if (!response.ok) throw new Error("Site assets unavailable");
    const { entrypoints } = await response.json();
    const files = entrypoints.map(path => new URL(path, location.origin + "/"))
      .filter(url => url.origin === location.origin && url.pathname.startsWith("/static/"));
    if (!files.some(url => url.pathname.endsWith(".js"))) throw new Error("Missing entrypoint");
    for (const file of files) {
      if (file.pathname.endsWith(".css")) {
        const style = document.createElement("link");
        style.rel = "stylesheet";
        style.href = file.href;
        document.head.appendChild(style);
      }
      if (file.pathname.endsWith(".js")) {
        const script = document.createElement("script");
        script.src = file.href;
        script.async = false;
        document.head.appendChild(script);
      }
    }
  } catch {
    // Keep the static navigation links available offline or during deployment.
    host.dataset.fallback = "true";
  }
})();
