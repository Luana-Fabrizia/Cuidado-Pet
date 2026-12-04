import { randomUUID, randomBytes } from 'node:crypto';
import { ensure, text, email, password, hashPassword, verifyPassword, digest, publicUser, availability, startTime, validateDate, appointmentQuery } from '../../domain.mjs';
import { schema } from './schema.mjs';
export default {method:'post',path:'/api/auth/logout',access:'authenticated',schema,handler:({db,cookieOptions})=>async(req,res)=>{db.prepare('DELETE FROM sessions WHERE token_hash=?').run(req.tokenHash);res.clearCookie('cp_session',cookieOptions);res.status(204).end();}};
