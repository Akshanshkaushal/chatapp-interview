import { useChat } from "../../context/ChatContext";

export default function Sidebar() {
  const { chats, activeChatId, dispatch } = useChat();

  return (
    <div className="space-y-4"> 

      <div className="space-y-3">
      
        {chats.map((chat) => (

          <button
            key={chat.id}
            type="button"

            onClick={() => dispatch({ type: "SELECT_CHAT", payload: chat.id })}

            className={`w-full rounded-3xl border px-4 py-3 text-left transition ${
              chat.id === activeChatId
                ? "border-sky-500 bg-sky-500/10 text-slate-100"
                : "border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700 hover:bg-slate-900"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-medium">{chat.name}</p>
                <p className="text-xs text-slate-500">
                  {chat.type === "dm" ? "Direct message" : "Group chat"}
                </p>
              </div> 
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
