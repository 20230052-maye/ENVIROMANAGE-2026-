let weekOffset = 0;
let currentBarDate = "2026-04-16";
let currentDriverDate = "2026-04-16";
let currentTruck = "Truck 1";
// sample WEEK DATA (replace later with real backend if needed)
const weeklyLineData = {
  0: {
    bio: rand(6, 60, 140),
    nonbio: rand(6, 30, 110)
  },
  1: {
    bio: rand(6, 70, 150),
    nonbio: rand(6, 40, 120)
  },
  2: {
    bio: rand(6, 50, 130),
    nonbio: rand(6, 20, 100)
  }
};
/* =========================================================
   43 BARANGAYS (COMPLETE — DO NOT SHORTEN EVER)
========================================================= */
const sariayaBarangays = [
  "Poblacion 1","Poblacion 2","Poblacion 3","Poblacion 4","Poblacion 5","Poblacion 6",
  "Antipolo","Balubal","Bignay 1","Bignay 2","Bucal","Canda","Castañas",
  "Concepcion I","Concepcion Banahaw","Concepcion Palasan","Concepcion Pinagbakuran",
  "Gibanga","Guisguis-San Roque","Guisguis-Talon","Janagdong 1","Janagdong 2",
  "Limbon","Lutucan 1","Lutucan Bata","Lutucan Malabag","Mamala I","Mamala II",
  "Manggalang 1","Manggalang Tulo-tulo","Manggalang-Bantilan","Manggalang-Kiling",
  "Montecillo","Morong","Pili","Sampaloc 1","Sampaloc 2","Sampaloc Bogon",
  "Santo Cristo","Talaan Aplaya","Talaan Pantoc","Tumbaga 1","Tumbaga 2"
];

/* =========================================================
   DATES
========================================================= */
const dates = ["2026-04-16", "2026-04-17", "2026-04-18"];

/* =========================================================
   RANDOM DATA GENERATOR
========================================================= */
function rand(len, min, max) {
  return Array.from({ length: len }, () =>
    Math.floor(Math.random() * (max - min) + min)
  );
}
const resolutionData = {
  Jan: [70, 30],
  Feb: [75, 25],
  Mar: [80, 20],
  Apr: [85, 15],
  May: [78, 22],
  Jun: [82, 18],
  Jul: [88, 12],
  Aug: [90, 10],
  Sep: [86, 14],
  Oct: [83, 17],
  Nov: [81, 19],
  Dec: [89, 11]
};
/* =========================================================
   BARANGAY DATA (FULL 43 ALWAYS)
========================================================= */
const barData = {};
barData["2026-04-16"] = rand(43, 200, 1200);
barData["2026-04-17"] = rand(43, 150, 1100);
barData["2026-04-18"] = rand(43, 180, 1300);

/* =========================================================
   WEEKLY DATA
========================================================= */
const bioData = rand(6, 60, 140);
const nonBioData = rand(6, 30, 110);
/* =========================================================
   DRIVERS (7 FULL)
========================================================= */
const drivers = [
  "Juan Cruz",
  "Mario Santos",
  "Pedro Reyes",
  "Luis Dela Cruz",
  "Mark Garcia",
  "Jose Ramos",
  "Miguel Torres"
];

const driverData = {};
driverData["2026-04-16"] = rand(7, 50, 100);
driverData["2026-04-17"] = rand(7, 55, 105);
driverData["2026-04-18"] = rand(7, 40, 95);

/* =========================================================
   TRUCK DATA (7 TRUCKS FULL)
========================================================= */
const truckData = {
  "Truck 1":[40,30,30],
  "Truck 2":[55,25,20],
  "Truck 3":[35,40,25],
  "Truck 4":[20,50,30],
  "Truck 5":[45,35,20],
  "Truck 6":[30,30,40],
  "Truck 7":[60,20,20]
};

