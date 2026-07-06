import { useState, useEffect } from "react";
import { WEB_SOCKET_URL } from "../Constants";
import { useChatContext } from "../Context/ChatContext";

let globalWs;
let globalListeners = [];
let connectionListeners = [];

export function useWebSocket(url = WEB_SOCKET_URL, userId) {
  const [messages, setMessages] = useState([]);
  const [chat, setChat] = useState(0);
  const {setUnreadChats} =useChatContext()
  const [isConnected, setIsConnected] = useState(false); // ✅ NEW
  

  // إنشاء الاتصال مرة واحدة فقط
  if (!globalWs || globalWs.readyState === WebSocket.CLOSED) {
    globalWs = new WebSocket(url);

    globalWs.onopen = () => {
      console.log("WebSocket connected");
      connectionListeners.forEach((cb) => cb(true));
    };

    globalWs.onclose = () => {
      console.log("WebSocket disconnected");
      connectionListeners.forEach((cb) => cb(false));
    };

    globalWs.onerror = (err) => {
      console.error("WebSocket error:", err);
      connectionListeners.forEach((cb) => cb(false));
    };

    globalWs.onmessage = (event) => {
      const data = JSON.parse(event.data);
      globalListeners.forEach((listener) => listener(data));
    };
  }

  useEffect(() => {
    // 📨 messages listener
    const listener = (data) => {
      setMessages((prev) => [...prev, data]);
      if (data.id?.includes(userId) && (data.data.type !== "message" && data?.data?.type)) {
        console.log(data);
        
        const {conversationId}=data.data
        setUnreadChats((prev) => ({
          ...prev,
          [conversationId]: (prev[conversationId] || 0) + 1,
        }));
      }
    };

    globalListeners.push(listener);

    // 🔌 connection listener
    const connectionListener = (status) => {
      setIsConnected(status);
    };

    connectionListeners.push(connectionListener);

    // set initial state
    if (globalWs.readyState === WebSocket.OPEN) {
      setIsConnected(true);
    }

    return () => {
      globalListeners = globalListeners.filter((l) => l !== listener);
      connectionListeners = connectionListeners.filter(
        (l) => l !== connectionListener
      );
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const sendMessage = (data) => {
    if (globalWs?.readyState === WebSocket.OPEN) {
      globalWs.send(JSON.stringify(data));
    }
  };

  // ✅ RETURN connection state
  return [messages,isConnected, sendMessage, chat, setChat];
}