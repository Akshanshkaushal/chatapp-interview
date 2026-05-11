import { ChevronDown, Search, Settings } from "lucide-react";
import Avatar from "../common/Avatar.jsx";
import ConversationGroup from "./ConversationGroup.jsx";
import { conversationFilters, currentUser } from "../../data/chatData.js";
import { useChat } from "../../hooks/useChat.js";

function Sidebar() {
  // STEP 03.1 - Build the sidebar navigation UI.
  // Sidebar is responsible for navigation only:
  // search, filters, pinned conversations, recent conversations.
  const { activeConversation, groupedConversations, query, setQuery, filter, setFilter, selectConversation } = useChat();

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-200 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-700">Relay</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">Workspace Chat</h1>
          </div>
          <button className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900" type="button" aria-label="Settings">
            <Settings className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-2">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search conversations"
          />
        </div>

        <div className="mt-4 grid grid-cols-4 gap-1 rounded-md bg-slate-100 p-1">
          {conversationFilters.map((item) => (
            <button
              key={item.id}
              className={`rounded px-2 py-1.5 text-xs font-semibold ${
                filter === item.id ? "bg-white text-slate-950 shadow-sm" : "text-slate-500 hover:text-slate-950"
              }`}
              type="button"
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto px-3 py-4">
        <ConversationGroup title="Pinned" items={groupedConversations.pinned} activeId={activeConversation.id} onSelect={selectConversation} />
        <ConversationGroup title="Recent" items={groupedConversations.recent} activeId={activeConversation.id} onSelect={selectConversation} />
      </div>

      <div className="border-t border-slate-200 p-4">
        <div className="flex items-center gap-3 rounded-md bg-slate-50 p-3">
          <Avatar user={currentUser} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{currentUser.name}</p>
            <p className="truncate text-xs text-slate-500">{currentUser.role}</p>
          </div>
          <ChevronDown className="h-4 w-4 text-slate-400" />
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
