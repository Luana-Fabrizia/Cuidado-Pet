import { randomUUID, randomBytes } from 'node:crypto';
import { ensure, text, email, password, hashPassword, verifyPassword, digest, publicUser, availability, startTime, validateDate, appointmentQuery } from '../../domain.mjs';
import { schema } from './schema.mjs';
export default {method:'post',path:'/api/appointments',access:'tutor',schema,handler:({db})=>async(req,res)=>{
  const pet=db.prepare('SELECT id FROM pets WHERE id=? AND tutor_id=?').get(text(req.body.petId,'Pet'),req.user.id);
  ensure(pet,404,'Pet não encontrado.');
  const service=db.prepare('SELECT * FROM services WHERE id=?').get(text(req.body.serviceId,'Serviço'));
  ensure(service,404,'Serviço não encontrado.');
  const starts=startTime(req.body.date,req.body.time),id=randomUUID();
  try{db.prepare('INSERT INTO appointments VALUES(?,?,?,?,?,?,?,?)').run(id,req.user.id,pet.id,service.id,starts,service.price_cents,'scheduled',new Date().toISOString())}catch(e){if([1555,2067].includes(e.errcode))ensure(false,409,'Este horário acabou de ser reservado. Escolha outro.');throw e;}
  res.status(201).json({appointment:db.prepare(appointmentQuery+' WHERE a.id=?').get(id)});
}};
