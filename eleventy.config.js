import { feedPlugin } from "@11ty/eleventy-plugin-rss";

export default function (eleventyConfig) {
  // Copied as they are, never run through a template engine.
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/**/img/**");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/favicon.ico");
  // Miqat's page: its styles and sky script, and adhan-js (the prayer-time
  // library, MIT) straight from npm, so the version is pinned in package.json.
  eleventyConfig.addPassthroughCopy("src/miqat/assets");
  eleventyConfig.addPassthroughCopy("src/thaqib/assets");
  eleventyConfig.addPassthroughCopy("src/thaqib/img");
  // Aan's page: its styles, its sample day, and Readex Pro (OFL), the type it's set in.
  eleventyConfig.addPassthroughCopy("src/aan/assets");
  eleventyConfig.addPassthroughCopy({ "node_modules/adhan/lib/bundles/adhan.umd.min.js": "miqat/assets/adhan.min.js" });
  eleventyConfig.addPassthroughCopy("src/site.webmanifest");
  eleventyConfig.addPassthroughCopy("src/draw/*.{css,js}");
  // Pictures for the apps' social posts, which Buffer downloads from here. Nothing on the site links to them.
  eleventyConfig.addPassthroughCopy("src/social");

  // Tiqan's page keeps its own hand-made design (src/tiqan/index.njk); its
  // images sit beside it.
  eleventyConfig.addPassthroughCopy("src/tiqan/*.{jpg,png,svg}");

  // Blog posts: Markdown files in src/blog/posts. A post marked `draft: true`
  // is left out of the site entirely.
  eleventyConfig.addPreprocessor("drafts", "md", (data) => {
    if (data.draft) return false;
  });
  eleventyConfig.addCollection("posts", (collection) =>
    collection.getFilteredByGlob("src/blog/posts/*.md").reverse()
  );

  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/blog/feed.xml",
    collection: { name: "posts", limit: 20 },
    metadata: {
      language: "en",
      title: "Lunabit Labs Blog",
      subtitle: "Notes from an independent app studio in Bahrain.",
      base: "https://lunabitlabs.com/",
      author: { name: "Lunabit Labs" },
    },
  });

  eleventyConfig.addFilter("readableDate", (date) =>
    new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date)
  );
  eleventyConfig.addFilter("isoDate", (date) => date.toISOString().slice(0, 10));
  eleventyConfig.addFilter("appBySlug", (apps, slug) => apps.find((app) => app.slug === slug));
  // An app's page in the reader's language: its Arabic page ("arPage" in apps.json) on Arabic pages, if it has one.
  eleventyConfig.addFilter("appUrl", (app, lang) => (lang === "ar" && app.arPage) || `/${app.slug}/`);
  // The home page lists "live" apps (on the App Store) apart from "soon" ones (in the lab).
  eleventyConfig.addFilter("byStatus", (apps, status) => apps.filter((app) => app.status === status));
  // The footers list the apps alphabetically, by the name the reader sees: the Latin name in English, the
  // Arabic name (or the Latin one if the app has none) in Arabic, in each language's own order.
  eleventyConfig.addFilter("alphabetical", (apps, lang) => {
    const name = (app) => (lang === "ar" && app.arabicName) || app.name;
    const order = new Intl.Collator(lang === "ar" ? "ar" : "en");
    return [...apps].sort((a, b) => order.compare(name(a), name(b)));
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
