import { useReducer } from "react";
import { ChatContext } from "./ChatContext";

/* ================= REDUCER ================= */

const chatReducer = (state, action) => {
  switch (action.type) {
    case "SET_UNREAD_CHATS":
      return {
        ...state,
        unreadChats:
          typeof action.payload === "function"
            ? action.payload(state.unreadChats)
            : action.payload ?? {},
      };

    case "MARK_AS_READ": {
      const updated = { ...state.unreadChats };
      delete updated[action.payload];
      return {
        ...state,
        unreadChats: updated,
      };
    }

    case "CLEAR_UNREAD_CHATS":
      return {
        ...state,
        unreadChats: {},
      };
      case "GET_TOTAL_UNREAD":
        return state;

    default:
      return state;
  }
};

/* ================= INITIAL STATE ================= */

const initialState = {
  unreadChats: {},
};

/* ================= PROVIDER ================= */

const ChatProvider = ({ children }) => {
  const [chatState, dispatch] = useReducer(chatReducer, initialState);

  /* ================= ACTIONS ================= */

  const setUnreadChats = (chats) => {
    dispatch({
      type: "SET_UNREAD_CHATS",
      payload: chats,
    });
  };

  const markAsRead = (chatId) => {
    dispatch({
      type: "MARK_AS_READ",
      payload: chatId,
    });
  };

  const clearUnreadChats = () => {
    dispatch({ type: "CLEAR_UNREAD_CHATS" });
  };
  const totalUnread = Object.values(chatState.unreadChats).reduce(
    (sum, count) => sum + count,
    0
  );

  return (
    <ChatContext.Provider
      value={{
        unreadChats: chatState.unreadChats,
        setUnreadChats,
        totalUnread,
        markAsRead,
        clearUnreadChats,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export default ChatProvider;
