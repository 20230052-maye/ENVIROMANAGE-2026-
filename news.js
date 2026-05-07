const articleList = document.getElementById("articleList");

const addModal = new bootstrap.Modal(document.getElementById("addArticleModal"));
const editModal = new bootstrap.Modal(document.getElementById("editArticleModal"));

// Generate next article ID
function generateArticleID() {
  const lastRow = articleList.lastElementChild;
  if (!lastRow) return "N001";
  const lastID = lastRow.children[0].textContent;
  const num = parseInt(lastID.slice(1)) + 1;
  return "N" + num.toString().padStart(3, "0");
}

// Reset Add Modal
document.querySelector('[data-bs-target="#addArticleModal"]').addEventListener("click", () => {
  document.getElementById("addArticleID").value = generateArticleID();
  document.getElementById("addArticleForm").reset();
});

// Add Article
document.getElementById("addArticleForm").addEventListener("submit", function(e){
  e.preventDefault();
  const id = document.getElementById("addArticleID").value;
  const title = document.getElementById("addArticleTitle").value;
  const date = document.getElementById("addArticleDate").value;
  const category = document.getElementById("addArticleCategory").value;
const audience = "All Residents";
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${id}</td>
    <td>${title}</td>
    <td>${new Date(date).toDateString()}</td>
    <td>${category}</td>
    <td>${audience}</td>
    <td><span class="badge bg-success">Active</span></td>
    <td>
      <button class="btn btn-sm btn-primary editBtn"><i class="bi bi-pencil-square"></i></button>
      <button class="btn btn-sm btn-danger deleteBtn"><i class="bi bi-trash"></i></button>
      <button class="btn btn-sm btn-warning publishBtn">Unpublish</button>
    </td>
  `;
  articleList.appendChild(row);
  addModal.hide();
});

// Save Draft
document.getElementById("addSaveDraftBtn").addEventListener("click", () => {
  const id = document.getElementById("addArticleID").value;
  const title = document.getElementById("addArticleTitle").value;
  const date = document.getElementById("addArticleDate").value;
  const category = document.getElementById("addArticleCategory").value;
  const audience = "All Residents";
  const row = document.createElement("tr");
  row.innerHTML = `
 <td>${id}</td>
<td>${title}</td>
<td>${new Date(date).toDateString()}</td>
<td>${category}</td>
<td><span class="badge bg-success">Active</span></td>
<td>
  <button class="btn btn-sm btn-primary editBtn"><i class="bi bi-pencil-square"></i></button>
  <button class="btn btn-sm btn-danger deleteBtn"><i class="bi bi-trash"></i></button>
  <button class="btn btn-sm btn-warning publishBtn">Unpublish</button>
</td>
  `;
  articleList.appendChild(row);
  addModal.hide();
});

// Table Actions
articleList.addEventListener("click", function(e){
  const target = e.target.closest("button");
  if (!target) return;
  const row = target.closest("tr");

  // Edit
  if (target.classList.contains("editBtn")) {
    document.getElementById("editIndex").value = Array.from(articleList.children).indexOf(row);
    document.getElementById("editArticleID").value = row.children[0].textContent;
    document.getElementById("editArticleTitle").value = row.children[1].textContent;
    document.getElementById("editArticleDate").value = new Date(row.children[2].textContent).toISOString().split('T')[0];
    document.getElementById("editArticleCategory").value = row.children[3].textContent;
 
   editModal.show();
  }

  // Delete
  if (target.classList.contains("deleteBtn")) {
    if (confirm("Delete this article?")) row.remove();
  }

  // Publish / Unpublish
  if (target.classList.contains("publishBtn")) {
    const status = row.children[5].querySelector("span");
    if (status.classList.contains("bg-success")) {
      status.className = "badge bg-secondary";
      status.textContent = "Draft";
      target.className = "btn btn-sm btn-success publishBtn";
      target.textContent = "Publish";
    } else {
      status.className = "badge bg-success";
      status.textContent = "Active";
      target.className = "btn btn-sm btn-warning publishBtn";
      target.textContent = "Unpublish";
    }
  }
});
document.getElementById("addArticleForm").addEventListener("submit", function(e){
  e.preventDefault();
  const id = document.getElementById("addArticleID").value;
  const title = document.getElementById("addArticleTitle").value;
  const date = document.getElementById("addArticleDate").value;
  const category = document.getElementById("addArticleCategory").value;

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${id}</td>
    <td>${title}</td>
    <td>${new Date(date).toDateString()}</td>
    <td>${category}</td>
    <td><span class="badge bg-success">Active</span></td>
    <td>
      <button class="btn btn-sm btn-primary editBtn"><i class="bi bi-pencil-square"></i></button>
      <button class="btn btn-sm btn-danger deleteBtn"><i class="bi bi-trash"></i></button>
      <button class="btn btn-sm btn-warning publishBtn">Unpublish</button>
    </td>
  `;
  articleList.appendChild(row);
  addModal.hide();
});
// Edit Article Submit
document.getElementById("editArticleForm").addEventListener("submit", function(e){
  e.preventDefault();
  const index = document.getElementById("editIndex").value;
  const row = articleList.children[index];
  row.children[1].textContent = document.getElementById("editArticleTitle").value;
  row.children[2].textContent = new Date(document.getElementById("editArticleDate").value).toDateString();
  row.children[3].textContent = document.getElementById("editArticleCategory").value;
 editModal.hide();
});

