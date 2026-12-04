import { randomUUID, randomBytes } from 'node:crypto';
import { ensure, text, email, password, hashPassword, verifyPassword, digest, publicUser, availability, startTime, validateDate, appointmentQuery } from '../../domain.mjs';
import { schema } from './schema.mjs';
export default {method:'post',path:'/api/pets',access:'tutor',schema,handler:({db})=>async(req,res)=>{
  const name=text(req.body.name,'Nome do pet',2,60),species=text(req.body.species,'Espécie'),size=text(req.body.size,'Porte');
  ensure(['dog','cat','other'].includes(species)&&['small','medium','large'].includes(size),400,'Espécie ou porte inválido.');
  const id=randomUUID();db.prepare('INSERT INTO pets VALUES(?,?,?,?,?)').run(id,req.user.id,name,species,size);res.status(201).json({pet:{id,name,species,size}});
}};
