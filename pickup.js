let specialPickupRequests = [
  { id: 1, resident: "Ana Reyes", classification: "Biodegradable", wasteType: "Garden Waste", description: "Tree branches and leaves", preferredDate: "2026-02-03", address: "Brgy. Isabang, Sariaya", status: "Pending", assignedCollector: null, remarks: null },
  { id: 2, resident: "Mark Villanueva", classification: "Non-Biodegradable", wasteType: "Electronic Waste", description: "Broken TV and computer monitor", preferredDate: "2026-02-04", address: "Brgy. Canda, Sariaya", status: "Pending", assignedCollector: null, remarks: null },
  { id: 3, resident: "Grace Lim", classification: "Non-Biodegradable", wasteType: "Hazardous Waste", description: "Paint cans and chemical containers", preferredDate: "2026-02-05", address: "Brgy. Lutucan, Sariaya", status: "Scheduled", assignedCollector: "Juan Dela Cruz", remarks: null }
];

let selectedRequestId = null;

document.addEventListener("DOMContentLoaded", () => {
  renderRequestsTable();

  // FILTER ELEMENTS
  const statusFilter = document.getElementById("statusFilter");
  const dateFilter = document.getElementById("dateFilter");
  const customStart = document.getElementById("customStartDate");
  const customEnd = document.getElementById("customEndDate");
  const filterBtn = document.getElementById("filterBtn");

  // Show/hide custom date inputs
  dateFilter.addEventListener("change", () => {
    if (dateFilter.value === "Custom") {
      customStart.classList.remove("d-none");
      customEnd.classList.remove("d-none");
    } else {
      customStart.classList.add("d-none");
      customEnd.classList.add("d-none");
      renderRequestsTable();
    }
  });

  // Apply filter button
  filterBtn.addEventListener("click", () => {
    renderRequestsTable();
    // Close dropdown automatically
    const dropdown = bootstrap.Dropdown.getInstance(document.getElementById("filterDropdown"));
    dropdown?.hide();
  });

  // Also re-render table if status or custom dates change
  statusFilter.addEventListener("change", renderRequestsTable);
  customStart.addEventListener("change", renderRequestsTable);
  customEnd.addEventListener("change", renderRequestsTable);
});

