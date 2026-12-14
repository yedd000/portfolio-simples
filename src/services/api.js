const GITHUB_USER = 'yedd000';

export async function getRepositorios() {
  const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`);
  if (!response.ok) {
    throw new Error('Erro ao buscar repositórios no GitHub');
  }
  return response.json();
}