import { readFile,writeFile,mkdir } from 'node:fs/promises';
const source=await readFile('apps/api/src/routes.mjs','utf8');
if(!source.includes('// SLICE '))throw new Error('Migração já aplicada; nenhum arquivo será alterado.');
const segments=source.split(/\/\/ SLICE (\w+)\r?\n/);
const schemas={
register:"{body:z.object({name:z.string().trim().min(2).max(80),email:z.string().trim().email().max(254),password:z.string().min(12).max(128)})}",
login:"{body:z.object({email:z.string().trim().email().max(254),password:z.string().min(12).max(128)})}",
logout:"{body:z.object({})}",
createPet:"{body:z.object({name:z.string().trim().min(2).max(60),species:z.enum(['dog','cat','other']),size:z.enum(['small','medium','large'])})}",
listAvailability:"{query:z.object({date:z.string().regex(/^\\d{4}-\\d{2}-\\d{2}$/),serviceId:z.string().min(1).max(60)})}",
createAppointment:"{body:z.object({petId:z.uuid(),serviceId:z.string().min(1).max(60),date:z.string().regex(/^\\d{4}-\\d{2}-\\d{2}$/),time:z.string().regex(/^\\d{2}:\\d{2}$/)})}",
staffAppointments:"{query:z.object({date:z.string().regex(/^\\d{4}-\\d{2}-\\d{2}$/),page:z.coerce.number().int().min(1).max(10000).default(1)})}",
listAppointments:"{query:z.object({page:z.coerce.number().int().min(1).max(10000).default(1)})}",
listPets:"{query:z.object({page:z.coerce.number().int().min(1).max(10000).default(1)})}",
updateStatus:"{params:z.object({id:z.uuid()}),body:z.object({status:z.enum(['in_progress','ready'])})}"
};
const imports="import { randomUUID, randomBytes } from 'node:crypto';\nimport { ensure, text, email, password, hashPassword, verifyPassword, digest, publicUser, availability, startTime, validateDate, appointmentQuery } from '../../domain.mjs';\nimport { schema } from './schema.mjs';\n";
const names=[];
for(let i=1;i<segments.length;i+=2){const name=segments[i];names.push(name);let object=segments[i+1].trim().replace(/\n\];\s*$/,'').replace(/,\s*$/,'');object=object.replace(/handler:/,'schema,handler:');const dir=`apps/api/src/features/${name}`;await mkdir(dir,{recursive:true});await writeFile(dir+'/route.mjs',imports+'export default '+object+';\n');await writeFile(dir+'/schema.mjs',"import { z } from 'zod';\nexport const schema="+(schemas[name]||'{}')+';\n');}
await writeFile('apps/api/src/features/index.mjs',names.map(n=>`import ${n} from './${n}/route.mjs';`).join('\n')+'\nexport const routes=['+names.join(',')+'];\n');
await writeFile('apps/api/src/routes.mjs',"export { routes } from './features/index.mjs';\n");
console.log(`${names.length} casos de uso separados.`);
