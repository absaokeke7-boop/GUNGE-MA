import React from 'react';
import { Icon } from './Icon';

export function SectionHeader({ headingId, title, meta, actionLabel, onAction }) {
  return (
    <div className="section-header">
      <h2 id={headingId} className="section-header__title">
        {title}
      </h2>
      {actionLabel ? (
        <button type="button" className="section-header__action" onClick={onAction}>
          {actionLabel}
        </button>
      ) : (
        <span className="section-header__meta">{meta}</span>
      )}
    </div>
  );
}

export function DomainCard({ domain, onSelect }) {
  return (
    <button
      type="button"
      className="domain-card"
      onClick={() => onSelect(domain)}
    >
      <span className={`icon-box icon-box--${domain.tone} domain-card__icon`}>
        <Icon name={domain.icon} />
      </span>
      <h3 className="domain-card__title">{domain.title}</h3>
      <p className="domain-card__desc">{domain.description}</p>
    </button>
  );
}

export function ServiceCard({ service, onSelect }) {
  return (
    <button
      type="button"
      className={`service-card ${service.highlighted ? 'service-card--highlighted' : ''}`}
      onClick={() => onSelect(service)}
    >
      <span className={`icon-box icon-box--${service.tone}`}>
        <Icon name={service.icon} />
      </span>
      <span className="service-card__content">
        <span className="service-card__title-row">
          <span className="service-card__title">{service.title}</span>
          {service.badge && <span className="badge badge--orange">{service.badge}</span>}
        </span>
        <span className="service-card__desc">{service.description}</span>
      </span>
      <span className="service-card__chevron">
        <Icon name="chevronRight" />
      </span>
    </button>
  );
}

export function FeaturedCard({ item, onStart }) {
  return (
    <article className="featured-card">
      <div className="featured-card__media">
        <img
          src={item.image}
          alt={item.imageAlt}
          className="featured-card__img"
          loading="lazy"
        />
        <span className={`badge badge--${item.badgeTone} featured-card__badge`}>
          {item.category}
        </span>
      </div>
      <div className="featured-card__body">
        <h3 className="featured-card__title">{item.title}</h3>
        <div className="featured-card__footer">
          <span className="featured-card__duration">
            <Icon name={item.durationIcon} />
            <span>{item.duration}</span>
          </span>
          <button
            type="button"
            className="featured-card__cta"
            onClick={() => onStart(item)}
          >
            {item.ctaLabel}
          </button>
        </div>
      </div>
    </article>
  );
}