/* =========================================================
   FIXED ANALYSIS ENGINE (REALISTIC TREND + CONTEXT)
========================================================= */
function getLinearRegressionSummary(data) {

  const n = data.length;

  let sumX=0, sumY=0, sumXY=0, sumX2=0;

  for(let i=0;i<n;i++){
    sumX += i;
    sumY += data[i];
    sumXY += i * data[i];
    sumX2 += i * i;
  }

  const slope = (n*sumXY - sumX*sumY) / (n*sumX2 - sumX*sumX);
  const avg = sumY / n;

  let trend = "stable pattern";

  if (slope > 25) trend = "strong upward increase";
  else if (slope > 8) trend = "moderate upward trend";
  else if (slope > 0) trend = "slight upward movement";
  else if (slope < -25) trend = "strong decline";
  else if (slope < -8) trend = "moderate downward trend";
  else if (slope < 0) trend = "slight decrease";

  return { slope, avg, trend };
}

/* =========================================================
   BAR CHART
========================================================= */
const barChart = new Chart(document.getElementById("barChart"), {
  type: "bar",
  data: {
    labels: sariayaBarangays.slice(0,10),
    datasets: [{
      label: "Waste (kg)",
      data: barData["2026-04-16"].slice(0,10),
      backgroundColor: "#2e7d32"
    }]
  }
});

document.getElementById("barDate").onchange = e => {
  const val = e.target.value;
  currentBarDate = val;

  barChart.data.datasets[0].data = (barData[val] || Array(10).fill(0)).slice(0,10);
  barChart.update();
};

/* =========================================================
   VIEW ALL BARANGAYS (FULL 43 FIXED)
========================================================= */
document.getElementById("viewAllBtn").onclick = () => {

  new bootstrap.Modal(document.getElementById("viewAllModal")).show();

  if(!window.fullBarChart){

    window.fullBarChart = new Chart(document.getElementById("barChartModal"),{
      type:"bar",
      data:{
        labels:sariayaBarangays,
        datasets:[{
          label:"Waste (kg)",
          data:barData["2026-04-16"],
          backgroundColor:"#2e7d32"
        }]
      }
    });

  } else {
    window.fullBarChart.update();
  }
};

/* =========================================================
   LINE CHART (FIXED TOGGLE + SMOOTH LOGIC)
========================================================= */
let mode = "combined";

const lineChart = new Chart(document.getElementById("lineChart"), {
  type: "line",
  data: {
    labels: ["Mon","Tue","Wed","Thu","Fri","Sat"],
    datasets: [
      {
        label: "Biodegradable",
        data: bioData,
        borderColor: "#1565c0",
        backgroundColor: "rgba(21,101,192,0.2)",
        fill: true
      },
      {
        label: "Non-Biodegradable",
        data: nonBioData,
        borderColor: "#2e7d32",
        backgroundColor: "rgba(46,125,50,0.2)",
        fill: true
      }
    ]
  }
});

const toggleBtn = document.getElementById("toggleWaste");

toggleBtn.addEventListener("click", () => {

  if (mode === "combined") {
    // 👉 show BIO ONLY
    mode = "bio";

    lineChart.data.datasets = [{
      label: "Biodegradable",
      data: bioData,
      borderColor: "#1565c0",
      backgroundColor: "rgba(21,101,192,0.2)",
      fill: true
    }];

    toggleBtn.innerText = "Non-Biodegradable";
    toggleBtn.classList.remove("btn-success");
    toggleBtn.classList.add("btn-warning");
  }

  else if (mode === "bio") {
    // 👉 show NON-BIO ONLY
    mode = "nonbio";

    lineChart.data.datasets = [{
      label: "Non-Biodegradable",
      data: nonBioData,
      borderColor: "#2e7d32",
      backgroundColor: "rgba(46,125,50,0.2)",
      fill: true
    }];

    toggleBtn.innerText = "Biodegradable & Non-Biodegradable";
    toggleBtn.classList.remove("btn-warning");
    toggleBtn.classList.add("btn-danger");
  }

  else {
    // 👉 back to combined
    mode = "combined";

    lineChart.data.datasets = [
      {
        label: "Biodegradable",
        data: bioData,
        borderColor: "#1565c0",
        backgroundColor: "rgba(21,101,192,0.2)",
        fill: true
      },
      {
        label: "Non-Biodegradable",
        data: nonBioData,
        borderColor: "#2e7d32",
        backgroundColor: "rgba(46,125,50,0.2)",
        fill: true
      }
    ];

    toggleBtn.innerText = "Biodegradable";
    toggleBtn.classList.remove("btn-danger");
    toggleBtn.classList.add("btn-success");
  }

  lineChart.update();
});

