// MEMANGGIL ELEMENT HTML

const postBtn = document.getElementById("postBtn");
const postContent = document.getElementById("postContent");
const postList = document.getElementById("postList");
const charCount = document.getElementById("charCount");

// LOAD DATA
let posts = JSON.parse(localStorage.getItem("runPosts")) || [];

// CHARACTER COUNTER
if (postContent) {
  postContent.addEventListener("input", () => {
    charCount.textContent = `${postContent.value.length} / 280`;
  });
}

// SAVE TO LOCAL STORAGE
function savePosts() {
  localStorage.setItem("runPosts", JSON.stringify(posts));
}

// RENDER POSTS
function renderPosts() {
  if (!postList) return;

  if (posts.length === 0) {
    postList.innerHTML = `
      <div class="empty-state">
        <h4>No running activity yet 🏃</h4>
        <p>Share your first run today!</p>
      </div>
    `;
    return;
  }

  postList.innerHTML = "";

  posts.forEach((post) => {
    const card = document.createElement("div");

    card.classList.add("post-card");

    card.innerHTML = `
    
      <div class="post-header">

        <img
          src="${post.user.avatar}"
          alt="${post.user.name}"
          width="50"
          height="50"
          class="rounded-circle me-3"
        >

        <div class="user-info">

          <h6>
            ${post.user.name}
          </h6>

          <small class="text-secondary">
            ${post.user.username}
          </small>

          <br>

          <small class="timestamp">
            ${post.timestamp}
          </small>

        </div>

      </div>

      <div class="post-content">
        ${post.content}
      </div>

      <div class="mt-3 d-flex gap-3">

        <small>
          ❤️ ${post.likes} Likes
        </small>

        <small>
          💬 ${post.replies} Replies
        </small>

      </div>

      <button
        class="btn btn-sm btn-outline-danger delete-btn mt-3"
        onclick="deletePost(${post.id})"
      >
        Delete
      </button>

    `;

    postList.appendChild(card);
  });
}

// CREATE POST
if (postBtn) {
  postBtn.addEventListener("click", () => {
    const content = postContent.value.trim();

    // VALIDASI
    if (content === "") {
      alert("Please write your running activity first!");
      return;
    }

    // OBJECT POST
    const newPost = {
      id: Date.now(),
      user: {
        name: "Mahfuzi Runner",
        username: "@MahfuziRunners987",
        avatar: "https://ui-avatars.com/api/?name=Mahfuzi+Runner&background=f97316&color=fff",
      },

      content: content,
      timestamp: new Date().toLocaleString(),
      likes: 0,
      replies: 0,
    };

    // POST TERBARU DI ATAS
    posts.unshift(newPost);
    savePosts();
    renderPosts();

    // RESET FORM
    postContent.value = "";
    charCount.textContent = "0 / 280";
  });
}

// DELETE POST
function deletePost(id) {
  const confirmDelete = confirm("Are you sure you want to delete this post?");
  if (!confirmDelete) return;
  posts = posts.filter((post) => post.id !== id);
  savePosts();
  renderPosts();
}

// FIRST LOAD
renderPosts();
