![imagem](prof-saulo-santos-game.png)
# Quiz Game 🎯

![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=flat&logo=javascript&logoColor=%23F7DF1E)
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=flat&logo=css3&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=flat&logo=vite&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=flat&logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/prettier-%23F7B93E.svg?style=flat&logo=prettier&logoColor=black)
![GitHub Actions](https://img.shields.io/badge/github%20actions-%232671E5.svg?style=flat&logo=githubactions&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-%23FF9900.svg?style=flat&logo=amazon-aws&logoColor=white)

Dashboard de Quiz dinâmico alimentado por timers e pontuação matemática na HUD, gerido sob pipeline autônomo.

## 🛠 Arquitetura e Stack
- **Linguagem:** Vanilla JS (ECMAScript Modules)
- **Bundler e Servidor Local:** Vite
- **Governança de Código:** ESLint e Prettier (Stand-alone)
- **Proteção de Commits:** Husky + lint-staged (Garante aprovação Linter antes de Commits)
- **Integração Contínua (CI):** Validação na Nuvem via GitHub Actions (`.github/workflows/ci.yml`)

## 🚀 Como Iniciar Localmente

Para instanciar essa interface localmente com hot-reload ativo:

1. **Baixe as dependências Node na raiz do projeto:**
   ```bash
   npm install
   ```
2. **Suba o serviço web dev:**
   ```bash
   npm run dev
   ```

> ⚠️ **Atenção:** Módulos ESM (`type="module"`) são protegidos por CORS nos navegadores quando testados em ambiente *file://*. Sempre execute a inicialização segura com ferramentas como o Vite do projeto.

## 📦 Implantação e Builds

Confira de antemão qual código entrará na sua hospedagem em Cloud:
```bash
npm run build
```

## 📝 Autor

**Saulo Santos**

- GitHub: [https://github.com/Prof-Saulo-Santos](https://github.com/Prof-Saulo-Santos)
- LinkedIn: [https://www.linkedin.com/in/santossaulo/](https://www.linkedin.com/in/santossaulo/)
