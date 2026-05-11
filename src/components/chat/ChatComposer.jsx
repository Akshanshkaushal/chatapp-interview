import { Paperclip, Send, Smile } from "lucide-react";
import { useChat } from "../../hooks/useChat.js";

function ChatComposer() {
  // STEP 03.3 - Build the message composer UI.
  // Composer handles draft input and form submit.
  // It does not append messages itself; it calls sendMessage from context.
  const { activeConversation: conversation, composer, setComposer, sendMessage } = useChat();

  return (
    <form className="border-t border-slate-200 bg-white px-4 py-4 lg:px-8" onSubmit={sendMessage}>
      <div className="mx-auto max-w-3xl rounded-md border border-slate-200 bg-slate-50 p-3 focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-100">
        <textarea
          className="max-h-36 min-h-20 w-full resize-none bg-transparent text-sm leading-6 outline-none placeholder:text-slate-400"
          value={composer}
          onChange={(event) => setComposer(event.target.value)}
          placeholder={`Message ${conversation.type === "channel" ? "#" : ""}${conversation.name}`}
        />
        <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
          <div className="flex items-center gap-1">
            <button className="rounded p-2 text-slate-500 hover:bg-white hover:text-slate-900" type="button" aria-label="Attach file">
              <Paperclip className="h-5 w-5" />
            </button>
            <button className="rounded p-2 text-slate-500 hover:bg-white hover:text-slate-900" type="button" aria-label="Add emoji">
              <Smile className="h-5 w-5" />
            </button>
          </div>
          <button className="inline-flex items-center gap-2 rounded-md bg-cyan-600 px-4 py-2 text-sm font-bold text-white hover:bg-cyan-700" type="submit">
            <Send className="h-4 w-4" />
            Send
          </button>
        </div>
      </div>
    </form>
  );
}

export default ChatComposer;
