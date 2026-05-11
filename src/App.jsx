import ChatPanel from "./components/chat/ChatPanel.jsx";
import DetailsPanel from "./components/details/DetailsPanel.jsx";
import TopBar from "./components/layout/TopBar.jsx";
import Sidebar from "./components/sidebar/Sidebar.jsx";
import { useChat } from "./hooks/useChat.js";

function App() {
  const { sidebarOpen, closeSidebar } = useChat();

  // STEP 03 - Build the main app shell.
  // Build the page layout after your data model is clear.
  // Keep App.jsx small. It should compose large sections only:
  // Sidebar, TopBar, ChatPanel, DetailsPanel.
  // Business logic stays in ChatContext, not here.
  return (
    <div className="min-h-screen bg-[#edf1f5] text-slate-950">
      <div className="flex min-h-screen">
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-80 transform border-r border-slate-200 bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <Sidebar />
        </aside>

        {sidebarOpen && (
          <button
            className="fixed inset-0 z-30 bg-slate-950/25 lg:hidden"
            type="button"
            aria-label="Close sidebar"
            onClick={closeSidebar}
          />
        )}

        <main className="flex min-h-screen flex-1 flex-col">
          <TopBar />
          <div className="grid min-h-0 flex-1 grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px]">
            <ChatPanel />
            <DetailsPanel />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
