let nextAnnouncementId = 1001;
const table = document.getElementById('announcementTable');

const barangays = [
  "Poblacion 1","Poblacion 2","Poblacion 3","Poblacion 4","Poblacion 5","Poblacion 6",
  "Antipolo","Balubal","Bignay 1","Bignay 2","Bucal","Canda","Castañas",
  "Concepcion I","Concepcion Banahaw","Concepcion Palasan","Concepcion Pinagbakuran",
  "Gibanga","Guisguis-San Roque","Guisguis-Talon","Janagdong 1","Janagdong 2",
  "Limbon","Lutucan 1","Lutucan Bata","Lutucan Malabag","Mamala I","Mamala II",
  "Manggalang 1","Manggalang Tulo-tulo","Manggalang-Bantilan","Manggalang-Kiling",
  "Montecillo","Morong","Pili","Sampaloc 1","Sampaloc 2","Sampaloc Bogon",
  "Santo Cristo","Talaan Aplaya","Talaan Pantoc","Tumbaga 1","Tumbaga 2"
];
const datalist = document.getElementById("barangayList");

barangays.forEach(brgy => {
  const option = document.createElement("option");
  option.value = brgy;
  datalist.appendChild(option);
});

const newAudienceBtn = document.getElementById("newAudienceBtn");
const editAudienceBtn = document.getElementById("editAudienceBtn");


function updateButtonText(container, button) {
  const selected = getSelectedAudience(container);

  if (selected.length === 0) {
    button.innerText = "Select Target Audience";
  } else {
    button.innerText = selected.includes("All Barangays")
      ? "All Barangays"
      : selected.join(", ");
  }
}
function buildAudienceList(container, button) {
  container.innerHTML = "";

  container.appendChild(createCheckbox("All Barangays", container, button));

  barangays.forEach(brgy => {
    container.appendChild(createCheckbox(brgy, container, button));
  });
}

// AFTER FUNCTIONS DECLARED
buildAudienceList(newAudience, newAudienceBtn);
buildAudienceList(editAudience, editAudienceBtn);

function createCheckbox(value, container, button) {
  const li = document.createElement("li");

  li.innerHTML = `
    <label class="dropdown-item">
      <input type="checkbox" value="${value}" class="me-2"> ${value}
    </label>
  `;

  const checkbox = li.querySelector("input");

checkbox.addEventListener("change", () => {
  const all = container.querySelectorAll("input");

  if (checkbox.value === "All Barangays" && checkbox.checked) {
    all.forEach(c => {
      if (c.value !== "All Barangays") c.checked = false;
    });
  }

  if (checkbox.value !== "All Barangays" && checkbox.checked) {
    container.querySelector('input[value="All Barangays"]').checked = false;
  }

  updateButtonText(container, button); // ✔ correct place
});

  return li;
}

function addAnnouncement() {
  const id = "A" + nextAnnouncementId++;
  const title = document.getElementById('newTitle').value.trim();
  const message = document.getElementById('newMessage').value.trim();

  const audience = getSelectedAudience(newAudience);

  if (!title || !message || audience.length === 0) {
    alert('Please fill in all fields.');
    return;
  }

  const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  const newRow = document.createElement('tr');
  newRow.innerHTML = `
    <td>${id}</td>
    <td>${title}</td>
    <td>${date}</td>
    <td>${audience.includes("All Barangays") ? "All Barangays" : audience.join(", ")}</td>
    <td>${message}</td>
    <td><span class="badge bg-success">Active</span></td>
    <td>
      <button class="btn btn-sm btn-outline-primary me-1" onclick="openEditModal(this)">Edit</button>
      <button class="btn btn-sm btn-outline-danger" onclick="deleteAnnouncement(this)">Delete</button>
    </td>
  `;

  table.appendChild(newRow);

  document.getElementById('newTitle').value = '';
  document.getElementById('newMessage').value = '';

  newAudience.querySelectorAll("input").forEach(c => c.checked = false);
  updateButtonText(newAudience, newAudienceBtn);

  bootstrap.Modal.getInstance(document.getElementById('addAnnouncementModal')).hide();
}

