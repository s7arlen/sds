import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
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
            // Legacy WordPress URLs from sdscbsebantwal.in
            { source: "/about-us", destination: "/about", permanent: true },
            {
              source: "/about-us/manager",
              destination: "/about/manager",
              permanent: true,
            },
            {
              source: "/about-principal",
              destination: "/about/principal",
              permanent: true,
            },
            {
              source: "/about-chairman",
              destination: "/about/chairman",
              permanent: true,
            },
            {
              source: "/facility",
              destination: "/facilities",
              permanent: true,
            },
            {
              source: "/admission",
              destination: "/admissions",
              permanent: true,
            },
            { source: "/blog", destination: "/news", permanent: true },
            {
              source: "/testimonial",
              destination: "/testimonials",
              permanent: true,
            },
            { source: "/contact-us", destination: "/contact", permanent: true },
            {
              source: "/docs/:slug",
              destination: "/mandatory-details/:slug",
              permanent: true,
            },
          ];
        },
      }),
};

export default nextConfig;
