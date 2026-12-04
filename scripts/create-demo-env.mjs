import { randomBytes } from 'node:crypto';
import { writeFile,readFile } from 'node:fs/promises';
const env=`PORT=3001\nHOST=0.0.0.0\nDATABASE_PATH=./data/cuidado-pet.sqlite\nNODE_ENV=development\nWEB_ORIGIN=http://localhost:3000\nAPI_ORIGIN=http://127.0.0.1:3001\nNEXT_TELEMETRY_DISABLED=1\nDEMO_STAFF_EMAIL=funcionario@cuidado.pet\nDEMO_STAFF_PASSWORD=${randomBytes(24).toString('base64url')}\nDEMO_TUTOR_EMAIL=tutor@cuidado.pet\nDEMO_TUTOR_PASSWORD=${randomBytes(24).toString('base64url')}\n`;
try{await writeFile('.env',env,{flag:'wx',mode:0o600})}catch(e){if(e.code!=='EEXIST')throw e;}
const entries=Object.fromEntries((await readFile('.env','utf8')).split(/\r?\n/).filter(l=>l&&!l.startsWith('#')).map(l=>{const i=l.indexOf('=');return [l.slice(0,i),l.slice(i+1)]}));
if(!entries.DEMO_STAFF_PASSWORD)throw new Error('Preencha DEMO_STAFF_PASSWORD no .env existente.');
if(process.argv.includes('--json'))console.log(JSON.stringify({DEMO_STAFF_EMAIL:entries.DEMO_STAFF_EMAIL,DEMO_STAFF_PASSWORD:entries.DEMO_STAFF_PASSWORD,DEMO_TUTOR_EMAIL:entries.DEMO_TUTOR_EMAIL,DEMO_TUTOR_PASSWORD:entries.DEMO_TUTOR_PASSWORD}));
else console.log('Credenciais fictícias prontas no .env ignorado pelo Git.');
