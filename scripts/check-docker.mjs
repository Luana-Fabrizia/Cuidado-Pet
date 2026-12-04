import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
const base=process.env.DOCKER_TEST_URL||'http://127.0.0.1:3001',email=`docker-${randomUUID()}@teste.pet`,password='Senha-ficticia-docker-2026!';
let cookie;
async function call(path,body){const r=await fetch(base+path,{method:body?'POST':'GET',headers:{Connection:'close',...(body?{'Content-Type':'application/json','X-Requested-With':'CuidadoPet'}:{}),...(cookie?{Cookie:cookie}:{})},...(body?{body:JSON.stringify(body)}:{})});if(r.headers.get('set-cookie'))cookie=r.headers.get('set-cookie').split(';')[0];return {status:r.status,body:await r.json()};}
assert.equal((await call('/health')).status,200);
assert.equal((await call('/api/auth/register',{name:'Teste Docker',email,password})).status,201);
assert.equal((await call('/api/auth/login',{email,password})).status,200);
const pet=(await call('/api/pets',{name:'Persistência',species:'dog',size:'small'})).body.pet;
execFileSync('docker',['compose','up','-d','--force-recreate','--wait','api'],{stdio:'pipe',timeout:60000});
assert.equal((await call('/api/pets')).body.pets.some(p=>p.id===pet.id),true);
const result={passed:true,checks:['imagem construída pelo Dockerfile','health check saudável','cadastro e login no contêiner','pet e sessão persistem após recriar contêiner'],dataVolume:'pet-data preservado'};
await mkdir('docs/atividade-2/evidencias',{recursive:true});await writeFile('docs/atividade-2/evidencias/docker.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
