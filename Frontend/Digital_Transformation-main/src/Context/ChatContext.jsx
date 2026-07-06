import { createContext, useContext } from "react";

export const ChatContext = createContext({
    unreadChats: {},
    setUnreadChats: () => {},
    totalUnread: 0,
    markAsRead: () => {},
    clearUnreadChats: () => {},
});


export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
