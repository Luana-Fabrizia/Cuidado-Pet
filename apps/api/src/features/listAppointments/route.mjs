import { randomUUID, randomBytes } from 'node:crypto';
import { ensure, text, email, password, hashPassword, verifyPassword, digest, publicUser, availability, startTime, validateDate, appointmentQuery } from '../../domain.mjs';
import { schema } from './schema.mjs';
export default {method:'get',path:'/api/appointments',access:'tutor',schema,handler:({db})=>async(req,res)=>{const page=req.validated.query.page;res.json({appointments:db.prepare(appointmentQuery+' WHERE a.tutor_id=? ORDER BY a.starts_at DESC LIMIT 200 OFFSET ?').all(req.user.id,(page-1)*200),page,pageSize:200})}};