function getSelectedAudience(container) {
  return Array.from(container.querySelectorAll("input:checked"))
    .map(c => c.value);
}
    // Add New Announcementconst a
    function addAnnouncement() {
    const id = "A" + nextAnnouncementId++;
     const title = document.getElementById('newTitle').value.trim();
      const message = document.getElementById('newMessage').value.trim();
    const audience = getSelectedAudience(newAudience);

   if (!title || !message){ 
        alert('Please fill in all fields.');
        return;
      }


      const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const newRow = document.createElement('tr');
      newRow.innerHTML = `
        <td>${id}</td>
        <td>${title}</td>
        <td>${date}</td>
     <td>${audience.includes("All Barangays") ? "All Barangays" : audience.join(", ")}</td>
        <td>${message}</td>
        <td><span class="badge bg-success">Active</span></td>
        <td>
          <button class="btn btn-sm btn-outline-primary me-1" onclick="openEditModal(this)">Edit</button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteAnnouncement(this)">Delete</button>
        </td>
      `;
      table.appendChild(newRow);
      // Clear modal and hide
   document.getElementById('newTitle').value = '';
      document.getElementById('newMessage').value = '';
 const addModalEl = document.getElementById('addAnnouncementModal');
const addModal = bootstrap.Modal.getOrCreateInstance(addModalEl);
addModal.hide();
    }

    // Edit Announcement
    let currentEditRow = null;
    function openEditModal(btn) {
      currentEditRow = btn.closest('tr');
      document.getElementById('editID').value = currentEditRow.children[0].innerText;
      document.getElementById('editTitle').value = currentEditRow.children[1].innerText;
   const selected = currentEditRow.children[3].innerText.split(", ");

editAudience.querySelectorAll("input").forEach(cb => {
  cb.checked = selected.includes(cb.value.trim());
});
document.getElementById('editMessage').value = currentEditRow.children[4].innerText;
      document.getElementById('editStatus').value = currentEditRow.children[5].innerText.trim();
      const editModal = new bootstrap.Modal(document.getElementById('editAnnouncementModal'));
      editModal.show();
    }

    function saveEdit() {
        
      if (!currentEditRow) return;
      const id = document.getElementById('editID').value.trim();
      const title = document.getElementById('editTitle').value.trim();
      const message = document.getElementById('editMessage').value.trim();
    const editAudienceSelect = document.getElementById('editAudience');
const audience = Array.from(editAudienceSelect.selectedOptions).map(o => o.value);

const status = document.getElementById('editStatus').value;
   if (!title || !message){
        alert('Please fill in all fields.');
        return;
      }
      currentEditRow.children[0].innerText = id;
      currentEditRow.children[1].innerText = title;
      currentEditRow.children[3].innerText = audience.join(", ");
      currentEditRow.children[4].innerText = message;
      currentEditRow.children[5].innerHTML = `<span class="badge ${status === 'Active' ? 'bg-success' : 'bg-secondary'}">${status}</span>`;
      const editModal = bootstrap.Modal.getInstance(document.getElementById('editAnnouncementModal'));
      editModal.hide();
    }

    // Delete Announcement
    function deleteAnnouncement(btn) {
      if (confirm('Are you sure you want to delete this announcement?')) {
        btn.closest('tr').remove();
      }
    }

    function handleAll(selectElement) {
  selectElement.addEventListener("change", () => {
    const values = Array.from(selectElement.selectedOptions).map(o => o.value);

    if (values.includes("All Barangays")) {
      Array.from(selectElement.options).forEach(o => {
        o.selected = true;
      });
    }
  });
}

handleAll(newAudience);
handleAll(editAudience);
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (confirm("Are you sure you want to log out?")) {
        window.location.href = "index.html";
      }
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