// --- Data ---
// Extra info used only for display (fake percentages & recommendations)
const diseaseInfo = {
  "Common cold / Flu": {
    desc: "A viral infection of the upper respiratory tract that usually causes runny nose, cough and mild fever.",
    match: 75,
    recos: [
      "Get plenty of rest",
      "Stay hydrated with water and warm liquids",
      "Use over‑the‑counter cold medications if advised",
      "Gargle with salt water for sore throat"
    ]
  },
  "Allergic rhinitis": {
    desc: "An allergy of the nose with sneezing, itching and runny nose, often triggered by dust or pollen.",
    match: 60,
    recos: [
      "Avoid known triggers like dust and smoke",
      "Use mask when outdoors in high‑pollen areas",
      "Saline nasal spray can give temporary relief"
    ]
  },
  "Gastroenteritis / Food poisoning": {
    desc: "Irritation and inflammation of the stomach and intestines causing vomiting and diarrhea.",
    match: 65,
    recos: [
      "Sip oral rehydration solution frequently",
      "Avoid oily, spicy and outside food",
      "See a doctor if there is blood in stool or high fever"
    ]
  },
  "Asthma / Cardiac or respiratory issue": {
    desc: "Shortness of breath can come from asthma or heart‑related causes and may be serious.",
    match: 50,
    recos: [
      "Avoid exertion until evaluated",
      "Use prescribed inhaler if already diagnosed with asthma",
      "Seek urgent care if breathlessness is sudden or severe"
    ]
  },
  // fallback template
  "_default": {
    desc: "This condition is suggested from your symptom pattern. Only a doctor can confirm the real diagnosis.",
    match: 50,
    recos: [
      "Note when and how symptoms started",
      "Keep a record of medicines already taken",
      "Consult a qualified doctor for proper evaluation"
    ]
  }
};

const symptomNames = [
  "Fever",
  "Cough",
  "Headache",
  "Fatigue",
  "Nausea",
  "Sore Throat",
  "Runny Nose",
  "Body Aches",
  "Chills",
  "Shortness of Breath",
  "Chest Pain",
  "Dizziness",
  "Vomiting",
  "Diarrhea",
  "Abdominal Pain",
  "Loss of Appetite",
  "Muscle Pain",
  "Joint Pain",
  "Rash",
  "Itching",
  "Sneezing",
  "Congestion",
  "Watery Eyes",
  "Ear Pain",
  "Back Pain",
  "Neck Pain",
  "Swelling",
  "Weight Loss",
  "Weight Gain",
  "Insomnia",
  "Anxiety",
  "Depression"
];


const diseaseRules = [
  { match: ["fever", "cough"], name: "Common cold / Flu (viral infection)" },
  { match: ["fever", "sore throat"], name: "Tonsillitis / Throat infection" },
  { match: ["fever", "headache"], name: "Dengue / Malaria (possible)" },
  { match: ["runny nose", "sneezing", "congestion"], name: "Allergic rhinitis" },
  { match: ["shortness of breath", "chest pain"], name: "Asthma / Cardiac or respiratory issue" },
  { match: ["chest pain", "dizziness"], name: "Possible heart / circulation problem (emergency if severe)" },
  { match: ["abdominal pain", "diarrhea"], name: "Gastroenteritis / Food poisoning" },
  { match: ["vomiting", "diarrhea"], name: "Stomach infection / Food poisoning" },
  { match: ["joint pain", "swelling"], name: "Arthritis / Joint inflammation" },
  { match: ["rash", "itching"], name: "Allergic skin reaction / Dermatitis" },
  { match: ["back pain", "neck pain"], name: "Musculoskeletal / Spine posture issue" },
  { match: ["weight loss", "fatigue"], name: "Chronic infection / Thyroid or metabolic issue (possible)" },
  { match: ["insomnia", "anxiety"], name: "Stress / Anxiety related problem" },
  { match: ["depression", "fatigue"], name: "Depressive disorder (needs mental health evaluation)" },
  // fallback single‑symptom examples:
  { match: ["ear pain"], name: "Ear infection" },
  { match: ["watery eyes"], name: "Eye allergy / Conjunctivitis" }
];


