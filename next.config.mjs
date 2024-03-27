/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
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
        hostname: "img.icons8.com",
        port: "",
      },
    ],
  },
};

export default nextConfig;
