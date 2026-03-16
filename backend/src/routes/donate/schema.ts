import type { FromSchema, JSONSchema } from 'json-schema-to-ts'


export const searchQuerySchema = {
  type: 'object',
  properties: {
    type: { type: 'string' },
    search: { type: 'string' },
    perPage: { type: 'integer', minimum: 1, maximum: 100 },
    page: { type: 'integer', minimum: 1 },
  },
  additionalProperties: false,
} as const satisfies JSONSchema;

export const searchResponseSchema = {
  type: 'object',
  properties: {
    hasNextPage: { type: 'boolean' },
    perPage: { type: 'integer', minimum: 1, maximum: 100 },
    page: { type: 'integer', minimum: 1 },
    search: { type: 'string', minLength: 1 },
    data: {
      type: 'array',
      items: { $ref: '#/definitions/Item' },
    },
  },
  required: ['perPage', 'page', 'search', 'data'],
  additionalProperties: false,
} as const satisfies JSONSchema;

export const makeSearchResponseSchema = <T extends JSONSchema>(item: T) => {
  return {
    type: 'object',
    definitions: {
      Item: item,
    },
    properties: {
      hasNextPage: { type: 'boolean' },
      perPage: { type: 'integer', minimum: 1, maximum: 100 },
      page: { type: 'integer', minimum: 1 },
      search: { type: 'string', minLength: 1 },
      data: {
        type: 'array',
        items: { $ref: '#/definitions/Item' },
      },
    },
    required: ['perPage', 'page', 'search', 'data'],
    additionalProperties: false,
  } as const satisfies JSONSchema;
}


export type SearchQuery = FromSchema<typeof searchQuerySchema>;
export type SearchResponse = FromSchema<typeof searchResponseSchema>;