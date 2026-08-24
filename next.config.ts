import type { NextConfig } from "next";

const isGithubActions = process.env.GITHUB_ACTIONS || false;
let repoName = "";

if (isGithubActions) {
  const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] || "";
  repoName = repo && !repo.endsWith(".github.io") ? `/${repo}` : "";
}

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || repoName,
  trailingSlash: fontTrailingSlash(),
};

function fontTrailingSlash() {
  return true;
}

export default nextConfig;
