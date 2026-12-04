import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { resolve } from 'node:path';
import { writeFile } from 'node:fs/promises';
const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','apps/web-next','--port','3000','--hostname','127.0.0.1'],{stdio:['ignore','pipe','pipe'],env:{...process.env,NEXT_TELEMETRY_DISABLED:'1'}});
let logs='';server.stdout.on('data',c=>logs+=c);server.stderr.on('data',c=>logs+=c);
try{
  let ready=false;for(let i=0;i<100;i++){if(server.exitCode!==null)throw new Error(logs);try{if((await fetch('http://127.0.0.1:3000/health')).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,200))}if(!ready)throw new Error('Next não iniciou: '+logs);
  const test=spawn(process.execPath,[resolve('scripts/check-app.mjs')],{stdio:'inherit',env:{...process.env,TEST_API_PORT:'3001',BROWSER_BASE_URL:'http://127.0.0.1:3000',UI_MODE:'next',UI_EVIDENCE_DIR:process.env.UI_EVIDENCE_DIR||'docs/atividade-3/evidencias'}});
  const [code]=await once(test,'exit');if(code!==0)process.exitCode=code||1;
  const missing=await fetch('http://127.0.0.1:3000/rota-inexistente');if(missing.status!==404)throw new Error('Rota inexistente não retornou 404.');
  if(code===0)await writeFile('docs/atividade-3/evidencias/rotas.json',JSON.stringify({passed:true,checks:['rota válida recarregada no teste de navegador','rota inexistente retorna 404']},null,2)+'\n');
}finally{if(server.exitCode===null){server.kill();await once(server,'exit').catch(()=>{});}}
