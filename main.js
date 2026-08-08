
import { getAllPosts, getPostById } from "./data/postApi.js";
import {
  showDialogMessage,
  showError,
  showLoading,
  showPostDetails,
  showPosts,
} from "./ui/postRenderer.js";

const postsDiv = document.getElementById("posts");
const dialog = document.getElementById("post-dialog");

async function loadPosts() {
  showLoading(postsDiv);

  const postsResult = await getAllPosts();

  if (!postsResult.isSuccess) {
    showError(postsDiv, postsResult.error);
    return;
  }

  showPosts(postsDiv, postsResult.data);
}

async function loadPostDetails(id) {
  const postResult = await getPostById(id);

  if (!postResult.isSuccess) {
    showDialogMessage(dialog, postResult.error);
    return;
  }

  showPostDetails(dialog, postResult.data);
}

postsDiv.addEventListener("click", (e) => {
  const button = e.target.closest(".view-btn");
  if (button) loadPostDetails(button.dataset.id);
});

dialog.addEventListener("click", (e) => {
  if (e.target.closest(".close-btn")) dialog.close();
});

loadPosts();