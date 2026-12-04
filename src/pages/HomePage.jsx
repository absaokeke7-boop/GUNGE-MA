import React, { useRef, useState } from 'react';
import {
  DOMAINS_DATA,
  FEATURED_DATA,
  HERO_DATA,
  SERVICES_DATA
} from '../data/homeData';
import {
  DomainCard,
  FeaturedCard,
  SectionHeader,
  ServiceCard
} from '../components/Cards';
import { Icon } from '../components/Icon';

export function HomePage({ onNotify }) {
  const [needInput, setNeedInput] = useState('');
  const inputRef = useRef(null);

  function handleAssistantSubmit(event) {
    event.preventDefault();
    const query = needInput.trim();
    if (!query) {
      inputRef.current?.focus();
      onNotify("Décrivez votre besoin pour interroger l'Assistant IA.");
      return;
    }
    onNotify(`Demande prête pour l'Assistant IA : « ${query} »`);
  }

  return (
    <div className="home-sections">
      {/* 1. Hero Assistant IA */}
      <section className="hero-card" aria-labelledby="hero-title">
        <div className="hero-card__top">
          <span className="badge badge--peach">
            <Icon name="sparkles" />
            <span>{HERO_DATA.badge}</span>
          </span>
          <span className="hero-card__session">{HERO_DATA.sessionLabel}</span>
        </div>

        <h1 id="hero-title" className="hero-card__title">
          {HERO_DATA.title}
        </h1>
        <p className="hero-card__subtitle">{HERO_DATA.subtitle}</p>

        <form className="hero-form" onSubmit={handleAssistantSubmit}>
          <label className="hero-input-wrap" htmlFor="assistant-need-input">
            <span className="hero-input-wrap__icon">
              <Icon name="editLines" />
            </span>
            <span className="sr-only">{HERO_DATA.placeholder}</span>
            <input
              ref={inputRef}
              id="assistant-need-input"
              type="text"
              className="hero-input-wrap__input"
              placeholder={HERO_DATA.placeholder}
              value={needInput}
              onChange={(event) => setNeedInput(event.target.value)}
              autoComplete="off"
            />
          </label>
          <button type="submit" className="hero-submit-btn">
            <Icon name="bolt" />
            <span>{HERO_DATA.ctaLabel}</span>
          </button>
        </form>
      </section>

      {/* 2. Domaines d'intervention */}
      <section aria-labelledby="domains-heading">
        <SectionHeader
          headingId="domains-heading"
          title="Domaines d'intervention"
          actionLabel="4 parcours"
          onAction={() => onNotify('4 parcours disponibles dans GUNGE MA.')}
        />
        <div className="domains-grid">
          {DOMAINS_DATA.map((domain) => (
            <DomainCard
              key={domain.id}
              domain={domain}
              onSelect={(item) => onNotify(`Parcours « ${item.title} » sélectionné.`)}
            />
          ))}
        </div>
      </section>

      {/* 3. Services essentiels */}
      <section aria-labelledby="services-heading">
        <SectionHeader
          headingId="services-heading"
          title="Services essentiels"
          meta="Accès rapide"
        />
        <div className="services-list">
          {SERVICES_DATA.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelect={(item) =>
                onNotify(`Service « ${item.title} » — écran à intégrer prochainement.`)
              }
            />
          ))}
        </div>
      </section>

      {/* 4. À la une */}
      <section aria-labelledby="featured-heading">
        <SectionHeader
          headingId="featured-heading"
          title="À la une"
          actionLabel="Tout voir"
          onAction={() => onNotify('Catalogue complet « À la une » à venir.')}
        />
        <div className="featured-track">
          {FEATURED_DATA.map((item) => (
            <FeaturedCard
              key={item.id}
              item={item}
              onStart={(selected) => onNotify(`Lancement de « ${selected.title} ».`)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
