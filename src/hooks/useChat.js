import { useContext } from "react";
import { ChatContext } from "../context/ChatContext.jsx";

export function useChat() {
  // STEP 13 - Create a custom hook to consume chat state.
  // Create a custom hook for Context access.
  // This keeps imports simple and gives one place for safety checks.
  const context = useContext(ChatContext);

  // This guard catches the most common Context mistake during development:
  // calling the hook outside the provider tree.
  if (!context) {
    throw new Error("useChat must be used inside ChatProvider");
  }

  return context;
}
