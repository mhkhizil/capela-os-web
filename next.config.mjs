/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
     unoptimized:true,
    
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
