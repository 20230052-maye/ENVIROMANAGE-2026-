    // Section Toggle
    document.getElementById("btnSystemConfig").onclick = () => {
      document.getElementById("systemConfigSection").classList.remove("d-none");
      document.getElementById("profileSettingsSection").classList.add("d-none");
    };
    document.getElementById("btnProfileSettings").onclick = () => {
      document.getElementById("systemConfigSection").classList.add("d-none");
      document.getElementById("profileSettingsSection").classList.remove("d-none");
    };

// Dark Mode Toggle
const themeSwitch = document.getElementById("themeSwitch");
const themeLabel = document.querySelector('label[for="themeSwitch"]');
const root = document.documentElement;
const mainContent = document.querySelector(".main-content");

function applyTheme() {
  const theme = localStorage.getItem("theme") || "light";
  if (theme === "dark") {
    root.classList.add("dark-mode");
    mainContent.classList.add("dark-mode");
    themeSwitch.checked = true;
    themeLabel.textContent = "Dark Mode On";
  } else {
    root.classList.remove("dark-mode");
    mainContent.classList.remove("dark-mode");
    themeSwitch.checked = false;
    themeLabel.textContent = "Light Mode On";
  }
}

applyTheme();

themeSwitch.addEventListener("change", () => {
  const theme = themeSwitch.checked ? "dark" : "light";
  localStorage.setItem("theme", theme);
  applyTheme();
});


    // Notifications
    document.getElementById("notificationForm").addEventListener("submit", (e) => {
      e.preventDefault();
      alert("✅ Notification preferences saved!");
      bootstrap.Modal.getInstance(document.getElementById("notificationModal")).hide();
    });

    // Backup / Restore
    document.getElementById("backupBtn").onclick = () => alert("☁️ Backup completed successfully!");
    document.getElementById("restoreBtn").onclick = () => alert("♻️ Data restored from backup!");

    // Logout
    document.getElementById("btnLogout").onclick = () => {
      if (confirm("Are you sure you want to log out?")) window.location.href = "login.html";
    };

    // Change Password
    document.getElementById("passwordForm").onsubmit = (e) => {
      e.preventDefault();
      const newPass = document.getElementById("newPassword").value;
      const confirmPass = document.getElementById("confirmPassword").value;
      if (newPass !== confirmPass) return alert("❌ Passwords do not match!");
      alert("✅ Password updated successfully!");
      bootstrap.Modal.getInstance(document.getElementById("changePasswordModal")).hide();
      e.target.reset();
    };

      const logoutBtn = document.getElementById('logoutBtn');

  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Prevent default link action
    const confirmLogout = confirm("Are you sure you want to log out?");
    if (confirmLogout) {
      window.location.href = "index.html"; // Redirect to login
    }
  });
 /* ---------------- CHAT SYSTEM ---------------- */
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