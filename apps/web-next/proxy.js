import { NextResponse } from 'next/server';
const routes=new Set(['/','/login','/register','/pets','/booking','/review','/appointments','/staff','/health']);
export function proxy(request){
  const path=request.nextUrl.pathname;
  if(['/_next/','/api/','/assets/'].some(prefix=>path.startsWith(prefix)))return NextResponse.next();
  if(routes.has(path)){
    const nonce=Buffer.from(crypto.randomUUID()).toString('base64');
    const csp=`default-src 'self'; script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${process.env.NODE_ENV==='development'?" 'unsafe-eval'":''}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`;
    const headers=new Headers(request.headers);headers.set('x-nonce',nonce);headers.set('Content-Security-Policy',csp);
    const response=NextResponse.next({request:{headers}});response.headers.set('Content-Security-Policy',csp);response.headers.set('X-Content-Type-Options','nosniff');response.headers.set('Referrer-Policy','strict-origin-when-cross-origin');response.headers.set('Permissions-Policy','camera=(), microphone=(), geolocation=()');response.headers.set('X-Frame-Options','DENY');if(request.nextUrl.protocol==='https:')response.headers.set('Strict-Transport-Security','max-age=31536000; includeSubDomains');return response;
  }
  return new NextResponse('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Página não encontrada • Cuidado Pet</title><body><main><h1>Página não encontrada</h1><p>Este endereço não existe.</p><a href="/">Voltar ao início</a></main></body></html>',{status:404,headers:{'Content-Type':'text/html; charset=utf-8'}});
}
export const config={matcher:'/:path*'};
