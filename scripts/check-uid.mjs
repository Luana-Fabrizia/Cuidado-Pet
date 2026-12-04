import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { writeFile,mkdir } from 'node:fs/promises';
const script="require('node:fs').writeFileSync('/app/data/prova.txt','ok');console.log(JSON.stringify({uid:process.getuid(),gid:process.getgid(),written:true}))";
const result=spawnSync('docker',['run','--rm','--user','0','--tmpfs','/app/data:rw,size=1m,mode=755','cuidado-pet-api','node','-e',script],{encoding:'utf8'});
assert.equal(result.status,0,result.stderr);const proof=JSON.parse(result.stdout.trim());assert.notEqual(proof.uid,0);assert.equal(proof.written,true);
await mkdir('docs/atividade-4/evidencias',{recursive:true});await writeFile('docs/atividade-4/evidencias/usuario-processo.json',JSON.stringify({passed:true,...proof,scope:'Entrada do contêiner com UID 0, volume tmpfs root-owned, processo Node reduzido para UID não-root antes de executar.'},null,2)+'\n');console.log(JSON.stringify(proof));