// Search
document.getElementById("searchInput").addEventListener("keyup", function(){
  const term = this.value.toLowerCase();
  Array.from(articleList.children).forEach(row => {
    row.style.display = row.children[1].textContent.toLowerCase().includes(term) ? "" : "none";
  });
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", function(e){
  e.preventDefault();
  if (confirm("Are you sure you want to log out?")) window.location.href = "index.html";
});

  /* =========================================================
     CHAT SYSTEM (FIXED ONLY — NO DESIGN CHANGES)
  ========================================================= */

  const chatBtn = document.getElementById("chatToggleBtn");
  const chatBox = document.getElementById("chatBox");
  const contactList = document.getElementById("contactList");
  const chatMessages = document.getElementById("chatMessages");
  const chatFooter = document.getElementById("chatFooter");
 const closeBtn = document.getElementById("closeChat");
  let activeCollector = null;

  chatBtn.onclick = () => {
    chatBox.style.display = (chatBox.style.display === "none" || !chatBox.style.display)
      ? "flex"
      : "none";

    renderContacts();
    showContacts();
  };

  document.getElementById("closeChat").onclick = () => {
    chatBox.style.display = "none";
  };
const backBtn = document.getElementById("backBtn");

function showContacts() {
  contactList.style.display = "block";
  chatMessages.style.display = "none";
  chatFooter.style.display = "none";

  document.querySelector(".chat-header strong").textContent = "Messages";

  backBtn.style.display = "none";

  // SHOW X BUTTON in contact list
  closeBtn.style.display = "block";
}

