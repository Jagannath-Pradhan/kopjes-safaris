/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Add the host your admin panel uploads to (Cloudinary is already listed).
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
};

export default nextConfig;
