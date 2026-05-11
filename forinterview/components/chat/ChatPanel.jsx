import { useChat } from "../../context/ChatContext";
import MessageBubble from "./MessageBubble";

export default function ChatPanel() {
  const { activeChat } = useChat();

  if (!activeChat) {
    return (
      <div className="flex h-full items-center justify-center text-slate-500">
        Select a conversation to start chatting.
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-800 px-6 py-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-100">{activeChat.name}</h2>
            <p className="text-sm text-slate-500">
              {activeChat.type === "dm" ? "Direct message" : "Group chat"}
            </p>
          </div> 
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
        {activeChat.messages.length ? (
          activeChat.messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))
        ) : (
          <p className="text-center text-sm text-slate-500">
            No messages yet. Send the first one.
          </p>
        )}
      </div>
    </div>
  );
}
