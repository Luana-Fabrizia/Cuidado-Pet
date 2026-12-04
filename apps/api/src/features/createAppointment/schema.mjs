import { z } from 'zod';
export const schema={body:z.object({petId:z.uuid(),serviceId:z.string().min(1).max(60),date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),time:z.string().regex(/^\d{2}:\d{2}$/)})};
