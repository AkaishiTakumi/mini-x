import index from './index.html';

type Post = {
  id: string;
  name: string;
  text: string;
  likes: number;
  createdAt: string;
};

declare global {
  var rooms: Map<string, Post[]>;
  var listeners: Map<string, Set<ReadableStreamDefaultController<string>>>;
}

const MAX_NAME_LENGTH = 20;
const MAX_TEXT_LENGTH = 140;
const MAX_POSTS_PER_ROOM = 200;
const ROOM_PATTERN = /^[A-Za-z0-9-]{1,32}$/;

const SAMPLE_POSTS = [
  { name: 'たろう', text: 'はじめまして！' },
  { name: 'はなこ', text: 'こんにちは～' },
  { name: 'じろう', text: 'ミニX できた 🎉' },
];

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

if (!globalThis.rooms) {
  globalThis.rooms = new Map<string, Post[]>();
}
if (!globalThis.listeners) {
  globalThis.listeners = new Map<
    string,
    Set<ReadableStreamDefaultController<string>>
  >();
}
const rooms = globalThis.rooms;
const listeners = globalThis.listeners;

function newPost(name: string, text: string, createdAt: Date): Post {
  return {
    id: crypto.randomUUID(),
    name: name,
    text: text,
    likes: 0,
    createdAt: createdAt.toISOString(),
  };
}

function createSamplePosts() {
  const posts: Post[] = [];
  const now = Date.now();
  for (let i = 0; i < SAMPLE_POSTS.length; i++) {
    const sample = SAMPLE_POSTS[i];
    if (!sample) {
      continue;
    }
    const minutesAgo = SAMPLE_POSTS.length - i;
    const createdAt = new Date(now - minutesAgo * 60 * 1000);

    if (posts.length === 0) {
      posts.push(newPost(sample.name, sample.text, createdAt));
      continue;
    }
    posts.unshift(newPost(sample.name, sample.text, createdAt));
  }
  return posts;
}

function postsOf(room: string): Post[] {
  const existingPosts = rooms.get(room);
  if (!existingPosts) {
    const posts = createSamplePosts();
    rooms.set(room, posts);
    return posts;
  }
  return existingPosts;
}

function notify(room: string) {
  const roomListeners = listeners.get(room);
  if (!roomListeners) {
    return;
  }
  for (const controller of roomListeners) {
    controller.enqueue('data: changed\n\n');
  }
}

function jsonResponse(status: number, body: any) {
  const res = new Response(JSON.stringify(body), {
    status: status,
    headers: CORS_HEADERS,
  });
  res.headers.set('Content-Type', 'application/json; charset=utf-8');
  return res;
}

function errorResponse(status: number, message: string) {
  return jsonResponse(status, { message: message });
}

function checkRoom(room: string | null): string | null {
  if (!room) {
    return 'room を指定してください（例: /posts?room=sample）';
  }
  if (!ROOM_PATTERN.test(room)) {
    return 'room は英数字とハイフンで1〜32文字にしてください';
  }
  return null;
}

function checkPostBody(body: any): string | null {
  if (
    typeof body !== 'object'
    || body === null
    || typeof body.name !== 'string'
    || typeof body.text !== 'string'
  ) {
    return 'name と text を文字列で送ってください（例: {"name": "たろう", "text": "こんにちは"}）';
  }
  const name = body.name.trim();
  const text = body.text.trim();
  if (name === '') {
    return '名前を入れてください';
  }
  if (text === '') {
    return '本文を入れてください';
  }

  if (Array.from(name).length > MAX_NAME_LENGTH) {
    return `名前は${MAX_NAME_LENGTH}文字までです`;
  }
  if (Array.from(text).length > MAX_TEXT_LENGTH) {
    return `本文は${MAX_TEXT_LENGTH}文字までです`;
  }
  return null;
}

