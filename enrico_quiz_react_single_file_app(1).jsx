# package.json
{
  "name": "enrico-quiz",
  "version": "1.0.0",
  "private": true,
  "homepage": "https://SEU_USUARIO.github.io/enrico-quiz",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "canvas-confetti": "^1.9.3"
  },
  "devDependencies": {
    "vite": "^5.2.0",
    "gh-pages": "^6.0.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.17",
    "postcss": "^8.4.33"
  }
}

# vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/enrico-quiz/', // caminho para GitHub Pages
  build: {
    outDir: 'dist'
  }
});

# tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#f97316', // laranja vibrante para o Enrico Quiz
        secondary: '#0ea5e9'
      }
    }
  },
  plugins: []
};

# postcss.config.js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

# README.md
# 🎉 Enrico Quiz

**Enrico Quiz** é um jogo interativo onde você deve adivinhar **em que ano aconteceu um evento histórico**, com base em dados reais da **Wikipédia em português**.

## 🕹️ Como jogar
1. O jogo mostrará um evento histórico aleatório.
2. Escolha o ano correto entre quatro opções.
3. Ganhe pontos, mantenha a sequência e veja o histórico de respostas!

## 🚀 Publicação no GitHub Pages

1. **Clone o repositório**:
   ```bash
   git clone https://github.com/SEU_USUARIO/enrico-quiz.git
   cd enrico-quiz
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Rode localmente**:
   ```bash
   npm run dev
   ```
   Acesse em [http://localhost:5173](http://localhost:5173)

4. **Configure o GitHub Pages**:
   - Edite o campo `homepage` no `package.json` para o seu link:
     ```json
     "homepage": "https://SEU_USUARIO.github.io/enrico-quiz"
     ```

5. **Deploy**:
   ```bash
   npm run deploy
   ```

6. **Acesse seu jogo online!** 🎉
   ```
   https://SEU_USUARIO.github.io/enrico-quiz
   ```

## 🧩 Tecnologias usadas
- React 18 + Vite
- Tailwind CSS
- API da Wikipédia (pt.wikipedia.org)
- Canvas Confetti 🎊

## 💡 Créditos
Desenvolvido por **Enrico** com ❤️ e curiosidade histórica!

---

> ⚙️ Inclui arquivos de configuração para Vite, Tailwind e PostCSS — tudo pronto para deploy no GitHub Pages.
