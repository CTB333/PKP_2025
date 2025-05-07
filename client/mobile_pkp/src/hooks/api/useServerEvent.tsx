import React, {useCallback, useEffect, useRef} from 'react';
import {useSocketContext} from '../../context/SocketProvider';
import {useUserStore} from '../../stores/useUserStore';
import useSuccessSnackBar from '../snackbar/useSuccessSnackBar';
import {IEvent} from '../../interfaces/event';
import {IService} from '../../interfaces/service';
import toString from '../../utils/toString';
import {IUser} from '../../interfaces/user';

const useServerEvent = () => {
  const recieved = useRef(false);
  const socket = useSocketContext();
  const userState = useUserStore(state => state.user);
  const setUserState = useUserStore(state => state.setUser);

  const user = useRef(userState);

  const successMsg = useSuccessSnackBar();

  const timeout = () => {
    setTimeout(() => {
      recieved.current = false;
    }, 750);
  };

  const onNewNotification = (newUser: IUser, notificationId: string) => {
    const isUser = user.current.userId === newUser.userId;
    const notification = newUser.notifications.find(
      n => n.notificationId === notificationId,
    );
    if (recieved.current || !isUser || !notification) return;
    recieved.current = true;
    setUserState(newUser);

    successMsg(notification.title);

    timeout();
  };

  //

  useEffect(() => {
    if (!socket) return () => {};

    socket.on(`user/notification/new`, onNewNotification);

    return () => {};
  }, [socket?.connected]);

  useEffect(() => {
    user.current = userState;
  }, [userState.userId]);
};

export default useServerEvent;
