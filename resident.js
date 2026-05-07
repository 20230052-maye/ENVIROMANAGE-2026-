document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     TABLE FILTER SYSTEM
  ========================= */

  const tableBody = document.getElementById("reportBody");
  const filterBarangay = document.getElementById("filterBarangay");
  const filterDate = document.getElementById("filterDate");
  const filterStatus = document.getElementById("filterStatus");
  const filterBtn = document.getElementById("filterBtn");

  let currentRow = null;

  filterBtn.addEventListener("click", () => {
    const barangay = filterBarangay.value.toLowerCase();
    const date = filterDate.value;
    const status = filterStatus.value;

    [...tableBody.rows].forEach(row => {
      const rowBarangay = row.cells[2].textContent.toLowerCase();
      const rowDate = row.cells[4].textContent;
      const rowStatus = row.querySelector(".badge").textContent.trim();

      const show =
        (barangay === "" || rowBarangay === barangay) &&
        (date === "" || rowDate === date) &&
        (status === "" || rowStatus === status);

      row.style.display = show ? "" : "none";
    });
  });


  /* =========================
     EDIT STATUS MODAL
  ========================= */

  tableBody.addEventListener("click", (e) => {
    if (e.target.classList.contains("edit-status-btn")) {
      currentRow = e.target.closest("tr");

      const currentStatus =
        currentRow.querySelector(".badge").textContent.trim();

      document.getElementById("statusSelect").value = currentStatus;

      toggleProofUpload(currentStatus);
    }
  });


  /* =========================
     PROOF UPLOAD TOGGLE
  ========================= */

  const statusSelect = document.getElementById("statusSelect");
  const proofContainer = document.getElementById("proofUploadContainer");

  statusSelect.addEventListener("change", () => {
    toggleProofUpload(statusSelect.value);
  });

  function toggleProofUpload(status) {
    if (status === "Resolved") {
      proofContainer.style.display = "block";
    } else {
      proofContainer.style.display = "none";
      document.getElementById("proofImage").value = "";
    }
  }


  /* =========================
     SAVE STATUS
  ========================= */

  document.getElementById("editStatusForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const newStatus = statusSelect.value;
    const badge = currentRow.querySelector(".badge");

    if (newStatus === "Open") {
      badge.textContent = "Open";
      badge.className = "badge bg-danger";
    }

    if (newStatus === "In Progress") {
      badge.textContent = "In Progress";
      badge.className = "badge bg-warning text-dark";
    }

    if (newStatus === "Resolved") {
      badge.textContent = "Resolved";
      badge.className = "badge bg-success";

      const fileInput = document.getElementById("proofImage");
      if (fileInput.files.length > 0) {
        console.log("Proof uploaded:", fileInput.files[0]);
      }
    }

    bootstrap.Modal.getInstance(
      document.getElementById("editStatusModal")
    ).hide();
  });


  /* =========================
     CHAT SYSTEM
  ========================= */

  const chatBtn = document.getElementById("chatToggleBtn");
  const chatBox = document.getElementById("chatBox");
  const contactList = document.getElementById("contactList");
  const chatMessages = document.getElementById("chatMessages");
  const chatFooter = document.getElementById("chatFooter");
  const closeBtn = document.getElementById("closeChat");
  const backBtn = document.getElementById("backBtn");

  let activeCollector = null;

  chatBtn.onclick = () => {
    chatBox.style.display =
      chatBox.style.display === "none" ? "flex" : "none";

    renderContacts();
    showContacts();
  };

  closeBtn.onclick = () => {
    chatBox.style.display = "none";
  };

  function showContacts() {
    contactList.style.display = "block";
    chatMessages.style.display = "none";
    chatFooter.style.display = "none";
    backBtn.style.display = "none";
  }

  function openChat(name) {
    activeCollector = name;

    contactList.style.display = "none";
    chatMessages.style.display = "block";
    chatFooter.style.display = "flex";
    backBtn.style.display = "inline-block";

    chatMessages.innerHTML = "";
    loadMessages(name);
  }

  backBtn.onclick = showContacts;

  const collectors = [
    { name: "Juan Dela Cruz", messages: [] },
    { name: "Mario Santos", messages: [] },
    { name: "Pedro Reyes", messages: [] }
  ];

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

  document.addEventListener("click", (e) => {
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

  document.getElementById("chatInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });

  function addMessage(text, sender) {
    const div = document.createElement("div");
    div.className = `chat-row ${sender}`;

    div.innerHTML = `
      <div class="message-bubble ${sender}">
        ${text}
      </div>
    `;

    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function loadMessages(name) {
    const convo = collectors.find(c => c.name === name);
    if (!convo) return;

    convo.messages.forEach(msg => {
      addMessage(msg.text, msg.sender);
    });
  }


  /* =========================
     PICKUP MODAL MAP (LEAFLET)
  ========================= */

  let leafletMap = null;

  function initLeafletMap(lat, lng, name, brgy) {

    if (leafletMap) {
      leafletMap.remove();
    }

    leafletMap = L.map("map").setView([lat, lng], 16);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap"
    }).addTo(leafletMap);

    L.marker([lat, lng])
      .addTo(leafletMap)
      .bindPopup(`<b>${name}</b><br>${brgy}`)
      .openPopup();

    setTimeout(() => {
      leafletMap.invalidateSize();
    }, 200);
  }


  /* =========================
     VIEW DETAILS BUTTON
  ========================= */

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".viewDetailsBtn");
    if (!btn) return;

    const d = btn.dataset;

    document.getElementById("mName").textContent = d.name;
    document.getElementById("mContact").textContent = d.contact;
    document.getElementById("mHouse").textContent = d.house;
    document.getElementById("mStreet").textContent = d.street;
    document.getElementById("mBrgy").textContent = d.brgy;
    document.getElementById("mWaste").textContent = d.waste;
    document.getElementById("mDate").textContent = d.date;
    document.getElementById("mTime").textContent = d.time;

    const lat = parseFloat(d.lat) || 13.9634;
    const lng = parseFloat(d.lng) || 121.5262;

    new bootstrap.Modal(document.getElementById("pickupModal")).show();

    setTimeout(() => {
      initLeafletMap(lat, lng, d.name, d.brgy);
    }, 300);
  });

});



