let mapSession = 0;
let activeTrucks = [];
let mapLayers = [];

let mode = "all"; // all → bio → nonbio

function toggleWaste() {

  const text = document.getElementById("collectionText");
  const modeLabel = document.getElementById("collectionMode");

  if (mode === "all") {
    text.innerHTML = "2 / 7 Barangays Completed";
    modeLabel.innerHTML = "(Biodegradable)";
    mode = "bio";
  }

  else if (mode === "bio") {
    text.innerHTML = "5 / 28 Barangays Completed";
    modeLabel.innerHTML = "(Non-Biodegradable)";
    mode = "nonbio";
  }

  else {
    text.innerHTML = "7 / 35 Barangays Completed";
    modeLabel.innerHTML = "(Biodegradable & Non-Biodegradable)";
    mode = "all";
  }
}

/* ========================= INIT ========================= */
document.addEventListener("DOMContentLoaded", () => {

  renderTruckListView();
  render();

  document.querySelectorAll(".dropdown-item[data-view]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      const view = btn.dataset.view;

      if (view === "list") renderTruckListView();
      if (view === "icon") renderTruckIconView();
      if (view === "map") showMapView();
    });
  });
});


/* ========================= STATE ========================= */
let wasteFilter = "all";
let selectedDay = "Monday";
let truckStates = [];

/* ========================= TRUCK DATA ========================= */
const trucks = [
  { id:"Truck 01", collector:"Juan Dela Cruz", capacity:55, wasteType:"Bio", barangay:"Poblacion", lastUpdated:"Oct 17, 2025" },
  { id:"Truck 02", collector:"Mario Santos", capacity:78, wasteType:"Non-Bio", barangay:"Sampaloc", lastUpdated:"Oct 17, 2025" },
  { id:"Truck 03", collector:"Pedro Reyes", capacity:92, wasteType:"Bio", barangay:"Guisguis", lastUpdated:"Oct 17, 2025" },
  { id:"Truck 04", collector:"Miguel De Torre", capacity:45, wasteType:"Non-Bio", barangay:"Sto. Cristo", lastUpdated:"Oct 17, 2025" },
  { id:"Truck 05", collector:"Luis Garcia", capacity:88, wasteType:"Bio", barangay:"Talaan", lastUpdated:"Oct 17, 2025" },
  { id:"Truck 06", collector:"Joseph Reyes", capacity:60, wasteType:"Non-Bio", barangay:"Concepcion Banahaw", lastUpdated:"Oct 17, 2025" },
  { id:"Truck 07", collector:"Marco Santos", capacity:72, wasteType:"Bio", barangay:"Mamala I", lastUpdated:"Oct 17, 2025" }
];

/* ========================= SCHEDULE ========================= */
const dayRoutes = {
  Monday: ["Balubal","Woodlane","Villones","Banahaw View","DRR","Holy Family","Quezon Avenue","Atienza","Poblacion","National Highway","Parke","Sampaloc","Sto. Cristo"],
  Tuesday: ["Poblacion I","Woodlane","Balubal","Lutucan","Concepcion","Versatile","Doña Concha"],
  Wednesday: ["Holy Family","DRR","Banahaw View","Atienza","Tierra Monte","Guisguis Talon"],
  Thursday: ["Balubal","Woodlane","Versatile","Doña Concha","Morong","Castañas"],
  Friday: ["Doña Concha","Banahaw View","DRR","Holy Family","Quezon Avenue","Mamala I"],
  Saturday: ["Holy Family","DRR","Versatile","Banahaw View","Balubal","Poblacion I"]
};

