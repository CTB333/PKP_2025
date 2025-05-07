import React from 'react';
import CONSTANTS from '../../constants/Constants';
import toString from '../../utils/toString';
import FetchUtils from '../../utils/fetch';

type UseFetch = {
  baseUrl: string;
};

type FetchResponse<T> = {
  data?: T;
  err?: string;
};
/**
 * All URLs must use "/" before the path given
 */
const useFetch = ({baseUrl}: UseFetch = {baseUrl: CONSTANTS.serverUrl}) => {
  const get = async <T,>(uri: string): Promise<FetchResponse<T>> => {
    const url = baseUrl + uri;

    try {
      const data = await (
        await fetch(url, {
          method: 'GET',
        })
      ).json();

      if (data?.err)
        return {
          err: data.err,
        };

      return {
        data,
      } as {data: T};
    } catch (err: any) {
      return {
        err: err.message,
      };
    }
  };

  const post = async <T,>(
    uri: string,
    body: any,
  ): Promise<FetchResponse<T>> => {
    const url = baseUrl + uri;

    try {
      const data = await (
        await fetch(url, {
          ...FetchUtils.postBody(body),
        })
      ).json();

      if (data?.err)
        return {
          err: data.err,
        };

      return {
        data,
      } as {data: T};
    } catch (err: any) {
      return {
        err: err.message,
      };
    }
  };

  return {
    get,
    post,
  };
};

export default useFetch;
