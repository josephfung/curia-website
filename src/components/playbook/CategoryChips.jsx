import React from 'react';
import { CATEGORIES } from '../../playbook/categories.js';
import PlayIcon from './PlayIcon.jsx';

const CategoryChips = ({ selected, onSelect }) => (
  <div className="m-play-chips" role="group" aria-label="Filter by category">
    <button
      type="button"
      className="m-play-chip"
      aria-pressed={selected === null}
      onClick={() => onSelect(null)}
    >
      All
    </button>
    {CATEGORIES.map((c) => (
      <button
        key={c.id}
        type="button"
        className="m-play-chip"
        aria-pressed={selected === c.id}
        style={{ '--play-color': c.color }}
        onClick={() => onSelect(c.id)}
      >
        <PlayIcon name={c.icon} size={15} />
        {c.label}
      </button>
    ))}
  </div>
);

export default CategoryChips;