const demoHospitals = [
  { name: "City General Hospital", distance: "1.4 km", status: "Open 24/7", department: "Emergency / General Medicine" },
  { name: "Sunrise Multi‑Speciality Hospital", distance: "2.1 km", status: "Open", department: "General Medicine, Pediatrics" },
  { name: "Green Valley Clinic", distance: "3.3 km", status: "Closes at 9 PM", department: "Family Medicine" },
  { name: "Metro Heart & Lung Institute", distance: "4.0 km", status: "Open 24/7", department: "Cardiology, Pulmonology" },
  { name: "LifeCare Children Hospital", distance: "4.8 km", status: "Open", department: "Pediatrics" },
  { name: "Prime Ortho & Trauma Center", distance: "5.2 km", status: "Emergency care", department: "Orthopedics, Trauma" },
  { name: "Mother & Child Women’s Hospital", distance: "6.0 km", status: "Open", department: "Gynecology, Obstetrics" },
  { name: "NeuroCare Brain & Spine Hospital", distance: "6.7 km", status: "Open", department: "Neurology, Neurosurgery" },
  { name: "Regional Cancer Institute", distance: "7.5 km", status: "Open", department: "Oncology" },
  { name: "Hope Mental Health Center", distance: "8.2 km", status: "Open", department: "Psychiatry, Psychology" }
];
// Maps single symptoms to example diseases (NOT real diagnosis).
const symptomDiseaseMap = {
  "fever": [
    "Common cold / Flu",
    "Viral infection",
    "Typhoid (possible)",
    "Malaria (possible)"
  ],
  "cough": [
    "Common cold",
    "Acute bronchitis",
    "Asthma",
    "Pneumonia (possible)"
  ],
  "headache": [
    "Tension headache",
    "Migraine",
    "Sinusitis",
    "Dehydration"
  ],
  "fatigue": [
    "Anemia",
    "Thyroid disorder",
    "Stress / Sleep deprivation",
    "Chronic infection (possible)"
  ],
  "nausea": [
    "Gastroenteritis",
    "Food poisoning",
    "Early pregnancy",
    "Migraine"
  ],
  "sore throat": [
    "Viral pharyngitis",
    "Tonsillitis",
    "Common cold"
  ],
  "runny nose": [
    "Common cold",
    "Allergic rhinitis",
    "Sinusitis"
  ],
  "body aches": [
    "Viral fever / Flu",
    "Dengue (possible)",
    "Over‑exertion"
  ],
  "chills": [
    "Viral infection",
    "Malaria (possible)",
    "Flu"
  ],
  "shortness of breath": [
    "Asthma",
    "Pneumonia",
    "Heart failure (possible emergency)"
  ],
  "chest pain": [
    "Muscle strain",
    "Heart attack (emergency)",
    "Acid reflux / GERD"
  ],
  "dizziness": [
    "Low blood pressure",
    "Dehydration",
    "Inner ear problem (vertigo)"
  ],
  "vomiting": [
    "Gastroenteritis",
    "Food poisoning",
    "Migraine"
  ],
  "diarrhea": [
    "Gastroenteritis",
    "Food poisoning",
    "Irritable bowel syndrome"
  ],
  "abdominal pain": [
    "Gastritis / Acidity",
    "Gastroenteritis",
    "Appendicitis (if severe, right‑side pain)"
  ],
  "loss of appetite": [
    "Viral infection",
    "Stomach infection",
    "Depression / Stress"
  ],
  "muscle pain": [
    "Flu",
    "Over‑exertion",
    "Viral fever"
  ],
  "joint pain": [
    "Arthritis",
    "Dengue (possible)",
    "Injury / Strain"
  ],
  "rash": [
    "Allergic reaction",
    "Viral rash",
    "Eczema / Dermatitis"
  ],
  "itching": [
    "Skin allergy",
    "Fungal infection",
    "Eczema"
  ],
  "sneezing": [
    "Allergic rhinitis",
    "Common cold"
  ],
  "congestion": [
    "Sinusitis",
    "Common cold",
    "Allergy"
  ],
  "watery eyes": [
    "Eye allergy",
    "Conjunctivitis",
    "Common cold"
  ],
  "ear pain": [
    "Ear infection (otitis media)",
    "Wax impaction"
  ],
  "back pain": [
    "Muscle strain",
    "Poor posture",
    "Slip disc (if radiating to legs)"
  ],
  "neck pain": [
    "Muscle strain",
    "Cervical spondylosis",
    "Meningitis (if with fever & stiffness)"
  ],
  "swelling": [
    "Injury / Trauma",
    "Joint inflammation",
    "Allergic reaction"
  ],
  "weight loss": [
    "Hyperthyroidism",
    "Chronic infection",
    "Diabetes / Cancer (possible)"
  ],
  "weight gain": [
    "Hypothyroidism",
    "Lifestyle / Diet related",
    "Fluid retention"
  ],
  "insomnia": [
    "Stress / Anxiety",
    "Depression",
    "Caffeine / Screen overuse"
  ],
  "anxiety": [
    "Generalized anxiety disorder",
    "Panic disorder",
    "Thyroid problem (possible)"
  ],
  "depression": [
    "Major depressive disorder",
    "Bipolar disorder (depressive phase)"
  ]
};



