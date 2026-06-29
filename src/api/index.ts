import type {
  User, Post, Tag, Comment, PostImage,
  RegisterPayload, CreatePostPayload,
  CreateCommentPayload, CreatePostImagePayload,
} from "../types";

// Cambiá esta URL por la del backend que estés usando
const BASE_URL = "http://localhost:3000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Error del servidor" }));
    throw new Error(error.message ?? `Error ${res.status}`);
  }
  return res.json();
}

// ─── Usuarios ─────────────────────────────────────────────────────────────────

/** GET /users — lista todos los usuarios (usado para verificar login) */
export const getUsers = () =>
  request<User[]>("/users");

/** GET /users/:id */
export const getUserById = (id: number) =>
  request<User>(`/users/${id}`);

/** POST /users — registrar nuevo usuario */
export const registerUser = (payload: RegisterPayload) =>
  request<User>("/users", {
    method: "POST",
    body: JSON.stringify(payload),
  });

// ─── Publicaciones ────────────────────────────────────────────────────────────

/** GET /posts — todos los posts */
export const getPosts = () =>
  request<Post[]>("/posts");

/** GET /posts/:id — detalle de un post */
export const getPostById = (id: number) =>
  request<Post>(`/posts/${id}`);

/** GET /posts?userId=xxx — posts de un usuario */
export const getPostsByUser = (userId: number) =>
  request<Post[]>(`/posts?userId=${userId}`);

/** POST /posts — crear publicación */
export const createPost = (payload: CreatePostPayload) =>
  request<Post>("/posts", {
    method: "POST",
    body: JSON.stringify(payload),
  });

// ─── Imágenes de posts ────────────────────────────────────────────────────────

/** GET /postimages/post/:postId */
export const getPostImages = (postId: number) =>
  request<PostImage[]>(`/postimages/post/${postId}`);

/** POST /postimages — asociar imagen a un post */
export const createPostImage = (payload: CreatePostImagePayload) =>
  request<PostImage>("/postimages", {
    method: "POST",
    body: JSON.stringify(payload),
  });

// ─── Tags ─────────────────────────────────────────────────────────────────────

/** GET /tags */
export const getTags = () =>
  request<Tag[]>("/tags");

// ─── Comentarios ──────────────────────────────────────────────────────────────

/** GET /comments/post/:postId */
export const getCommentsByPost = (postId: number) =>
  request<Comment[]>(`/comments/post/${postId}`);

/** POST /comments */
export const createComment = (payload: CreateCommentPayload) =>
  request<Comment>("/comments", {
    method: "POST",
    body: JSON.stringify(payload),
  });