/* ========================= COORDS ========================= */
const barangayCoords = {
  "Balubal":[13.9645,121.5231],
  "Woodlane":[13.9602,121.5200],
  "Villones":[13.9650,121.5250],
  "Banahaw View":[13.9700,121.5300],
  "DRR":[13.9720,121.5280],
  "Holy Family":[13.9740,121.5310],
  "Quezon Avenue":[13.9755,121.5325],
  "Atienza":[13.9780,121.5340],
  "Poblacion":[13.9800,121.5350],
  "Sampaloc":[13.9850,121.5400],
  "Sto. Cristo":[13.9880,121.5420],
  "Concepcion":[13.9900,121.5450],
  "Lutucan":[13.9920,121.5470],
  "Tierra Monte":[13.9950,121.5500],
  "Guisguis Talon":[13.9980,121.5530],
  "Doña Concha":[13.9600,121.5100],
  "Versatile":[13.9620,121.5120],
  "Morong":[13.9655,121.5150],
  "Castañas":[13.9680,121.5180],
  "Mamala I":[13.9705,121.5205]
};

/* ========================= MAP ========================= */
const map = L.map("truckMapContainer").setView([13.975,121.53], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap"
}).addTo(map);

/* ========================= FILTER ========================= */
function getFilteredTrucks() {
  if (wasteFilter === "bio") return trucks.filter(t => t.wasteType === "Bio");
  if (wasteFilter === "nonbio") return trucks.filter(t => t.wasteType === "Non-Bio");
  return trucks;
}

/* ========================= RESET MAP ========================= */
function resetMap() {
  map.eachLayer(layer => {
    if (layer instanceof L.Marker || layer instanceof L.Polyline) {
      map.removeLayer(layer);
    }
  });

  truckStates = [];
}

