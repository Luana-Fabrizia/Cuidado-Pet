'use client';
import Link from 'next/link';
export function Notice({message,error=false}){return <div role="status" aria-live="polite">{message&&<div className={`notice ${error?'error':''}`} role={error?'alert':undefined}>{message}</div>}</div>}
export function Empty({title,description,href,label}){return <div className="empty"><h2>{title}</h2><p>{description}</p>{href&&<Link className="button" href={href}>{label}</Link>}</div>}
export function Loading(){return <div className="empty" role="status"><div className="spinner"/><p>Carregando seus cuidados…</p></div>}
export function Field({label,id,children,...props}){return <><label htmlFor={id}>{label}</label>{children?<select id={id} {...props}>{children}</select>:<input id={id} {...props}/>}</>}
export function ServiceCards({services,onChoose}){return <><h2>Como podemos cuidar hoje?</h2><div className="grid">{services.map(s=><article className="card" key={s.id}><div className="symbol" aria-hidden="true">{s.id==='banho'?'🛁':s.id==='tosa'?'✂':'♡'}</div><h3>{s.name}</h3><p>{s.description}</p><strong>{new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(s.price_cents/100)}</strong><p className="small">{s.duration_minutes} minutos</p><button className="secondary" onClick={()=>onChoose(s.id)}>Escolher {s.name.toLowerCase()}</button></article>)}</div></>}
