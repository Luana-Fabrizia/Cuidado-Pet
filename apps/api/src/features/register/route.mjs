import { randomUUID, randomBytes } from 'node:crypto';
import { ensure, text, email, password, hashPassword, verifyPassword, digest, publicUser, availability, startTime, validateDate, appointmentQuery } from '../../domain.mjs';
import { schema } from './schema.mjs';
export default {method:'post',path:'/api/auth/register',access:'public',schema,handler:({db})=>async(req,res)=>{
  const name=text(req.body.name,'Nome',2,80), address=email(req.body.email), secret=password(req.body.password);
  ensure(!db.prepare('SELECT id FROM users WHERE email=?').get(address),409,'Este e-mail já está cadastrado.');
  const id=randomUUID(), hash=await hashPassword(secret);
  try{db.prepare('INSERT INTO users VALUES(?,?,?,?,?)').run(id,name,address,hash,'tutor')}catch(e){if([1555,2067].includes(e.errcode)){ensure(false,409,'Este e-mail já está cadastrado.')}throw e;}
  res.status(201).json({user:publicUser(db.prepare('SELECT * FROM users WHERE id=?').get(id))});
}};
