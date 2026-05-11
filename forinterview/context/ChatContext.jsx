import {
  createContext,
  useContext,
  useReducer,
} from "react";

/* ---------------- INITIAL STATE ---------------- */

const initialState = {
  chats: [
    {
      id: 1,
      name: "Frontend Group",
      type: "group",
      messages: [
        { id: 101, sender: "them", text: "Hey team, are we ready for the review?" },
        { id: 102, sender: "me", text: "Yes, I have the UI changes ready." },
      ],
    },
    {
      id: 2,
      name: "Rahul",
      type: "dm",
      messages: [
        { id: 201, sender: "them", text: "Can you share the final chat layout?" },
      ],
    },
  ],

  activeChatId: 1,

  input: "",
};

/* ---------------- REDUCER ---------------- */

function reducer(state, action) {

  switch (action.type) {
    case "SELECT_CHAT":
      return {
        ...state,
        activeChatId: action.payload,
      };

    case "SET_INPUT":
      return {
        ...state,
        input: action.payload,
      };

    case "SEND_MESSAGE":
      return {
        ...state,

        chats: state.chats.map((chat) =>
          chat.id === state.activeChatId
            ? {
                ...chat,

                messages: [
                  ...chat.messages,
                  action.payload,
                ],
              }
            : chat
        ),

        input: "",
      };

    default:
      return state;
  }
}

/* ---------------- CONTEXT ---------------- */

const ChatContext = createContext();

/* ---------------- PROVIDER ---------------- */

export function ChatProvider({ children }) {

  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  /* ACTIVE CHAT */
  const activeChat = state.chats.find(
    (chat) =>
      chat.id === state.activeChatId
  );

  /* SEND MESSAGE */
  function sendMessage() {
    if (!state.input.trim()) return;

    const message = {
      id: Date.now(),
      text: state.input,
      sender: "me",
    };

    dispatch({
      type: "SEND_MESSAGE",
      payload: message,
    });
  }

  return (
    <ChatContext.Provider
      value={{
        chats: state.chats,
        activeChat,
        activeChatId: state.activeChatId,
        input: state.input,

        dispatch,
        sendMessage,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

/* CUSTOM HOOK */

export function useChat() {
  return useContext(ChatContext);
}