import { useEffect, useState } from "react";
import { FilterResultsHeaderProps, Side } from "../../components";
import { toString } from "../../utility";
import { CalendarMonth, CheckCircle, LocationOn } from "@mui/icons-material";
import { produce } from "immer";

type FilterProps<T> = {
  side?: Side;
  place?: number;
  filter: (dataPoint: T, btnIsActive: boolean) => boolean;
  isActive?: (prev: boolean) => boolean;
  onPress?: () => void;
};

type UseFilterResultsProps<T> = {
  data?: T[];
  showSearchBar?: boolean;
  searchSide?: Side;

  dateFilter?: FilterProps<T>;
  locationFilter?: FilterProps<T>;
  checkedFilter?: FilterProps<T>;

  onFilterText?: (text: string, dataPoint: T) => boolean;
};

export const useFilterResults = <T,>({
  data = [],
  showSearchBar = true,
  searchSide = Side.Middle,

  dateFilter,
  locationFilter,
  checkedFilter,

  onFilterText = () => true,
}: UseFilterResultsProps<T>) => {
  const [searchText, setSearchText] = useState("");
  const [filteredData, setFilteredData] = useState(data);

  const [filters, setFilters] = useState({
    calendar: false,
    location: false,
    checked: false,
  });

  useEffect(() => {
    onSearch();
  }, [toString(data), filters.calendar, filters.location, filters.checked]);

  const onSearch = () => {
    let filtered = data;

    if (showSearchBar)
      filtered = filtered.filter((dataPoint) =>
        onFilterText(searchText, dataPoint)
      );

    if (dateFilter?.filter)
      filtered = filtered.filter((dataPoint) =>
        dateFilter.filter(dataPoint, filters.calendar)
      );

    if (locationFilter?.filter)
      filtered = filtered.filter((dataPoint) =>
        locationFilter.filter(dataPoint, filters.location)
      );

    if (checkedFilter?.filter)
      filtered = filtered.filter((dataPoint) =>
        checkedFilter.filter(dataPoint, filters.checked)
      );

    setFilteredData(filtered);
  };

  const onCalendarPress = () => {
    if (dateFilter?.onPress) dateFilter.onPress();

    setFilters((prev) =>
      produce(prev, (draft) => {
        draft.calendar = dateFilter?.isActive
          ? dateFilter.isActive(draft.calendar)
          : !draft.calendar;
      })
    );
  };

  const onCheckPress = () => {
    if (checkedFilter?.onPress) checkedFilter.onPress();

    setFilters((prev) =>
      produce(prev, (draft) => {
        draft.checked = checkedFilter?.isActive
          ? checkedFilter.isActive(draft.checked)
          : !draft.checked;
      })
    );
  };

  const onLocationPress = () => {
    if (locationFilter?.onPress) locationFilter.onPress();

    setFilters((prev) =>
      produce(prev, (draft) => {
        draft.location = locationFilter?.isActive
          ? locationFilter.isActive(draft.location)
          : !draft.location;
      })
    );
  };

  const searchBar: FilterResultsHeaderProps["searchBar"] = showSearchBar
    ? {
        text: searchText,
        setText: setSearchText,
      }
    : undefined;

  const searchButton: FilterResultsHeaderProps["searchButton"] = {
    side: searchSide,
    onPress: onSearch,
  };

  const iconButtons: FilterResultsHeaderProps["iconButtons"] = [
    dateFilter?.filter
      ? {
          icon: <CalendarMonth />,
          place: dateFilter.place ?? 1,
          side: dateFilter.side ?? Side.Right,
          active: filters.calendar,
          onPress: onCalendarPress,
        }
      : undefined,
    locationFilter?.filter
      ? {
          icon: <LocationOn />,
          place: locationFilter.place ?? 2,
          side: locationFilter.side ?? Side.Right,
          active: filters.location,
          tooltip: "Show results near location",
          onPress: onLocationPress,
        }
      : undefined,
    checkedFilter?.filter
      ? {
          icon: <CheckCircle />,
          place: checkedFilter.place ?? 3,
          side: checkedFilter.side ?? Side.Right,
          tooltip: "Show finished events only",
          active: filters.checked,
          onPress: onCheckPress,
        }
      : undefined,
  ];

  const filterComponentProps: FilterResultsHeaderProps = {
    searchBar,
    searchButton,
    iconButtons,
  };

  return {
    filteredData,
    filterComponentProps,
  };
};
