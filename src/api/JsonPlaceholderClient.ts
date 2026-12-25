import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { NewPost, Post, User } from './types';

/** A maximum, not a fixed wait: tests continue as soon as the answer arrives. It only stops a request that hangs. */
const REQUEST_TIMEOUT_MS = 10_000;

export interface ApiResult<T> {
  status: number;
  /** Typed for convenience, not checked at runtime. Contract tests validate it against a schema. */
  body: T;
}

/** The only place that knows endpoint paths. Returns every status, so tests can assert on errors too. */
export class JsonPlaceholderClient {
  constructor(private readonly request: APIRequestContext) {}

  async getUser(id: number): Promise<ApiResult<User>> {
    return this.toResult(await this.request.get(`users/${id}`, { timeout: REQUEST_TIMEOUT_MS }));
  }

  async getPost(id: number): Promise<ApiResult<Post>> {
    return this.toResult(await this.request.get(`posts/${id}`, { timeout: REQUEST_TIMEOUT_MS }));
  }

  async createPost(post: NewPost): Promise<ApiResult<Post>> {
    return this.toResult(await this.request.post('posts', { data: post, timeout: REQUEST_TIMEOUT_MS }));
  }

  private async toResult<T>(response: APIResponse): Promise<ApiResult<T>> {
    return { status: response.status(), body: (await response.json()) as T };
  }
}
