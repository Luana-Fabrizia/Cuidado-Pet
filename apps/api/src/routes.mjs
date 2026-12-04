import { randomUUID, randomBytes } from 'node:crypto';
import { ensure, text, email, password, hashPassword, verifyPassword, digest, publicUser, availability, startTime, validateDate, appointmentQuery } from './domain.mjs';

export const routes=[
// SLICE register
{method:'post',path:'/api/auth/register',access:'public',handler:({db})=>async(req,res)=>{
  const name=text(req.body.name,'Nome',2,80), address=email(req.body.email), secret=password(req.body.password);
  ensure(!db.prepare('SELECT id FROM users WHERE email=?').get(address),409,'Este e-mail já está cadastrado.');
  const id=randomUUID(), hash=await hashPassword(secret);
  try{db.prepare('INSERT INTO users VALUES(?,?,?,?,?)').run(id,name,address,hash,'tutor')}catch(e){if([1555,2067].includes(e.errcode)){ensure(false,409,'Este e-mail já está cadastrado.')}throw e;}
  res.status(201).json({user:publicUser(db.prepare('SELECT * FROM users WHERE id=?').get(id))});
}},
// SLICE login
{method:'post',path:'/api/auth/login',access:'public',handler:({db,cookieOptions})=>async(req,res)=>{
  const address=email(req.body.email), secret=password(req.body.password);
  const user=db.prepare('SELECT * FROM users WHERE email=?').get(address);
  const fallback='00000000000000000000000000000000:'+ '00'.repeat(64);
  const valid=await verifyPassword(secret,user?.password_hash||fallback);
  ensure(user&&valid,401,'E-mail ou senha incorretos.');
  db.prepare('DELETE FROM sessions WHERE expires_at<=?').run(Date.now());
  const token=randomBytes(32).toString('hex');
  db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(digest(token),user.id,Date.now()+12*3600000);
  res.cookie('cp_session',token,{...cookieOptions,maxAge:12*3600000});res.json({user:publicUser(user)});
}},
// SLICE me
{method:'get',path:'/api/auth/me',access:'authenticated',handler:()=>async(req,res)=>res.json({user:publicUser(req.user)})},
// SLICE logout
{method:'post',path:'/api/auth/logout',access:'authenticated',handler:({db,cookieOptions})=>async(req,res)=>{db.prepare('DELETE FROM sessions WHERE token_hash=?').run(req.tokenHash);res.clearCookie('cp_session',cookieOptions);res.status(204).end();}},
// SLICE listPets
{method:'get',path:'/api/pets',access:'tutor',handler:({db})=>async(req,res)=>res.json({pets:db.prepare('SELECT id,name,species,size FROM pets WHERE tutor_id=? ORDER BY rowid DESC').all(req.user.id)})},
// SLICE createPet
{method:'post',path:'/api/pets',access:'tutor',handler:({db})=>async(req,res)=>{
  const name=text(req.body.name,'Nome do pet',2,60),species=text(req.body.species,'Espécie'),size=text(req.body.size,'Porte');
  ensure(['dog','cat','other'].includes(species)&&['small','medium','large'].includes(size),400,'Espécie ou porte inválido.');
  const id=randomUUID();db.prepare('INSERT INTO pets VALUES(?,?,?,?,?)').run(id,req.user.id,name,species,size);res.status(201).json({pet:{id,name,species,size}});
}},
// SLICE listServices
{method:'get',path:'/api/services',access:'authenticated',handler:({db})=>async(req,res)=>res.json({services:db.prepare('SELECT * FROM services ORDER BY price_cents').all()})},
// SLICE listAvailability
{method:'get',path:'/api/availability',access:'tutor',handler:({db})=>async(req,res)=>{
  ensure(db.prepare('SELECT id FROM services WHERE id=?').get(text(req.query.serviceId,'Serviço')),404,'Serviço não encontrado.');
  res.json({date:req.query.date,timeZone:'America/Sao_Paulo',times:availability(db,req.query.date)});
}},
// SLICE createAppointment
{method:'post',path:'/api/appointments',access:'tutor',handler:({db})=>async(req,res)=>{
  const pet=db.prepare('SELECT id FROM pets WHERE id=? AND tutor_id=?').get(text(req.body.petId,'Pet'),req.user.id);
  ensure(pet,404,'Pet não encontrado.');
  const service=db.prepare('SELECT * FROM services WHERE id=?').get(text(req.body.serviceId,'Serviço'));
  ensure(service,404,'Serviço não encontrado.');
  const starts=startTime(req.body.date,req.body.time),id=randomUUID();
  try{db.prepare('INSERT INTO appointments VALUES(?,?,?,?,?,?,?,?)').run(id,req.user.id,pet.id,service.id,starts,service.price_cents,'scheduled',new Date().toISOString())}catch(e){if([1555,2067].includes(e.errcode))ensure(false,409,'Este horário acabou de ser reservado. Escolha outro.');throw e;}
  res.status(201).json({appointment:db.prepare(appointmentQuery+' WHERE a.id=?').get(id)});
}},
// SLICE listAppointments
{method:'get',path:'/api/appointments',access:'tutor',handler:({db})=>async(req,res)=>res.json({appointments:db.prepare(appointmentQuery+' WHERE a.tutor_id=? ORDER BY a.starts_at DESC LIMIT 200').all(req.user.id)})},
// SLICE staffAppointments
{method:'get',path:'/api/staff/appointments',access:'staff',handler:({db})=>async(req,res)=>{
  validateDate(req.query.date);const from=new Date(`${req.query.date}T00:00:00-03:00`).toISOString(),to=new Date(Date.parse(from)+86400000).toISOString();
  res.json({appointments:db.prepare(appointmentQuery+' WHERE a.starts_at>=? AND a.starts_at<? ORDER BY a.starts_at LIMIT 200').all(from,to)});
}},
// SLICE updateStatus
{method:'patch',path:'/api/staff/appointments/:id/status',access:'staff',handler:({db})=>async(req,res)=>{
  const appointment=db.prepare('SELECT * FROM appointments WHERE id=?').get(req.params.id);ensure(appointment,404,'Agendamento não encontrado.');
  const next={scheduled:'in_progress',in_progress:'ready'}[appointment.status];ensure(next&&req.body.status===next,409,'Mudança de status não permitida.');
  const result=db.prepare('UPDATE appointments SET status=? WHERE id=? AND status=?').run(next,appointment.id,appointment.status);ensure(result.changes===1,409,'O atendimento foi alterado. Atualize a agenda.');
  res.json({appointment:db.prepare(appointmentQuery+' WHERE a.id=?').get(appointment.id)});
}}
];