function getWeekRange(offset = 0) {
  const base = new Date();

  base.setDate(base.getDate() + offset * 7);

  const day = base.getDay();
  const diff = base.getDate() - (day === 0 ? 6 : day - 1);

  const monday = new Date(base.setDate(diff));
  const saturday = new Date(monday);
  saturday.setDate(monday.getDate() + 5);

  const format = (d) =>
    d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  return ` ${format(monday)} - ${format(saturday)}`;
}

function updateWeekUI() {
  const weekText = getWeekRange(weekOffset);

  document.getElementById("weekRange").value = weekText;

  const week = weeklyLineData[Math.abs(weekOffset) % 3];

  if (mode === "combined") {
    lineChart.data.datasets = [
      {
        label: "Biodegradable",
        data: week.bio,
        borderColor: "#1565c0",
        backgroundColor: "rgba(21,101,192,0.2)",
        fill: true
      },
      {
        label: "Non-Biodegradable",
        data: week.nonbio,
        borderColor: "#2e7d32",
        backgroundColor: "rgba(46,125,50,0.2)",
        fill: true
      }
    ];
  }

  else if (mode === "bio") {
    lineChart.data.datasets = [{
      label: "Biodegradable",
      data: week.bio,
      borderColor: "#1565c0",
      backgroundColor: "rgba(21,101,192,0.2)",
      fill: true
    }];
  }

  else {
    lineChart.data.datasets = [{
      label: "Non-Biodegradable",
      data: week.nonbio,
      borderColor: "#2e7d32",
      backgroundColor: "rgba(46,125,50,0.2)",
      fill: true
    }];
  }

  lineChart.update();
}
document.getElementById("prevWeek").onclick = () => {
  weekOffset--;
  updateWeekUI();
};

document.getElementById("nextWeek").onclick = () => {
  weekOffset++;
  updateWeekUI();
};
updateWeekUI();
/* =========================================================
   DRIVER CHART (COLOR RULE FIXED)
========================================================= */
function driverColor(v){
  if(v >= 90) return "#2e7d32";
  if(v >= 75) return "#f9a825";
  return "#c62828";
}

const driverChart = new Chart(document.getElementById("driverChart"), {
  type: "bar",
  data: {
    labels: drivers,
    datasets: [{
      label: "Completion %",
      data: driverData["2026-04-16"],
      backgroundColor: driverData["2026-04-16"].map(driverColor)
    }]
  },
 options: {
  indexAxis: "y",
  plugins: {
    legend: {
      display: true,
      position: "top",
         labels: {
        generateLabels: function(chart) {
          return [
            {
              text: "90–100% (Excellent)",
              fillStyle: "#2e7d32",
              strokeStyle: "#2e7d32"
            },
            {
              text: " 75–89% (Good)",
              fillStyle: "#f9a825",
              strokeStyle: "#f9a825"
            },
            {
              text: "Below 75% (Needs Improvement)",
              fillStyle: "#c62828",
              strokeStyle: "#c62828"
            }
          ];
        }
      }
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          const value = context.raw;
          return `${value}% - ${driverCategory(value)}`;
          function driverCategory(value){
  if (value >= 90) return "Excellent";
  if (value >= 75) return "Good";
  return "Needs Improvement";
}
        }
      }
    }
  }
}
});

document.getElementById("driverDate").onchange = e => {
  const val = e.target.value;
  currentDriverDate = val;

  const data = driverData[val] || Array(7).fill(0);

  driverChart.data.datasets[0].data = data;
  driverChart.data.datasets[0].backgroundColor = data.map(driverColor);
  driverChart.update();
};

