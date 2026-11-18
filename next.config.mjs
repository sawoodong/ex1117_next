/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  async rewrites(){
    return[
      {
        source: "/api/:path*",
        destination: "http://3.27.152.246:8000/:path*"
      }
    ]
  }
};

export default nextConfig;
