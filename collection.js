document.addEventListener("DOMContentLoaded", () => {

  let schedules = [];
  let editId = null;
let deleteId = null;
let nextId = 2001;
  // ================= DATA =================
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

  const trucks = [1, 2, 3, 4];

  const collectors = [
    "Mario Santos",
    "Pedro Reyes",
    "Miguel De Torre",
    "Luis Garcia",
    "Joseph Reyes",
    "Marco Santos",
    "Juan Dela Cruz"
  ];

  // ================= ELEMENTS =================
  const tbody = document.getElementById("scheduleTableBody");

  const barangayInput = document.getElementById("scheduleBarangay");
  const barangayList = document.getElementById("barangayList");

  const truckSelect = document.getElementById("truckId");
  const collectorSelect = document.getElementById("collectorName");

  const filterDate = document.getElementById("scheduleDateFilter");
const editTruck = document.getElementById("edit_truckId");
const editCollector = document.getElementById("edit_collectorName");

if (editTruck) {
  editTruck.innerHTML = `<option value="">Select Truck</option>`;
  trucks.forEach(t => {
    editTruck.innerHTML += `<option value="${t}">Truck ${t}</option>`;
  });
}

if (editCollector) {
  editCollector.innerHTML = `<option value="">Select Collector</option>`;
  collectors.forEach(c => {
    editCollector.innerHTML += `<option value="${c}">${c}</option>`;
  });
}
  // ================= DATE PICKER =================
function initDatePickers() {
  if (window.flatpickr) {

    // ADD SCHEDULE
    flatpickr("#collectionDate", {
      dateFormat: "Y-m-d",
      allowInput: true
    });

    // FILTER
    flatpickr("#scheduleDateFilter", {
      dateFormat: "Y-m-d",
      allowInput: true
    });

    // ✅ EDIT SCHEDULE (ADD THIS)
    flatpickr("#edit_collectionDate", {
      dateFormat: "Y-m-d",
      allowInput: true
    });

  } else {
    console.error("Flatpickr not loaded");
  }
}


setTimeout(initDatePickers, 100);
  // ================= BARANGAY AUTOSUGGEST (FIXED) =================
  function updateBarangayList(filter = "") {
    const val = filter.toLowerCase();

    barangayList.innerHTML = barangays
      .filter(b => b.toLowerCase().startsWith(val))
      .map(b => `<option value="${b}">`)
      .join("");
  }

  barangayInput.addEventListener("input", (e) => {
    updateBarangayList(e.target.value);
  });

  updateBarangayList();


  function setError(el, msg) {
  el.classList.add("is-invalid");
  const feedback = el.parentElement.querySelector(".invalid-feedback");
  if (feedback) feedback.innerText = msg;
}

function clearError(el) {
  el.classList.remove("is-invalid");
  const feedback = el.parentElement.querySelector(".invalid-feedback");
  if (feedback) feedback.innerText = "";
}
  // ================= DROPDOWNS =================
  function populateDropdowns() {

    truckSelect.innerHTML = `<option value="">Select Truck</option>`;
    trucks.forEach(t => {
      truckSelect.innerHTML += `<option value="${t}">Truck ${t}</option>`;
    });

    collectorSelect.innerHTML = `<option value="">Select Collector</option>`;
    collectors.forEach((c, i) => {
      collectorSelect.innerHTML += `<option value="${c}">Collector ${i + 1} - ${c}</option>`;
    });
  }

  populateDropdowns();

  function populateEditDropdowns() {
  editTruck.innerHTML = `<option value="">Select Truck</option>`;
  trucks.forEach(t => {
    editTruck.innerHTML += `<option value="${t}">Truck ${t}</option>`;
  });

  editCollector.innerHTML = `<option value="">Select Collector</option>`;
  collectors.forEach(c => {
    editCollector.innerHTML += `<option value="${c}">${c}</option>`;
  });
}

populateEditDropdowns();

function attachLiveValidation(fields) {
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;

    el.addEventListener("input", () => {
      if (el.value.trim() !== "") {
        clearError(el);
      } else {
        setError(el, "This field is required");
      }
    });

    el.addEventListener("change", () => {
      if (el.value.trim() !== "") {
        clearError(el);
      }
    });
  });
}
attachLiveValidation([
  "scheduleBarangay",
  "street",
  "truckId",
  "collectorName",
  "collectionDate",
  "startTime",
  "endTime",
  "remarks",
  "reportedBy",

  "edit_scheduleBarangay",
  "edit_street",
  "edit_truckId",
  "edit_collectorName",
  "edit_collectionDate",
  "edit_startTime",
  "edit_endTime",
  "edit_remarks",
  "edit_reportedBy"
]);

  // ================= RENDER TABLE =================
  function render(data = schedules) {
    tbody.innerHTML = "";

    data.forEach(s => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${s.id}</td>
        <td>${s.barangay}</td>
        <td>${s.street}</td>
        <td>${s.truck}</td>
        <td>${s.collector}</td>
        <td>${s.date}</td>
        <td>${s.start} - ${s.end}</td>
        <td>${s.type}</td>
        <td>${s.reportedBy}</td>
        <td>
          <button class="btn btn-warning btn-sm">Edit</button>
          <button class="btn btn-danger btn-sm">Delete</button>
        </td>
      `;

 row.children[9].children[0].onclick = () => {
  editId = s.id;

  document.getElementById("editScheduleModalTitle").textContent = "Edit Schedule";

  // fill edit modal fields
  document.getElementById("edit_scheduleBarangay").value = s.barangay;
  updateBarangayList(s.barangay);

  document.getElementById("edit_street").value = s.street;
document.getElementById("edit_truckId").value = String(s.truck);
document.getElementById("edit_collectorName").value = String(s.collector);
 document.getElementById("edit_collectionDate").value = s.date;
  document.getElementById("edit_startTime").value = s.start;
  document.getElementById("edit_endTime").value = s.end;

  document.getElementById("edit_remarks").value = s.type;
  document.getElementById("edit_reportedBy").value = s.reportedBy;

  new bootstrap.Modal(document.getElementById("editScheduleModal")).show();
};


      // DELETE
    row.children[9].children[1].onclick = () => {
  deleteId = s.id;
  new bootstrap.Modal(document.getElementById("deleteModal")).show();
};
document.getElementById("confirmDeleteBtn").onclick = () => {
  schedules = schedules.filter(x => x.id !== deleteId);
  deleteId = null;

  render();
  bootstrap.Modal.getInstance(document.getElementById("deleteModal")).hide();
};
      tbody.appendChild(row);
    });
  }
document.getElementById("addScheduleModal").addEventListener("show.bs.modal", () => {
  editId = null;

  document.getElementById("addscheduleModalTitle").textContent = "Add Schedule";

  document.getElementById("scheduleForm").reset();

  barangayInput.value = "";
  truckSelect.value = "";
  collectorSelect.value = "";

  document.getElementById("street").value = "";
  document.getElementById("collectionDate").value = "";
  document.getElementById("startTime").value = "";
  document.getElementById("endTime").value = "";
});

  // ================= SAVE =================
document.getElementById("scheduleForm").addEventListener("submit", (e) => {
  e.preventDefault();

  let valid = true;

  const fields = [
    "scheduleBarangay",
    "street",
    "truckId",
    "collectorName",
    "collectionDate",
    "startTime",
    "endTime",
    "remarks",
    "reportedBy"
  ];

  fields.forEach(id => {
    const el = document.getElementById(id);

    if (!el.value || el.value.trim() === "") {
      setError(el, "This field is required");
      valid = false;
    } else {
      clearError(el);
    }
  });

  if (!valid) return;

  const start = document.getElementById("startTime").value;
  const end = document.getElementById("endTime").value;

  const startTime = new Date(`2000-01-01T${start}`);
  const endTime = new Date(`2000-01-01T${end}`);

  if (endTime <= startTime) {
    setError(document.getElementById("endTime"), "End time must be later than start time");
    return;
  }

  const data = {
    id: editId || Date.now(),
    barangay: document.getElementById("scheduleBarangay").value,
    street: document.getElementById("street").value,
    truck: document.getElementById("truckId").value,
    collector: document.getElementById("collectorName").value,
    date: document.getElementById("collectionDate").value,
    start,
    end,
    type: document.getElementById("remarks").value,
    reportedBy: document.getElementById("reportedBy").value
  };

  if (editId) {
    schedules = schedules.map(s => s.id === editId ? data : s);
    editId = null;
  } else {
    schedules.push(data);
  }

  render();

  bootstrap.Modal.getInstance(document.getElementById("addScheduleModal")).hide();

  e.target.reset();
});
 
  // ================= EDIT SAVE =================
document.getElementById("editScheduleForm").addEventListener("submit", (e) => {
  e.preventDefault();

  let valid = true;

  const fields = [
    "edit_scheduleBarangay",
    "edit_street",
    "edit_truckId",
    "edit_collectorName",
    "edit_collectionDate",
    "edit_startTime",
    "edit_endTime",
    "edit_remarks",
    "edit_reportedBy"
  ];

  fields.forEach(id => {
    const el = document.getElementById(id);

    if (!el.value || el.value.trim() === "") {
      setError(el, "This field is required");
      valid = false;
    } else {
      clearError(el);
    }
  });

  if (!valid) return;

  const start = document.getElementById("edit_startTime").value;
  const end = document.getElementById("edit_endTime").value;

  const startTime = new Date(`2000-01-01T${start}`);
  const endTime = new Date(`2000-01-01T${end}`);

  if (endTime <= startTime) {
    setError(document.getElementById("edit_endTime"), "End time must be later than start time");
    return;
  }

  const updatedData = {
    id: editId,
    barangay: document.getElementById("edit_scheduleBarangay").value,
    street: document.getElementById("edit_street").value,
    truck: document.getElementById("edit_truckId").value,
    collector: document.getElementById("edit_collectorName").value,
    date: document.getElementById("edit_collectionDate").value,
    start,
    end,
    type: document.getElementById("edit_remarks").value,
    reportedBy: document.getElementById("edit_reportedBy").value
  };

  schedules = schedules.map(s =>
    s.id === editId ? updatedData : s
  );

  render();

  bootstrap.Modal.getInstance(document.getElementById("editScheduleModal")).hide();

  editId = null;
});
  // ================= FILTER =================
  document.getElementById("applyScheduleFilter").onclick = () => {
    render(
      schedules.filter(s =>
        !filterDate.value || s.date === filterDate.value
      )
    );
  };

  document.getElementById("resetScheduleFilter").onclick = () => {
    filterDate.value = "";
    render();
  };

  // ================= SAMPLE DATA =================
  schedules.push({
    id: 2000,
    barangay: "Poblacion 1",
    street: "Rizal Street",
    truck: "Truck 1",
    collector: "Mario Santos",
    date: "2026-04-20",
    start: "08:00",
    end: "10:00",
    type: "Biodegradable",
    reportedBy: "Admin"
  });

  render();
});