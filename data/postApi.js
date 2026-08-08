

import { Result, safeFetch } from "../utils/result.js";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function getAllPosts() {
  const result = await safeFetch(`${BASE_URL}/posts`);

  if (!result.isSuccess) {
    return result;
  }

  if (!Array.isArray(result.data) || result.data.length === 0) {
    return Result.Failure("No posts found.");
  }

  return Result.Success(result.data);
}

export async function getPostById(id) {
  const result = await safeFetch(`${BASE_URL}/posts/${id}`);

  if (!result.isSuccess) {
    return result;
  }

  if (!result.data || !result.data.id) {
    return Result.Failure("Post not found.");
  }

  return Result.Success(result.data);
}