// const posts = [
//   { name: "たろう", text: "はじめまして！" },
//   { name: "はなこ", text: "こんにちは～" },
//   { name: "じろう", text: "ミニX できた 🎉" },
//   { name: "さぶろう", text: "hello world!" },
// ];
//
// console.log(posts);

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

async function textLimit() {
  const limitDisplay = document.getElementById('text-limit') as HTMLDivElement;
  const textInput = document.getElementById('text-input') as HTMLTextAreaElement;
  const maxLength = 140;

  let displayNumber = maxLength - textInput.value.length;

  if (textInput.value.length > maxLength) {
    limitDisplay.style.color = 'red';
    displayNumber = textInput.value.length - maxLength;
  } else {
    limitDisplay.style.color = 'black';
  }

  limitDisplay.textContent = String(displayNumber);
}

export { nameToHexColor, textLimit };
