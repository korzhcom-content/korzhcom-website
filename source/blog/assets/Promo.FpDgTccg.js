import { d as createAstro, c as createComponent, m as maybeRenderHead, b as addAttribute, a as renderTemplate } from './astro/server.ipE0o0jS.js';
import 'piccolore';
import 'clsx';
import { u as url } from './posts.CPi5Xvl-.js';

// Product promos. Plain JS so the rehype plugin (inline promo in the article) and the
// Astro components read the same data. Every link gets UTM tags from promoUrl().
//
// Slots: "rail" (desktop right column), "inline" (after the introduction, below 1080px),
// "next-steps" (end of the article), "list" (wide card on the list pages).

const defaultProduct = "easyquery";

const promos = {
    easyquery: {
        id: "eq-try",
        product: "EasyQuery",
        mark: "EQ",
        headline: "Let users build their own queries, inside your app",
        body: "Visual query builder for ASP.NET Core on your own DbContext and permissions.",
        inlineTitle: "EasyQuery: a visual query builder for .NET",
        inlineBody: "Free trial key on first run. Live demos, no sign-up.",
        image: "promo-easyquery.png",
        cta: "Start a free trial",
        url: "https://korzh.com/easyquery",
        secondary: { label: "or see the live demo", url: "https://demo.korzh.com/advanced-search" },
        nextSteps: {
            title: "Try it on your own data",
            body: "Pick the way that suits you.",
            items: [
                { title: "See it live", text: "Demos on a sample database, no sign-up.", url: "https://demo.korzh.com/advanced-search" },
                { title: "Run a sample", text: "One sample repository per platform, on GitHub.", url: "https://github.com/easyquery" },
                { title: "Start a free trial", text: "A trial key on the first run of your app.", url: "https://korzh.com/easyquery", primary: true },
            ],
        },
    },
    localizer: {
        id: "loc-intro",
        product: "Localizer",
        mark: "L",
        headline: "Make your Delphi app multilingual",
        body: "Wizards and components for Delphi and C++Builder: translate forms, resource strings and VCL messages, and add languages without recompiling.",
        inlineTitle: "Localizer: a localization toolkit for Delphi",
        inlineBody: "Delphi and C++Builder, from version 6 to the latest.",
        cta: "Learn about Localizer",
        url: "https://korzh.com/localizer",
        secondary: { label: "or read the docs", url: "https://korzh.com/localizer/docs" },
        nextSteps: null,
    },
};

// The wide card on the list pages, chosen at build time (not rotated by a timer).
const listPromo = "localizer";

function promoFor(product) {
    return promos[product] || promos[defaultProduct];
}

function promoUrl(url, promoId, slot) {
    const u = new URL(url);
    u.searchParams.set("utm_source", "blog");
    u.searchParams.set("utm_medium", "promo");
    u.searchParams.set("utm_campaign", promoId);
    u.searchParams.set("utm_content", slot);
    return u.toString();
}

const $$Astro = createAstro("https://korzh.com");
const $$Promo = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Promo;
  const { product, variant } = Astro2.props;
  const p = promoFor(product);
  const slot = variant === "rail" ? "rail" : "list";
  return renderTemplate`${variant === "rail" ? renderTemplate`${maybeRenderHead()}<aside class="promo" aria-label="Product" data-pagefind-ignore${addAttribute(p.id, "data-promo")}${addAttribute(slot, "data-slot")}><span class="eyebrow">Our product</span><div class="product"><span class="mark">${p.mark}</span>${p.product}</div><h3>${p.headline}</h3><p>${p.body}</p>${p.image && renderTemplate`<div class="shot"><img${addAttribute(url(`/img/${p.image}`), "src")} alt="" loading="lazy" width="560" height="350"></div>`}<a class="btn btn-primary"${addAttribute(promoUrl(p.url, p.id, slot), "href")}>${p.cta}</a>${p.secondary && renderTemplate`<a class="more"${addAttribute(p.secondary.url, "href")}>${p.secondary.label}</a>`}</aside>` : renderTemplate`<aside class="promo-wide" aria-label="Product" data-pagefind-ignore${addAttribute(p.id, "data-promo")}${addAttribute(slot, "data-slot")}><div><span class="eyebrow">Our product</span><h3>${p.product}: ${p.headline.charAt(0).toLowerCase() + p.headline.slice(1)}</h3><p>${p.body}</p></div><div class="actions"><a class="btn btn-light"${addAttribute(promoUrl(p.url, p.id, slot), "href")}>${p.cta}</a></div></aside>`}`;
}, "/home/runner/work/korzhcom-blog/korzhcom-blog/src/components/Promo.astro", void 0);

export { $$Promo as $, promoUrl as a, listPromo as l, promoFor as p };
