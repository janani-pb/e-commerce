import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './useAuth';

export const useSocket = () => {
  const socketRef = useRef(null);
  const { accessToken } = useAuth();

  useEffect(() => {
    if (!accessToken) return;

    socketRef.current = io(window.location.origin, {
      auth: { token: accessToken },
      transports: ['websocket', 'polling'],
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, [accessToken]);

  return socketRef.current;
};
