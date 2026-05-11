import { Bell, Menu, MoreHorizontal, Phone, Video } from "lucide-react";
import IconButton from "../common/IconButton.jsx";
import { ConversationIcon } from "../../utils/conversationIcons.jsx";
import { useChat } from "../../hooks/useChat.js";

function TopBar() {
  // TopBar displays conversation metadata and socket connection state.
  const { activeConversation: conversation, openSidebar, socketStatus } = useChat();

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button className="rounded p-2 text-slate-600 hover:bg-slate-100 lg:hidden" type="button" aria-label="Open sidebar" onClick={openSidebar}>
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-slate-900 text-white">
          <ConversationIcon type={conversation.type} />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-base font-bold">{conversation.name}</h2>
            <span className="rounded bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
              {conversation.members.length} members
            </span>
          </div>
          <p className="truncate text-sm text-slate-500">{conversation.description}</p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <span className="mr-2 hidden rounded bg-slate-100 px-2 py-1 text-xs font-semibold capitalize text-slate-600 md:inline">
          {socketStatus}
        </span>
        <IconButton label="Start call">
          <Phone className="h-5 w-5" />
        </IconButton>
        <IconButton label="Start video">
          <Video className="h-5 w-5" />
        </IconButton>
        <IconButton label="Notifications">
          <Bell className="h-5 w-5" />
        </IconButton>
        <IconButton label="More">
          <MoreHorizontal className="h-5 w-5" />
        </IconButton>
      </div>
    </header>
  );
}

export default TopBar;
