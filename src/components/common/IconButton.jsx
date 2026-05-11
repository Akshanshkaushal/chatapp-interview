function IconButton({ label, children }) {
  return (
    <button
      className="hidden rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-950 sm:inline-flex"
      type="button"
      aria-label={label}
      title={label}
    >
      {children}
    </button>
  );
}

export default IconButton;