function openChat(name) {
  activeCollector = name;

  contactList.style.display = "none";
  chatMessages.style.display = "block";
  chatFooter.style.display = "flex";

  document.querySelector(".chat-header strong").textContent = name;

  backBtn.style.display = "inline-block";

  // HIDE X BUTTON in conversation
  closeBtn.style.display = "none";

  chatMessages.innerHTML = "";
  loadMessages(name);
}
closeBtn.onclick = () => {
  chatBox.style.display = "none";
};
  function renderContacts() {
    contactList.innerHTML = "";

    collectors.forEach(c => {
      const div = document.createElement("div");
      div.className = "conversation-item";
      div.dataset.name = c.name;

      div.innerHTML = `
        <div class="avatar-circle">${c.name.charAt(0)}</div>
        <div>${c.name}</div>
      `;

      contactList.appendChild(div);
    });
  }

  document.addEventListener("click", e => {
    const item = e.target.closest(".conversation-item");
    if (!item) return;

    openChat(item.dataset.name);
  });

  function sendMessage() {
    const input = document.getElementById("chatInput");
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "admin");
    input.value = "";
  }

  document.getElementById("sendMsg").onclick = sendMessage;

  document.getElementById("chatInput").addEventListener("keypress", e => {
    if (e.key === "Enter") sendMessage();
  });

  function addMessage(text, sender) {
    const div = document.createElement("div");
    div.className = `chat-row ${sender}`;

    div.innerHTML = `
      ${sender === "collector" ? `<div class="avatar"><i class="bi bi-person-fill"></i></div>` : ""}
      <div class="message-bubble ${sender}">
        ${text}
      </div>
      ${sender === "admin" ? `<div class="avatar admin"><i class="bi bi-person-badge-fill"></i></div>` : ""}
    `;

    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  const collectors = [
    {
      name: "Juan Dela Cruz",
      messages: [
        {
          type: "pickup",
          data: {
            name: "Maria Reyes",
            contact: "09123456789",
            waste: "Mixed Waste",
            date: "April 7, 2026",
            time: "2:00 PM",
            house: "123",
            street: "Rizal St",
            brgy: "Poblacion",
            lat: 13.9634,
            lng: 121.5262
          }
        },
       
      ]
    },
      { name: "Mario Santos", messages: [] },
  { name: "Pedro Reyes", messages: [] },
  { name: "Miguel De Torre", messages: [] },
  { name: "Luis Garcia", messages: [] },
  { name: "Joseph Reyes", messages: [] },
  { name: "Marco Santos", messages: [] }
  ];


  function loadMessages(name) {
    const convo = collectors.find(c => c.name === name);
    if (!convo) return;

    convo.messages.forEach(msg => {
      if (msg.type === "pickup") {
        generatePickupMessage(msg.data);
      } else {
        addMessage(msg.text, msg.sender);
      }
    });
  }

  function generatePickupMessage(data) {
    const html = `
      <div class="pickup-card">
        <strong>📦 Pickup Assigned</strong><br>
        <b>${data.name}</b><br>
        <small>${data.date} • ${data.time}</small><br>

        <button class="btn btn-sm btn-outline-success mt-2 viewDetailsBtn"
          data-name="${data.name}"
          data-contact="${data.contact}"
          data-waste="${data.waste}"
          data-date="${data.date}"
          data-time="${data.time}"
          data-house="${data.house}"
          data-street="${data.street}"
          data-brgy="${data.brgy}"
          data-lat="${data.lat}"
          data-lng="${data.lng}">
          View Details
        </button>
      </div>
    `;

    addMessage(html, "admin");
  }

  backBtn.onclick = () => {
    showContacts();
  };

  window.onload = () => {
    renderContacts();
  };


/* =========================
   VIEW DETAILS (FIXED)
========================= */

document.addEventListener("click", function (e) {
  const btn = e.target.closest(".viewDetailsBtn");
  if (!btn) return;

  const d = btn.dataset;

  // Fill modal data
  document.getElementById("mName").textContent = d.name;
  document.getElementById("mContact").textContent = d.contact;
  document.getElementById("mHouse").textContent = d.house || "-";
  document.getElementById("mStreet").textContent = d.street || "-";
  document.getElementById("mBrgy").textContent = d.brgy || "-";
  document.getElementById("mWaste").textContent = d.waste;
  document.getElementById("mDate").textContent = d.date;
  document.getElementById("mTime").textContent = d.time;

  const lat = d.lat ? parseFloat(d.lat) : 13.9634;
  const lng = d.lng ? parseFloat(d.lng) : 121.5262;

  // Open modal
  const modal = new bootstrap.Modal(document.getElementById("pickupModal"));
  modal.show();

  // Load Leaflet map after modal opens
  setTimeout(() => {
    initLeafletMap(lat, lng, d.name, d.brgy);
  }, 300);
});


/* =========================
   LEAFLET MAP (SAFE FIX)
========================= */

let leafletMap = null;
let marker = null;

function initLeafletMap(lat, lng, name, brgy) {

  if (leafletMap) {
    leafletMap.remove();
    leafletMap = null;
  }

  leafletMap = L.map("map").setView([lat, lng], 16);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap"
  }).addTo(leafletMap);

  marker = L.marker([lat, lng])
    .addTo(leafletMap)
    .bindPopup(`<b>${name}</b><br>${brgy}`)
    .openPopup();

  setTimeout(() => {
    leafletMap.invalidateSize();
  }, 200);
}