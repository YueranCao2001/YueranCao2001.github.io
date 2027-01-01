// Keep controls independent of font metrics, including CJK fallback fonts.
const paths={
  down:'M12 3v18m-7-7 7 7 7-7',
  previous:'M21 12H3m7-7-7 7 7 7',
  next:'M3 12h18m-7-7 7 7-7 7',
  replay:'M3.5 3.5V10H10M3.5 10a8.73 8.73 0 1 1 1 6.5',
  close:'M5 5l14 14M19 5 5 19',
  play:'M6 3.5 20 12 6 20.5Z',
  pause:'M6 4h4v16H6zM14 4h4v16h-4z'
};

export function controlIcon(name,size=18){
  const style=name==='play'||name==='pause'?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  return `<svg class="control-icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" ${style}><path d="${paths[name]}"/></svg>`;
}
