import StringValidation from "./stringValidation";

const searchAll = (data: any) => {
  if (!StringValidation.isString(data?.query)) throw new Error(`Missing query`);

  return { query: data.query as string };
};

const SearchValidation = {
  searchAll,
};

export default SearchValidation;
