const base = "/blog".replace(/\/$/, "");
function url(path = "/") {
  return base + (path.startsWith("/") ? path : "/" + path);
}
function absolute(path) {
  const site = "https://korzh.com".replace(/\/$/, "");
  const p = path.startsWith("http") ? path : site + (path.startsWith("/") ? path : "/" + path);
  return p.length > site.length + 1 ? p.replace(/\/$/, "") : p;
}

export { absolute as a, base as b, url as u };