let mapSession = 0;
let activeTrucks = [];
let mapLayers = [];

let mode = "all"; // all → bio → nonbio

function toggleWaste() {

  const text = document.getElementById("collectionText");
  const modeLabel = document.getElementById("collectionMode");

  if (mode === "all") {
    // switch to BIO
    text.innerHTML = "2 / 7 Barangays Completed";
    modeLabel.innerHTML = "(Biodegradable)";
    mode = "bio";
  }

  else if (mode === "bio") {
    // switch to NON-BIO
    text.innerHTML = "5 / 28 Barangays Completed";
    modeLabel.innerHTML = "(Non-Biodegradable)";
    mode = "nonbio";
  }

  else {
    // back to ALL
    text.innerHTML = "7 / 35 Barangays Completed";
    modeLabel.innerHTML = "(Biodegradable & Non-Biodegradable)";
    mode = "all";
  }
}
/* =========================
   INIT
========================= */
document.addEventListener("DOMContentLoaded", () => {
  renderTruckListView();

  render();
});
  document.querySelectorAll(".dropdown-item[data-view]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      const view = btn.dataset.view;

      if (view === "list") renderTruckListView();
      if (view === "icon") renderTruckIconView();
      if (view === "map") showMapView();
    });
  });



/* =========================
   STATE
========================= */
let wasteFilter = "all";
let selectedDay = "Monday";
let truckStates = [];

/* =========================
   TRUCK DATA
========================= */
const trucks = [
  { id:"Truck 01", collector:"Juan Dela Cruz", capacity:55, wasteType:"Bio", barangay:"Poblacion", lastUpdated:"Oct 17, 2025" },
  { id:"Truck 02", collector:"Mario Santos", capacity:78, wasteType:"Non-Bio", barangay:"Sampaloc", lastUpdated:"Oct 17, 2025" },
  { id:"Truck 03", collector:"Pedro Reyes", capacity:92, wasteType:"Bio", barangay:"Guisguis", lastUpdated:"Oct 17, 2025" },
  { id:"Truck 04", collector:"Miguel De Torre", capacity:45, wasteType:"Non-Bio", barangay:"Sto. Cristo", lastUpdated:"Oct 17, 2025" },
  { id:"Truck 05", collector:"Luis Garcia", capacity:88, wasteType:"Bio", barangay:"Talaan", lastUpdated:"Oct 17, 2025" },
  { id:"Truck 06", collector:"Joseph Reyes", capacity:60, wasteType:"Non-Bio", barangay:"Concepcion Banahaw", lastUpdated:"Oct 17, 2025" },
  { id:"Truck 07", collector:"Marco Santos", capacity:72, wasteType:"Bio", barangay:"Mamala I", lastUpdated:"Oct 17, 2025" }
];