// ===================== RENDER TABLE WITH FILTERS =====================
function renderRequestsTable() {
  const tableBody = document.querySelector("#requestsTable tbody");
  tableBody.innerHTML = "";

  const statusValue = document.getElementById("statusFilter")?.value || "All";
  const dateValue = document.getElementById("dateFilter")?.value || "All";
  const startDate = document.getElementById("customStartDate")?.value;
  const endDate = document.getElementById("customEndDate")?.value;

  const today = new Date();

  const filteredRequests = specialPickupRequests.filter(request => {
    // STATUS FILTER
    if (statusValue !== "All" && request.status !== statusValue) return false;

    // DATE FILTER
    const requestDate = new Date(request.preferredDate);
    switch (dateValue) {
      case "Today":
        return requestDate.toDateString() === today.toDateString();
      case "Last7Days":
        const last7 = new Date(today);
        last7.setDate(today.getDate() - 7);
        return requestDate >= last7 && requestDate <= today;
      case "Last30Days":
        const last30 = new Date(today);
        last30.setDate(today.getDate() - 30);
        return requestDate >= last30 && requestDate <= today;
      case "Custom":
        if (startDate && endDate) {
          const s = new Date(startDate);
          const e = new Date(endDate);
          e.setHours(23, 59, 59); // include full end day
          return requestDate >= s && requestDate <= e;
        }
        return true;
      default:
        return true;
    }
  });

  filteredRequests.forEach((request, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${request.resident}</td>
      <td>${request.classification}</td>
      <td>${request.wasteType}</td>
      <td>${request.description}</td>
      <td>${request.preferredDate}</td>
      <td>${getStatusBadge(request.status)}</td>
      <td class="text-center">
        <button class="btn btn-sm btn-outline-primary" onclick="openRequestModal(${request.id})">
          <i class="bi bi-eye"></i> View
        </button>
      </td>
    `;
    tableBody.appendChild(tr);
  });

  document.getElementById("requestCount").textContent = `${filteredRequests.length} Requests`;
}

// ===================== EXISTING FUNCTIONS =====================
function getStatusBadge(status) {
  const classMap = {
    "Pending": "pending",
    "Approved": "approved",
    "Scheduled": "scheduled",
    "Completed": "completed",
    "Rejected": "rejected"
  };
  const badgeClass = classMap[status] || "secondary";
  return `<span class="badge-status ${badgeClass}">${status}</span>`;
}

function openRequestModal(id) {
  const request = specialPickupRequests.find(r => r.id === id);
  if (!request) return;

  selectedRequestId = id;

  document.getElementById("modalResident").textContent = request.resident;
  document.getElementById("modalClassification").textContent = request.classification;
  document.getElementById("modalWasteType").textContent = request.wasteType;
  document.getElementById("modalDescription").textContent = request.description;
  document.getElementById("modalAddress").textContent = request.address;
  document.getElementById("modalDate").textContent = request.preferredDate;
  document.getElementById("modalStatus").innerHTML = getStatusBadge(request.status);

  // inputs
  const dateInput = document.getElementById("newPickupDate");
  const collectorSelect = document.getElementById("collectorSelect");
  const remarks = document.getElementById("adminRemarks");

  dateInput.value = request.preferredDate || "";
  remarks.value = request.remarks || "";

  // set collector
  if (request.assignedCollector) {
    collectorSelect.value = request.assignedCollector;
  } else {
    collectorSelect.selectedIndex = 0;
  }

  // =========================
  // 🔥 STATUS LOGIC FIX HERE
  // =========================
  const isLocked = request.status !== "Pending";

  // disable inputs kapag Scheduled/Completed/Rejected
  dateInput.disabled = isLocked;
  collectorSelect.disabled = isLocked;
  remarks.disabled = isLocked;

  // hide/show action buttons
  document.getElementById("approveBtn").style.display =
    request.status === "Pending" ? "inline-block" : "none";

  document.getElementById("rejectBtn").style.display =
    request.status === "Pending" ? "inline-block" : "none";

  new bootstrap.Modal(document.getElementById("requestModal")).show();

}
document.getElementById("approveBtn").addEventListener("click", () => {
  if (selectedRequestId === null) return;
  const newDate = document.getElementById("newPickupDate").value;
  const collector = document.getElementById("collectorSelect").value;
  if (!collector) { showAlertModal("Please assign a collector before approving.", "warning", false); return; }

  const request = specialPickupRequests.find(r => r.id === selectedRequestId);
  if (!request) return;

  request.status = "Scheduled";
  request.preferredDate = newDate || request.preferredDate;
  request.assignedCollector = collector;
  request.remarks = null;

const messageData = {
  name: request.resident,
  address: request.address,
  contact: "N/A",
  waste: request.wasteType,
  date: request.preferredDate,
  time: "Scheduled",
  collector: collector
};

// Save to localStorage (for dashboard chat)
localStorage.setItem("newPickupMessage", JSON.stringify(messageData));

showSuccessModal(`Request approved and assigned to ${collector}.`); closeModal();
  renderRequestsTable();
});

document.getElementById("rejectBtn").addEventListener("click", () => {
  if (selectedRequestId === null) return;
  const remarks = document.getElementById("adminRemarks").value.trim();
  if (!remarks) { showAlertModal("Please provide a reason for rejection.", "warning", false); return; }

  const request = specialPickupRequests.find(r => r.id === selectedRequestId);
  if (!request) return;

  request.status = "Rejected";
  request.remarks = remarks;
  request.assignedCollector = null;

 showSuccessModal("Request has been rejected.");
  closeModal();
  renderRequestsTable();
});

function closeModal() {
  const modalElement = document.getElementById("requestModal");
  const modalInstance = bootstrap.Modal.getInstance(modalElement);
  modalInstance.hide();
}

function markAsCompleted(id) {
  const request = specialPickupRequests.find(r => r.id === id);
  if (!request) return;
  request.status = "Completed";
  renderRequestsTable();
}
function showSuccessModal(message) {
  document.getElementById("successMessage").textContent = message;

  const modal = new bootstrap.Modal(document.getElementById("successModal"));
  modal.show();

  // AUTO CLOSE AFTER 3 SECONDS
  setTimeout(() => {
    modal.hide();
  }, 3000);
}
function showAlertModal(message, type = "success", autoClose = true) {
  const msg = document.getElementById("alertMessage");
  const icon = document.getElementById("alertIcon");

  msg.textContent = message;

  // CHANGE ICON BASED ON TYPE
  icon.className = "bi";
  if (type === "success") {
    icon.classList.add("bi-check-circle-fill", "text-success");
  } else if (type === "error") {
    icon.classList.add("bi-x-circle-fill", "text-danger");
  } else if (type === "warning") {
    icon.classList.add("bi-exclamation-triangle-fill", "text-warning");
  }

  const modal = new bootstrap.Modal(document.getElementById("alertModal"));
  modal.show();

  // AUTO CLOSE (3 sec)
  if (autoClose) {
    setTimeout(() => modal.hide(), 3000);
  }
}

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