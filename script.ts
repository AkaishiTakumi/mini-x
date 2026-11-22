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
  const posts = await res.json();

  const timeline = document.getElementById('timeline') as HTMLDivElement;
  const template = document.getElementById('post-template') as HTMLTemplateElement;
  timeline.innerHTML = '';

  for (const post of posts) {
    const card = template.content.cloneNode(true) as DocumentFragment;
    (card.querySelector('.name') as HTMLDivElement).textContent = post.name;
    (card.querySelector('.time') as HTMLDivElement).textContent = new Date(
      post.createdAt,
    ).toLocaleTimeString();
    (card.querySelector('.text') as HTMLDivElement).textContent = post.text;

    (card.querySelector('.like-count') as HTMLDivElement).textContent = post.likes;
    (card.querySelector('.like-btn') as HTMLButtonElement).addEventListener(
      'click',
      function () {
        addLike(post.id);
      },
    );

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
