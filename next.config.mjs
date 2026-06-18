/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.hakjisa.co.kr" },
    ],
  },
};

export default nextConfig;
