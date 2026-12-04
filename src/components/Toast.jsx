import React from 'react';

export function Toast({ message, visible }) {
  return (
    <div className="toast-container" aria-live="polite">
      <div className={`toast ${visible ? 'is-visible' : ''}`} role="status">
        {message}
      </div>
    </div>
  );
}