/* ========================= LIST VIEW ========================= */
function renderTruckListView() {

  document.getElementById("truckListContainer").style.display = "block";
  document.getElementById("truckIconContainer").style.display = "none";
  document.getElementById("truckMapContainer").style.display = "none";

  const tbody = document.getElementById("truckTableBody");
  tbody.innerHTML = ""; // FIX: prevent duplicate rows

  getFilteredTrucks().forEach(truck => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${truck.collector}</td>
      <td>${truck.id}</td>
      <td>${truck.capacity}%</td>
      <td>${truck.barangay}</td>
      <td>${truck.lastUpdated}</td>
    `;
    tbody.appendChild(row);
  });
}

/* ========================= ICON VIEW (FIXED CRASH) ========================= */
function renderTruckIconView() {

  document.getElementById('truckListContainer').style.display = 'none';
  document.getElementById('truckIconContainer').style.display = 'block';
  document.getElementById('truckMapContainer').style.display = 'none';
  document.getElementById('mapLegend').style.display = 'none';

  const container = document.getElementById('truckIconContainer');
  container.innerHTML = "";

  const flexContainer = document.createElement('div');
  flexContainer.className = "d-flex flex-wrap justify-content-center mb-3";
  container.appendChild(flexContainer);

  trucks.forEach(truck => {

    let colorClass, statusText;

    if (truck.capacity <= 60) {
      colorClass = "bg-success-fill";
      statusText = "Normal";
    } else if (truck.capacity <= 85) {
      colorClass = "bg-warning-fill";
      statusText = "Near Full";
    } else {
      colorClass = "bg-danger-fill";
      statusText = "Full";
    }

    const truckCard = document.createElement('div');
    truckCard.className = "d-flex flex-column align-items-center m-2 text-center";

    truckCard.innerHTML = `
      <div class="truck-card shadow-sm" style="width:150px;">
        <h6><b>${truck.collector}</b><div>(${truck.id})</div></h6>

        <div class="garbage-bin"
          style="height:60px;width:40px;border:1px solid #ccc;margin:5px auto;position:relative;background:#f1f1f1;">
          <div class="garbage-fill ${colorClass}"
            style="height:${truck.capacity}%;width:100%;position:absolute;bottom:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:0.8rem;">
            ${truck.capacity}%
          </div>
        </div>

        <span class="badge ${colorClass}">${statusText}</span><br>
        <small class="text-muted">${truck.lastUpdated}</small>
      </div>
    `;

    flexContainer.appendChild(truckCard);
  });
}

/* ========================= MAP VIEW (UNCHANGED LOGIC) ========================= */
function showMapView() {

  mapSession++;
  const sessionId = mapSession;

  document.getElementById("truckListContainer").style.display = "none";
  document.getElementById("truckIconContainer").style.display = "none";
  document.getElementById("truckMapContainer").style.display = "block";

  setTimeout(() => map.invalidateSize(), 200);

  mapLayers.forEach(l => map.removeLayer(l));
  mapLayers = [];

  activeTrucks.forEach(t => t.stop = true);
  activeTrucks = [];

  const route = dayRoutes[selectedDay];
  const trucksToRender = trucks.slice(0, 7);

  const colors = ["#1e5631","#ff9800","#1976d2","#8e24aa","#d32f2f","#388e3c","#455a64"];

  const START = barangayCoords["Sampaloc"];
  const END = barangayCoords["Sto. Cristo"];

  trucksToRender.forEach((truck, i) => {

    const color = colors[i];
    const chunk = Math.ceil(route.length / 7);
    const assigned = route.slice(i * chunk, (i + 1) * chunk);

    const waypoints = [START,...assigned.map(b => barangayCoords[b]).filter(Boolean),END];

    const coords = waypoints.map(p => `${p[1]},${p[0]}`).join(";");

    fetch(`https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson`)
      .then(r => r.json())
      .then(data => {

        if (sessionId !== mapSession) return;
        if (!data.routes?.length) return;

        const path = data.routes[0].geometry.coordinates.map(c => [c[1],c[0]]);

     const redIcon = L.icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const marker = L.marker(path[0], { icon: redIcon }).addTo(map);  const trail = L.polyline([], { color, weight: 4 }).addTo(map);

        let step = 0;
        let trailPoints = [];

        function animate() {
          if (step >= path.length) return;

          const pos = path[Math.floor(step)];
          marker.setLatLng(pos);

          trailPoints.push(pos);
          trail.setLatLngs(trailPoints);

          step += 0.05;
          requestAnimationFrame(animate);
        }

        animate();
      });
  });
}

/* ========================= HEATMAP (UNCHANGED LOGIC) ========================= */
let monthIndex = 0;
let currentView = "combined";
let showAll = false;
const WEEKS = 4;

const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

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

const data = {};

barangays.forEach(b => {
  data[b] = [];
  for (let m = 0; m < 12; m++) {
    const bio = [];
    const nonbio = [];
    for (let w = 0; w < WEEKS; w++) {
      const total = Math.floor(Math.random() * 6) + 1;
      const bioValue = Math.floor(Math.random() * (total + 1));
      const nonbioValue = total - bioValue;
      bio.push(bioValue);
      nonbio.push(nonbioValue);
    }
    data[b][m] = { bio, nonbio };
  }
});

function getColor(v) {
  if (v <= 1) return "#d1fae5";
  if (v <= 2) return "#86efac";
  if (v <= 3) return "#4ade80";
  if (v <= 4) return "#22c55e";
  if (v <= 5) return "#16a34a";
  return "#166534";
}

function render() {

  const container = document.getElementById("heatmapTable");
  if (!container) return; // FIX crash safety

  container.innerHTML = "";

  container.style.display = "grid";
  container.style.gap = "3px";
  container.style.gridTemplateColumns = `220px repeat(${WEEKS}, 1fr)`;

  const visible = showAll ? barangays : barangays.slice(0, 5);

  container.appendChild(cell("Barangay", "header"));
  for (let w = 0; w < WEEKS; w++) container.appendChild(cell(`Week ${w + 1}`, "header"));

  visible.forEach(b => {
    container.appendChild(cell(b, "label"));

    for (let w = 0; w < WEEKS; w++) {

      let val;

      if (currentView === "bio") val = data[b][monthIndex].bio[w];
      else if (currentView === "nonbio") val = data[b][monthIndex].nonbio[w];
      else val = data[b][monthIndex].bio[w] + data[b][monthIndex].nonbio[w];

      const c = cell(val);
      c.style.background = getColor(val);
      container.appendChild(c);
    }
  });

  document.getElementById("monthLabel").innerText = months[monthIndex];
}

function cell(text, type="cell") {
  const d = document.createElement("div");
  d.className = "cell " + type;
  d.innerText = text;
  return d;
}

function setView(v) {
  currentView = v;
  document.querySelectorAll(".tabs button").forEach(b => b.classList.remove("active"));

  if (v === "combined") document.getElementById("combinedBtn").classList.add("active");
  if (v === "bio") document.getElementById("bioBtn").classList.add("active");
  if (v === "nonbio") document.getElementById("nonBtn").classList.add("active");

  render();
}

function toggleView() {
  showAll = !showAll;
  document.querySelector(".view-btn").innerText = showAll ? "Show Less" : "View All Barangays";
  render();
}

function changeMonth(dir) {
  monthIndex += dir;
  if (monthIndex < 0) monthIndex = 11;
  if (monthIndex > 11) monthIndex = 0;
  render();
}

function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("landscape");

  const rows = [];

  barangays.forEach(b => {
    const row = [b];

    for (let w = 0; w < WEEKS; w++) {
      let val;

      if (currentView === "bio") {
        val = data[b][monthIndex].bio[w];
      } else if (currentView === "nonbio") {
        val = data[b][monthIndex].nonbio[w];
      } else {
        val = data[b][monthIndex].bio[w] + data[b][monthIndex].nonbio[w];
      }

      row.push(val);
    }

    rows.push(row);
  });

  // ================= HEADER (CENTERED) =================
  const title = "Sariaya Heatmap Report";
  const month = `Month: ${months[monthIndex]}`;
  const view =
    currentView === "bio"
      ? "View: Biodegradable"
      : currentView === "nonbio"
      ? "View: Non-Biodegradable"
      : "View: Combined";

  doc.setFontSize(14);
  doc.text(title, doc.internal.pageSize.getWidth() / 2, 12, { align: "center" });

  doc.setFontSize(10);
  doc.text(month, doc.internal.pageSize.getWidth() / 2, 18, { align: "center" });
  doc.text(view, doc.internal.pageSize.getWidth() / 2, 23, { align: "center" });

  // ================= TABLE =================
  doc.autoTable({
    head: [["Barangay", "Week 1", "Week 2", "Week 3", "Week 4"]],
    body: rows,
    startY: 28,
    theme: "grid",
    styles: { fontSize: 8, halign: "center" },
    headStyles: { fillColor: [34, 139, 34] }
  });

    // ================= LEGEND (MORE RIGHT + COMPACT) =================
  const legend = [
    { label: "1", color: "#d1fae5" },
    { label: "2", color: "#86efac" },
    { label: "3", color: "#4ade80" },
    { label: "4", color: "#22c55e" },
    { label: "5", color: "#16a34a" },
    { label: "6", color: "#166534" }
  ];

  const pageWidth = doc.internal.pageSize.getWidth();

  let startY = doc.lastAutoTable.finalY + 4;

  let boxSize = 3;
  let spacing = 1;

  doc.setFontSize(8);

  // 🔥 PUSH MORE TO THE RIGHT
  let startX = pageWidth - 95;  // 👈 mas right na ito

  doc.text("Legend:", startX, startY + 2);

  let colorStartX = startX + 20;

  legend.forEach((item) => {
    doc.setFillColor(item.color);
    doc.rect(colorStartX, startY, boxSize, boxSize, "F");

    doc.text(item.label, colorStartX + 4, startY + 2);

    colorStartX += boxSize + spacing + 6;
  });
  // ================= SAVE =================
  doc.save(`Sariaya-Heatmap-${months[monthIndex]}.pdf`);
}
render();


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
/* ---------------- LOGOUT ---------------- */
document.getElementById('logoutBtn').addEventListener('click', e=>{
  e.preventDefault();
  if(confirm("Are you sure you want to log out?")) window.location.href="index.html";
});