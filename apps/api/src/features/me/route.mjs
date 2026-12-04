import { randomUUID, randomBytes } from 'node:crypto';
import { ensure, text, email, password, hashPassword, verifyPassword, digest, publicUser, availability, startTime, validateDate, appointmentQuery } from '../../domain.mjs';
import { schema } from './schema.mjs';
export default {method:'get',path:'/api/auth/me',access:'authenticated',schema,handler:()=>async(req,res)=>res.json({user:publicUser(req.user)})};