/* =========================================================
   PIE CHART (TRUE PIE - CENTERED)
========================================================= */
const avgCollectionChart = new Chart(document.getElementById("avgCollectionChart"), {
  type: "bar",
  data: {
    labels: ["Completed", "Pending", "Delayed"],
    datasets: [{
      data: truckData["Truck 1"] || [0, 0, 0],
      backgroundColor: ["#2e7d32", "#f9a825", "#c62828"]
    }]
  },
  options: {
    responsive: true,
  plugins: {
  legend: {

    maintainAspectRatio: false,
    display: true,
    position: "top",
      labels: {
        generateLabels: function(chart) {
          return [
            {
              text: "Completed ",
              fillStyle: "#2e7d32"
            },
            {
              text: "Pending",
              fillStyle: "#f9a825"
            },
            {
              text: " Delayed ",
              fillStyle: "#c62828"
            }
          ];
  }
}
  }
}
  }
});

document.getElementById("truckSelect").onchange = e => {
  currentTruck = e.target.value;

  const safeData = truckData[currentTruck];

  if (!safeData) {
    console.warn("Missing truck data:", currentTruck);
    return;
  }

  avgCollectionChart.data.datasets[0].data = safeData;
  avgCollectionChart.update();
};

const pieChart = new Chart(document.getElementById("pieChart"), {
  type: "doughnut",
  data: {
    labels: ["Resolved", "Pending"],
    datasets: [{
      data: resolutionData["Jan"],
      backgroundColor: ["#2e7d32", "#f9a825"]
    }]
  },
 options: {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: "top"
    }
  },
  plugins: [{
    id: "centerText",
    beforeDraw(chart) {
      const data = chart.data.datasets[0].data;
      const total = data.reduce((a, b) => a + b, 0);
      const resolved = data[0];

      const percent = total ? Math.round((resolved / total) * 100) : 0;

      const ctx = chart.ctx;
      ctx.save();
      ctx.font = "bold 20px Arial";
      ctx.fillStyle = "#2e7d32";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(percent + "%", chart.width / 2, chart.height / 2);
      ctx.restore();
    }
  }]
}
});
document.getElementById("resolutionMonth").addEventListener("change", (e) => {

  const month = e.target.value;
  const newData = resolutionData[month];

  if (!newData) return;

  // ✅ FORCE FULL DATA REPLACEMENT
  pieChart.data.datasets = [{
    data: [...newData],
    backgroundColor: ["#2e7d32", "#f9a825"]
  }];

  pieChart.update();
});
function showAnalysis(type){

  let data, title, text;

  // ================= BAR =================
  if(type === "bar"){
    data = barData[currentBarDate] || [];

    const r = getLinearRegressionSummary(data);

    const latest = data[data.length - 1];
    const first = data[0];

    title = "Collection Completion by Barangay Analysis";

    text = `
      <b>Date:</b> ${currentBarDate}<br>
      <b>Trend:</b> ${r.trend}<br>
      <b>Change:</b> ${(latest - first).toFixed(2)} kg<br><br>

      Interpretation: Barangay waste shows a <b>${r.trend}</b>, 
      indicating ${latest > first ? "growing waste accumulation" : "improving waste reduction"} across areas.
    `;
  }

  // ================= LINE (WEEKLY) =================
  if(type === "line"){

    const week = weeklyLineData[Math.abs(weekOffset) % 3];

    // combine OR depende sa mode
    if(mode === "bio") data = week.bio;
    else if(mode === "nonbio") data = week.nonbio;
    else data = week.bio.map((v,i)=>v - week.nonbio[i]);

    const r = getLinearRegressionSummary(data);

    const latest = data[data.length - 1];
    const first = data[0];

    title = "Weekly Collection Trends Analysis";

    text = `
      <b>Week:</b> ${getWeekRange(weekOffset)}<br>
      <b>Trend:</b> ${r.trend}<br>
      <b>Change:</b> ${(latest - first).toFixed(2)}<br><br>

      Interpretation: Waste trend shows a <b>${r.trend}</b> pattern this week,
      reflecting changes in household disposal behavior.
    `;
  }

  // ================= DRIVER =================
  if(type === "driver"){
    data = driverData[currentDriverDate] || [];

    const r = getLinearRegressionSummary(data);

    const max = Math.max(...data);
    const min = Math.min(...data);

    title = "Collector Performance Analysis";

    text = `
      <b>Date:</b> ${currentDriverDate}<br>
      <b>Trend:</b> ${r.trend}<br>
      <b>Performance Gap:</b> ${(max - min).toFixed(2)}%<br><br>

      Interpretation: Variation in driver performance suggests workload imbalance 
      and possible route optimization issues.
    `;
  }
// ================= TRUCK =================
if (type === "truck") {

  const truckArr = truckData[currentTruck] || [0,0,0];

  const total = truckArr.reduce((a,b)=>a+b,0);
  const completionRate = total ? ((truckArr[0] / total) * 100).toFixed(2) : 0;

  let status = "stable performance";

  if (completionRate >= 85) status = "high efficiency";
  else if (completionRate >= 70) status = "good performance";
  else if (completionRate >= 50) status = "moderate efficiency";
  else status = "low efficiency";

  title = "Truck Collection Analysis";

  text = `
    <b>Truck:</b> ${currentTruck}<br>
    <b>Completion Rate:</b> ${completionRate}%<br>
    <b>Status:</b> ${status}<br><br>

    Interpretation: This truck shows <b>${status}</b> based on completed vs pending vs delayed collections.
  `;
}

// ================= PIE =================
if (type === "pie") {

  const month = document.getElementById("resolutionMonth").value;
  const data = resolutionData[month] || resolutionData["Jan"];

  const total = data[0] + data[1];
  const resolved = data[0];
  const pending = data[1];

  const rate = total ? ((resolved / total) * 100).toFixed(2) : 0;

  let trend = "stable performance";

  if (rate >= 85) trend = "excellent resolution efficiency";
  else if (rate >= 70) trend = "good performance";
  else if (rate >= 50) trend = "moderate performance";
  else trend = "needs improvement";

  title = "Resolution Rate Analysis";

  text = `
    <b>Month:</b> ${month}<br>
    <b>Resolution Rate:</b> ${rate}%<br>
    <b>Status:</b> ${trend}<br><br>

    <b>Breakdown:</b><br>
    • Resolved: ${resolved}%<br>
    • Pending: ${pending}%<br><br>

    Interpretation: MENRO shows <b>${trend}</b> in handling reports.
  `;
}

document.getElementById("analysisTitle").innerHTML = title;
document.getElementById("analysisBody").innerHTML = text;

new bootstrap.Modal(document.getElementById("analysisModal")).show();
}
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => {
  new bootstrap.Tooltip(el, {
    trigger: 'hover',
    placement: 'top'
  });
});


