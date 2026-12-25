import { Ajv, type AnySchema } from 'ajv';
import addFormatsModule from 'ajv-formats';

const ajv = new Ajv({ allErrors: true });
addFormatsModule.default(ajv);

/** Returns every violation as readable text; an empty array means the value matches. */
export function schemaErrors(schema: AnySchema, value: unknown): string[] {
  const validate = ajv.compile(schema);
  if (validate(value)) return [];
  return (validate.errors ?? []).map((error) => `${error.instancePath || '/'} ${error.message}`);
}
