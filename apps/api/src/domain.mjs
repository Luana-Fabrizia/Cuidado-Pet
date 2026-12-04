import { randomBytes, scrypt as scryptCallback, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
const scrypt=promisify(scryptCallback);
export class HttpError extends Error { constructor(status,message){super(message);this.status=status;} }
export function ensure(condition,status,message){if(!condition)throw new HttpError(status,message)}
export function text(value,label,min=1,max=100){ensure(typeof value==='string',400,`${label} inválido.`);const clean=value.trim();ensure(clean.length>=min&&clean.length<=max,400,`${label} deve ter entre ${min} e ${max} caracteres.`);return clean;}
export function email(value){const clean=text(value,'E-mail',3,254).toLowerCase();ensure(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean),400,'Informe um e-mail válido.');return clean;}
export function password(value){ensure(typeof value==='string'&&value.length>=12&&value.length<=128,400,'A senha deve ter entre 12 e 128 caracteres.');return value;}
export async function hashPassword(value){const salt=randomBytes(16).toString('hex');return `${salt}:${(await scrypt(value,salt,64)).toString('hex')}`;}
export async function verifyPassword(value,stored){const [salt,expected]=stored.split(':');const actual=await scrypt(value,salt,64);return timingSafeEqual(actual,Buffer.from(expected,'hex'));}
export const digest=value=>createHash('sha256').update(value).digest('hex');
export const publicUser=row=>({id:row.id,name:row.name,email:row.email,role:row.role});
export function localDate(now=Date.now()){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(now));}
export function validateDate(date){ensure(typeof date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(date),400,'Data inválida.');const d=new Date(`${date}T12:00:00-03:00`);ensure(!Number.isNaN(d.valueOf())&&d.toISOString().slice(0,10)===date,400,'Data inválida.');return d;}
export function bookableDate(date,now=Date.now()){const d=validateDate(date);ensure(date>=localDate(now)&&d.valueOf()<now+90*86400000,400,'Escolha uma data nos próximos 90 dias.');return d;}
export function startTime(date,time,now=Date.now()){const d=bookableDate(date,now);ensure(d.getUTCDay()!==0,400,'Não há atendimento aos domingos.');ensure(typeof time==='string'&&/^(09|1[0-6]):00$/.test(time),400,'Horário fora do expediente.');const iso=new Date(`${date}T${time}:00-03:00`).toISOString();ensure(Date.parse(iso)>now,400,'Escolha um horário futuro.');return iso;}
export function availability(db,date,now=Date.now()){const d=bookableDate(date,now);if(d.getUTCDay()===0)return [];const taken=new Set(db.prepare('SELECT starts_at FROM appointments WHERE starts_at>=? AND starts_at<?').all(`${date}T00:00:00.000Z`,new Date(d.valueOf()+86400000).toISOString()).map(r=>r.starts_at));return Array.from({length:8},(_,i)=>`${String(i+9).padStart(2,'0')}:00`).filter(time=>{const iso=new Date(`${date}T${time}:00-03:00`).toISOString();return Date.parse(iso)>now&&!taken.has(iso)});}
export const appointmentQuery=`SELECT a.id,a.tutor_id,a.starts_at,a.price_cents,a.status,a.created_at,p.name AS pet_name,s.name AS service_name,u.name AS tutor_name FROM appointments a JOIN pets p ON p.id=a.pet_id JOIN services s ON s.id=a.service_id JOIN users u ON u.id=a.tutor_id`;
