import { Check, Plus, X } from "lucide-react";
import Avatar from "../common/Avatar.jsx";
import { members } from "../../data/chatData.js";
import { useChat } from "../../hooks/useChat.js";

const sharedFiles = ["Launch plan.pdf", "API contract.md", "Onboarding map.fig"];

function DetailsPanel() {
  // The details panel always follows the active conversation selected in context.
  const { activeConversation: conversation } = useChat();

  return (
    <aside className="hidden border-l border-slate-200 bg-white xl:block">
      <div className="flex h-full flex-col">
        <div className="border-b border-slate-200 p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold">Details</h3>
            <button className="rounded p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-900" type="button" aria-label="Close details">
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-500">{conversation.description}</p>
        </div>

        <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto p-5">
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-sm font-bold">Members</h4>
              <button className="rounded p-1 text-cyan-700 hover:bg-cyan-50" type="button" aria-label="Add member">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3">
              {conversation.members.map((memberId) => {
                const member = members[memberId];
                return (
                  <div key={member.id} className="flex items-center gap-3">
                    <Avatar user={member} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{member.name}</p>
                      <p className="truncate text-xs text-slate-500">{member.role}</p>
                    </div>
                    {member.status === "online" && <Check className="h-4 w-4 text-emerald-500" />}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mt-8">
            <h4 className="mb-3 text-sm font-bold">Shared Files</h4>
            {sharedFiles.map((file) => (
              <button key={file} className="mb-2 flex w-full items-center justify-between rounded-md border border-slate-200 p-3 text-left hover:bg-slate-50" type="button">
                <span className="truncate text-sm font-medium">{file}</span>
                <span className="text-xs text-slate-400">2 MB</span>
              </button>
            ))}
          </section>
        </div>
      </div>
    </aside>
  );
}

export default DetailsPanel;
