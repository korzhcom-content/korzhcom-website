import { d as createAstro, c as createComponent, m as maybeRenderHead, b as addAttribute, a as renderTemplate, r as renderComponent } from './astro/server.ipE0o0jS.js';
import 'piccolore';
import { $ as $$PostCard } from './PostCard.CUTU_lrQ.js';
import { $ as $$Promo, l as listPromo } from './Promo.fnbGKhNz.js';
import 'clsx';
import { d as tagSlug, k as featuredTags, t as tagLabel } from './posts.DuAfjz1J.js';
import { u as url } from './url.DlLzNL6P.js';

const $$Astro$1 = createAstro("https://korzh.com");
const $$Pager = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Pager;
  const { current, total, root } = Astro2.props;
  const href = (n) => n === 1 ? root || "/" : `${root}/page/${n}`;
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  return renderTemplate`${total > 1 && renderTemplate`${maybeRenderHead()}<nav class="pager" aria-label="Pages">${current > 1 && renderTemplate`<a${addAttribute(href(current - 1), "href")} rel="prev">← Newer</a>`}${pages.map((n) => n === current ? renderTemplate`<span aria-current="page">${n}</span>` : renderTemplate`<a${addAttribute(href(n), "href")}>${n}</a>`)}${current < total && renderTemplate`<a${addAttribute(href(current + 1), "href")} rel="next">Older →</a>`}</nav>`}`;
}, "/home/runner/work/korzhcom-blog/korzhcom-blog/src/components/Pager.astro", void 0);

const $$Astro = createAstro("https://korzh.com");
const $$BlogList = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BlogList;
  const { posts, current, total, root, tagsInUse, activeTag, heading, intro, showFeatured } = Astro2.props;
  const inUse = new Set(tagsInUse.map(tagSlug));
  const chips = featuredTags.filter((t) => inUse.has(tagSlug(t)));
  if (activeTag && !chips.some((t) => tagSlug(t) === activeTag)) {
    const t = tagsInUse.find((x) => tagSlug(x) === activeTag);
    if (t) chips.push(t);
  }
  const featured = showFeatured ? posts[0] : void 0;
  const rest = showFeatured ? posts.slice(1) : posts;
  const firstRow = rest.slice(0, 3);
  const others = rest.slice(3);
  return renderTemplate`${maybeRenderHead()}<section class="blog-hero"> <div class="wrap"> <h1>${heading}</h1> <p>${intro}</p> <div class="hero-search" role="button" tabindex="0" data-search-open> <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg> <span>Search articles</span><kbd>Ctrl K</kbd> </div> </div> </section> <div class="wrap"> <nav class="tag-bar" aria-label="Topics"> <a class="chip"${addAttribute(url("/"), "href")}${addAttribute(!activeTag ? "true" : void 0, "aria-current")}>All</a> ${chips.map((t) => renderTemplate`<a class="chip"${addAttribute(url(`/tags/${tagSlug(t)}`), "href")}${addAttribute(activeTag === tagSlug(t) ? "true" : void 0, "aria-current")}>${tagLabel(t)}</a>`)} <a class="chip"${addAttribute(url("/tags"), "href")}>All topics</a> </nav> ${featured && renderTemplate`<div class="featured-wrap">${renderComponent($$result, "PostCard", $$PostCard, { "post": featured, "featured": true, "eager": true })}</div>`} <div class="section-head"> <h2>${featured ? "Latest articles" : current > 1 ? `Page ${current}` : "Articles"}</h2> <a${addAttribute(url("/rss.xml"), "href")}>RSS feed</a> </div> <div class="card-grid"> ${firstRow.map((p) => renderTemplate`${renderComponent($$result, "PostCard", $$PostCard, { "post": p })}`)} ${current === 1 && rest.length > 3 && renderTemplate`${renderComponent($$result, "Promo", $$Promo, { "product": listPromo, "variant": "wide" })}`} ${others.map((p) => renderTemplate`${renderComponent($$result, "PostCard", $$PostCard, { "post": p })}`)} </div> ${renderComponent($$result, "Pager", $$Pager, { "current": current, "total": total, "root": root })} </div>`;
}, "/home/runner/work/korzhcom-blog/korzhcom-blog/src/components/BlogList.astro", void 0);

export { $$BlogList as $ };
