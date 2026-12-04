import { randomUUID, randomBytes } from 'node:crypto';
import { ensure, text, email, password, hashPassword, verifyPassword, digest, publicUser, availability, startTime, validateDate, appointmentQuery } from '../../domain.mjs';
import { schema } from './schema.mjs';
export default {method:'get',path:'/api/pets',access:'tutor',schema,handler:({db})=>async(req,res)=>{const page=req.validated.query.page;res.json({pets:db.prepare('SELECT id,name,species,size FROM pets WHERE tutor_id=? ORDER BY rowid DESC LIMIT 200 OFFSET ?').all(req.user.id,(page-1)*200),page,pageSize:200})}};
