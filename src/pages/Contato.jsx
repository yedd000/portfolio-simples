import { useState } from 'react';
import { Button } from '../components/Button';

export function Contato() {
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nome.trim() || !mensagem.trim()) return;
    setEnviado(true);
  };

  return (
    <section className="max-w-lg space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Contato</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Entre em contato pelos canais abaixo ou envie uma mensagem pelo formulário.
        </p>
      </div>

      <div className="p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 space-y-2 text-sm">
        <p>
          <strong>E-mail:</strong>{' '}
          <a
            href="mailto:larissacorreasantos017@gmail.com"
            className="text-sky-600 dark:text-sky-400 hover:underline"
          >
            larissacorreasantos017@gmail.com
          </a>
        </p>
        <p>
          <strong>GitHub:</strong>{' '}
          <a
            href="https://github.com/yedd000"
            target="_blank"
            rel="noreferrer"
            className="text-sky-600 dark:text-sky-400 hover:underline"
          >
            github.com/yedd000
          </a>
        </p>
        <p>
          <strong>LinkedIn:</strong>{' '}
          <a
            href="https://www.linkedin.com/in/larissa-correa-6b1a893ab/"
            target="_blank"
            rel="noreferrer"
            className="text-sky-600 dark:text-sky-400 hover:underline"
          >
            linkedin.com/in/larissa-correa-6b1a893ab
          </a>
        </p>
      </div>

      {enviado ? (
        <p className="p-4 rounded-lg bg-emerald-100 text-emerald-900 dark:bg-emerald-900 dark:text-emerald-100 text-sm">
          Obrigada pelo contato, {nome}! Sua mensagem foi registrada.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
          />
          <textarea
            placeholder="Sua mensagem"
            rows="3"
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            required
            className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
          />
          <Button type="submit">Enviar Mensagem</Button>
        </form>
      )}
    </section>
  );
}