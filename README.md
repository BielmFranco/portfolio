<div align="center">

# ⚡ Gabriel Moraes Franco · Portfolio

**Operations Analyst & Developer · AI Research @ Creative AIx**

[![Live](https://img.shields.io/badge/LIVE-portfolio--orpin--ten--16.vercel.app-00FF41?style=for-the-badge&logo=vercel&labelColor=0A0A0F)](https://portfolio-orpin-ten-16.vercel.app)
[![Deploy](https://img.shields.io/badge/DEPLOY-auto-00FF41?style=for-the-badge&logo=vercel&labelColor=0A0A0F)](https://vercel.com)
[![License](https://img.shields.io/badge/LICENSE-MIT-00FF41?style=for-the-badge&labelColor=0A0A0F)](./LICENSE)
[![CodeQL](https://img.shields.io/badge/CodeQL-active-00FF41?style=for-the-badge&logo=github&labelColor=0A0A0F)](./.github/workflows/codeql.yml)

<br/>

![Next.js](https://img.shields.io/badge/Next.js-16-0A0A0F?style=flat-square&logo=next.js&logoColor=00FF41)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-0A0A0F?style=flat-square&logo=typescript&logoColor=00FF41)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-0A0A0F?style=flat-square&logo=tailwindcss&logoColor=00FF41)
![React](https://img.shields.io/badge/React-19-0A0A0F?style=flat-square&logo=react&logoColor=00FF41)

</div>

---

## ✦ Overview

Portfólio pessoal com linguagem de terminal: chuva de caracteres, molduras de HUD e prompts. Tem **3 idiomas**, cada um com a própria URL (`/`, `/en`, `/es`), e **tema escuro e claro**.

**Live:** [portfolio-orpin-ten-16.vercel.app](https://portfolio-orpin-ten-16.vercel.app)

---

## ✦ Como funciona

| Tema | Decisão |
|---|---|
| **Renderização** | Uma página estática por idioma. As seções são Server Components; só menu, tema, chuva e título usam JavaScript no navegador |
| **Animação** | CSS ligado à rolagem (`animation-timeline`) e View Transitions, sem biblioteca. Sem suporte no navegador, o conteúdo aparece direto |
| **Acessibilidade** | Respeita `prefers-reduced-motion`, navegação por teclado, link para pular ao conteúdo e contraste verificado com axe-core |
| **SEO** | `hreflang`, canonical, sitemap por idioma, dados estruturados (`Person`) e imagem de compartilhamento gerada no build |
| **Segurança** | CSP sem `unsafe-eval`, COOP/CORP `same-origin`, HSTS, CodeQL, Dependabot e `npm audit` no CI |

Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 e Lucide. Deploy na Vercel a cada push na `main`.

---

## ✦ Estrutura

```
app/
  [lang]/            layout raiz, página e imagem de compartilhamento por idioma
  global-not-found   página 404
  globals.css        tokens de cor dos dois temas, componentes e animações
components/
  sections/          uma seção da página por arquivo
  ui/                peças reutilizadas (Section, Tags, ExternalLink)
  Navbar, ThemeToggle, MatrixRain, DecryptText   partes interativas
data/
  portfolio.ts       links, stack, certificados e imagens
  content/           textos em pt, en e es, com o mesmo tipo
lib/                 idiomas, tema e fontes
public/              foto e imagens dos projetos
```

---

## ✦ Rodar local

**Pré-requisitos:** Node ≥ 20.9 e npm.

```bash
git clone https://github.com/BielmFranco/portfolio.git
cd portfolio
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run build        # build de produção
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit
```

---

## ✦ Atualizar o conteúdo

1. Projeto, experiência ou certificado novo entra em [`data/portfolio.ts`](./data/portfolio.ts).
2. O texto entra nos três arquivos de [`data/content/`](./data/content). Se faltar um idioma, o `typecheck` falha.
3. As cores ficam nas variáveis de [`app/globals.css`](./app/globals.css).

---

## ✦ Security

Este projeto aplica hardening completo. Ver [SECURITY.md](./SECURITY.md) para política de disclosure e detalhes.

**Highlights:**
- CSP restritivo (sem `unsafe-eval`, `frame-ancestors 'none'`)
- COOP/CORP `same-origin`
- HSTS preload (`max-age=63072000`)
- CodeQL scan weekly + Dependabot updates
- npm audit CI bloqueia PR com vuln ≥ moderate

Reportar vulnerabilidade: **gabrielmoraesprincipe@gmail.com** (não abrir issue pública).

---

## ✦ License

MIT © [Gabriel Moraes Franco](https://github.com/BielmFranco) — ver [LICENSE](./LICENSE).

---

<div align="center">

**Construído com café · código · curiosidade**

[LinkedIn](https://www.linkedin.com/in/gabriel-moraes-franco-935453352/) · [GitHub](https://github.com/BielmFranco) · [Live Site](https://portfolio-orpin-ten-16.vercel.app)

</div>
