import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

export function Home() {
  const tecnologias = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Python', 'Git & GitHub'];

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-semibold text-sky-600 dark:text-sky-400">
          Portfólio Pessoal
        </p>
        <h1 className="text-3xl md:text-4xl font-bold">
          Larissa Correa dos Santos
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          Estudante de Análise e Desenvolvimento de Sistemas (ADS)
        </p>
      </div>

      <p className="text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
        Estudante de tecnologia com foco em desenvolvimento web, lógica de programação e 
        construção de interfaces responsivas. Em busca de oportunidades de estágio na área de desenvolvimento.
      </p>

      <div className="flex flex-wrap gap-2">
        {tecnologias.map((tech) => (
          <span
            key={tech}
            className="text-xs font-medium px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex gap-3 pt-2">
        <Link to="/projetos">
          <Button>Ver Projetos</Button>
        </Link>
        <Link to="/contato">
          <Button variant="secondary">Contato</Button>
        </Link>
      </div>
    </section>
  );
}