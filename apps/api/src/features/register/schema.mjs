import { z } from 'zod';
export const schema={body:z.object({name:z.string().trim().min(2).max(80),email:z.string().trim().email().max(254),password:z.string().min(12).max(128)})};
