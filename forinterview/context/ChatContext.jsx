import {
  createContext,
  useContext,
  useState,
} from "react";

/* ---------------- INITIAL STATE ---------------- */

const initialChats = [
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
];

/* ---------------- CONTEXT ---------------- */

const ChatContext = createContext();

/* ---------------- PROVIDER ---------------- */

export function ChatProvider({ children }) {
  const [chats, setChats] = useState(initialChats);
  const [activeChatId, setActiveChatId] = useState(1);
  const [input, setInput] = useState("");

  /* ACTIVE CHAT */
  const activeChat = chats.find(
    (chat) => chat.id === activeChatId
  );

  /* ACTIONS */
  const selectChat = (id) => setActiveChatId(id);

  const setInputValue = (value) => setInput(value);

  const sendMessage = () => {
    if (!input.trim()) return;

    const message = {
      id: Date.now(),
      text: input,
      sender: "me",
    };

    setChats(
      chats.map((chat) =>
        chat.id === activeChatId
          ? {
              ...chat,
              messages: [...chat.messages, message],
            }
          : chat
      )
    );

    setInput("");
  };

  return (
    <ChatContext.Provider
      value={{
        chats,
        activeChat,
        activeChatId,
        input,

        selectChat,
        setInputValue,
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