
// реалізація спільна для index.html, user-details.html, post-details.html
document.addEventListener('DOMContentLoaded', init);

function init() {
  if (document.querySelector('#users')) {
    loadUsers();
  }
  if (document.querySelector('#user-block')) {
    loadUserDetailsPage();
  }
  if (document.querySelector('#post-block')) {
    loadPostDetailsPage();
  }
}

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

// index.html 
function loadUsers() {
  const container = document.querySelector('#users');
  if (!container) return;
  container.innerHTML = 'Loading...';
  fetch('https://jsonplaceholder.typicode.com/users')
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(users => {
      container.innerHTML = '';
      users.forEach(user => {
        const card = document.createElement('article');
        card.className = 'user-card';
        const info = document.createElement('div');
        info.className = 'user-info';
        info.innerHTML = `<strong>ID:</strong> ${escapeHtml(user.id)}<br><strong>Name:</strong> ${escapeHtml(user.name)}`;
        const controls = document.createElement('div');
        controls.className = 'user-controls';
        const link = document.createElement('a');
        link.className = 'details-link';
        link.href = `user-details.html?userId=${encodeURIComponent(user.id)}`;
        link.textContent = 'View details';
        controls.appendChild(link);
        card.appendChild(info);
        card.appendChild(controls);
        container.appendChild(card);
      });
    })
    .catch(err => {
      console.error(err);
      container.textContent = 'Не вдалося завантажити користувачів.';
    });
}

// user-details.html
function loadUserDetailsPage() {
  const userBlock = document.querySelector('#user-block');
  const postsContainer = document.querySelector('#posts');
  const loadPostsBtn = document.querySelector('#load-posts');
  const userId = getQueryParam('userId');
  if (!userId) {
    userBlock.textContent = 'User ID не вказано в URL';
    return;
  }

  userBlock.innerHTML = 'Loading user...';
  fetch(`https://jsonplaceholder.typicode.com/users/${encodeURIComponent(userId)}`)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(user => {
      userBlock.innerHTML = '';
      const box = document.createElement('div');
      box.className = 'big-block';
      const userInfo = `
  <h2>${escapeHtml(user.name)}</h2>
  <p><strong>Username:</strong> ${escapeHtml(user.username)}</p>
  <p><strong>Email:</strong> <a href="mailto:${escapeHtml(user.email)}">${escapeHtml(user.email)}</a></p>
  <p><strong>Phone:</strong> ${escapeHtml(user.phone)}</p>
  <p><strong>Website:</strong> <a href="http://${escapeHtml(user.website)}" target="_blank">${escapeHtml(user.website)}</a></p>
  <p><strong>Company:</strong> ${escapeHtml(user.company.name)}</p>
  <p><strong>Address:</strong> ${escapeHtml(user.address.street)}, ${escapeHtml(user.address.suite)}, ${escapeHtml(user.address.city)}, ${escapeHtml(user.address.zipcode)}</p>
`;

box.innerHTML = userInfo;

      userBlock.appendChild(box);
    })
    .catch(err => {
      console.error(err);
      userBlock.textContent = 'Не вдалося завантажити дані користувача.';
    });

  if (loadPostsBtn) {
    loadPostsBtn.addEventListener('click', () => {
      if (!userId) return;
      postsContainer.innerHTML = 'Loading posts...';
      fetch(`https://jsonplaceholder.typicode.com/users/${encodeURIComponent(userId)}/posts`)
        .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(posts => {
          postsContainer.innerHTML = '';
          posts.forEach(post => {
            const p = document.createElement('article');
            p.className = 'post-card';
            p.innerHTML = `
              <h4 class="post-title">${escapeHtml(post.title)}</h4>
              <a class="post-link" href="post-details.html?postId=${encodeURIComponent(post.id)}">View post</a>
            `;
            postsContainer.appendChild(p);
          });
        })
        .catch(err => {
          console.error(err);
          postsContainer.textContent = 'Не вдалося завантажити пости.';
        });
    }, { once: true });
  }
}

// post-details.html
function loadPostDetailsPage() {
  const postBlock = document.querySelector('#post-block');
  const commentsContainer = document.querySelector('#comments');
  const postId = getQueryParam('postId');
  if (!postId) {
    if (postBlock) postBlock.textContent = 'Post ID не вказано в URL';
    return;
  }

  if (postBlock) {
    postBlock.innerHTML = 'Loading post...';
    fetch(`https://jsonplaceholder.typicode.com/posts/${encodeURIComponent(postId)}`)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(post => {
        postBlock.innerHTML = '';
        const box = document.createElement('div');
        box.className = 'big-block';
        const postInfo = `
  <h2 class="post-title">${escapeHtml(post.title)}</h2>
  <p class="post-body">${escapeHtml(post.body)}</p>
  <p><strong>Post ID:</strong> ${post.id}</p>
  <p><strong>User ID:</strong> ${post.userId}</p>
`;

box.innerHTML = postInfo;

        postBlock.appendChild(box);
      })
      .catch(err => {
        console.error(err);
        postBlock.textContent = 'Не вдалося завантажити пост.';
      });
  }

  if (commentsContainer) {
    commentsContainer.innerHTML = 'Loading comments...';
    fetch(`https://jsonplaceholder.typicode.com/posts/${encodeURIComponent(postId)}/comments`)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(comments => {
        commentsContainer.innerHTML = '';
        comments.forEach(c => {
          const card = document.createElement('article');
          card.className = 'comment-card';
          card.innerHTML = `
            <h4>${escapeHtml(c.name)}</h4>
            <p class="comment-email">${escapeHtml(c.email)}</p>
            <p>${escapeHtml(c.body)}</p>
          `;
          commentsContainer.appendChild(card);
        });
      })
      .catch(err => {
        console.error(err);
        commentsContainer.textContent = 'Не вдалося завантажити коментарі.';
      });
  }
}

