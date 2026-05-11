import { createContext, useEffect, useMemo, useReducer } from "react";
import { currentUser, initialConversations } from "../data/chatData.js";
import { createMockChatSocket } from "../services/mockChatSocket.js";

export const ChatContext = createContext(null);

// STEP 04 - Create the shared chat state shape.
// Put all shared chat state in one place.
// This is the state you would usually need across multiple components:
// selected conversation, messages, filters, draft text, socket status.
const initialState = {
  conversations: initialConversations,
  activeId: initialConversations[0].id,
  query: "",
  filter: "all",
  composer: "",
  sidebarOpen: false,
  socketStatus: "connecting",
  typingByConversation: {},
};

function getCurrentTime() {
  return new Intl.DateTimeFormat("en", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function addMessageToConversation(conversations, message, activeId) {
  // Keep this immutable. React state should be replaced with new objects,
  // not mutated in place, so React can detect what changed and re-render.
  return conversations.map((conversation) => {
    if (conversation.id !== message.conversationId) return conversation;

    const unread = message.senderId === currentUser.id || conversation.id === activeId ? conversation.unread : conversation.unread + 1;

    return {
      ...conversation,
      unread,
      messages: [...conversation.messages, message],
    };
  });
}

function chatReducer(state, action) {
  // STEP 05 - Create reducer actions for every chat event.
  // Use a reducer when the app has many event-style updates.
  // Explain it like this:
  // "The UI dispatches actions, and the reducer returns the next state."
  switch (action.type) {
    case "SELECT_CONVERSATION":
      // User clicked a channel/group/DM.
      // Update active conversation and clear unread count.
      return {
        ...state,
        activeId: action.payload,
        sidebarOpen: false,
        conversations: state.conversations.map((conversation) =>
          conversation.id === action.payload ? { ...conversation, unread: 0 } : conversation
        ),
      };

    case "SET_QUERY":
      // User typed in sidebar search.
      return { ...state, query: action.payload };

    case "SET_FILTER":
      // User selected All / Channels / Groups / DMs.
      return { ...state, filter: action.payload };

    case "SET_COMPOSER":
      // User typed a message draft.
      return { ...state, composer: action.payload };

    case "OPEN_SIDEBAR":
      return { ...state, sidebarOpen: true };

    case "CLOSE_SIDEBAR":
      return { ...state, sidebarOpen: false };

    case "SOCKET_STATUS_CHANGED":
      // Mock socket moved between connecting / connected / reconnecting.
      return { ...state, socketStatus: action.payload };

    case "ADD_MESSAGE":
      // Handles both optimistic local messages and incoming socket messages.
      return {
        ...state,
        conversations: addMessageToConversation(state.conversations, action.payload, state.activeId),
      };

    case "MESSAGE_ACKNOWLEDGED":
      // Server acknowledgement changes "sending" to "sent".
      // In a real app this could also update the final server message id.
      return {
        ...state,
        conversations: state.conversations.map((conversation) => {
          if (conversation.id !== action.payload.conversationId) return conversation;

          return {
            ...conversation,
            messages: conversation.messages.map((message) =>
              message.id === action.payload.clientId ? { ...message, status: "sent" } : message
            ),
          };
        }),
      };

    case "START_TYPING":
      // Store who is typing per conversation.
      return {
        ...state,
        typingByConversation: {
          ...state.typingByConversation,
          [action.payload.conversationId]: action.payload.userId,
        },
      };

    case "STOP_TYPING": {
      // Remove typing state when the socket says the user stopped typing.
      const nextTyping = { ...state.typingByConversation };
      delete nextTyping[action.payload.conversationId];
      return { ...state, typingByConversation: nextTyping };
    }

    default:
      return state;
  }
}

function selectVisibleConversations(conversations, filter, query) {
  // STEP 06 - Create selectors for derived data.
  // Keep derived data outside JSX. This makes render code cleaner.
  return conversations.filter((conversation) => {
    const matchesType = filter === "all" || conversation.type === filter;
    const matchesQuery = conversation.name.toLowerCase().includes(query.toLowerCase());
    return matchesType && matchesQuery;
  });
}

export function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  // STEP 07 - Derive the active conversation from activeId.
  // Derived state:
  // We store only activeId, then calculate the full active conversation.
  // This avoids duplicating the same conversation object in state.
  const activeConversation = state.conversations.find((conversation) => conversation.id === state.activeId) ?? state.conversations[0];

  // STEP 08 - Create the socket/mock backend instance once.
  // The socket instance is created once. If this was recreated on every render,
  // we would repeatedly reconnect and duplicate event listeners.
  const socket = useMemo(() => createMockChatSocket(), []);

  useEffect(() => {
    // STEP 09 - Subscribe to real-time events in the provider.
    // Wire real-time events in one place.
    // UI components should not subscribe to socket events directly.
    // The provider listens to socket events and dispatches reducer actions.
    // Keep all socket subscriptions in one effect so cleanup is easy to reason about.
    const unsubscribeStatus = socket.on("status", (status) => dispatch({ type: "SOCKET_STATUS_CHANGED", payload: status }));
    const unsubscribeAck = socket.on("message:ack", (payload) => dispatch({ type: "MESSAGE_ACKNOWLEDGED", payload }));
    const unsubscribeMessage = socket.on("message:new", (message) => dispatch({ type: "ADD_MESSAGE", payload: message }));
    const unsubscribeTypingStart = socket.on("typing:start", (payload) => dispatch({ type: "START_TYPING", payload }));
    const unsubscribeTypingStop = socket.on("typing:stop", (payload) => dispatch({ type: "STOP_TYPING", payload }));

    socket.connect();

    return () => {
      unsubscribeStatus();
      unsubscribeAck();
      unsubscribeMessage();
      unsubscribeTypingStart();
      unsubscribeTypingStop();
      socket.disconnect();
    };
  }, [socket]);

  const visibleConversations = useMemo(
    () => selectVisibleConversations(state.conversations, state.filter, state.query),
    [state.conversations, state.filter, state.query]
  );

  // STEP 10 - Group conversations for the sidebar.
  // Derived state for the sidebar.
  // useMemo avoids recalculating unless conversations/filter/search changes.
  const groupedConversations = useMemo(
    () => ({
      pinned: visibleConversations.filter((conversation) => conversation.pinned),
      recent: visibleConversations.filter((conversation) => !conversation.pinned),
    }),
    [visibleConversations]
  );

  function sendMessage(event) {
    // STEP 11 - Implement the message sending flow.
    // Message sending flow:
    // 1. prevent form refresh
    // 2. validate text
    // 3. create a message object
    // 4. add it optimistically
    // 5. emit it to socket/mock backend
    event.preventDefault();
    const text = state.composer.trim();
    if (!text) return;

    const message = {
      id: `client-${Date.now()}`,
      conversationId: activeConversation.id,
      senderId: currentUser.id,
      time: getCurrentTime(),
      text,
      reactions: [],
      status: "sending",
    };

    // Optimistic update: show the message immediately.
    // In a real app, the server response can later mark it sent, failed, or edited.
    dispatch({ type: "ADD_MESSAGE", payload: message });
    dispatch({ type: "SET_COMPOSER", payload: "" });

    // Frontend-only WebSocket simulation. Replace createMockChatSocket with
    // a real WebSocket service when you add a backend.
    socket.send("message:send", { ...message, conversation: activeConversation });
  }

  const value = {
    // STEP 12 - Expose state and actions through Context.
    // Expose only what components need.
    // Components should call actions like sendMessage/selectConversation,
    // not modify reducer state directly.
    activeConversation,
    composer: state.composer,
    filter: state.filter,
    groupedConversations,
    query: state.query,
    sidebarOpen: state.sidebarOpen,
    socketStatus: state.socketStatus,
    typingUserId: state.typingByConversation[activeConversation.id],
    closeSidebar: () => dispatch({ type: "CLOSE_SIDEBAR" }),
    openSidebar: () => dispatch({ type: "OPEN_SIDEBAR" }),
    selectConversation: (id) => dispatch({ type: "SELECT_CONVERSATION", payload: id }),
    sendMessage,
    setComposer: (value) => dispatch({ type: "SET_COMPOSER", payload: value }),
    setFilter: (value) => dispatch({ type: "SET_FILTER", payload: value }),
    setQuery: (value) => dispatch({ type: "SET_QUERY", payload: value }),
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}
