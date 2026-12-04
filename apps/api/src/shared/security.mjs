import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { randomUUID } from 'node:crypto';
export function installSecurity(app,{logRequests=false,authLimit=30,apiLimit=300,trustProxy}={}){
  if(trustProxy)app.set('trust proxy',/^\d+$/.test(String(trustProxy))?Number(trustProxy):trustProxy);
  app.use((req,res,next)=>{
    req.requestId=randomUUID();res.set('X-Request-Id',req.requestId);const start=performance.now();
    if(logRequests)res.on('finish',()=>console.log(JSON.stringify({event:'http_request',requestId:req.requestId,method:req.method,route:req.route?.path||'unmatched',status:res.statusCode,durationMs:Math.round(performance.now()-start)})));
    next();
  });
  app.use(helmet({contentSecurityPolicy:{directives:{'script-src':["'self'"],'script-src-attr':["'none'"],'style-src':["'self'","'unsafe-inline'"],'upgrade-insecure-requests':null}},strictTransportSecurity:process.env.NODE_ENV==='production'?{maxAge:31536000,includeSubDomains:true}:false}));
  const options={standardHeaders:'draft-8',legacyHeaders:false,message:{error:{message:'Muitas tentativas. Aguarde e tente novamente.'}}};
  app.use('/api',rateLimit({...options,windowMs:60000,limit:apiLimit}));
  const auth=rateLimit({...options,windowMs:15*60000,limit:authLimit,skipSuccessfulRequests:true});
  app.use(['/api/auth/login','/api/auth/register'],auth);
}
