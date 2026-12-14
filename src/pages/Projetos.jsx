import { useEffect, useState } from 'react';
import { getRepositorios } from '../services/api';
import { Card } from '../components/Card';

export function Projetos() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    getRepositorios()
      .then((data) => setRepos(data))
      .catch((err) => setErro(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Carregando projetos do GitHub...</p>;
  if (erro) return <p className="text-red-500">{erro}</p>;

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Meus Projetos (via API GitHub)</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {repos.map((repo) => (
          <Card
            key={repo.id}
            title={repo.name}
            description={repo.description}
            tag={repo.language || 'Código'}
            link={repo.html_url}
          />
        ))}
      </div>
    </section>
  );
}