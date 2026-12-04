import { randomUUID, randomBytes } from 'node:crypto';
import { ensure, text, email, password, hashPassword, verifyPassword, digest, publicUser, availability, startTime, validateDate, appointmentQuery } from '../../domain.mjs';
import { schema } from './schema.mjs';
export default {method:'patch',path:'/api/staff/appointments/:id/status',access:'staff',schema,handler:({db})=>async(req,res)=>{
  const appointment=db.prepare('SELECT * FROM appointments WHERE id=?').get(req.params.id);ensure(appointment,404,'Agendamento não encontrado.');
  const next={scheduled:'in_progress',in_progress:'ready'}[appointment.status];ensure(next&&req.body.status===next,409,'Mudança de status não permitida.');
  const result=db.prepare('UPDATE appointments SET status=? WHERE id=? AND status=?').run(next,appointment.id,appointment.status);ensure(result.changes===1,409,'O atendimento foi alterado. Atualize a agenda.');
  res.json({appointment:db.prepare(appointmentQuery+' WHERE a.id=?').get(appointment.id)});
}};
