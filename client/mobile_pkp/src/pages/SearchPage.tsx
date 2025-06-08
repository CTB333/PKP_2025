import {ScrollView, View} from 'react-native';
import React from 'react';
import PageScroll from '../components/PageScroll';
import useSearch, {SearchViewing} from '../hooks/pages/useSearch';
import SearchBar from '../components/inputs/SearchBar';
import {Chip, Text, useTheme} from 'react-native-paper';
import useHeader from '../hooks/components/useHeader';
import SortingMenu from '../components/SortingMenu';
import CONSTANTS from '../constants/Constants';
import EventCard from '../components/cards/EventCard';
import ServiceCard from '../components/cards/ServiceCard';
import UserImage from '../components/UserImage';
import {userInitials} from '../utils/toString';
import Spacing from '../components/Spacing';
import {LoadingCards} from '../components/cards/LoadingCards';
import STYLES, {ScreenHeight} from '../styles';
import DateRangeModal from '../components/modals/DateRangeModal';
import {SearchScreenProps} from '../navigation/TypesScreens';
import {IEvent} from '../interfaces/event';
import {IService} from '../interfaces/service';
import {IUser} from '../interfaces/user';
import {PageNames} from '../navigation/PageNames';

const SearchPage = ({navigation, route}: SearchScreenProps) => {
  const theme = useTheme();

  const {
    loading,
    query,
    viewing,
    searchResults,
    dateRangeHook,
    events,
    services,
    categories,
    allCategories,

    closeAllModals,
    toggleCategory,
    setViewing,
    setQuery,
    search,
  } = useSearch();

  useHeader({
    pageName: PageNames.Search,
    title: 'Search',
    leftIcons: [
      viewing === SearchViewing.Events
        ? {icon: 'calendar', onPress: dateRangeHook.openModal}
        : undefined,
    ],
    rightComponent: (
      <SortingMenu
        title={viewing === SearchViewing.Services ? 'Offers' : viewing}
        titleSize="titleSmall"
        icon={'menu'}
        iconSize={CONSTANTS.iconSize * 1.5}
        selected={viewing}
        items={[
          {
            title: SearchViewing.Events,
            onPress: () => setViewing(SearchViewing.Events),
          },
          {
            title: SearchViewing.Users,
            onPress: () => setViewing(SearchViewing.Users),
          },
          {
            title: 'Offers',
            onPress: () => setViewing(SearchViewing.Services),
          },
        ]}
      />
    ),
    deps: [viewing],
  });

  const NoResults = ({type}: {type: string}) => (
    <View style={[{height: ScreenHeight - 300}, STYLES.center]}>
      <Text variant="titleSmall">
        Could not find any {type} matching your filters
      </Text>
    </View>
  );

  const toEvent = (ev: IEvent) => {
    navigation.navigate('EventDetails', {eventId: ev.eventId});
    closeAllModals();
  };

  const toService = (ser: IService) => {
    navigation.navigate('ServiceDetails', {serviceId: ser.serviceId});
    closeAllModals();
  };

  const toUser = (usr: IUser) => {
    navigation.navigate('UserProfile', {userId: usr.userId});
    closeAllModals();
  };

  return (
    <PageScroll onRefresh={search}>
      <SearchBar
        placeHolder="Search..."
        value={query}
        autoCapitalize="none"
        setValue={setQuery}
        onIconPress={search}
      />
      <Spacing vertical={15} />
      {viewing !== SearchViewing.Users && categories.length > 0 && (
        <ScrollView horizontal style={{paddingBottom: 10}}>
          {categories.map(st => (
            <Chip
              key={st}
              mode="outlined"
              style={[{marginRight: 5, borderColor: theme.colors.primary}]}
              textStyle={[{color: theme.colors.primary}]}
              onClose={() => toggleCategory(st)}
              onPress={() => toggleCategory(st)}
              closeIcon={'close'}
              selectedColor={theme.colors.primary}>
              {st}
            </Chip>
          ))}
        </ScrollView>
      )}
      {viewing !== SearchViewing.Users &&
        categories.length > 0 &&
        allCategories.length > 0 && <Spacing vertical={5} />}

      {viewing !== SearchViewing.Users && allCategories.length > 0 && (
        <ScrollView horizontal style={{paddingBottom: 10}}>
          {allCategories.map(st => (
            <Chip
              key={st}
              mode="outlined"
              style={[{marginRight: 5}]}
              onPress={() => toggleCategory(st)}>
              {st}
            </Chip>
          ))}
        </ScrollView>
      )}

      {viewing !== SearchViewing.Users && <Spacing vertical={10} />}

      {loading ? (
        <LoadingCards />
      ) : (viewing === SearchViewing.Events && events.length === 0) ||
        (viewing === SearchViewing.Users && searchResults.users.length === 0) ||
        (viewing === SearchViewing.Services &&
          searchResults.services.length === 0) ? (
        <NoResults type={viewing.toLocaleLowerCase()} />
      ) : viewing === SearchViewing.Events ? (
        events.map(event => (
          <EventCard
            key={event.eventId}
            vendorTimer
            {...event}
            onPress={() => toEvent(event)}
          />
        ))
      ) : viewing === SearchViewing.Services ? (
        services.map(service => (
          <ServiceCard
            key={service.serviceId}
            {...service}
            onPress={() => toService(service)}
          />
        ))
      ) : (
        searchResults.users.map(user => (
          <View key={user.userId}>
            <UserImage
              type="small"
              label={userInitials(user)}
              title={user.userName}
              subTitle={`${user.firstName} ${user.lastName}`}
              onPress={() => toUser(user)}
            />
            <Spacing vertical={15} />
          </View>
        ))
      )}

      <Spacing vertical={150} />
      <DateRangeModal {...dateRangeHook} />
    </PageScroll>
  );
};

export default SearchPage;
