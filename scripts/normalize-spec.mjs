/** Normalize Fastify's nullable type arrays for the OpenAPI 3.0 generator. */
export function normalizeSpec(specification) {
  const result = structuredClone(specification);
  function visit(value) {
    if (!value || typeof value !== 'object') return;
    if (Array.isArray(value)) {
      value.forEach(visit);
      return;
    }
    if (Array.isArray(value.type)) {
      const types = value.type;
      const nonNull = types.filter((type) => type !== 'null');
      if (types.length !== 2 || nonNull.length !== 1 || !types.includes('null')) {
        throw new Error(`Unsupported schema type array: ${JSON.stringify(types)}`);
      }
      value.type = nonNull[0];
      value.nullable = true;
    }
    Object.values(value).forEach(visit);
  }
  if (result.openapi?.startsWith('3.0.')) visit(result);
  return result;
}
