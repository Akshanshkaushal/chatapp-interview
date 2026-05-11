import Avatar from "../common/Avatar.jsx";
import { members } from "../../data/chatData.js";

function MessageBubble({ message, mine }) {
  const sender = members[message.senderId];

  return (
    <div className={`flex gap-3 ${mine ? "flex-row-reverse" : ""}`}>
      <Avatar user={sender} size="sm" />
      <div className={`min-w-0 max-w-[82%] ${mine ? "items-end text-right" : "items-start"} flex flex-col`}>
        <div className={`mb-1 flex items-center gap-2 ${mine ? "flex-row-reverse" : ""}`}>
          <span className="text-sm font-semibold">{sender.name}</span>
          <span className="text-xs text-slate-400">{message.time}</span>
        </div>
        <div className={`rounded-md px-4 py-3 text-sm leading-6 shadow-sm ${mine ? "bg-slate-900 text-white" : "bg-white text-slate-700"}`}>
          {message.text}
        </div>
        {message.reactions.length > 0 && (
          <div className={`mt-2 flex gap-1 ${mine ? "justify-end" : ""}`}>
            {message.reactions.map((reaction) => (
              <span key={reaction.emoji} className="rounded-full border border-slate-200 bg-white px-2 py-1 text-xs shadow-sm">
                {reaction.emoji} {reaction.count}
              </span>
            ))}
          </div>
        )}
        {mine && message.status && <span className="mt-1 text-xs capitalize text-slate-400">{message.status}</span>}
      </div>
    </div>
  );
}

export default MessageBubble;
