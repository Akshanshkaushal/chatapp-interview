import { Hash, MessageCircle, Users } from "lucide-react";

export function ConversationIcon({ type, className = "h-4 w-4" }) {
  if (type === "channel") return <Hash className={className} />;
  if (type === "group") return <Users className={className} />;
  return <MessageCircle className={className} />;
}
