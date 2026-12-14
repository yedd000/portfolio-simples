export function Button({ children, onClick, type = 'button', variant = 'primary' }) {
  const styles =
    variant === 'primary'
      ? 'bg-sky-600 hover:bg-sky-700 text-white'
      : 'border border-slate-400 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-800';

  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-medium transition cursor-pointer ${styles}`}
    >
      {children}
    </button>
  );
}