document.addEventListener("DOMContentLoaded", () => {

  // ================= SMART ANALYSIS ENGINE =================
  function buildResolutionAnalysis(month, data) {

    const [resolved, pending] = data;
    const total = resolved + pending;
    const rate = total ? ((resolved / total) * 100).toFixed(2) : 0;

    let interpretation = "";

    if (rate >= 85) {
      interpretation = "Excellent resolution performance. Most complaints are handled efficiently.";
    }
    else if (rate >= 70) {
      interpretation = "Good performance with minor backlog issues.";
    }
    else if (rate >= 50) {
      interpretation = "Moderate efficiency. Improvements needed in response time.";
    }
    else {
      interpretation = "Low resolution efficiency. Significant backlog detected.";
    }

    return {
      data: data,
      rate: rate,
      month: month,
      interpretation: interpretation
    };
  }

  // ================= GENERAL ANALYSIS =================
  function generateAnalysis(type, data) {

    if (!data || data.length === 0) return "No data available.";

    const total = data.reduce((a,b)=>a+b,0);
    const avg = total / data.length;
    const max = Math.max(...data);
    const min = Math.min(...data);

    let insight = "";

    if (type === "barangay") {
      const above = data.filter(v => v > avg).length;
      insight = `${above} barangays exceed average waste level, showing uneven distribution.`;
    }

    else if (type === "weekly") {
      const diff = data[data.length - 1] - data[0];
      insight =
        diff > 0 ? "Waste is increasing over the week." :
        diff < 0 ? "Waste is decreasing over the week." :
        "Waste trend is stable.";
    }

    else if (type === "driver") {
      const gap = max - min;
      insight = `Performance variation is ${gap.toFixed(2)}%, showing workload imbalance among collectors.`;
    }

    else if (type === "truck") {
      const [c,p,d] = data;
      const rate = (c/(c+p+d))*100 || 0;

      insight =
        rate >= 85 ? "High efficiency operation." :
        rate >= 70 ? "Good performance." :
        rate >= 50 ? "Moderate efficiency." :
        "Needs improvement.";
    }

    return `Analysis Result:\n${insight}`;
  }

  // ================= PDF DOWNLOAD =================
  document.getElementById("downloadPDF").addEventListener("click", () => {

    if (!window.jspdf) {
      alert("jsPDF not loaded!");
      return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let y = 20;

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    const MARGIN = 10;
    const TABLE_WIDTH = pageWidth - (MARGIN * 2);

    function checkPage(extra = 20) {
      if (y + extra > pageHeight - MARGIN) {
        doc.addPage();
        y = MARGIN;
      }
    }

function drawSection(title, subtitle, headers, rows, analysisText, type = "") {

  checkPage(25);

  const colWidth = TABLE_WIDTH / headers.length;

  // ================= TITLE =================
  doc.setTextColor(255, 255, 255); // header text
  doc.setFillColor(46, 125, 50);
  doc.rect(MARGIN, y, TABLE_WIDTH, 10, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(title, pageWidth / 2, y + 7, { align: "center" });

  y += 10;

  // ================= SUBTITLE =================
  doc.setFillColor(240, 240, 240);
  doc.rect(MARGIN, y, TABLE_WIDTH, 8, "F");

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60); // IMPORTANT RESET
  doc.text(subtitle, pageWidth / 2, y + 6, { align: "center" });

  y += 10;

  // ================= HEADER =================
  doc.setFillColor(46, 125, 50);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255); // header text white

  headers.forEach((h, i) => {

  // Default header color
  let bgColor = [46, 125, 50]; // green

  // 👉 Special color for 2nd column (index 1)
  if (i === 1) {
    bgColor = [46,125,50]; // slightly darker green)
  }

  doc.setFillColor(...bgColor);
  doc.rect(MARGIN + i * colWidth, y, colWidth, 10, "F");

  doc.setTextColor(255, 255, 255);
  doc.text(h, MARGIN + i * colWidth + colWidth / 2, y + 7, { align: "center" });
});
  y += 10;

  // 🔥 IMPORTANT RESET AFTER HEADER (THIS FIXES YOUR BUG)
  doc.setTextColor(50, 50, 50);

  // ================= ROWS =================
  rows.forEach(row => {

    const rowHeight = 10;
    checkPage(rowHeight + 5);

    headers.forEach((_, i) => {

      const cell = row[i] ?? "";

      doc.setDrawColor(220);
      doc.rect(MARGIN + i * colWidth, y, colWidth, rowHeight);

      doc.text(
        String(cell),
        MARGIN + i * colWidth + colWidth / 2,
        y + 7,
        { align: "center" }
      );
    });

    y += rowHeight;
  });

  // ================= ANALYSIS =================
  y += 5;
  checkPage(40);

  doc.setTextColor(80, 80, 80); // ensure visible text again

  doc.setDrawColor(220);
  doc.setFillColor(250, 250, 250);
  doc.rect(MARGIN, y, TABLE_WIDTH, 30, "F");

  doc.setFont("helvetica", "italic");
  doc.setFontSize(10);

  let finalText = analysisText;

  if (type === "resolution") {
    finalText =
`Analysis Result:

Month: ${analysisText.month}
Resolution Rate: ${analysisText.rate}%
Resolved: ${analysisText.data[0]}
Pending: ${analysisText.data[1]}

Interpretation:
${analysisText.interpretation}`;
  }

  const wrapped = doc.splitTextToSize(finalText, TABLE_WIDTH - 10);
  doc.text(
  wrapped,
  pageWidth / 2,
  y + 7,
  { align: "center" }
);
  y += 35;
}

    // ================= DATA =================
    const bar = barData[currentBarDate] || Array(43).fill(0);
    const week = weeklyLineData[Math.abs(weekOffset) % 3] || {bio:[], nonbio:[]};
    const driver = driverData[currentDriverDate] || Array(7).fill(0);
    const truck = truckData[currentTruck] || [0,0,0];
    const month = document.getElementById("resolutionMonth").value;
    const res = resolutionData[month] || [0,0];

    // ================= TITLE =================
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("EnviroManage Waste Collection Report", pageWidth / 2, 12, { align: "center" });

    y = 20;

    // ================= SECTIONS =================
    drawSection(
      "Collection by Barangay",
      `Date: ${currentBarDate}`,
      ["Barangay","Waste (kg)"],
    sariayaBarangays.map((b,i)=>[
  b,
  bar?.[i] !== undefined ? bar[i] : 0
]),
 generateAnalysis("barangay", bar)
    );

    const weeklyCombined = week.bio.map((v,i)=>v + (week.nonbio[i] || 0));

    drawSection(
      "Weekly Collection Trends",
      `Week Offset: ${weekOffset}`,
      ["Day","Bio","Non-Bio"],
      ["Mon","Tue","Wed","Thu","Fri","Sat"].map((d,i)=>[
        d,
        week.bio[i] || 0,
        week.nonbio[i] || 0
      ]),
      generateAnalysis("weekly", weeklyCombined)
    );

    drawSection(
      "Collector Performance",
      `Date: ${currentDriverDate}`,
      ["Driver","Completion %"],
   drivers.map((d,i)=>[
  d,
  driver?.[i] ?? 0
]),
      generateAnalysis("driver", driver)
    );

    drawSection(
      "Truck Performance",
      `Truck: ${currentTruck}`,
      ["Type","Value"],
   [
  ["Completed", truck?.[0] ?? 0],
  ["Pending", truck?.[1] ?? 0],
  ["Delayed", truck?.[2] ?? 0]
],
      generateAnalysis("truck", truck)
    );

    drawSection(
      "Report Resolution Rate",
      `Month: ${month}`,
      ["Status","Percentage"],
      [
        ["Resolved", res[0]],
        ["Pending", res[1]]
      ],
      buildResolutionAnalysis(month, res),
      "resolution"
    );

    doc.save("EnviroManage_Report.pdf");
  });

  // ================= CSV DOWNLOAD =================
  document.getElementById("downloadCSV").addEventListener("click", () => {

    let csv = "EnviroManage Waste Collection Report\n\n";

    const safeBar = barData[currentBarDate] || [];
    const safeDriver = driverData[currentDriverDate] || [];
    const safeTruck = truckData[currentTruck] || [0,0,0];
    const week = weeklyLineData[Math.abs(weekOffset) % 3] || { bio:[], nonbio:[] };
    const month = document.getElementById("resolutionMonth").value;
    const safeRes = resolutionData[month] || [0,0];

    csv += "Barangay,Waste\n";
    sariayaBarangays.forEach((b,i)=>{
      csv += `${b},${safeBar[i] || 0}\n`;
    });

    csv += "\nWeekly Trends\n";
    ["Mon","Tue","Wed","Thu","Fri","Sat"].forEach((d,i)=>{
      csv += `${d},${week.bio[i]},${week.nonbio[i]}\n`;
    });

    csv += "\nDrivers\n";
    drivers.forEach((d,i)=>{
      csv += `${d},${safeDriver[i]}\n`;
    });

    csv += "\nTruck\nCompleted,Pending,Delayed\n";
    csv += `${safeTruck[0]},${safeTruck[1]},${safeTruck[2]}\n`;

    csv += "\nResolution\nResolved,Pending\n";
    csv += `${safeRes[0]},${safeRes[1]}\n`;

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "EnviroManage_Report.csv";
    a.click();

    URL.revokeObjectURL(url);
  });

});