/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: "export",
  // async rewrites() {
  //   return {
  //     beforeFiles: [
  //       {
  //         source: "https://localhost:8000",
  //         destination: "http://13.251.167.3:8000/",
  //       },
  //     ],
  //   };
  // },
  reactStrictMode:true, //To avoid rerendering twice in development state, please set strict mode false
  async headers() {
    return [
      {
        // Routes this applies to
        source: "/api/(.*)",
        
        // Headers
        headers: [
          // Allow for specific domains to have access or * for all
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
            // DOES NOT WORK
            // value: process.env.ALLOWED_ORIGIN,
          },
          // Allows for specific methods accepted
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, POST, PUT, DELETE, OPTIONS",
          },
          // Allows for specific headers accepted (These are a few standard ones)
          {
            key: "Access-Control-Allow-Headers",
            value: "Content-Type",
          },
        ],
      },
    ];
  },
  images: {
    unoptimized: true,

    remotePatterns: [
      {
        protocol: "https",
        hostname: "tollgate-upload.s3.ap-southeast-1.amazonaws.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "gx-system-production.s3.ap-southeast-1.amazonaws.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "img.icons8.com",
        port: "",
      },
    ],
  },
};

export default nextConfig;
