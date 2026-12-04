'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import { useCart } from './cart';

const filters = [
  { label: 'Tudo', value: 'todos' },
  { label: 'Cafés', value: 'cafes' },
  { label: 'Gelados', value: 'gelados' },
  { label: 'Comidinhas', value: 'comidinhas' },
];

const menuItems = [
  {
    id: 'espresso-da-casa',
    category: 'cafes',
    image: '/assets/images/espresso-da-casa.webp',
    tag: 'O clássico',
    name: 'Espresso da casa',
    description: 'Intenso, equilibrado e cheio de personalidade.',
    price: 9,
  },
  {
    id: 'capuccino-artesanal',
    category: 'cafes',
    image: '/assets/images/capuccino-artesanal.webp',
    tag: 'Queridinho',
    name: 'Capuccino artesanal',
    description: 'Espresso, leite cremoso e um toque de cacau.',
    price: 16,
  },
  {
    id: 'filtrado-do-dia',
    category: 'cafes',
    image: '/assets/images/filtrado-do-dia.webp',
    tag: 'Coado com calma',
    name: 'Filtrado do dia',
    description: 'Grãos selecionados, preparados para revelar cada nota.',
    price: 14,
  },
  {
    id: 'cold-brew',
    category: 'gelados',
    image: '/assets/images/cold-brew.webp',
    tag: 'Refrescante',
    name: 'Cold brew',
    description: 'Extração lenta, servido gelado e naturalmente suave.',
    price: 17,
  },
  {
    id: 'latte-gelado',
    category: 'gelados',
    image: '/assets/images/latte-gelado.webp',
    tag: 'Leve e cremoso',
    name: 'Latte gelado',
    description: 'Espresso e leite com gelo para uma pausa refrescante.',
    price: 18,
  },
  {
    id: 'croissant-amanteigado',
    category: 'comidinhas',
    image: '/assets/images/croissant-amanteigado.webp',
    tag: 'Saído do forno',
    name: 'Croissant amanteigado',
    description: 'Folhado, dourado e perfeito para acompanhar seu café.',
    price: 15,
  },
];

export default function MenuSection() {
  const [activeFilter, setActiveFilter] = useState('todos');
  const { addItem } = useCart();

  return (
    <section className="section wrap" id="cardapio" aria-labelledby="cardapio-title">
      <div className="intro">
        <div>
          <div className="eyebrow">Um pouco do que fazemos</div>
          <h2 className="section-title" id="cardapio-title">
            Seu novo momento<br /><em>favorito.</em>
          </h2>
        </div>
        <p>Do primeiro gole à última migalha, cada escolha é um convite para ficar mais um pouco.</p>
      </div>

      <div className="filters" role="group" aria-label="Filtrar o cardápio">
        {filters.map((filter) => (
          <button
            className="filter"
            type="button"
            key={filter.value}
            aria-pressed={activeFilter === filter.value}
            onClick={() => setActiveFilter(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="menu-grid" id="menu">
        {menuItems.map((item) => {
          const matches = activeFilter === 'todos' || item.category === activeFilter;

          return (
            <article
              className={`menu-card${matches && activeFilter !== 'todos' ? ' is-entering' : ''}`}
              data-category={item.category}
              key={item.name}
              hidden={!matches}
            >
              <div className="menu-image">
                <Image src={item.image} alt={item.name} fill sizes="(max-width: 800px) 50vw, 33vw" />
                <span className="menu-image-tag">{item.tag}</span>
              </div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <div className="menu-card-footer">
                <span className="price">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}</span>
                <button className="menu-add" type="button" onClick={() => addItem(item)}>
                  <Plus size={16} aria-hidden="true" />
                  <span>Adicionar</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <p className="menu-note">Cardápio e preços ilustrativos de um projeto conceitual.</p>
    </section>
  );
}