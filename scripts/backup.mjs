import { DatabaseSync,backup } from 'node:sqlite';
import { resolve } from 'node:path';
import { mkdir,stat } from 'node:fs/promises';
const database=resolve(process.env.DATABASE_PATH||'data/cuidado-pet.sqlite');
const target=resolve(process.argv[2]||`artifacts/local/backups/cuidado-pet-${Date.now()}.sqlite`);
if(target===database)throw new Error('O destino deve ser diferente do banco ativo.');
try{await stat(target);throw new Error('O destino já existe. Escolha um arquivo novo.')}catch(e){if(e.code!=='ENOENT')throw e;}
await mkdir(resolve(target,'..'),{recursive:true});
const db=new DatabaseSync(database,{readOnly:true});try{await backup(db,target);console.log('Backup criado: '+target)}finally{db.close()}
