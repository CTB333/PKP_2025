import React, {useEffect, useState} from 'react';
import useSocket from '../utils/useSocket';

const useAsyncEventUpdate = (
  onUpdate: (eventId: string) => void = () => {},
) => {
  const [eventId, setEventId] = useState('');

  useSocket(
    `event/async/update`,
    (eventId: string) => {
      setEventId(eventId);
    },
    () => {},
  );

  useEffect(() => {
    if (eventId.length > 0) onUpdate(eventId);
  }, [eventId]);
};

export default useAsyncEventUpdate;
