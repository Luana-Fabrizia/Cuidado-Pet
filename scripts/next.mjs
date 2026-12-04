import { spawnSync } from 'node:child_process';
const action=process.argv[2];if(!['build','start','dev'].includes(action))throw new Error('Ação Next inválida.');
const args=['node_modules/next/dist/bin/next',action,'apps/web-next',...(action==='build'?['--webpack']:['--port','3000'])];
const result=spawnSync(process.execPath,args,{stdio:'inherit',env:{...process.env,NODE_ENV:action==='dev'?'development':'production',NEXT_TELEMETRY_DISABLED:'1'}});
if(result.error)throw result.error;process.exit(result.status??1);
