import { randomUUID } from 'node:crypto';
import { openDatabase } from './db.mjs';
import { hashPassword, password, email } from './domain.mjs';
export async function seed(db,env=process.env){
  for(const [role,prefix,name] of [['staff','STAFF','Equipe Cuidado Pet'],['tutor','TUTOR','Tutor Demonstração']]){
    const secret=env[`DEMO_${prefix}_PASSWORD`];if(!secret)continue;password(secret);
    const address=email(env[`DEMO_${prefix}_EMAIL`]||`${role==='staff'?'funcionario':'tutor'}@cuidado.pet`);
    if(db.prepare('SELECT id FROM users WHERE email=?').get(address))continue;
    const id=randomUUID();db.prepare('INSERT INTO users VALUES(?,?,?,?,?)').run(id,name,address,await hashPassword(secret),role);
    if(role==='tutor')db.prepare('INSERT INTO pets VALUES(?,?,?,?,?)').run(randomUUID(),id,'Luna','dog','small');
  }
}
if(process.argv[1]?.endsWith('seed.mjs')){
  if(!process.env.DEMO_STAFF_PASSWORD)throw new Error('Defina DEMO_STAFF_PASSWORD no .env antes de criar a conta de funcionário.');
  const db=openDatabase(process.env.DATABASE_PATH||'./data/cuidado-pet.sqlite');try{await seed(db);console.log('Preparação concluída. Contas existentes foram preservadas.')}finally{db.close()}
}