/* =========================
   SCHEDULE (FULL DAY ROUTE BASE)
========================= */
const dayRoutes = {
  Monday: [
    "Balubal","Woodlane","Villones","Banahaw View","DRR","Holy Family","Quezon Avenue","Atienza",
    "Poblacion","National Highway","Parke","Sampaloc","Sto. Cristo"
  ],
  Tuesday: [
    "Poblacion I","Woodlane","Balubal","Lutucan","Concepcion","Versatile","Doña Concha"
  ],
  Wednesday: [
    "Holy Family","DRR","Banahaw View","Atienza","Tierra Monte","Guisguis Talon"
  ],
  Thursday: [
    "Balubal","Woodlane","Versatile","Doña Concha","Morong","Castañas"
  ],
  Friday: [
    "Doña Concha","Banahaw View","DRR","Holy Family","Quezon Avenue","Mamala I"
  ],
  Saturday: [
    "Holy Family","DRR","Versatile","Banahaw View","Balubal","Poblacion I"
  ]
};

/* =========================
   COORDS
========================= */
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

/* =========================
   LEAFLET MAP
========================= */
const map = L.map("truckMapContainer").setView([13.975,121.53], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap"
}).addTo(map);

/* =========================
   FILTER
========================= */
function getFilteredTrucks() {
  if (wasteFilter === "bio") return trucks.filter(t => t.wasteType === "Bio");
  if (wasteFilter === "nonbio") return trucks.filter(t => t.wasteType === "Non-Bio");
  return trucks;
}

/* =========================
   RESET MAP
========================= */
function resetMap() {
  map.eachLayer(layer => {
    if (layer instanceof L.Marker || layer instanceof L.Polyline) {
      map.removeLayer(layer);
    }
  });

  truckStates = [];
}

