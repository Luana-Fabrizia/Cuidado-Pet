import express from 'express';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openDatabase } from './db.mjs';
import { digest, ensure, HttpError } from './domain.mjs';
import { routes } from './routes.mjs';
import { installSecurity } from './shared/security.mjs';
import { validate } from './shared/validation.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../../..');
export function createApp({databasePath=process.env.DATABASE_PATH||resolve(root,'data/cuidado-pet.sqlite'),secureCookies=process.env.NODE_ENV==='production',webOrigin=process.env.WEB_ORIGIN,logRequests=process.env.NODE_ENV==='production',authLimit=30,apiLimit=300,trustProxy=process.env.TRUST_PROXY||'loopback'}={}){
  const db=openDatabase(databasePath),app=express(),cookieOptions={httpOnly:true,sameSite:'lax',secure:secureCookies,path:'/'};
  app.disable('x-powered-by');
  installSecurity(app,{logRequests,authLimit,apiLimit,trustProxy});
  app.use(express.json({limit:'16kb'}));
  app.use('/api',(req,res,next)=>{
    res.set('Cache-Control','no-store');
    if(!['GET','HEAD','OPTIONS'].includes(req.method)){
      if(!req.is('application/json')||req.get('X-Requested-With')!=='CuidadoPet')return next(new HttpError(403,'Requisição não permitida.'));
      const origin=req.get('Origin');if(origin&&![`${req.protocol}://${req.get('Host')}`,webOrigin].includes(origin))return next(new HttpError(403,'Origem não permitida.'));
      if(!req.body||Array.isArray(req.body))return next(new HttpError(400,'Envie um objeto JSON válido.'));
    }
    const token=req.headers.cookie?.split(';').map(s=>s.trim()).find(s=>s.startsWith('cp_session='))?.slice(11);
    if(token&&/^[a-f0-9]{64}$/.test(token)){req.tokenHash=digest(token);req.user=db.prepare('SELECT u.* FROM users u JOIN sessions s ON s.user_id=u.id WHERE s.token_hash=? AND s.expires_at>?').get(req.tokenHash,Date.now());}
    next();
  });
  app.get('/health',(_req,res)=>{db.prepare('SELECT 1').get();res.json({status:'ok',service:'cuidado-pet-api'})});
  for(const route of routes)app[route.method](route.path,(req,_res,next)=>{try{if(route.access!=='public'){ensure(req.user,401,'Entre para continuar.');if(route.access!=='authenticated')ensure(req.user.role===route.access,403,'Você não tem permissão para esta ação.')}next()}catch(e){next(e)}},validate(route.schema),route.handler({db,cookieOptions}));
  app.use('/api',(_req,_res,next)=>next(new HttpError(404,'Recurso não encontrado.')));
  app.get('/assets/logo.png',(_req,res)=>res.sendFile(resolve(root,'LogoCuidadoPet.png')));
  app.use(express.static(resolve(root,'apps/web')));
  app.use((err,req,res,_next)=>{const status=err.status||500;if(status>=500)console.error(JSON.stringify({event:'internal_error',requestId:req.requestId,code:err.code||err.name}));res.status(status).json({error:{message:status>=500?'Não foi possível concluir a operação. Tente novamente.':err.type==='entity.parse.failed'?'JSON inválido.':err.message,requestId:req.requestId}})});
  return {app,db};
}
