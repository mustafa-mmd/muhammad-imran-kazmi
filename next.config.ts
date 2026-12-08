import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/api/cv": ["./public/**/*"],
  },
};

export default nextConfig;
