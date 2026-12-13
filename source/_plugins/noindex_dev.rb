# Keeps the dev site (Netlify site korzhcom-dev, served at netlify.korzh.com) out of search results by
# writing a Netlify _headers file into its build.
#
# It can't be a rule in netlify.toml: those apply on every site that builds this repository, so the rule
# would reach korzh.com with the next merge to main. Nor can it test Netlify's CONTEXT: dev is the
# production branch of its own site, so CONTEXT is "production" on both. Only an exact SITE_NAME adds the
# header; anything else, a missing variable included, leaves the site indexable.
Jekyll::Hooks.register :site, :post_write do |site|
  if ENV["SITE_NAME"] == "korzhcom-dev"
    File.binwrite(File.join(site.dest, "_headers"), "/*\n  X-Robots-Tag: noindex\n")
    Jekyll.logger.info "Headers:", "dev site, X-Robots-Tag: noindex on every page"
  end
end
