function loadComponent(id, file, callback) {
  fetch(file)
    .then((res) => res.text())
    .then((html) => {
      document.getElementById(id).innerHTML = html;

      if (callback) {
        callback();
      }
    })
    .catch((err) => console.log(err));
}
loadComponent("sidebar", "components/sidebar.html", initSidebar);

loadComponent("home", "components/home.html", initHome);

loadComponent("suggest", "components/suggest.html", loadSuggestProfile);

function loadProfile() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return;

  document.getElementById("profileName").textContent = user.name;
  document.getElementById("profileUsername").textContent = `@${user.username}`;

  document.getElementById("profileAvatar").src = user.avatar;

  document.getElementById("profileBio").textContent =
    user.bio || "Belum ada bio";

  document.getElementById("followingCount").textContent = user.following || 0;

  document.getElementById("followersCount").textContent = user.followers || 0;

  renderProfilePosts();
}

function initHome() {
  const user = {
    name: "Wira",
    username: "wiraptra",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
  };

  const input = document.getElementById("postInput");
  const sendBtn = document.getElementById("sendBtn");
  const postsContainer = document.getElementById("postsContainer");

  let posts = JSON.parse(localStorage.getItem("posts")) || [];

  if (!localStorage.getItem("user")) {
    localStorage.setItem(
      "user",
      JSON.stringify({
        name: "Wira Putra",
        username: "wiraptra",
        avatar: "https://randomuser.me/api/portraits/men/1.jpg",
        followers: 5,
        following: 10,
      }),
    );
  }

  function renderPosts() {
    postsContainer.innerHTML = "";

    posts.forEach((post) => {
      postsContainer.innerHTML += `
        <div class="pt-4">
          <div class="flex gap-4 items-center">
            <img
              src="${post.avatar}"
              class="w-10 h-10 rounded-full border border-green-500"
            />
            <div>
              <h2 class="text-md font-medium">${post.name}</h2>
              <p class="text-xs text-gray-500">@${post.username}</p>
            </div>
          </div>

          <div class="pl-14 mt-2">
            <p class="text-xs text-gray-700">${post.text}</p>
          </div>

          <hr class="border-green-500 mt-4" />
        </div>
      `;
    });
  }

  sendBtn.addEventListener("click", () => {
    const text = input.value.trim();

    if (!text) {
      alert("Text tidak boleh kosong!");
      return;
    }

    posts.unshift({
      ...user,
      text,
    });

    localStorage.setItem("posts", JSON.stringify(posts));

    input.value = "";

    renderPosts();
  });

  renderPosts();
}

function initSidebar() {
  const links = document.querySelectorAll("[data-page]");

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      const page = link.dataset.page;

      if (page === "home") {
        loadComponent("home", "components/home.html", initHome);
      }

      if (page === "profile") {
        loadComponent("home", "components/profile.html", loadProfile);
      }

      if (page === "search") {
        loadComponent("home", "components/search.html");
      }

      if (page === "follow") {
        loadComponent("home", "components/follow.html");
      }
    });
  });
}
function renderProfilePosts() {
  const postsContainer = document.getElementById("profilePosts");

  const posts = JSON.parse(localStorage.getItem("posts")) || [];

  postsContainer.innerHTML = "";

  if (posts.length === 0) {
    postsContainer.innerHTML = `
      <p class="text-center text-gray-500 mt-4">
        Belum ada postingan.
      </p>
    `;
    return;
  }

  posts.forEach((post) => {
    postsContainer.innerHTML += `
      <div class="pt-4">
        <div class="flex gap-4 items-center">
          <img
            src="${post.avatar}"
            class="w-10 h-10 rounded-full border border-green-500"
          />

          <div>
            <h2 class="font-medium">${post.name}</h2>
            <p class="text-xs text-gray-500">
              @${post.username}
            </p>
          </div>
        </div>

        <div class="pl-14 mt-2">
          <p class="text-xs text-gray-700">
            ${post.text}
          </p>

          <div class="flex gap-10 items-center pt-3 text-sm">
            <div class="flex items-center gap-1">
              <i class="ri-poker-hearts-fill text-red-500 text-xl"></i>
              <p>0</p>
            </div>

            <div class="flex items-center gap-1">
              <i class="ri-message-2-line text-green-500 text-xl"></i>
              <p>0 replies</p>
            </div>
          </div>
        </div>

        <hr class="border-green-500 mt-4" />
      </div>
    `;
  });
}

function loadSuggestProfile() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return;

  document.getElementById("suggestAvatar").src = user.avatar;

  document.getElementById("suggestName").textContent = user.name;

  document.getElementById("suggestUsername").textContent = `@${user.username}`;
}
