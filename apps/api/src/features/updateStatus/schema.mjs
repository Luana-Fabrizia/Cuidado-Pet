import { z } from 'zod';
export const schema={params:z.object({id:z.uuid()}),body:z.object({status:z.enum(['scheduled','in_progress','ready'])})};
