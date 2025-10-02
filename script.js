let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
let ads = JSON.parse(localStorage.getItem("ads")) || [];

// DOM elements
const signupBtn = document.getElementById("signupBtn");
const signinBtn = document.getElementById("signinBtn");
const authModal = document.getElementById("authModal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const authSubmit = document.getElementById("authSubmit");
const authSection = document.getElementById("authSection");
const profileSection = document.getElementById("profileSection");

const sellBtn = document.getElementById("sellBtn");
const sellModal = document.getElementById("sellModal");
const closeSell = document.getElementById("closeSell");
const titleInput = document.getElementById("titleInput");
const priceInput = document.getElementById("priceInput");
const descInput = document.getElementById("descInput");
const imgInput = document.getElementById("imgInput");
const postAdBtn = document.getElementById("postAdBtn");
const adsContainer = document.getElementById("adsContainer");

let isSignup = true;

// Open signup/signin modal
signupBtn.onclick = () => {
  isSignup = true;
  modalTitle.textContent = "Signup";
  nameInput.style.display = "block";
  authModal.style.display = "flex";
};

signinBtn.onclick = () => {
  isSignup = false;
  modalTitle.textContent = "Signin";
  nameInput.style.display = "none";
  authModal.style.display = "flex";
};

closeModal.onclick = () => (authModal.style.display = "none");

// Signup / Signin logic
authSubmit.onclick = () => {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password || (isSignup && !name)) {
    alert("Please fill all fields!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (isSignup) {
    if (users.find(u => u.email === email)) {
      alert("User already exists!");
      return;
    }
    let newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    currentUser = newUser;
  } else {
    let user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      alert("Invalid credentials!");
      return;
    }
    currentUser = user;
  }

  localStorage.setItem("currentUser", JSON.stringify(currentUser));
  updateUI();
  authModal.style.display = "none";
};

// Update UI after login
function updateUI() {
  if (currentUser) {
    authSection.style.display = "none";
    profileSection.style.display = "block";
    profileSection.innerHTML = `
      <b>${currentUser.name}</b><br>${currentUser.email}
      <button onclick="logout()">Logout</button>
    `;
    sellBtn.disabled = false;
  } else {
    authSection.style.display = "block";
    profileSection.style.display = "none";
    sellBtn.disabled = true;
  }
}

// Logout
function logout() {
  currentUser = null;
  localStorage.removeItem("currentUser");
  updateUI();
}

// Sell button
sellBtn.onclick = () => {
  sellModal.style.display = "flex";
};

closeSell.onclick = () => (sellModal.style.display = "none");

// Post ad
postAdBtn.onclick = () => {
  const title = titleInput.value.trim();
  const price = priceInput.value.trim();
  const desc = descInput.value.trim();
  const img = imgInput.value.trim();

  if (!title || !price || !desc || !img) {
    alert("All fields are required!");
    return;
  }

  let ad = { title, price, desc, img, user: currentUser.name };
  ads.push(ad);
  localStorage.setItem("ads", JSON.stringify(ads));
  displayAds();
  sellModal.style.display = "none";

  titleInput.value = "";
  priceInput.value = "";
  descInput.value = "";
  imgInput.value = "";
};

// Display ads
function displayAds() {
  adsContainer.innerHTML = "";
  ads.forEach(ad => {
    let card = document.createElement("div");
    card.className = "ad-card";
    card.innerHTML = `
      <img src="${ad.img}" alt="${ad.title}">
      <h3>${ad.title}</h3>
      <p><b>Rs ${ad.price}</b></p>
      <p>${ad.desc}</p>
      <small>Posted by: ${ad.user}</small>
    `;
    adsContainer.appendChild(card);
  });
}

// Init
updateUI();
displayAds();
