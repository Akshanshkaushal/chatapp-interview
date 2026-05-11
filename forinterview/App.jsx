import { ChatProvider } from "./context/ChatContext";

import Sidebar from "./components/sidebar/Sidebar";
import ChatPanel from "./components/chat/ChatPanel";
import ChatComposer from "./components/chat/ChatComposer";

export default function App() {
  return (
    <ChatProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
       
          <div className="grid flex-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
            <aside className="rounded-3xl border border-slate-800 bg-slate-900 p-4 shadow-xl">
              <Sidebar />
            </aside>

            <main className="flex min-h-[560px] flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-xl">
              <ChatPanel />
              <ChatComposer />
            </main>
          </div>
        </div>
      </div>
    </ChatProvider>
  );
}