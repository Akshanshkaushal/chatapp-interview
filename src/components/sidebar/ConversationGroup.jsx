import { Pin, Plus } from "lucide-react";
import { ConversationIcon } from "../../utils/conversationIcons.jsx";

function ConversationGroup({ title, items, activeId, onSelect }) {
  return (
    <section className="mb-5">
      <div className="mb-2 flex items-center justify-between px-2">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">{title}</p>
        <button className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700" type="button" aria-label={`Add ${title}`}>
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-1">
        {items.map((conversation) => {
          // Sidebar preview uses the last message so users can scan recent context.
          const lastMessage = conversation.messages[conversation.messages.length - 1];

          return (
            <button
              key={conversation.id}
              className={`flex w-full items-center gap-3 rounded-md px-3 py-3 text-left ${
                activeId === conversation.id ? "bg-slate-900 text-white" : "hover:bg-slate-100"
              }`}
              type="button"
              onClick={() => onSelect(conversation.id)}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${
                  activeId === conversation.id ? "bg-white/12" : "bg-cyan-50 text-cyan-800"
                }`}
              >
                <ConversationIcon type={conversation.type} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-semibold">{conversation.name}</p>
                  {conversation.pinned && <Pin className="h-3 w-3 shrink-0" />}
                </div>
                <p className={`truncate text-xs ${activeId === conversation.id ? "text-white/65" : "text-slate-500"}`}>
                  {lastMessage?.text}
                </p>
              </div>
              {conversation.unread > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-500 px-1.5 text-xs font-bold text-white">
                  {conversation.unread}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default ConversationGroup;
