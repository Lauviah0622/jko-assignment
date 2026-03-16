import type { FromSchema } from 'json-schema-to-ts'
import { searchQuerySchema, makeSearchResponseSchema } from "../schema";


export const charityResponseSchema = makeSearchResponseSchema({
  type: 'object',
  properties: {
    avatar: { type: 'string', format: 'uri' },
    name: { type: 'string' },
    desc: { type: 'string' },
    types: {
      type: 'array',
      items: { type: 'string' },
    },
  },
  required: ['avatar', 'name', 'desc', 'types'],
  additionalProperties: false,
}); 

export const charityQuerySchema = searchQuerySchema;
export type CharitySearchSchema = FromSchema<typeof searchQuerySchema>;
export type CharityResponseSchema = FromSchema<typeof charityResponseSchema>;