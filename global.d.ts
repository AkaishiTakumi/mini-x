import type { Post } from './types';

declare global {
  var rooms: Map<string, Post[]> | undefined;
  var listeners: Map<string, Set<ReadableStreamDefaultController<string>>> | undefined;
}

export {};
