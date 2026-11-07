# Mateus Fantin · Portfólio

Portfólio de desenvolvedor front-end, com estudos de caso de produtos que estão no ar.

**Site:** [mateusfantin.vercel.app](https://mateusfantin.vercel.app)

## Stack

Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · Framer Motion · Lenis · WebGL

## Estrutura

```
src/
  app/                 Rotas (Next.js App Router)
    page.tsx           Portfólio (/)
    negocios/          Página para negócios locais (/negocios)
    demos/             Sites de demonstração (restaurante, academia, mercado)
    experimentos/      Protótipos visuais, fora da navegação e sem indexação
  components/
    layout/            Cabeçalho, rodapé, fundo, tema, idioma e rolagem
    sections/          Seções da página (hero, projetos, sobre, contato...)
    effects/           Efeitos visuais (líquido em WebGL, fita, lago dos koi)
    ui/                Peças reutilizáveis (card e ficha de projeto, ícones, animações)
  content/             Todos os textos e projetos, em português e inglês
  lib/                 Utilitários e hooks (idioma, toque, inclinação)
public/                Imagens e vídeos dos projetos
```

Os textos ficam separados dos componentes em `src/content/portfolio-content.ts`: para adicionar um
projeto, basta incluir os dados e as traduções ali.

## Qualidade

- **ESLint** sem avisos e **TypeScript strict** (`npm run check`).
- **Pré-commit** em `.githooks/`: corrige o que o ESLint consegue nos arquivos alterados e bloqueia
  o commit se sobrar erro ou se os tipos não fecharem. Ative uma vez com `npm run hooks:install`.
- Desempenho medido com o processador limitado (4x): animações pausam fora da tela e celulares
  recebem uma versão mais leve, sem desfoques nem canvas pesados.
- Acessibilidade: navegação por teclado, foco visível e respeito a "reduzir movimento".

## Scripts

| Comando                 | O que faz                                        |
| ----------------------- | ------------------------------------------------ |
| `npm run dev`           | Servidor de desenvolvimento                      |
| `npm run build`         | Build de produção                                |
| `npm run lint`          | ESLint (falha com qualquer aviso)                |
| `npm run lint:fix`      | Corrige automaticamente o que for possível       |
| `npm run typecheck`     | Checagem de tipos                                |
| `npm run check`         | Lint + tipos                                     |
| `npm run hooks:install` | Ativa o pré-commit do repositório                |

## Publicação

Cada push na `main` é publicado automaticamente pela Vercel.
