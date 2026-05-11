import { useChat } from "../../context/ChatContext";

export default function ChatComposer() {
  const { input, dispatch, sendMessage } = useChat();

  return (
    <div className="border-t border-slate-800 px-6 py-5">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={input}
          
          onChange={(e) =>
            dispatch({ type: "SET_INPUT", payload: e.target.value })
          }

          onKeyDown={(e) => e.key === "Enter" && sendMessage()}

          placeholder="Type your message..."
          className="min-w-0 flex-1 rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
        />

        <button
          type="button"
          onClick={sendMessage}
          className="inline-flex items-center justify-center rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
        >
          Send
        </button>
      </div>
    </div>
  );
}
