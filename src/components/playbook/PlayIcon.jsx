import React from 'react';
import { ICONS } from '../../playbook/generated/icons.js';

// Renders a Lucide icon by its kebab-case name. The map holds only the icons the Playbook
// uses (generated at build time); an unknown name renders nothing.
const PlayIcon = ({ name, size = 18 }) => {
  const Icon = ICONS[name];
  return Icon ? <Icon size={size} strokeWidth={1.75} aria-hidden="true" /> : null;
};

export default PlayIcon;
