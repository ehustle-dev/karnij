import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        weddings: resolve(__dirname, "weddings.html"),
        parties: resolve(__dirname, "parties.html"),
        corporate: resolve(__dirname, "corporate.html"),
        about: resolve(__dirname, "about.html"),
        questions: resolve(__dirname, "questions.html"),
        quote: resolve(__dirname, "quote.html"),
        privacy: resolve(__dirname, "privacy.html"),
        notFound: resolve(__dirname, "404.html"),
        services: resolve(__dirname, "services.html"),
        contact: resolve(__dirname, "contact.html"),
      },
    },
  },
});
