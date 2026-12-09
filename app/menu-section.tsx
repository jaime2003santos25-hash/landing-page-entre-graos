'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Info, Minus, Plus, Search, X } from 'lucide-react';
import { useCart } from './cart';
import { menuCategories, menuItems } from './menu-data';
import type { MenuCategory } from './menu-types';

export default function MenuSection() {
  const [activeFilter, setActiveFilter] = useState<MenuCategory['id']>('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<(typeof menuItems)[number] | null>(null);
  const [selectedOption, setSelectedOption] = useState('');
  const [itemNote, setItemNote] = useState('');
  const detailsDialog = useRef<HTMLDialogElement>(null);
  const { items, addItem, changeQuantity } = useCart();

  useEffect(() => {
    const dialog = detailsDialog.current;

    if (selectedItem && dialog && !dialog.open) {
      dialog.showModal();
    } else if (!selectedItem && dialog?.open) {
      dialog.close();
    }
  }, [selectedItem]);

  function showDetails(item: (typeof menuItems)[number]) {
    setSelectedItem(item);
    setSelectedOption(item.milkOptions?.[0] ?? '');
    setItemNote('');
  }

  const normalizedSearch = searchTerm
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR');
  const visibleItems = menuItems.filter((item) => {
    const matchesCategory = activeFilter === 'todos' || item.category === activeFilter;
    const searchableText = `${item.name} ${item.description}`
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase('pt-BR');

    return matchesCategory && searchableText.includes(normalizedSearch);
  });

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
        {menuCategories.map((filter) => (
          <button
            className="filter"
            type="button"
            key={filter.id}
            aria-pressed={activeFilter === filter.id}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="menu-search">
        <Search size={17} aria-hidden="true" />
        <label className="visually-hidden" htmlFor="menu-search-input">Buscar no cardápio</label>
        <input
          id="menu-search-input"
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Buscar café ou comidinha"
          autoComplete="off"
        />
      </div>

      <div className="menu-grid" id="menu">
        {visibleItems.length === 0 ? (
          <div className="menu-empty" role="status">
            <span className="menu-empty-mark" aria-hidden="true">✳</span>
            <h3>Nada por aqui desta vez.</h3>
            <p>Tente outro termo ou escolha uma categoria diferente.</p>
            <button className="text-link" type="button" onClick={() => setSearchTerm('')}>Limpar busca</button>
          </div>
        ) : visibleItems.map((item) => {
          const itemLines = items.filter((cartItem) => cartItem.id === item.id);
          const quantity = itemLines.reduce((total, cartItem) => total + cartItem.quantity, 0);

          return (
            <article
              className="menu-card scroll-reveal"
              data-category={item.category}
              key={item.id}
            >
              <div className="menu-image">
                <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 800px) 50vw, 33vw" quality={75} />
                <span className="menu-image-tag">{item.tag}</span>
              </div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <button className="menu-details" type="button" onClick={() => showDetails(item)}>
                <Info size={14} aria-hidden="true" />
                <span>Detalhes e opções</span>
              </button>
              <div className="menu-card-footer">
                <span className="price">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}</span>
                {quantity === 0 ? (
                  <button className="menu-add" type="button" onClick={() => addItem(item)}>
                    <Plus size={16} aria-hidden="true" />
                    <span>Adicionar</span>
                  </button>
                ) : (
                  <div className="menu-quantity" role="group" aria-label={`Quantidade de ${item.name}`}>
                    <button className="cart-icon-button" type="button" aria-label={`Remover uma unidade de ${item.name}`} onClick={() => changeQuantity(itemLines[0].lineId, -1)}>
                      <Minus size={14} aria-hidden="true" />
                    </button>
                    <span aria-live="polite">{quantity}</span>
                    <button className="cart-icon-button" type="button" aria-label={`Adicionar uma unidade de ${item.name}`} onClick={() => addItem(item)}>
                      <Plus size={14} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <p className="menu-note">Preparado na hora, com ingredientes escolhidos com cuidado.</p>

      <dialog
        className="menu-dialog"
        ref={detailsDialog}
        aria-labelledby="menu-dialog-title"
        onCancel={(event) => {
          event.preventDefault();
          setSelectedItem(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setSelectedItem(null);
          }
        }}
      >
        {selectedItem && (
          <div className="menu-dialog-content">
            <div className="menu-dialog-header">
              <div>
                <div className="eyebrow">Feito com cuidado</div>
                <h2 id="menu-dialog-title">{selectedItem.name}</h2>
              </div>
              <button className="cart-icon-button" type="button" aria-label="Fechar detalhes" onClick={() => setSelectedItem(null)}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <p className="menu-dialog-description">{selectedItem.description}</p>
            <div className="menu-sensory-note">
              <span>Notas sensoriais</span>
              <p>{selectedItem.sensoryNotes}</p>
            </div>
            <div className="menu-ingredients">
              <h3>Ingredientes</h3>
              <p>{selectedItem.ingredients.join(' · ')}</p>
            </div>
            {selectedItem.milkOptions && (
              <fieldset className="milk-options">
                <legend>Escolha o tipo de leite</legend>
                {selectedItem.milkOptions.map((option) => (
                  <label key={option}>
                    <input
                      type="radio"
                      name="milk-option"
                      value={option}
                      checked={selectedOption === option}
                      onChange={() => setSelectedOption(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </fieldset>
            )}
            <label className="item-note-label" htmlFor="item-note">Observação (opcional)</label>
            <textarea
              id="item-note"
              rows={2}
              maxLength={140}
              placeholder="Ex.: menos gelo, por favor"
              value={itemNote}
              onChange={(event) => setItemNote(event.target.value)}
            />
            <div className="menu-dialog-footer">
              <span className="price">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(selectedItem.price)}</span>
              <button
                className="btn"
                type="button"
                onClick={() => {
                  addItem(selectedItem, { option: selectedOption, note: itemNote });
                  setSelectedItem(null);
                }}
              >
                Adicionar ao carrinho
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}