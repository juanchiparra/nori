import { defineConfig } from "astro/config";

export default defineConfig({
    site: "https://juanchiparra.github.io",
    base: "/nori/",
    i18n: {
        defaultLocale: "es",
        locales: ["es", "en"],
        routing: { prefixDefaultLocale: false },
    },
});
