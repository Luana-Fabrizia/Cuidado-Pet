import { z } from 'zod';
export const schema={body:z.object({name:z.string().trim().min(2).max(60),species:z.enum(['dog','cat','other']),size:z.enum(['small','medium','large'])})};
