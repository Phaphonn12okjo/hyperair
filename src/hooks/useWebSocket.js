import { useEffect, useRef, useState, useCallback } from 'react';

export const useWebSocket = (url) => {
  const [data, setData] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState(null);
  
  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  const reconnectAttemptsRef = useRef(0);

  // Configuration constants
  const MAX_RECONNECT_DELAY = 30000; // Cap backoff at 30 seconds
  const INITIAL_RECONNECT_DELAY = 1000;

  const connect = useCallback(() => {
    try {
      // 1. Graceful Cleanup: Close existing connection if open
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.close(1000, 'Reconnecting');
      }

      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        console.log('✅ WebSocket Connected');
        setIsConnected(true);
        setError(null);
        reconnectAttemptsRef.current = 0; // Reset attempts on success
      };

      ws.onmessage = (event) => {
        // 2. Safety Check: Ensure data is string before parsing
        if (typeof event.data !== 'string') {
          console.warn('Received non-string WebSocket message:', event.data);
          return;
        }

        try {
          const parsedData = JSON.parse(event.data);
          setData(parsedData);
          setError(null);
        } catch (err) {
          console.error('Error parsing WebSocket message:', err);
          setError('Failed to parse sensor data');
        }
      };

      ws.onerror = (event) => {
        console.error('❌ WebSocket Error');
        setError('WebSocket connection error');
      };

      ws.onclose = (event) => {
        console.log(`🔌 WebSocket Disconnected (Code: ${event.code})`);
        setIsConnected(false);

        // Don't reconnect if the component explicitly closed it (e.g. unmount)
        if (event.code === 1000 && event.reason === 'Component Unmounted') {
            return;
        }

        // 3. Exponential Backoff Logic
        const delay = Math.min(
          INITIAL_RECONNECT_DELAY * Math.pow(2, reconnectAttemptsRef.current),
          MAX_RECONNECT_DELAY
        );
        
        reconnectAttemptsRef.current += 1;

        console.log(`🔄 Reconnecting in ${delay}ms... (Attempt ${reconnectAttemptsRef.current})`);
        
        reconnectTimeoutRef.current = setTimeout(() => {
          connect();
        }, delay);
      };

    } catch (err) {
      console.error('Error creating WebSocket:', err);
      setError('Failed to create WebSocket connection');
    }
  }, [url]);

  useEffect(() => {
    connect();

    // 4. Robust Cleanup on Unmount
    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        // Code 1000 = Normal Closure
        wsRef.current.close(1000, 'Component Unmounted');
        wsRef.current = null;
      }
    };
  }, [connect]);

  const send = useCallback((message) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(message));
    } else {
      console.warn('Cannot send: WebSocket is not connected');
    }
  }, []);

  return { data, isConnected, error, send, reconnect: connect };
};