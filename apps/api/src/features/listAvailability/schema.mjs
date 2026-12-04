import { z } from 'zod';
export const schema={query:z.object({date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),serviceId:z.string().min(1).max(60)})};
