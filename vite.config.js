// The homepage has a single bundle and can also run directly from disk.
export default {
  base: "./",
  build: { modulePreload: false },
  plugins: [
    {
      name: "offline-entry",
      apply: "build",
      transformIndexHtml(html) {
        return html
          .replace('type="module" crossorigin', "defer")
          .replaceAll(" crossorigin ", " ");
      },
    },
  ],
};
