import type { NextConfig } from "next";

// Ancienne copie du back-office (koji-admin-three.vercel.app), remplacée par
// admin.getkoji.io. Tout est renvoyé vers getkoji.io ; l'ancienne politique de
// confidentialité déclarée aux stores pointe vers celle du site.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/policy", destination: "https://getkoji.io/legal/confidentialite", permanent: true },
      { source: "/:path*", destination: "https://getkoji.io/", permanent: true },
    ];
  },
};

export default nextConfig;
