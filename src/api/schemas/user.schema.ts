const text = { type: 'string', pattern: '\\S' } as const;
const coordinate = { type: 'string', pattern: '^-?\\d+(\\.\\d+)?$' } as const;

/** Unknown extra properties are allowed: adding a field does not break API consumers. */
export const userSchema = {
  type: 'object',
  required: ['id', 'name', 'username', 'email', 'address', 'phone', 'website', 'company'],
  properties: {
    id: { type: 'integer', minimum: 1 },
    name: text,
    username: text,
    email: { type: 'string', format: 'email' },
    address: {
      type: 'object',
      required: ['street', 'suite', 'city', 'zipcode', 'geo'],
      properties: {
        street: text,
        suite: text,
        city: text,
        zipcode: text,
        geo: {
          type: 'object',
          required: ['lat', 'lng'],
          properties: { lat: coordinate, lng: coordinate },
        },
      },
    },
    phone: text,
    website: { type: 'string', format: 'hostname' },
    company: {
      type: 'object',
      required: ['name', 'catchPhrase', 'bs'],
      properties: { name: text, catchPhrase: text, bs: text },
    },
  },
} as const;
