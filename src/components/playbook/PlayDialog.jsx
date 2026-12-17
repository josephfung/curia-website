import React, { useEffect, useRef, useState } from 'react';
import { CATEGORY_BY_ID } from '../../playbook/categories.js';
import PlayIcon from './PlayIcon.jsx';

const COPIED_MS = 2000;

// Copies text, reporting 'copied', or 'manual' when the clipboard is unavailable or refused
// (non-secure context, denied permission). The caller then selects the text for the reader.
async function copyText(text) {
  try {
    if (!navigator.clipboard) return 'manual';
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch {
    return 'manual';
  }
}

function selectContents(node) {
  if (!node) return;
  const range = document.createRange();
  range.selectNodeContents(node);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

// A play's pop-up. Uses the native <dialog> in modal mode: the page behind it is inert, focus
// stays inside, and Esc fires `cancel`, which is routed to onClose so the URL stays in step.
// No "copy link" button: the address bar already holds the play's link.
const PlayDialog = ({ play, onClose }) => {
  const dialogRef = useRef(null);
  const promptRef = useRef(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'copied' | 'manual'
  const category = CATEGORY_BY_ID.get(play.category);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${play.title} · Curia Playbook`;
    setStatus('idle');
    return () => {
      document.title = previousTitle;
    };
  }, [play]);

  useEffect(() => {
    if (status === 'manual') selectContents(promptRef.current);
    if (status !== 'copied') return undefined;
    const timer = setTimeout(() => setStatus('idle'), COPIED_MS);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => setStatus(await copyText(play.prompt));

  const handleCancel = (event) => {
    event.preventDefault();
    onClose();
  };

  // A click on the <dialog> element itself (not its content) is a click on the backdrop. Only
  // close when the press also started there: dragging to select prompt text and releasing
  // outside the panel also fires a click on the <dialog>, and must not close it.
  const pressedOnBackdrop = useRef(false);
  const handleMouseDown = (event) => {
    pressedOnBackdrop.current = event.target === dialogRef.current;
  };
  const handleClick = (event) => {
    if (event.target === dialogRef.current && pressedOnBackdrop.current) onClose();
    pressedOnBackdrop.current = false;
  };

  return (
    <dialog
      ref={dialogRef}
      className="m-play-dialog"
      aria-labelledby="m-play-dialog-title"
      onCancel={handleCancel}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      style={{ '--play-color': category.color }}
    >
      <div className="m-play-dialog-body">
        <header className="m-play-dialog-head">
          <span className="m-play-dialog-icon">
            <PlayIcon name={play.icon} size={22} />
          </span>
          <div>
            <h2 className="m-play-dialog-title" id="m-play-dialog-title">{play.title}</h2>
            <p className="m-play-dialog-meta">
              {category.label} · {play.when}
            </p>
          </div>
          <button type="button" className="m-play-dialog-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </header>
        <p className="m-play-dialog-summary">{play.summary}</p>
        {play.helpfulWhen && (
          <p className="m-play-dialog-helpful">
            <strong>Helpful when:</strong> {play.helpfulWhen}
          </p>
        )}
        {play.tags.length > 0 && (
          <p className="m-play-dialog-tags">
            {play.tags.map((tag) => <span key={tag} className="m-play-badge m-play-tag">{tag}</span>)}
          </p>
        )}
        {play.builtIn ? (
          <>
            <p className="m-play-dialog-builtin">
              <span className="m-play-badge">Built in</span>
              Already running in every Curia. Nothing to copy or set up.
            </p>
            <div className="m-play-dialog-prompt m-play-dialog-description">{play.prompt}</div>
          </>
        ) : (
          <>
            <div className="m-play-dialog-prompt" ref={promptRef}>
              {play.prompt}
            </div>
            <div className="m-play-dialog-actions">
              <button type="button" className="m-cta" onClick={copy}>
                {status === 'copied' ? 'Copied' : 'Copy prompt'}
              </button>
            </div>
            <p className="m-play-dialog-note" aria-live="polite">
              {status === 'manual' ? 'Press ⌘C / Ctrl+C to copy.' : 'Paste it to Curia, or to any agent you use.'}
            </p>
          </>
        )}
      </div>
    </dialog>
  );
};

export default PlayDialog;