const demoMedications = [
  {
    for: ["fever", "body aches", "headache"],
    name: "Paracetamol (acetaminophen)",
    note: "Used for fever and mild pain. Always follow doctor advice and recommended dose."
  },
  {
    for: ["cough", "sore throat"],
    name: "Cough syrup / lozenges",
    note: "For cough and throat irritation. Type depends on dry or wet cough; consult pharmacist or doctor."
  },
  {
    for: ["runny nose", "sneezing", "congestion"],
    name: "Antihistamine",
    note: "Used in allergic cold. May cause drowsiness; use only if doctor recommends."
  },
  {
    for: ["vomiting", "nausea"],
    name: "Oral rehydration solution (ORS)",
    note: "Prevents dehydration; sip small amounts frequently. See doctor if vomiting is severe or continuous."
  },
  {
    for: ["diarrhea"],
    name: "ORS + zinc supplements",
    note: "Commonly advised in diarrhea along with medical review. Avoid self‑starting antibiotics."
  },
  {
    for: ["abdominal pain"],
    name: "Antacid / acid‑reducing medicine",
    note: "For acidity‑related pain only. If severe or with fever, seek urgent care."
  },
  {
    for: ["rash", "itching"],
    name: "Topical anti‑itch cream",
    note: "For mild skin allergy. Do not use on infected or open skin without doctor advice."
  },
  {
    for: ["joint pain", "muscle pain", "back pain"],
    name: "Pain‑relief gel + Paracetamol",
    note: "For mild musculoskeletal pain. Rest and physiotherapy may also be needed."
  },
  {
    for: ["insomnia", "anxiety"],
    name: "Relaxation techniques / counseling",
    note: "Avoid taking sleeping tablets without prescription; consult mental health professional."
  },
  {
    for: ["depression"],
    name: "Psychiatric evaluation required",
    note: "Only a qualified psychiatrist can decide medicines for depression."
  }
];

const demoAppointments = [
  { doctor: "Dr. Smith (Physician)", time: "Tomorrow, 10:30 AM" },
  { doctor: "Dr. Lee (Cardiologist)", time: "Monday, 4:00 PM" }
];

const demoReports = [
  { title: "Blood Test Report", date: "10 Oct 2025" },
  { title: "ECG Report", date: "01 Nov 2025" }
];

// --- State ---
let selectedSymptoms = new Set();
let history = JSON.parse(localStorage.getItem("symptomHistory") || "[]");

// --- Helpers ---

function $(selector) {
  return document.querySelector(selector);
}

function $all(selector) {
  return document.querySelectorAll(selector);
}

// --- Init ---

document.addEventListener("DOMContentLoaded", () => {
  renderSymptoms();
  bindSidebarNavigation();
  bindButtons();
  renderHospitals();
  renderMedications();
  renderAppointments();
  renderReports();
  renderHistory();
});

// --- Rendering ---

function renderSymptoms() {
  const container = $("#symptomList");
  container.innerHTML = "";
  symptomNames.forEach((name) => {
    const chip = document.createElement("button");
    chip.className = "chip";
    chip.textContent = name;
    chip.dataset.value = name.toLowerCase();
    chip.addEventListener("click", () => toggleSymptom(chip));
    container.appendChild(chip);
  });
}

function renderHospitals() {
  const wrap = $("#hospitalList");
  wrap.innerHTML = "";
  demoHospitals.forEach((h) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <div class="list-item-header">
        <strong>${h.name}</strong>
        <span class="badge green">${h.distance}</span>
      </div>
      <p>${h.status}</p>
    `;
    wrap.appendChild(item);
  });
}

function renderMedications() {
  const wrap = $("#medicationsList");
  wrap.innerHTML = "";
  demoMedications.forEach((m) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `<strong>${m.name}</strong><p>${m.note}</p>`;
    wrap.appendChild(item);
  });
}

function renderAppointments() {
  const wrap = $("#appointmentsList");
  wrap.innerHTML = "";
  demoAppointments.forEach((a) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `<strong>${a.doctor}</strong><p>${a.time}</p>`;
    wrap.appendChild(item);
  });
}

function renderReports() {
  const wrap = $("#reportsList");
  wrap.innerHTML = "";
  demoReports.forEach((r) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `<div class="list-item-header">
        <strong>${r.title}</strong>
        <span class="badge">${r.date}</span>
      </div>`;
    wrap.appendChild(item);
  });
}

function renderHistory() {
  const wrap = $("#historyList");
  wrap.innerHTML = "";
  if (!history.length) {
    wrap.innerHTML = `<p class="muted">No analyses yet.</p>`;
    return;
  }
  history.forEach((h) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <div class="list-item-header">
        <strong>${h.type}</strong>
        <span class="badge">${h.time}</span>
      </div>
      <p>Symptoms: ${h.symptoms.join(", ") || "None"}</p>
      <p>Result: ${h.result}</p>
    `;
    wrap.appendChild(item);
  });
}

