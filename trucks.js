document.addEventListener("DOMContentLoaded", () => {
  const truckTable = document.querySelector("#truckTable tbody");
  const collectorTable = document.querySelector("#collectorTable tbody");

  let editingTruck = null;
  let editingCollector = null;
  let rowToDelete = null;

  const deleteModal = new bootstrap.Modal(document.getElementById("deleteConfirmModal"));
  const statusModal = new bootstrap.Modal(document.getElementById("statusModal"));
const collectors = [
  { name: "Juan Dela Cruz" },
  { name: "Mario Santos" },
  { name: "Pedro Ramirez" },
  { name: "Luis Garcia" },
    { name: "Miguel De Torre" },
    { name: "Joseph Reyes" },
    { name: "Marco Santos" }
];

  // Simulated User Management (Collectors only)
  let users = [
    { id: "C001", name: "Juan Dela Cruz", role: "Collector", status: "Active" },
    { id: "R001", name: "Maria Reyes", role: "Resident", status: "Active" },
    { id: "A001", name: "Admin Account", role: "Admin", status: "Active" }
  ];

 
  const truckCollectorSelect = document.getElementById("truckCollector");
  const collectorNameSelect = document.getElementById("collectorName");

function populateCollectorDropdowns() {
  truckCollectorSelect.innerHTML =
    '<option value="" selected disabled hidden>Select Collector</option>';
  collectorNameSelect.innerHTML =
    '<option value="" selected disabled hidden>Select Collector</option>';

  collectors.forEach(c => {
    const opt1 = document.createElement("option");
    opt1.value = c.name;
    opt1.textContent = c.name;
    truckCollectorSelect.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = c.name;
    opt2.textContent = c.name;
    collectorNameSelect.appendChild(opt2);
  });
}
  populateCollectorDropdowns();

  // Alerts
  function showAlert(msg) {
    alert(msg);
  }

  // Duplicate Checkers
  function isDuplicateTruckID(id, excludeRow = null) {
    return Array.from(truckTable.rows).some(r => r !== excludeRow && r.children[0].textContent.trim() === id);
  }

  function isDuplicatePlate(plate, excludeRow = null) {
    return Array.from(truckTable.rows).some(r => r !== excludeRow &&
      r.children[1].textContent.trim().toLowerCase() === plate.toLowerCase());
  }

  function isDuplicateCollectorID(id, excludeRow = null) {
    return Array.from(collectorTable.rows).some(r => r !== excludeRow && r.children[0].textContent.trim() === id);
  }

  function setBadge(element, status) {
    element.className = "badge " + (status === "Active" ? "bg-success" : "bg-danger");
    element.textContent = status;
  }

  // Save Truck
  document.getElementById("truckForm").addEventListener("submit", e => {
    e.preventDefault();

    const id = document.getElementById("truckId").value.trim();
    const plate = document.getElementById("truckPlate").value.trim();
    const collector = truckCollectorSelect.value.trim();

    if (!id || !plate || !collector) return showAlert("Fill all fields");

    if (editingTruck) {
      if (isDuplicateTruckID(id, editingTruck)) return showAlert("Duplicate Truck ID not allowed.");
      if (isDuplicatePlate(plate, editingTruck)) return showAlert("Duplicate Plate Number not allowed.");

      editingTruck.children[0].textContent = id;
      editingTruck.children[1].textContent = plate;
      editingTruck.children[3].textContent = collector;
      editingTruck = null;
    } else {
      if (isDuplicateTruckID(id)) return showAlert("Duplicate Truck ID not allowed.");
      if (isDuplicatePlate(plate)) return showAlert("Duplicate Plate Number not allowed.");

      const row = truckTable.insertRow();
      row.innerHTML = `
        <td>${id}</td>
        <td>${plate}</td>
        <td><span class="badge bg-success">Active</span></td>
        <td>${collector}</td>
        <td>
          <button class="btn btn-sm btn-warning edit-truck"><i class="bi bi-pencil-square"></i></button>
          <button class="btn btn-sm btn-primary edit-status"><i class="bi bi-toggle-on"></i></button>
          <button class="btn btn-sm btn-danger delete-truck"><i class="bi bi-trash"></i></button>
        </td>
      `;
    }

    e.target.reset();
    bootstrap.Modal.getInstance(document.getElementById("addTruckModal")).hide();
  });

  // Save Collector
  document.getElementById("collectorForm").addEventListener("submit", e => {
    e.preventDefault();

    const id = document.getElementById("collectorId").value.trim();
    const name = document.getElementById("collectorName").value.trim();
    const truck = document.getElementById("collectorTruck").value.trim();
    const contact = document.getElementById("collectorContact").value.trim();

    if (!id || !name || !truck || !contact) return showAlert("Fill all fields");

    if (editingCollector) {
      if (isDuplicateCollectorID(id, editingCollector)) return showAlert("Duplicate Collector ID not allowed.");

      editingCollector.children[0].textContent = id;
      editingCollector.children[1].textContent = name;
      editingCollector.children[2].textContent = truck;
      editingCollector.children[3].textContent = contact;
      editingCollector = null;
    } else {
      if (isDuplicateCollectorID(id)) return showAlert("Duplicate Collector ID not allowed.");

      const row = collectorTable.insertRow();
      row.innerHTML = `
        <td>${id}</td>
        <td>${name}</td>
        <td>${truck}</td>
        <td>${contact}</td>
        <td><span class="badge bg-success">Active</span></td>
        <td>
          <button class="btn btn-sm btn-warning edit-collector"><i class="bi bi-pencil-square"></i></button>
          <button class="btn btn-sm btn-primary edit-status"><i class="bi bi-toggle-on"></i></button>
          <button class="btn btn-sm btn-danger delete-collector"><i class="bi bi-trash"></i></button>
        </td>
      `;

      // Add to users list (for dropdown)
      if (!users.some(u => u.name === name && u.role === "Collector")) {
        users.push({ id, name, role: "Collector", status: "Active" });
        populateCollectorDropdowns();
      }
    }

    e.target.reset();
    bootstrap.Modal.getInstance(document.getElementById("addCollectorModal")).hide();
  });

  // Row Click Events (Edit/Delete/Status)
  truckTable.addEventListener("click", e => {
    const row = e.target.closest("tr");
    if (!row) return;

    if (e.target.closest(".edit-truck")) {
      editingTruck = row;
      document.getElementById("truckId").value = row.children[0].textContent;
      document.getElementById("truckPlate").value = row.children[1].textContent;
      document.getElementById("truckCollector").value = row.children[3].textContent;
      new bootstrap.Modal(document.getElementById("addTruckModal")).show();
    }

    if (e.target.closest(".delete-truck")) {
      rowToDelete = row;
      deleteModal.show();
    }

    if (e.target.closest(".edit-status")) {
      document.getElementById("statusTargetType").value = "truck";
      document.getElementById("statusTargetRowIndex").value = Array.from(truckTable.rows).indexOf(row);
      document.getElementById("statusItemLabel").value = `Truck ID: ${row.children[0].textContent}`;
      document.getElementById("statusSelect").value =
        row.children[2].textContent.trim() === "Active" ? "Active" : "Inactive";
      statusModal.show();
    }
  });

  collectorTable.addEventListener("click", e => {
    const row = e.target.closest("tr");
    if (!row) return;

    if (e.target.closest(".edit-collector")) {
      editingCollector = row;
      document.getElementById("collectorId").value = row.children[0].textContent;
      document.getElementById("collectorName").value = row.children[1].textContent;
      document.getElementById("collectorTruck").value = row.children[2].textContent;
      document.getElementById("collectorContact").value = row.children[3].textContent;
      new bootstrap.Modal(document.getElementById("addCollectorModal")).show();
    }

    if (e.target.closest(".delete-collector")) {
      rowToDelete = row;
      deleteModal.show();
    }

    if (e.target.closest(".edit-status")) {
      document.getElementById("statusTargetType").value = "collector";
      document.getElementById("statusTargetRowIndex").value = Array.from(collectorTable.rows).indexOf(row);
      document.getElementById("statusItemLabel").value = `Collector: ${row.children[1].textContent}`;
      document.getElementById("statusSelect").value =
        row.children[4].textContent.trim() === "Active" ? "Active" : "Inactive";
      statusModal.show();
    }
  });

  // Confirm Delete
  document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
    if (rowToDelete) {
      rowToDelete.remove();
      rowToDelete = null;
    }
    deleteModal.hide();
  });

  // Save Status
  document.getElementById("statusForm").addEventListener("submit", e => {
    e.preventDefault();

    const type = document.getElementById("statusTargetType").value;
    const index = document.getElementById("statusTargetRowIndex").value;
    const newStatus = document.getElementById("statusSelect").value;

    let targetRow;
    if (type === "truck") targetRow = truckTable.rows[index];
    else targetRow = collectorTable.rows[index];

    const badge = targetRow.cells[type === "truck" ? 2 : 4].querySelector(".badge");
    setBadge(badge, newStatus);

    statusModal.hide();
  });

});

  document.getElementById("logoutBtn").addEventListener("click", e => {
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