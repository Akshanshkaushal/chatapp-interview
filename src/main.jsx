import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { ChatProvider } from "./context/ChatContext.jsx";
import "./styles.css";

// STEP 01 - Create the app entry point.
// Wrap the whole app with your state provider first.
// This lets every chat component read shared state through useChat()
// instead of passing props through many levels.
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ChatProvider>
      <App />
    </ChatProvider>
  </React.StrictMode>
);
