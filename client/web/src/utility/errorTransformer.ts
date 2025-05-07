export const errorTransformer = (val: string) => {
  if (val.toLowerCase() === "failed to fetch") {
    return `Internal service error`;
  }

  return val;
};
