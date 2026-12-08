import { d as createAstro, c as createComponent, m as maybeRenderHead, b as addAttribute, r as renderComponent, a as renderTemplate } from './astro/server.ipE0o0jS.js';
import 'piccolore';
import { $ as $$Image } from './astro_assets.BA63ouGT.js';
import { p as postUrl, o as tileClass, t as tagLabel, i as isoDate, f as formatDate, c as readingMinutes } from './posts.CZ90Sv2B.js';

const $$Astro = createAstro("https://korzh.com");
const $$PostCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$PostCard;
  const { post, featured = false, eager = false } = Astro2.props;
  const d = post.data;
  const tags = d.tags.slice(0, featured ? 3 : 2);
  const Heading = featured ? "h2" : "h3";
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(featured ? "featured" : "card", "class")}${addAttribute(postUrl(post), "href")}> <div class="cover"> ${d.image ? renderTemplate`${renderComponent($$result, "Image", $$Image, { "src": d.image, "alt": "", "widths": featured ? [640, 960, 1280] : [400, 640, 800], "sizes": featured ? "(max-width: 860px) 100vw, 640px" : "(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 380px", "loading": eager ? "eager" : "lazy", "fetchpriority": eager ? "high" : "auto" })}` : renderTemplate`<div${addAttribute(`cover-gen ${tileClass(d.tags)}`, "class")}><span>${tagLabel(d.tags[0] || "Korzh.com")}</span></div>`} </div> <div class="body"> ${featured && renderTemplate`<span class="badge">Latest</span>`} ${tags.length > 0 && renderTemplate`<div class="tags">${tags.map((t) => renderTemplate`<span class="tag">${tagLabel(t)}</span>`)}</div>`} ${renderComponent($$result, "Heading", Heading, {}, { "default": ($$result2) => renderTemplate`${d.title}` })} <p>${d.description}</p> <div class="meta"><time${addAttribute(isoDate(d.date), "datetime")}>${formatDate(d.date)}</time><span class="dot"></span><span>${readingMinutes(post)} min read</span></div> </div> </a>`;
}, "/home/runner/work/korzhcom-blog/korzhcom-blog/src/components/PostCard.astro", void 0);

export { $$PostCard as $ };
