import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactStrictMode: process.env.NODE_ENV === "development",
	output: "standalone",
	  transpilePackages: ["@t3-oss/env-nextjs", "@t3-oss/env-core", 'firebase-admin'],
	images: {
		qualities: [25, 50, 75, 100],
	  localPatterns: [
   
	  {
    pathname: "/**", // rotas locais sem query string (public/)
  },
  {
    pathname: "/**",
    search: "**",    // rotas locais com query string (/api/...)
  },
    ],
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
			},
            {
                protocol: "http",
                hostname: "rx6o9uqaiwhcaijy.public.blob.vercel-storage.com**",
            },
			
	
		],
	},
};

export default nextConfig;
