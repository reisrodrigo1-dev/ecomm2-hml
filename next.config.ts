import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactStrictMode: process.env.NODE_ENV === "development",
	output: "standalone",
	  transpilePackages: ["@t3-oss/env-nextjs", "@t3-oss/env-core"],
	images: {
		qualities: [25, 50, 75, 100],
		remotePatterns: [
			{
				protocol: "https",
				hostname: "**meucurso.com.br*",
			},
			{
				protocol: "http",
				hostname: "**meucurso.com.br*",
			},
			{
				protocol: "https",
				hostname: "api.openpix.com.br",
			},
			{
				protocol: "https",
				hostname: "api.woovi.com"
			}
		],
	},
};

export default nextConfig;
