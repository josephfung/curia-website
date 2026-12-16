import React from 'react';
import { CATEGORY_BY_ID } from '../../playbook/categories.js';
import PlayIcon from './PlayIcon.jsx';

// A real link, so middle-click and "open in new tab" work. A plain left click opens the
// pop-up in place instead of reloading the page.
const PlayCard = ({ play, href, onOpen }) => {
  const category = CATEGORY_BY_ID.get(play.category);
  const handleClick = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onOpen(play.slug, event.currentTarget);
  };
  return (
    <a className="m-play-card" href={href} onClick={handleClick} style={{ '--play-color': category.color }}>
      <span className="m-play-card-icon">
        <PlayIcon name={play.icon} size={20} />
      </span>
      <span className="m-play-card-title">{play.title}</span>
      <span className="m-play-card-summary">{play.summary}</span>
      <span className="m-play-card-meta">
        {play.builtIn && <span className="m-play-badge">Built in</span>}
        {play.tags.map((tag) => <span key={tag} className="m-play-badge m-play-tag">{tag}</span>)}
        {play.when} · {category.label}
      </span>
    </a>
  );
};

export default PlayCard;
