import { NextResponse } from 'next/server';
const routes=new Set(['/','/login','/register','/pets','/booking','/review','/appointments','/staff','/health']);
export function proxy(request){
  const path=request.nextUrl.pathname;
  if(routes.has(path)||['/_next/','/api/','/assets/'].some(prefix=>path.startsWith(prefix)))return NextResponse.next();
  return new NextResponse('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Página não encontrada • Cuidado Pet</title><body><main><h1>Página não encontrada</h1><p>Este endereço não existe.</p><a href="/">Voltar ao início</a></main></body></html>',{status:404,headers:{'Content-Type':'text/html; charset=utf-8'}});
}
export const config={matcher:'/:path*'};
