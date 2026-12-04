'use client';
import { useState } from 'react';
import { api,dates,money } from '../lib/api.mjs';
import { Empty } from './Shared.jsx';
const labels={scheduled:'Agendado',in_progress:'Em atendimento',ready:'Pronto para retirada'};
export default function Appointments({items,staff,date,onDate,onRefresh,onError}){
  const [busy,setBusy]=useState(false);
  async function update(item){setBusy(true);try{await api(`/staff/appointments/${item.id}/status`,{method:'PATCH',body:{status:item.status==='scheduled'?'in_progress':'ready'}});onRefresh()}catch(e){onError(e.message)}finally{setBusy(false)}}
  return <>{staff?<div className="row" style={{marginBottom:24}}><label htmlFor="staff-date">Data da agenda</label><input style={{maxWidth:220}} id="staff-date" type="date" value={date} required onChange={e=>e.target.value&&onDate(e.target.value)}/><button onClick={onRefresh} className="secondary">Atualizar agenda</button></div>:<><p>Acompanhe os próximos cuidados. Atualizamos os status automaticamente.</p><button onClick={onRefresh} className="secondary" style={{marginBottom:20}}>Atualizar agendamentos</button></>}{!items.length?<Empty title="Nenhum agendamento por aqui" description={staff?'Não há serviços para esta data.':'Que tal reservar um cuidado para seu pet?'} href={staff?null:'/booking'} label="Agendar serviço"/>:<div className="stack">{items.map(a=><article className="card" key={a.id}><div className="row between"><div><span className="badge">{labels[a.status]}</span><h2 style={{marginTop:18}}>{a.service_name} · {a.pet_name}</h2><p>{dates(a.starts_at)} · {money(a.price_cents)}</p>{staff&&<p>Tutor: {a.tutor_name}</p>}</div>{staff&&a.status!=='ready'&&<button disabled={busy} onClick={()=>update(a)}>{a.status==='scheduled'?'Iniciar atendimento':'Marcar como pronto'}</button>}</div>{!staff&&a.status==='ready'&&<div className="notice" role="status">Seu pet está pronto! Já pode vir buscá-lo.</div>}</article>)}</div>}</>
}
