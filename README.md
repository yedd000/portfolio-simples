# Portfólio Pessoal – Larissa Correa dos Santos

Aplicação web responsiva desenvolvida em React como projeto de portfólio pessoal, contando com roteamento SPA, alternância de tema claro/escuro persistente e consumo dinâmico da API pública do GitHub.

🔗 **Acesse o projeto online (Deploy):** [https://portfolio-simples-1.vercel.app](https://portfolio-simples-1.vercel.app)

---

## Prévia da Aplicação

### Versão Desktop
![Preview Desktop](./public/preview-desktop.png)

### Versão Mobile
![Preview Mobile](./public/preview-mobile.png)

---

## Tecnologias Utilizadas
- **React + Vite** (Estrutura e build de produção)
- **Tailwind CSS** (Estilização responsiva e Dark Mode)
- **React Router DOM** (Roteamento SPA com Layout e `<Outlet />`)
- **Context API + LocalStorage** (Gerenciamento global de tema)
- **GitHub REST API** (Listagem dinâmica de repositórios via `fetch`)

---

## Como Rodar Localmente

```bash
# 1. Clone o repositório
git clone [https://github.com/yedd000/portfolio-simples.git]

# 2. Acesse a pasta do projeto
cd portfolio-simples

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev