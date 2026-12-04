import { z } from 'zod';
export const schema={query:z.object({date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),page:z.coerce.number().int().min(1).max(10000).default(1)})};
