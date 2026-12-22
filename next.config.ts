import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: import.meta.dirname },
  // Addresses from the first version of the site
  redirects: async () =>
    Object.entries({
      "/index.html": "/",
      "/shop.html": "/shop",
      "/sproduct.html": "/shop",
      "/blog.html": "/journal",
      "/about.html": "/about",
      "/contact.html": "/contact",
      "/cart.html": "/basket",
    }).map(([source, destination]) => ({ source, destination, permanent: true })),
};

export default nextConfig;
