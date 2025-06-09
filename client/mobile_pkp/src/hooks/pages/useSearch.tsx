import React, {useEffect, useRef, useState} from 'react';
import useLoadingError from '../utils/useLoadingError';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useSocket from '../utils/useSocket';
import {IUser} from '../../interfaces/user';
import {IEvent} from '../../interfaces/event';
import {IService} from '../../interfaces/service';
import {useDebounce} from 'use-debounce';
import useDateRange from '../utils/useDateRange';
import {AllServiceTypes, ServiceTypes} from '../../interfaces/serviceTypes';
import {produce} from 'immer';
import useFetch from '../utils/useFetch';
import Log from '../../utils/log';

type SearchResults = {
  users: IUser[];
  events: IEvent[];
  services: IService[];
};

export enum SearchViewing {
  Organizers = 'Organizers',
  Vendors = 'Vendors',
  Events = 'Events',
  Services = 'Offers',
}

const useSearch = () => {
  const mostRecent = useRef(0);
  const {loading, startLoad, endLoad, error, setError, clear} =
    useLoadingError();
  useErrorSnackBar({error, clear});

  const [viewing, setViewing] = useState<SearchViewing>(SearchViewing.Events);
  const [categories, setCategories] = useState<ServiceTypes[]>([]);
  const allCategories = AllServiceTypes.filter(st => !categories.includes(st));

  const [query, setQuery] = useState('');
  const [debounceQuery] = useDebounce(query, 150);

  const dateRangeHook = useDateRange();

  const [searchResults, setSearchResults] = useState<SearchResults>({
    users: [],
    events: [],
    services: [],
  });
  const events = (
    dateRangeHook.viewAll
      ? searchResults.events
      : searchResults.events.filter(dateRangeHook.filter)
  ).filter(ev => {
    if (categories.length === 0) return true;

    for (let cat of ev.vendorCategories) {
      if (categories.includes(cat as ServiceTypes)) return true;
    }

    return false;
  });
  const services = searchResults.services.filter(service => {
    if (categories.length === 0) return true;

    for (let cat of service.categories) {
      if (categories.includes(cat as ServiceTypes)) return true;
    }

    return false;
  });

  const {post} = useFetch();

  const isShowingUsers =
    viewing === SearchViewing.Organizers || viewing === SearchViewing.Vendors;
  const organizers = searchResults.users.filter(user => user.events.length > 0);
  const vendors = searchResults.users.filter(user => user.services.length > 0);

  useEffect(() => {
    search();
  }, [debounceQuery]);

  // useEffect(() => {
  //   Log.space(Log.json(searchResults));
  // }, [Log.json(searchResults)]);

  const toggleCategory = (cat: ServiceTypes) => {
    setCategories(prev => {
      if (!prev.includes(cat)) return [...prev, cat];
      return prev.filter(st => st !== cat);
    });
  };

  const search = async () => {
    mostRecent.current += 1;

    const data = {
      query,
      mostRecent: mostRecent.current,
    };

    startLoad();

    const res = await post<{
      users: IUser[];
      events: IEvent[];
      services: IService[];
      mostRecent: number;
    }>('/search', data);

    endLoad();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    if (res.data.mostRecent !== mostRecent.current) return;

    setSearchResults({
      events: res.data.events,
      users: res.data.users,
      services: res.data.services,
    });
  };

  const closeAllModals = () => {
    dateRangeHook.closeModal();
  };

  return {
    searchResults,
    organizers,
    vendors,
    loading,
    query,
    viewing,
    isShowingUsers,
    dateRangeHook,
    events,
    services,
    categories,
    allCategories,

    closeAllModals,
    setViewing,
    setQuery,
    search,
    toggleCategory,
  };
};

export default useSearch;
