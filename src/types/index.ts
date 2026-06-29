// ─── Modelos de datos ─────────────────────────────────────────────────────────

export interface User {
  id: number;
  nickName: string;
  nombre?: string;
}

export interface Tag {
  id: number;
  name: string;
}

export interface PostImage {
  id: number;
  url: string;
  postId: number;
}

export interface Post {
  id: number;
  description: string;
  userId: number;
  tags: Tag[];
  images?: PostImage[];
  commentCount?: number;
  user?: User;
}

export interface Comment {
  id: number;
  text: string;
  postId: number;
  userId: number;
  user?: User;
}

// ─── Payloads para la API ─────────────────────────────────────────────────────

export interface RegisterPayload {
  nickName: string;
  nombre?: string;
  password: string;
}

export interface CreatePostPayload {
  description: string;
  userId: number;
  tags: number[]; // ids de tags
}

export interface CreateCommentPayload {
  text: string;
  postId: number;
  userId: number;
}

export interface CreatePostImagePayload {
  url: string;
  postId: number;
}
