import { randomUUID, randomBytes } from 'node:crypto';
import { ensure, text, email, password, hashPassword, verifyPassword, digest, publicUser, availability, startTime, validateDate, appointmentQuery } from '../../domain.mjs';
import { schema } from './schema.mjs';
export default {method:'get',path:'/api/services',access:'authenticated',schema,handler:({db})=>async(req,res)=>res.json({services:db.prepare('SELECT * FROM services ORDER BY price_cents').all()})};
