/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  
  // Ant Design 최적화
  transpilePackages: ['antd', '@ant-design/icons'],
  
  // Next.js 14 설정
  swcMinify: true,
};

module.exports = nextConfig;

