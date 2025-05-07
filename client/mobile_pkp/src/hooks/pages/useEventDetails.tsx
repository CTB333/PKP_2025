import {useCallback} from 'react';
import toString from '../../utils/toString';
import {useUserStore} from '../../stores/useUserStore';
import useGetEvent from '../api/useGetEvent';
import {produce} from 'immer';
import useGetUser from '../api/useGetUser';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import {areApplicationsClosed, isEventOver} from '../../utils/event';
import useGetReviews from '../api/useGetReviews';

type UseEventDetails = {
  eventId: string;
};

const useEventDetails = ({eventId}: UseEventDetails) => {
  const user = useUserStore(state => state.user);

  const {event, loading: eventLoading} = useGetEvent({
    eventId,
    fireOnNavigate: true,
  });

  const {
    user: organizer,
    loading: organizerLoading,
    error,
    clearErr,
  } = useGetUser({userId: event?.organizerId});
  useErrorSnackBar({error, clear: clearErr});

  const {reviews, loading: reviewsLoading} = useGetReviews({eventId});

  const dates = event
    ? produce(event.dates, draft => {
        return draft.sort((a, b) => a.start - b.start);
      })
    : [];
  const categories = event
    ? produce(event.vendorCategories, draft => {
        return draft.sort((a, b) => b.length - a.length);
      })
    : [];
  const isOrganizer = event?.organizerId === user.userId;

  const applicationsClosed = event ? areApplicationsClosed(event) : false;
  const eventIsOver = event ? isEventOver(event) : false;

  const loading = organizerLoading || eventLoading;

  const getEarliestDate = () => {
    if (!event) return;
    const sorted = event.dates
      .filter(eDate => eDate.start > new Date().getTime())
      .sort((a, b) => a.start - b.start);
    if (sorted.length === 0) return;
    return sorted[0];
  };

  const hasApplied = useCallback(() => {
    if (!user || !event) return false;

    const userId = user.userId;
    const allVendors = event.vendors.filter(
      enlistable => enlistable.applicantId === userId,
    );

    return allVendors.length > 0;
  }, [toString(event), user.userId]);

  return {
    loading,
    event,
    dates,
    categories,
    isOrganizer,
    earliestDate: getEarliestDate(),
    organizer,
    applicationsClosed,
    eventIsOver,
    reviews,
    reviewsLoading,

    hasApplied,
  };
};

export default useEventDetails;
