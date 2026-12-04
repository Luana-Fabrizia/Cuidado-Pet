import { readdir,readFile,stat,mkdir,writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
async function walk(path){const result=[];for(const item of await readdir(path,{withFileTypes:true})){const file=join(path,item.name);if(item.isDirectory())result.push(...await walk(file));else result.push(file)}return result;}
async function measure(files){let bytes=0,gzipBytes=0;for(const file of files){const buffer=await readFile(file);bytes+=buffer.length;gzipBytes+=gzipSync(buffer).length}return {files:files.length,bytes,gzipBytes};}
const vanilla=await measure(['apps/web/app.js','apps/web/style.css']);
const next=await measure((await walk('apps/web-next/.next/static')).filter(f=>/\.(js|css)$/.test(f)));
const result={scope:'Somatório de todos os arquivos JS/CSS, não payload de uma rota. Gzip por arquivo. Logo e HTTP excluídos. Build de produção Next com webpack.',vanilla,next};
await mkdir('docs/atividade-3',{recursive:true});await writeFile('docs/atividade-3/medicoes.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
