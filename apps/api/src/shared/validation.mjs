import { HttpError } from '../domain.mjs';
export function validate(schema={}){return (req,_res,next)=>{
  req.validated={};
  for(const [part,validator] of Object.entries(schema)){
    const result=validator.safeParse(req[part]);
    if(!result.success)return next(new HttpError(400,'Dados inválidos. Verifique: '+[...new Set(result.error.issues.map(i=>i.path.join('.')||part))].join(', ')+'.'));
    req.validated[part]=result.data;
    if(part==='body')req.body=result.data;
  }
  next();
};}
