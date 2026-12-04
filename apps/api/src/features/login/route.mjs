import { randomUUID, randomBytes } from 'node:crypto';
import { ensure, text, email, password, hashPassword, verifyPassword, digest, publicUser, availability, startTime, validateDate, appointmentQuery } from '../../domain.mjs';
import { schema } from './schema.mjs';
export default {method:'post',path:'/api/auth/login',access:'public',schema,handler:({db,cookieOptions})=>async(req,res)=>{
  const address=email(req.body.email), secret=password(req.body.password);
  const user=db.prepare('SELECT * FROM users WHERE email=?').get(address);
  const fallback='00000000000000000000000000000000:'+ '00'.repeat(64);
  const valid=await verifyPassword(secret,user?.password_hash||fallback);
  ensure(user&&valid,401,'E-mail ou senha incorretos.');
  db.prepare('DELETE FROM sessions WHERE expires_at<=?').run(Date.now());
  const token=randomBytes(32).toString('hex');
  db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(digest(token),user.id,Date.now()+12*3600000);
  res.cookie('cp_session',token,{...cookieOptions,maxAge:12*3600000});res.json({user:publicUser(user)});
}};