// --- Symptom logic ---

function toggleSymptom(chip) {
  const value = chip.dataset.value;
  if (selectedSymptoms.has(value)) {
    selectedSymptoms.delete(value);
    chip.classList.remove("selected");
  } else {
    selectedSymptoms.add(value);
    chip.classList.add("selected");
  }
  $("#symptomCount").textContent = selectedSymptoms.size;
}
function buildDiseaseCard(name) {
  const info = diseaseInfo[name] || diseaseInfo["_default"];
  return `
    <div class="analysis-card">
      <div class="analysis-header">
        <div class="analysis-title">${name}</div>
        <div class="analysis-match">
          ${info.match}%<span>Match</span>
        </div>
      </div>
      <p class="analysis-desc">${info.desc}</p>
      <div class="analysis-reco-box">
        <h5>Recommendations:</h5>
        <ul>
          ${info.recos.map(r => `<li>${r}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;
}


function analyzeSymptoms(emergencyMode = false) {
  const symptoms = Array.from(selectedSymptoms);
  const resultBox = document.getElementById("analysisResult"); // ensure this id exists

  if (!symptoms.length) {
    resultBox.innerHTML = `
      <div class="card">Please select at least one symptom before analyzing.</div>
    `;
    return;
  }

  const lower = symptoms.map(s => s.toLowerCase());

  // combination diseases
  const comboMatches = diseaseRules
    .filter(rule => rule.match.every(m => lower.includes(m)))
    .map(r => r.name);

  // individual diseases
  const individualRows = symptoms.map(sym => {
    const key = sym.toLowerCase();
    return {
      symptom: sym,
      diseases: (symptomDiseaseMap[key] || [])
    };
  });

    let html = `<div class="analysis-wrapper">`;

  // 1) Combination box title
  html += `<div class="analysis-section-title">Combination‑based results</div>`;
  if (comboMatches.length) {
    comboMatches.forEach(d => {
      html += buildDiseaseCard(d);
    });
  } else {
    html += `<div class="card">No specific combination rule matched for this selection.</div>`;
  }

  // 2) Individual box title
  html += `<div class="analysis-section-title" style="margin-top:10px;">
            Individual symptom‑based results
          </div>`;
  individualRows.forEach(row => {
    if (!row.diseases.length) return;
    row.diseases.forEach(d => {
      // show symptom name + disease, each in its own card
      html += buildDiseaseCard(`${row.symptom} – ${d}`);
    });
  });

  html += `
    <p style="margin-top:8px;font-size:12px;color:#6b7280;">
      This is only an educational example, not a medical diagnosis.
      Always consult a qualified doctor for proper evaluation.
    </p>
  `;

  if (emergencyMode) {
    html += `
      <p style="margin-top:6px;color:#b91c1c;font-weight:600;">
        Emergency mode: severe chest pain, breathing difficulty, confusion
        or fainting needs immediate emergency services.
      </p>
    `;
  }

  html += `</div>`; // close analysis-wrapper
  document.getElementById("analysisResult").innerHTML = html;


  const resultSummary = comboMatches.length
    ? `Combination: ${comboMatches.join(", ")}`
    : "No combination match; see cards above.";

  history.unshift({
    time: new Date().toLocaleString(),
    symptoms,
    result: resultSummary,
    type: emergencyMode ? "Emergency Check" : "Symptom Analysis"
  });
  history = history.slice(0, 20);
  localStorage.setItem("symptomHistory", JSON.stringify(history));
  renderHistory();
}

// --- Navigation & buttons ---

function bindSidebarNavigation() {
  $all(".menu-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      $all(".menu-item").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const targetId = btn.dataset.target;
      $all(".page").forEach((p) => p.classList.remove("active"));
      document.getElementById(targetId).classList.add("active");
    });
  });
}

function bindButtons() {
  $("#analyzeBtn").addEventListener("click", () => analyzeSymptoms(false));
  $("#emergencyBtn").addEventListener("click", () => analyzeSymptoms(true));

  $("#detectLocationBtn").addEventListener("click", () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => {
        alert("Location detected (demo). Showing sample hospitals.");
      },
      () => {
        alert("Unable to get location; showing sample hospitals.");
      }
    );
  });

  $("#clearHistoryBtn").addEventListener("click", () => {
    if (!confirm("Clear all history?")) return;
    history = [];
    localStorage.removeItem("symptomHistory");
    renderHistory();
  });

  // Global search filters symptom chips
  $("#globalSearch").addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase();
    $all(".chip").forEach((chip) => {
      const txt = chip.dataset.value;
      chip.style.display = txt.includes(q) ? "inline-flex" : "none";
    });
  });
}
