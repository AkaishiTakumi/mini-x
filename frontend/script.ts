export const API = 'http://localhost:8000';
export const ROOM = 'sample';

function intToHexColor(num: number): string {
  const MAX_COLOR = 0x1000000;

  const remainder = ((Math.floor(num) % MAX_COLOR) + MAX_COLOR) % MAX_COLOR;

  const hex = remainder.toString(16).padStart(6, '0');

  return `#${hex}`;
}

function nameToHexColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash + name.charCodeAt(i)) * name.charCodeAt(i);
    hash |= 0;
  }
  return intToHexColor(hash);
}

export { nameToHexColor };
