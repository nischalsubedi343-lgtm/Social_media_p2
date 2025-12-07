// Load users list
let users = JSON.parse(localStorage.getItem("users")) || [];

// LOGIN FUNCTION
function login() {
    let name = document.getElementById("username").value.trim();
    let error = document.getElementById("error");

    if (!name) {
        error.innerText = "Username cannot be empty!";
        return;
    }

    if (users.includes(name)) {
        error.innerText = "This username already exists! Choose another.";
        return;
    }

    // Save new unique user
    users.push(name);
    localStorage.setItem("users", JSON.stringify(users));

    // save the current user
    localStorage.setItem("currentUser", name);

    window.location.href = "home.html";
}

// ------------------------------
// POST SYSTEM
// ------------------------------

function createPost() {
    let text = document.getElementById("postText").value.trim();
    let fileInput = document.getElementById("postImage");
    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    if (!text && fileInput.files.length === 0) {
        alert("Write something or select an image.");
        return;
    }

    let post = {
        user: localStorage.getItem("currentUser"),
        text: text,
        image: "",
        time: new Date().toLocaleString()
    };

    // If image selected
    if (fileInput.files.length > 0) {
        let reader = new FileReader();
        reader.onload = function(e) {
            post.image = e.target.result;
            pushPost(post);
        };
        reader.readAsDataURL(fileInput.files[0]);
    } else {
        pushPost(post);
    }
}

function pushPost(post) {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    posts.push(post);
    localStorage.setItem("posts", JSON.stringify(posts));

    document.getElementById("postText").value = "";
    document.getElementById("postImage").value = "";
    document.getElementById("previewBox").innerHTML = "";

    renderAll();
}

// ------------------------------
// RENDER FEED
// ------------------------------

function renderAll() {
    let feedBox = document.getElementById("feed");
    if (!feedBox) return;

    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    feedBox.innerHTML = "";

    posts.reverse().forEach(p => {
        feedBox.innerHTML += `
        <div class="post card">
            <b>${p.user}</b><br>
            <p>${p.text}</p>
            ${p.image ? `<img src="${p.image}" class="post-img">` : ""}
            <small>${p.time}</small>
        </div>
        `;
    });
}

// ------------------------------
// IMAGE PREVIEW
// ------------------------------
function previewPostImage() {
    let file = document.getElementById("postImage").files[0];
    let preview = document.getElementById("previewBox");

    if (!file) {
        preview.innerHTML = "";
        return;
    }

    let reader = new FileReader();
    reader.onload = function(e) {
        preview.innerHTML = `<img src="${e.target.result}" class="preview-img">`;
    };
    reader.readAsDataURL(file);
}

