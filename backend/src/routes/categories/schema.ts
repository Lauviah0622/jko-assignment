import type { FromSchema, JSONSchema } from 'json-schema-to-ts'



export const categoriesResponseSchema = {
  type: 'array',
  items: {
    type: 'object',
    properties: {
      key: { type: 'string', minLength: 1 },
      name: { type: 'string', minLength: 1 },
    },
  },
} as const satisfies JSONSchema;


export type CategoriesResponse = FromSchema<typeof categoriesResponseSchema>;