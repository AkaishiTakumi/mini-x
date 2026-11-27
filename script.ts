import type { Post } from './server';

const API = 'http://localhost:8000';
const ROOM = 'sample';

// const posts = [
//   { name: "たろう", text: "はじめまして！" },
//   { name: "はなこ", text: "こんにちは～" },
//   { name: "じろう", text: "ミニX できた 🎉" },
//   { name: "さぶろう", text: "hello world!" },
// ];
//
// console.log(posts);

const likedPosts: number[] = [];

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

async function addPost() {
  const name = (document.getElementById('name-input') as HTMLInputElement).value;
  const text = (document.getElementById('text-input') as HTMLTextAreaElement).value;

  await fetch(API + '/posts?room=' + ROOM, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name: name, text: text }),
  });
  (document.getElementById('text-input') as HTMLTextAreaElement).value = '';
  showPosts();
}

async function addLike(id: number) {
  await fetch(API + '/posts/' + id + '/like?room=' + ROOM, { method: 'POST' });
  likedPosts.push(id);
  showPosts();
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

async function showPosts() {
  const res = await fetch(API + '/posts?room=' + ROOM);
  const posts: Post[] = await res.json();

  const timeline = document.getElementById('timeline') as HTMLUListElement;
  const template = document.getElementById('post-template') as HTMLTemplateElement;
  timeline.innerHTML = '';

  for (const post of posts) {
    const card = template.content.cloneNode(true) as DocumentFragment;
    const name = post.name;
    const color = nameToHexColor(name);
    (card.querySelector('.avatar') as HTMLDivElement).style.backgroundColor = color;
    (card.querySelector('.name') as HTMLSpanElement).textContent = name;
    (card.querySelector('.time') as HTMLSpanElement).textContent = new Date(
      post.createdAt,
    ).toLocaleTimeString();
    (card.querySelector('.text') as HTMLParagraphElement).textContent = post.text;

    (card.querySelector('.like-count') as HTMLSpanElement).textContent = String(
      post.likes,
    );
    const likeBtn = card.querySelector('.like-btn') as HTMLButtonElement;
    likeBtn.addEventListener('click', function () {
      addLike(Number(post.id));
    });
    if (likedPosts.includes(Number(post.id))) {
      likeBtn.classList.add('liked');
    }

    timeline.appendChild(card);
  }
}

showPosts();
textLimit();

(document.getElementById('reload-btn') as HTMLButtonElement).addEventListener(
  'click',
  showPosts,
);
(document.getElementById('post-btn') as HTMLButtonElement).addEventListener(
  'click',
  addPost,
);
(document.getElementById('text-input') as HTMLTextAreaElement).addEventListener(
  'input',
  textLimit,
);

globalThis.addEventListener('keydown', function (event: KeyboardEvent) {
  if (event.key === 'Enter' && event.ctrlKey) {
    addPost();
  }
});

setInterval(showPosts, 10000);
