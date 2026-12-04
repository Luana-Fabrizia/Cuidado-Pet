import assert from 'node:assert/strict';
import { mkdir,readFile,writeFile,unlink } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
try{process.loadEnvFile('.env')}catch(e){if(e.code!=='ENOENT')throw e;}
const base=process.env.PUBLIC_URL||'https://web-production-49392ed8.up.railway.app',file='artifacts/local/remote-persistence.json';
if(process.argv[2]==='prepare'){
 const headers={'Content-Type':'application/json','X-Requested-With':'CuidadoPet',Origin:base};
 const response=await fetch(base+'/api/auth/login',{method:'POST',headers,body:JSON.stringify({email:process.env.DEMO_TUTOR_EMAIL,password:process.env.DEMO_TUTOR_PASSWORD}),signal:AbortSignal.timeout(20000)});assert.equal(response.status,200);
 const cookie=response.headers.get('set-cookie').split(';')[0];const petResponse=await fetch(base+'/api/pets',{method:'POST',headers:{...headers,Cookie:cookie},body:JSON.stringify({name:'Persistência Cloud '+randomUUID().slice(0,6),species:'cat',size:'small'})});assert.equal(petResponse.status,201);const {pet}=await petResponse.json();await mkdir('artifacts/local',{recursive:true});await writeFile(file,JSON.stringify({cookie,petId:pet.id}),{mode:0o600});console.log('Pet e sessão preparados; credencial temporária somente no diretório local ignorado.');
}else if(process.argv[2]==='verify'){
 const {cookie,petId}=JSON.parse(await readFile(file,'utf8'));const response=await fetch(base+'/api/pets',{headers:{Cookie:cookie},signal:AbortSignal.timeout(20000)});assert.equal(response.status,200);assert.equal((await response.json()).pets.some(p=>p.id===petId),true);const result={passed:true,url:base,checks:['sessão existente válida após republicação da API','pet preservado no volume Railway'],checkedAt:new Date().toISOString()};await writeFile('docs/atividade-4/evidencias/persistencia-cloud.json',JSON.stringify(result,null,2)+'\n');await unlink(file);console.log(JSON.stringify(result));
}else throw new Error('Use prepare antes da republicação e verify depois.');
