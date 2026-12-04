import React from 'react';
import { NAV_ITEMS } from '../data/homeData';
import { Icon } from './Icon';

export function TopHeader({ activeRoute, onNavigate }) {
  return (
    <header className="top-header">
      <div className="top-header__inner">
        <a
          href="#accueil"
          className="top-header__brand"
          aria-label="GUNGE MA — Accueil"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('accueil');
          }}
        >
          <img
            src="/assets/images/logo-gunge-ma.png"
            alt="Logo officiel GUNGE MA"
            className="top-header__logo"
          />
        </a>

        <nav className="top-header__nav" aria-label="Navigation principale">
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activeRoute;
            return (
              <button
                key={item.id}
                type="button"
                className={`top-header__link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : 'false'}
                onClick={() => onNavigate(item.id)}
              >
                <Icon name={item.icon} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

export function BottomNav({ activeRoute, onNavigate }) {
  return (
    <nav className="bottom-nav" aria-label="Navigation mobile">
      <div className="bottom-nav__list">
        {NAV_ITEMS.map((item) => {
          const isActive = item.id === activeRoute;
          return (
            <button
              key={item.id}
              type="button"
              className={`bottom-nav__item ${isActive ? 'is-active' : ''}`}
              aria-current={isActive ? 'page' : 'false'}
              onClick={() => onNavigate(item.id)}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
