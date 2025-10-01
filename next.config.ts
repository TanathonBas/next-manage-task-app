import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'uwbunriotverpufmhmpa.supabase.co',
        port: '',
        pathname: '/**',
      }
    ]
  },
};

export default nextConfig;
