import React, {useState} from 'react';

export const useLoading = (initial: boolean = false) => {
  const [loading, setLoading] = useState(initial);

  const startLoad = () => setLoading(true);
  const endLoad = () => setLoading(false);

  return {loading, setLoading, startLoad, endLoad};
};
