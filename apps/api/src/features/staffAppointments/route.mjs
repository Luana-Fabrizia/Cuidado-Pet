import { randomUUID, randomBytes } from 'node:crypto';
import { ensure, text, email, password, hashPassword, verifyPassword, digest, publicUser, availability, startTime, validateDate, appointmentQuery } from '../../domain.mjs';
import { schema } from './schema.mjs';
export default {method:'get',path:'/api/staff/appointments',access:'staff',schema,handler:({db})=>async(req,res)=>{
  validateDate(req.query.date);const from=new Date(`${req.query.date}T00:00:00-03:00`).toISOString(),to=new Date(Date.parse(from)+86400000).toISOString();
  const page=req.validated.query.page;res.json({appointments:db.prepare(appointmentQuery+' WHERE a.starts_at>=? AND a.starts_at<? ORDER BY a.starts_at LIMIT 200 OFFSET ?').all(from,to,(page-1)*200),page,pageSize:200});
}};
