import { useRef } from "react";
import { CONSTANTS } from "../../constants";

export type FetchResponse<T> = {
  data?: T;
  err?: string;
};

export type FetchCB<T> = (response: FetchResponse<T>) => void;

export const useFetch = () => {
  const postAbort = useRef<AbortController | null>(null);
  const getAbort = useRef<AbortController | null>(null);

  // Url Example "/events"
  const post = <T,>(url: string, data: any, cb: FetchCB<T>) => {
    if (postAbort.current) {
      postAbort.current.abort();
    }

    postAbort.current = new AbortController();

    fetch(CONSTANTS.apiUrl + url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, apiToken: CONSTANTS.apiToken }),
      signal: postAbort.current.signal,
    })
      .then((response) => response.json())
      .then((response) => {
        let fetchResponse: FetchResponse<T> = {};

        if (response.err) fetchResponse = { err: response.err };
        else if (response.error) fetchResponse = { err: response.error };
        else fetchResponse = { data: response };

        cb(fetchResponse);
        postAbort.current = null;
      })
      .catch((err) => {
        cb({ err: err.message });
        postAbort.current = null;
      });
  };

  // Url Example "/events"
  const get = <T,>(url: string, cb: FetchCB<T>) => {
    if (getAbort.current) {
      getAbort.current.abort();
    }

    getAbort.current = new AbortController();

    fetch(CONSTANTS.apiUrl + url, { method: "GET" })
      .then((response) => response.json())
      .then((response) => {
        let fetchResponse: FetchResponse<T> = {};

        if (response.err) fetchResponse = { err: response.err };
        else if (response.error) fetchResponse = { err: response.error };
        else fetchResponse = { data: response };

        cb(fetchResponse);
        getAbort.current = null;
      })
      .catch((err) => {
        cb({ err: err.message });
        getAbort.current = null;
      });
  };

  return {
    post,
    get,
  };
};
