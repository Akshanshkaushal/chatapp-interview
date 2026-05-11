import ChatComposer from "./ChatComposer.jsx";
import MessageBubble from "./MessageBubble.jsx";
import { currentUser } from "../../data/chatData.js";
import { useChat } from "../../hooks/useChat.js";
import { ConversationIcon } from "../../utils/conversationIcons.jsx";

function ChatPanel() {
  // STEP 03.2 - Build the active chat panel UI.
  // ChatPanel renders the active conversation.
  // It should not decide which conversation is active; context does that.
  const { activeConversation: conversation, typingUserId } = useChat();

  return (
    <section className="flex min-h-0 flex-col">
      <div className="thin-scrollbar min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 rounded-md border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-cyan-600 text-white">
                <ConversationIcon type={conversation.type} />
              </div>
              <div>
                <h3 className="font-bold">Welcome to {conversation.name}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{conversation.description}</p>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            {conversation.messages.map((message) => (
              <MessageBubble key={message.id} message={message} mine={message.senderId === currentUser.id} />
            ))}
            {typingUserId && <p className="pl-11 text-sm font-medium text-slate-500">Someone is typing...</p>}
          </div>
        </div>
      </div>

      <ChatComposer />
    </section>
  );
}

export default ChatPanel;
