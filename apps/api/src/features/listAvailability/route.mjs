import { randomUUID, randomBytes } from 'node:crypto';
import { ensure, text, email, password, hashPassword, verifyPassword, digest, publicUser, availability, startTime, validateDate, appointmentQuery } from '../../domain.mjs';
import { schema } from './schema.mjs';
export default {method:'get',path:'/api/availability',access:'tutor',schema,handler:({db})=>async(req,res)=>{
  ensure(db.prepare('SELECT id FROM services WHERE id=?').get(text(req.query.serviceId,'Serviço')),404,'Serviço não encontrado.');
  res.json({date:req.query.date,timeZone:'America/Sao_Paulo',times:availability(db,req.query.date)});
}};
