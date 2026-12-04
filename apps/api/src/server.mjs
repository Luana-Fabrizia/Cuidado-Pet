import { createApp } from './app.mjs';
import { seed } from './seed.mjs';
const {app,db}=createApp();
if(process.env.BOOTSTRAP_DEMO==='1')await seed(db);
const server=app.listen(Number(process.env.PORT||3001),process.env.HOST||'0.0.0.0',()=>console.log(`Cuidado Pet: http://localhost:${process.env.PORT||3001}`));
server.requestTimeout=15000;server.headersTimeout=10000;
for(const signal of ['SIGTERM','SIGINT'])process.on(signal,()=>{server.close(()=>{db.close();process.exit(0)});setTimeout(()=>process.exit(1),10000).unref()});
