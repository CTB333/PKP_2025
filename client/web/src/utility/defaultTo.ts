export const defaultTo = <T>(defaultValue: T, preferValue?: T) =>
  preferValue !== undefined && preferValue !== null
    ? preferValue
    : defaultValue;
