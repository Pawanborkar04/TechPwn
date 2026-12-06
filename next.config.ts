import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const pagesBasePath =
  process.env.NEXT_PUBLIC_BASE_PATH ?? (isGithubPages ? "/TechPwn" : "");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  ...(isGithubPages
    ? {
        output: "export",
        basePath: pagesBasePath,
        trailingSlash: true,
        images: {
          unoptimized: true,
        },
      }
    : {}),
};

export default nextConfig;
