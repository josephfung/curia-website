const tones = {
  Alex: '#1a73e8',
  Curia: '#265058',
  Janelle: '#c45c26',
  Maya: '#9334e6',
  Joseph: '#174ea6',
  John: '#1967d2',
  Priya: '#c5221f',
}

export function initial(name) {
  return name.slice(0, 1)
}

export function tone(name) {
  return tones[name] || '#5f6368'
}
