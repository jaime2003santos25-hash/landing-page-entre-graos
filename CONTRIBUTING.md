# Contribuindo com a Entre Grãos

Landing page em Next.js/TypeScript da casa de cafés especiais Entre Grãos.

## Comandos

```bash
npm install     # dependências
npm run dev     # ambiente de desenvolvimento
npm run build   # build de produção
npm run start   # servir o build
```

## Fluxo de trabalho

1. Branch a partir da `main`: `feat/nome-curto`, `fix/nome-curto` ou `docs/nome-curto`.
2. Commits pequenos, no padrão `tipo: descrição curta`.
3. Pull request descrevendo a mudança; confira no celular e no desktop antes do merge.

## Cuidados

- Mantenha textos alternativos nas imagens e foco visível para teclado.
- Respeite o suporte a movimento reduzido já existente.
- Preços e itens do cardápio ficam nos dados do projeto (`app/menu-data.ts`); confira os valores antes de publicar.
- Não versione `.next/`, `node_modules/` nem arquivos temporários.
