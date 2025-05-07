export type FetchDataWithError<T> = (T | undefined) & {
  err?: string;
  error?: string;
};
