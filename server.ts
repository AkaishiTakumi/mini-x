import {
  createPost,
  getEvents,
  getPosts,
  likePost,
  notFound,
  preflight,
} from './backend/api';
import index from './frontend/index.html';

const server = Bun.serve({
  port: Number(process.env['PORT']) || 8000,
  development: process.env['NODE_ENV'] !== 'production',

  routes: {
    '/': index,
    '/search': index,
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
