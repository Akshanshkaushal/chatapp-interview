export default function MessageBubble({ message }) {
  const mine = message.sender === "me";

  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-6 shadow-sm ${
          mine
            ? "rounded-br-none bg-sky-500 text-slate-950"
            : "rounded-bl-none bg-slate-800 text-slate-100"
        }`}
      >
        <p>{message.text}</p>
        <span className="mt-2 block text-[11px] uppercase tracking-[0.24em] text-slate-400">
          {mine ? "You" : message.sender}
        </span>
      </div>
    </div>
  );
}
