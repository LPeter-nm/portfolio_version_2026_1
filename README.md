# Portfólio de Pedro Gabriel

Página única em português, inglês e espanhol, com tema claro e escuro.
No ar em <https://portfolio-version-2026-1.vercel.app>.

## Rodar

```bash
npm install
npm run dev
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Lista de projetos, links, tecnologias e habilidades | `src/data/projects.ts` |
| Textos nos três idiomas | `src/messages/` |
| Contatos e ordem das seções | `src/app/[locale]/page.tsx` |
| Cores e estilos | `src/app/globals.css` |

Para um projeto novo, adicione o item em `projects.ts` e o título e o resumo, com o mesmo `id`, nos três arquivos de mensagens.

Feito com Next.js, TypeScript, Tailwind CSS e next-intl. Licença MIT.
