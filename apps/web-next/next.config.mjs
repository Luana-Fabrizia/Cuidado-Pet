import { resolve,dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const apiOrigin=process.env.API_ORIGIN||'http://127.0.0.1:3001';
export default {
  poweredByHeader:false,
  output:'standalone',
  outputFileTracingRoot:resolve(dirname(fileURLToPath(import.meta.url)),'../..'),
  async rewrites(){return [{source:'/api/:path*',destination:`${apiOrigin}/api/:path*`},{source:'/assets/:path*',destination:`${apiOrigin}/assets/:path*`}];}
};
