import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  ...(isGithubPages
    ? {
        output: "export",
        trailingSlash: true,
        basePath: "/sds",
      }
    : {
        async redirects() {
          const pages = [
            "about",
            "academics",
            "admissions",
            "careers",
            "contact",
            "facilities",
            "gallery",
            "news",
            "parent-login",
            "testimonials",
          ];
          return [
            { source: "/index.html", destination: "/", permanent: true },
            ...pages.map((page) => ({
              source: `/${page}.html`,
              destination: `/${page}`,
              permanent: true,
            })),
          ];
        },
      }),
};

export default nextConfig;
