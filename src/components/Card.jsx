export function Card({ title, description, link, tag }) {
  return (
    <article className="p-5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm flex flex-col justify-between">
      <div>
        {tag && (
          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200">
            {tag}
          </span>
        )}
        <h3 className="text-lg font-bold mt-2 mb-1">{title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
          {description || 'Projeto desenvolvido durante a graduação.'}
        </p>
      </div>
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-semibold text-sky-600 dark:text-sky-400 hover:underline"
        >
          Ver no GitHub →
        </a>
      )}
    </article>
  );
}