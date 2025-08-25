export default {
  // Config options...
  // Server-side render by default, to enable SPA mode set this to `false`
  ssr: true,
  async prerender() {
    const products = [1, 2, 3, 4, 5]; // all your products
    return products.map((p) => `/products/${p}`);
  },
};
