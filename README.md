<div align="center">

# Entre Grãos ☕
### Uma pausa para apreciar

Casa de cafés especiais e cozinha artesanal, feita para inspirar pausas boas no meio do dia.

![Café especial servido com cuidado em uma mesa acolhedora](public/images/cafe-hero.jpg)

</div>

## Sobre o projeto

Entre Grãos reúne cafés de origem, receitas preparadas com cuidado e um espaço acolhedor para ficar mais um pouco. O cardápio permite conhecer ingredientes, escolher opções e organizar pedidos para retirada no balcão.

## Destaques de UI e UX

- Layout responsivo para desktop e celular
- Hierarquia visual e chamadas para ação claras
- Cardápio com fotos e filtros interativos por categoria
- Carrinho com personalização, retirada no balcão e subtotal em reais
- Navegação por seções e foco visível para teclado
- Textos alternativos nas imagens e suporte a movimento reduzido

## Tecnologias

Next.js com App Router, React, TypeScript e CSS.

## Como executar

Instale as dependências e inicie o servidor de desenvolvimento:

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). Para gerar e executar a versão de produção, use `npm run build` e `npm start`. A aplicação usa o App Router definido em `app/`.

## Estrutura

```text
├── app/
│   ├── layout.tsx          # Layout raiz, metadados e estilos globais
│   ├── page.tsx            # Página inicial
│   ├── globals.css         # Estilos globais e responsividade
│   ├── menu-data.ts        # Categorias e produtos tipados
│   ├── menu-types.ts       # Contratos do cardápio e carrinho
│   ├── menu-section.tsx    # Filtro interativo do cardápio
│   ├── cart.tsx            # Carrinho compartilhado e acessível
│   └── anchor-behavior.tsx # Rolagem e foco acessíveis para âncoras
├── public/
│   └── images/             # Imagens otimizadas pelo next/image
├── package.json            # Scripts e dependências
├── README.md
└── .gitignore
```

---
Projeto de portfólio de Jayme Nascimento, criado com apoio de IA.
