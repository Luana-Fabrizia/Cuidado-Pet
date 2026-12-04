import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { writeFile,mkdir } from 'node:fs/promises';
const docker=(...args)=>execFileSync('docker',args,{encoding:'utf8',timeout:30000});
const id=docker('run','--rm','-d','-e','NODE_ENV=production','cuidado-pet-api').trim();
if(!/^[a-f0-9]{64}$/.test(id))throw new Error('Contêiner de teste não identificado.');
try{
 const probe="(async()=>{let ready=false;for(let i=0;i<30;i++){try{if((await fetch('http://127.0.0.1:3001/health')).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,200))}if(!ready)throw new Error('Health indisponível');const r=await fetch('http://127.0.0.1:3001/api/pets');if(r.status!==401)throw new Error('Status inesperado')})().catch(e=>{console.error(e.message);process.exit(1)})";
 docker('exec',id,'node','-e',probe);
 const lines=docker('logs',id).split(/\r?\n/).filter(s=>s.startsWith('{')).map(s=>JSON.parse(s));
 assert.ok(lines.some(r=>r.event==='http_request'&&r.status===200));assert.ok(lines.some(r=>r.status===401));assert.ok(lines.every(r=>r.requestId&&typeof r.durationMs==='number'));
 const stats=JSON.parse(docker('stats','--no-stream','--format','{{json .}}',id));
 await mkdir('docs/atividade-4/evidencias',{recursive:true});await writeFile('docs/atividade-4/evidencias/observabilidade-local.json',JSON.stringify({passed:true,scope:'Contêiner local com NODE_ENV=production; não é consulta aos logs remotos Railway.',logs:lines,metrics:{cpu:stats.CPUPerc,memory:stats.MemUsage,pids:stats.PIDs}},null,2)+'\n');console.log('Logs JSON de 200/401 e snapshot de métricas do contêiner verificados.');
}finally{docker('stop',id)}
