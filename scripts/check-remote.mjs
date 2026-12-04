import assert from 'node:assert/strict';
import { randomUUID,randomBytes } from 'node:crypto';
import { mkdir,writeFile } from 'node:fs/promises';
import { browserRuntime } from './browser-runtime.mjs';
try{process.loadEnvFile('.env')}catch(e){if(e.code!=='ENOENT')throw e;}
const base=process.env.PUBLIC_URL||'https://web-production-49392ed8.up.railway.app';
if(!base.startsWith('https://'))throw new Error('A verificação remota exige HTTPS.');
const health=await fetch(base+'/health',{signal:AbortSignal.timeout(20000)});assert.equal(health.status,200);
const browser=await browserRuntime();
try{
  const context=await browser.newContext({viewport:{width:1280,height:900}}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  const response=await page.goto(base+'/register');assert.equal(response.status(),200);assert.match(response.headers()['content-security-policy'],/nonce-/);
  const email=`validacao-${randomUUID()}@teste.pet`,password=randomBytes(20).toString('base64url');
  await page.getByLabel('Seu nome',{exact:true}).fill('Validação Cloud');await page.getByLabel('E-mail',{exact:true}).fill(email);await page.getByLabel('Senha',{exact:true}).fill(password);await page.getByRole('button',{name:'Criar conta',exact:true}).click();
  await page.getByRole('button',{name:'Entrar',exact:true}).waitFor();await page.getByLabel('E-mail',{exact:true}).fill(email);await page.getByLabel('Senha',{exact:true}).fill(password);await page.getByRole('button',{name:'Entrar',exact:true}).click();await page.getByRole('heading',{name:'Como podemos cuidar hoje?'}).waitFor();
  const cookie=(await context.cookies()).find(c=>c.name==='cp_session');assert.equal(cookie.secure,true);assert.equal(cookie.httpOnly,true);
  await page.getByRole('link',{name:'Meus pets',exact:true}).click();await page.getByLabel('Nome do pet',{exact:true}).fill('Luna Cloud');await page.getByRole('button',{name:'Cadastrar pet',exact:true}).click();await page.getByRole('heading',{name:'Luna Cloud',exact:true}).waitFor();
  await page.getByRole('link',{name:'Agendar serviço',exact:true}).click();let d=new Date();d.setUTCDate(d.getUTCDate()+2);while(d.getUTCDay()===0)d.setUTCDate(d.getUTCDate()+1);const date=d.toISOString().slice(0,10);await page.getByLabel('Data',{exact:true}).fill(date);await page.getByLabel('Data',{exact:true}).dispatchEvent('change');
  await page.waitForFunction(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent==='Revisar agendamento');return b&&!b.disabled});await page.getByRole('button',{name:'Revisar agendamento',exact:true}).click();await page.getByRole('button',{name:'Confirmar agendamento',exact:true}).click();await page.getByText('Agendado',{exact:true}).waitFor();
  const staffContext=await browser.newContext(),staff=await staffContext.newPage();await staff.goto(base+'/login');await staff.getByLabel('E-mail',{exact:true}).fill(process.env.DEMO_STAFF_EMAIL||'funcionario@cuidado.pet');await staff.getByLabel('Senha',{exact:true}).fill(process.env.DEMO_STAFF_PASSWORD);await staff.getByRole('button',{name:'Entrar',exact:true}).click();await staff.getByLabel('Data da agenda',{exact:true}).fill(date);await staff.getByLabel('Data da agenda',{exact:true}).dispatchEvent('change');
  const card=staff.getByRole('article').filter({has:staff.getByRole('heading',{name:'Banho · Luna Cloud',exact:true})});await card.getByRole('button',{name:'Iniciar atendimento'}).click();await card.getByRole('button',{name:'Marcar como pronto'}).click();await card.getByText('Pronto para retirada',{exact:true}).waitFor();
  await page.getByRole('button',{name:'Atualizar agendamentos'}).click();await page.getByText('Seu pet está pronto!',{exact:false}).waitFor();assert.deepEqual(errors,[]);
  await mkdir('docs/atividade-5/evidencias',{recursive:true});await page.screenshot({path:'docs/atividade-5/evidencias/cloud-pet-pronto.png',fullPage:true});
  const result={passed:true,url:base,checkedAt:new Date().toISOString(),checks:['HTTPS e health 200','CSP por nonce','cadastro e login reais no ambiente remoto','cookie Secure e HttpOnly','pet e agendamento no volume remoto','funcionário altera atendimento','tutor recebe aviso de pronto','sem erros JavaScript']};await mkdir('docs/atividade-4/evidencias',{recursive:true});await writeFile('docs/atividade-4/evidencias/publicacao.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}finally{await browser.close()}
