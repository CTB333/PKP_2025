import React, {createContext, PropsWithChildren, useContext} from 'react';

export type SwipeCalendarDate = {
  date: Date;
  highlightIds: string[];
  color: string;
  dataId: string;
  isEnd: boolean;
  // highlights: {highlightId: string; color: string; opacity?: number}[];
};

type SwipeCalendarProviderContextType = {
  markedDates: SwipeCalendarDate[];
  onHighlightPress: (date: Date) => void;
  onInfoPress: () => void;
};

const SwipeCalendarProviderContext =
  createContext<SwipeCalendarProviderContextType>({
    markedDates: [],
    onHighlightPress: () => {},
    onInfoPress: () => {},
  });

export const useSwipeCalendarContext = () =>
  useContext(SwipeCalendarProviderContext);

const SwipeCalendarProvider = ({
  children,
  markedDates,
  onHighlightPress,
  onInfoPress,
}: PropsWithChildren<SwipeCalendarProviderContextType>) => {
  return (
    <SwipeCalendarProviderContext.Provider
      value={{
        markedDates,
        onHighlightPress,
        onInfoPress,
      }}>
      {children}
    </SwipeCalendarProviderContext.Provider>
  );
};

export default SwipeCalendarProvider;
