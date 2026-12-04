<div align="center">

# Entre Grãos ☕
### Uma pausa para apreciar

Landing page conceitual para uma cafeteria fictícia, criada com foco em identidade visual, UI e experiência do usuário.

![Captura real da página inicial Entre Grãos](assets/images/preview.jpg)

</div>

## Sobre o projeto

Entre Grãos é uma experiência digital para uma cafeteria imaginária. A proposta combina uma linguagem acolhedora, tons terrosos e uma navegação simples para apresentar a marca e seu cardápio.

> Projeto conceitual: marca, produtos e preços são fictícios. Criado com apoio de inteligência artificial, incluindo as imagens ilustrativas. A captura acima mostra a página renderizada.

## Destaques de UI e UX

- Layout responsivo para desktop e celular
- Hierarquia visual e chamadas para ação claras
- Cardápio com fotos e filtros interativos por categoria
- Carrinho com ajuste de quantidades e subtotal ilustrativo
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

Abra [http://localhost:3000](http://localhost:3000). Para gerar e executar a versão de produção, use `npm run build` e `npm start`. O `index.html` original continua no repositório como referência; a aplicação Next.js usa a rota definida em `app/page.tsx`.

## Estrutura

```text
├── app/
│   ├── layout.tsx          # Layout raiz, metadados e estilos globais
│   ├── page.tsx            # Página inicial
│   ├── menu-section.tsx    # Filtro interativo do cardápio
│   ├── cart.tsx            # Carrinho compartilhado e acessível
│   └── anchor-behavior.tsx # Rolagem e foco acessíveis para âncoras
├── public/
│   └── assets/images/      # Imagens servidas pelo Next.js
├── assets/
│   ├── css/
│   │   └── style.css       # Estilos, variáveis e responsividade
│   ├── js/
│   │   └── main.js         # Script da versão estática original
│   └── images/
│       ├── cafe-hero.jpg   # Imagem principal ilustrativa
│       ├── cafe-preparo.jpg # Imagem ilustrativa do preparo
│       ├── Café Cold brew.webp
│       ├── Café Filtrado do dia.webp
│       ├── Café Latte gelado.webp
│       ├── café da casa espresso.webp
│       ├── Capuccino artesanal.webp
│       └── Croissant amanteigado.webp
│       └── preview.jpg     # Captura real da página
├── index.html              # Versão estática original
├── package.json            # Scripts e dependências
├── README.md
└── .gitignore
```

---
Projeto de portfólio de Jayme Nascimento, criado com apoio de IA.