/* =========================
   LIST VIEW
========================= */
function renderTruckListView() {

  document.getElementById("truckListContainer").style.display = "block";
  document.getElementById("truckIconContainer").style.display = "none";
  document.getElementById("truckMapContainer").style.display = "none";

  /* ================= FIXED CRASHING BUG ================= */
  const tbody = document.getElementById("truckTableBody");
  if (tbody) {
    trucks.forEach(truck => {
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
}

/* =========================
   ICON VIEW
========================= */
 trucks.forEach(truck => {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${truck.collector}</td>
    <td>${truck.id}</td>
    <td>${truck.capacity}%</td>
    <td>${truck.barangay}</td>  <!-- show specific location -->
    <td>${truck.lastUpdated}</td>
  `;
  tbody.appendChild(row);
});

function renderTruckIconView() {
  document.getElementById('truckListContainer').style.display = 'none';
  document.getElementById('truckIconContainer').style.display = 'block';
  document.getElementById('truckMapContainer').style.display = 'none';
  document.getElementById('mapLegend').style.display = 'none';

  const container = document.getElementById('truckIconContainer');
  container.innerHTML = "";

  // Flex container to center trucks in rows
  const flexContainer = document.createElement('div');
  flexContainer.className = "d-flex flex-wrap justify-content-center mb-3";
  container.appendChild(flexContainer);

  // Render each truck as card
  trucks.forEach(truck => {
    let colorClass, statusText;
    if (truck.capacity <= 60) { 
      colorClass = "bg-success-fill"; 
      statusText = "Normal"; 
    }
    else if (truck.capacity <= 85) { 
      colorClass = "bg-warning-fill"; 
      statusText = "Near Full"; 
    }
    else { 
      colorClass = "bg-danger-fill"; 
      statusText = "Full"; 
    }

    const truckCard = document.createElement('div');
    truckCard.className = "d-flex flex-column align-items-center m-2 text-center";
    truckCard.innerHTML = `
      <div class="truck-card shadow-sm" style="width:150px;">
     <h6>
  <b>${truck.collector}</b>
  <div class="truck-id">(${truck.id})</div>
</h6>
        <div class="garbage-bin" style="height:60px; width:40px; border:1px solid #ccc; margin:5px auto; position:relative; background:#f1f1f1;">
          <div class="garbage-fill ${colorClass}" style="height:${truck.capacity}%; width:100%; position:absolute; bottom:0; display:flex; align-items:center; justify-content:center; color:#fff; font-size:0.8rem;">
            ${truck.capacity}%
          </div>
        </div>
        <span class="badge ${colorClass} mt-1">${statusText}</span><br>
        <small class="text-muted"> ${truck.lastUpdated}</small>
      </div>
    `;
    flexContainer.appendChild(truckCard);
  });
}


function showMapView() {

  mapSession++;
  const sessionId = mapSession;

  document.getElementById("truckListContainer").style.display = "none";
  document.getElementById("truckIconContainer").style.display = "none";
  document.getElementById("truckMapContainer").style.display = "block";

  setTimeout(() => map.invalidateSize(), 200);

  // reset
  mapLayers.forEach(l => map.removeLayer(l));
  mapLayers = [];

  activeTrucks.forEach(t => t.stop = true);
  activeTrucks = [];

  const route = dayRoutes[selectedDay];

  // 🚛 STRICT 7 TRUCKS ONLY
  const trucksToRender = trucks.slice(0, 7);

  const colors = [
    "#1e5631", "#ff9800", "#1976d2",
    "#8e24aa", "#d32f2f", "#388e3c", "#455a64"
  ];

  const START = barangayCoords["Sampaloc"];
  const END = barangayCoords["Sto. Cristo"];

  trucksToRender.forEach((truck, i) => {

    const color = colors[i];

    const chunk = Math.ceil(route.length / 7);
    const assigned = route.slice(i * chunk, (i + 1) * chunk);

    const waypoints = [
      START,
      ...assigned.map(b => barangayCoords[b]).filter(Boolean),
      END
    ];

    const coords = waypoints.map(p => `${p[1]},${p[0]}`).join(";");

    fetch(`https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson`)
      .then(r => r.json())
      .then(data => {

        if (sessionId !== mapSession) return;
        if (!data.routes?.length) return;

        const path = data.routes[0].geometry.coordinates
          .map(c => [c[1], c[0]]);

        // 🚛 SINGLE MARKER ONLY
        const icon = L.icon({
          iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
          iconSize: [28, 28],
          iconAnchor: [14, 28]
        });

        const marker = L.marker(path[0], { icon }).addTo(map);

        // 🛣️ ONE TRAIL ONLY
        const trail = L.polyline([], {
          color,
          weight: 4,
          opacity: 0.8
        }).addTo(map);

        const controller = { stop: false };
        activeTrucks.push(controller);

        let step = 0;
        let trailPoints = [];

        function animate() {

          if (sessionId !== mapSession) return;
          if (controller.stop) return;
          if (step >= path.length) return;

          const pos = path[Math.floor(step)];
          marker.setLatLng(pos);

          trailPoints.push(pos);
          trail.setLatLngs(trailPoints);

          let status =
            step < path.length * 0.5 ? "Collecting" :
            step < path.length * 0.85 ? "Dumping" :
            "Complete";

          marker.bindPopup(`
            <b>${truck.collector}</b><br>
            🚛 ${truck.id}<br>
            ♻ ${truck.wasteType}<br>
            📍 ${truck.barangay}<br>
            📊 ${status}<br>
            📅 ${selectedDay}
          `);

          step += 0.05; // 🐢 SLOW REALISTIC MOVEMENT

          requestAnimationFrame(animate);
        }

        animate();
      });
  });
}

/* ========================= HEATMAP ========================= */
/* (UNCHANGED - your full heatmap logic stays here) */

let monthIndex = 0;
let currentView = "combined";
let showAll = false;
const WEEKS = 4;

const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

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

render();