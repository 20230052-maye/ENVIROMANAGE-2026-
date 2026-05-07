document.addEventListener("DOMContentLoaded", () => {

  const tableBody = document.getElementById("recordsBody");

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

  const recDate = document.getElementById("recDate");
  const recBrgy = document.getElementById("recBrgy");
  const recStreet = document.getElementById("recStreet");
  const recTruck = document.getElementById("recTruck");
  const recCollector = document.getElementById("recCollector");
  const recStart = document.getElementById("recStart");
  const recEnd = document.getElementById("recEnd");
  const recIssue = document.getElementById("recIssue");

  const filterBarangay = document.getElementById("filterBarangay");
  const filterDate = document.getElementById("filterDate");

  const barangayList = document.getElementById("barangayList");

  // ================= HELPERS =================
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

  function updateBarangayList(filter = "") {
    const val = filter.toLowerCase();

    barangayList.innerHTML = barangays
      .filter(b => b.toLowerCase().startsWith(val))
      .map(b => `<option value="${b}">`)
      .join("");
  }

  document.getElementById("recBrgy").addEventListener("input", (e) => {
    updateBarangayList(e.target.value);
  });

  updateBarangayList();
function attachLiveValidation(fields) {
  fields.forEach(f => {
    f.el.addEventListener("input", () => {
      if (f.el.value.trim() !== "") {
        clearError(f.el);
      }
    });
  });
}
  // ================= DATA =================
  let nextId = 3001;

  let records = [
    {
      id: 3000,
      date: "2026-04-25",
      brgy: "Poblacion 1",
      street: "Rizal St",
      truck: "Truck 1",
      collector: "Juan Dela Cruz",
      start: "08:00",
      end: "10:00",
      issue: "None"
    }
  ];

  function renderTable(data) {
    tableBody.innerHTML = "";

    data.forEach(r => {
      tableBody.innerHTML += `
        <tr>
          <td>${r.id}</td>
          <td>${r.date}</td>
          <td>${r.brgy}</td>
          <td>${r.street}</td>
          <td>${r.truck}</td>
          <td>${r.collector}</td>
          <td>${r.start}</td>
          <td>${r.end}</td>
          <td>${r.issue}</td>
        </tr>
      `;
    });
  }

  renderTable(records);

  // ================= SAVE =================
  document.getElementById("saveRecord").onclick = () => {

    const fields = [
      { el: recDate, name: "Date" },
      { el: recBrgy, name: "Barangay" },
      { el: recStreet, name: "Street" },
      { el: recTruck, name: "Truck" },
      { el: recCollector, name: "Collector" },
      { el: recStart, name: "Start Time" },
      { el: recEnd, name: "End Time" }
    ];
const formFields = [
  { el: recDate, name: "Date" },
  { el: recBrgy, name: "Barangay" },
  { el: recStreet, name: "Street" },
  { el: recTruck, name: "Truck" },
  { el: recCollector, name: "Collector" },
  { el: recStart, name: "Start Time" },
  { el: recEnd, name: "End Time" }
];

attachLiveValidation(formFields);
    let hasError = false;

    // clear previous errors
    fields.forEach(f => clearError(f.el));

    // validate required
    fields.forEach(f => {
      if (!f.el.value || f.el.value.trim() === "") {
        setError(f.el, `${f.name} is required`);
        hasError = true;
      }
    });

    if (hasError) return;

    // TIME VALIDATION
    const startTime = new Date(`2000-01-01T${recStart.value}`);
    const endTime = new Date(`2000-01-01T${recEnd.value}`);

    if (endTime <= startTime) {
      setError(recEnd, "End time must be later than start time");
      return;
    }

    const newRecord = {
      id: nextId++,
      date: recDate.value,
      brgy: recBrgy.value,
      street: recStreet.value,
      truck: recTruck.value,
      collector: recCollector.value,
      start: recStart.value,
      end: recEnd.value,
      issue: recIssue.value || "None"
    };

    records.push(newRecord);
    renderTable(records);

    bootstrap.Modal.getInstance(
      document.getElementById("addRecordModal")
    ).hide();
  };

  // ================= FILTER =================
  document.getElementById("filterBtn").onclick = () => {

    const brgy = filterBarangay.value.toLowerCase();
    const date = filterDate.value;

    const filtered = records.filter(r =>
      (brgy === "" || r.brgy.toLowerCase() === brgy) &&
      (date === "" || r.date === date)
    );

    renderTable(filtered);
  };

});