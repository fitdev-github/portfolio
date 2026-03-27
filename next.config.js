module.exports = {
  reactStrictMode: true,
  i18n: {
    locales: ["en", "th"],
    defaultLocale: "en",
    localeDetection: false,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.datocms-assets.com",
        port: "",
        pathname: "/104989/**",
      },
    ],
  },
};
