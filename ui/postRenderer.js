import { buildPreview, capitalize } from "../logic/postRules.js";

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function showLoading(container) {
  container.innerHTML = `<p class="message">Loading...</p>`;
}

export function showError(container, message) {
  container.innerHTML = `<p class="message error">${escapeHtml(message)}</p>`;
}

export function showPosts(container, posts) {
  container.innerHTML = posts
    .map(
      (post) => `
      <article class="card">
        <span class="card-id">#${post.id}</span>
        <h2 class="card-title">${escapeHtml(capitalize(post.title))}</h2>
        <p class="card-body">${escapeHtml(buildPreview(post.body))}</p>
        <button class="view-btn" data-id="${post.id}">View</button>
      </article>
    `,
    )
    .join("");
}

export function showPostDetails(dialog, post) {
  dialog.innerHTML = `
    <div class="details">
      <span class="card-id">Post #${post.id} &middot; User ${post.userId}</span>
      <h2 class="card-title">${escapeHtml(capitalize(post.title))}</h2>
      <p class="details-body">${escapeHtml(capitalize(post.body))}</p>
      <button class="close-btn">Close</button>
    </div>
  `;
  dialog.showModal();
}

export function showDialogMessage(dialog, message) {
  dialog.innerHTML = `
    <div class="details">
      <p class="message error">${escapeHtml(message)}</p>
      <button class="close-btn">Close</button>
    </div>
  `;
  dialog.showModal();
}