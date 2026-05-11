function getStatusColor(status) {
  if (status === "online") return "bg-emerald-500";
  if (status === "busy") return "bg-rose-500";
  if (status === "away") return "bg-amber-400";
  return "bg-slate-300";
}

function Avatar({ user, size = "md" }) {
  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
  };

  return (
    <div className={`${sizes[size]} relative flex shrink-0 items-center justify-center rounded-full bg-slate-900 font-semibold text-white`}>
      {user.avatar}
      <span className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full ring-2 ring-white ${getStatusColor(user.status)}`} />
    </div>
  );
}

export default Avatar;