function getPosts(req: Request): Response {
  const room: string | null = new URL(req.url).searchParams.get('room');
  const roomError = checkRoom(room);
  if (roomError) {
    return errorResponse(400, roomError);
  }
  return jsonResponse(200, postsOf(room as string));
}

async function createPost(req: Request): Promise<Response> {
  const room = new URL(req.url).searchParams.get('room');
  const roomError = checkRoom(room);
  if (roomError) {
    return errorResponse(400, roomError);
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return errorResponse(
      400,
      '送るデータを JSON の文字にしてください（JSON.stringify を使います）',
    );
  }

  const bodyError = checkPostBody(body);
  if (bodyError) {
    return errorResponse(400, bodyError);
  }

  const posts = postsOf(room as string);
  const post = newPost(
    (body as { name: string }).name.trim(),
    (body as { text: string }).text.trim(),
    new Date(),
  );
  posts.unshift(post);
  if (posts.length > MAX_POSTS_PER_ROOM) {
    posts.pop();
  }

  notify(room as string);
  return jsonResponse(201, post);
}

function likePost(req: { url: string; params: { id: string } }): Response {
  const room = new URL(req.url).searchParams.get('room');
  const roomError = checkRoom(room);
  if (roomError) {
    return errorResponse(400, roomError);
  }

  for (const post of postsOf(room as string)) {
    if (post.id === req.params.id) {
      post.likes += 1;
      notify(room as string);
      return jsonResponse(200, post);
    }
  }
  return errorResponse(404, 'その id の投稿は見つかりません');
}

function getEvents(req: Request, server: any): Response {
  const roomParam = new URL(req.url).searchParams.get('room');
  const roomError = checkRoom(roomParam);
  if (roomError) {
    return errorResponse(400, roomError);
  }
  const room = roomParam as string;
  if (!listeners.has(room)) {
    listeners.set(room, new Set());
  }
  const controllers = listeners.get(room) as Set<
    ReadableStreamDefaultController<string>
  >;

  server.timeout(req, 0);

  let me: ReadableStreamDefaultController<string> | null = null;
  const stream = new ReadableStream<string>({
    start(controller) {
      me = controller;
      controllers.add(controller);
      controller.enqueue(': connected\n\n');
    },
    cancel() {
      controllers.delete(me as ReadableStreamDefaultController<string>);
      if (controllers.size === 0) {
        listeners.delete(room);
      }
    },
  });

  const res = new Response(stream, { headers: CORS_HEADERS });
  res.headers.set('Content-Type', 'text/event-stream');
  res.headers.set('Cache-Control', 'no-cache');
  return res;
}

function preflight() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

function methodNotAllowed(methods: string): Response {
  const res = errorResponse(405, `この URL には ${methods} で送ってください`);
  res.headers.set('Allow', `${methods}, OPTIONS`);
  return res;
}

function isLikePath(pathname: string): boolean {
  const parts = pathname.split('/');
  return (
    parts.length === 4 && parts[1] === 'posts' && parts[2] !== '' && parts[3] === 'like'
  );
}

function notFound(req: Request): Response {
  const pathname = new URL(req.url).pathname;
  if (pathname === '/posts') {
    return methodNotAllowed('GET, POST');
  }
  if (pathname === '/posts/events') {
    return methodNotAllowed('GET');
  }
  if (isLikePath(pathname)) {
    return methodNotAllowed('POST');
  }
  return errorResponse(
    404,
    `${pathname} という URL はありません。/posts を使ってください`,
  );
}

const server = Bun.serve({
  port: Number(process.env['PORT']) || 8000,
  development: true,

  routes: {
    '/': index,
    '/posts': {
      GET: getPosts,
      POST: createPost,
      OPTIONS: preflight,
    },
    '/posts/events': {
      GET: getEvents,
    },
    '/posts/:id/like': {
      POST: likePost,
      OPTIONS: preflight,
    },
  },
  fetch: notFound,
});

console.log(`ミニX を ${server.url} で起動しました`);

export type { Post };
