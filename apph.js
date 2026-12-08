const HOSPITALS_BY_CITY = {
  Mysore: [
    { name: "K.R. Hospital (Krishna Rajendra)", type: "Government", area: "Irwin Road, Mysore", dist: "1.2 km", wait: "15 mins" },
    { name: "Cheluvamba Government Hospital", type: "Government", area: "Sayyaji Rao Rd, Mysore", dist: "1.5 km", wait: "12 mins" },
    { name: "PKTB & CD Government Hospital", type: "Government", area: "KRS Road, Mysore", dist: "3.4 km", wait: "10 mins" },
    { name: "Apollo BGS Hospitals", type: "Private", area: "Kuvempunagar, Mysore", dist: "2.8 km", wait: "18 mins" },
    { name: "Manipal Hospital Mysore", type: "Private", area: "Ring Road, Bannimantap", dist: "4.1 km", wait: "14 mins" },
    { name: "JSS Multi-Specialty Hospital", type: "Private", area: "MG Road, Mysore", dist: "2.1 km", wait: "20 mins" },
    { name: "Narayana Multispeciality Hospital", type: "Private", area: "Devanur, Mysore", dist: "5.0 km", wait: "11 mins" },
    { name: "Columbia Asia / Hebbal Care", type: "Private", area: "Hebbal Industrial Area", dist: "6.2 km", wait: "16 mins" },
    { name: "Kamakshi Multi-Specialty Hospital", type: "Private", area: "Kuvempunagar, Mysore", dist: "3.0 km", wait: "10 mins" },
    { name: "Brindavan Multi-Specialty Hospital", type: "Private", area: "Jayalakshmipuram, Mysore", dist: "2.6 km", wait: "13 mins" }
  ],
  Bangalore: [
    { name: "Victoria Government Hospital", type: "Government", area: "KR Market, Bangalore", dist: "1.8 km", wait: "22 mins" },
    { name: "Bowring & Lady Curzon Hospital", type: "Government", area: "Shivajinagar, Bangalore", dist: "2.4 km", wait: "19 mins" },
    { name: "KC General Government Hospital", type: "Government", area: "Malleshwaram, Bangalore", dist: "3.1 km", wait: "15 mins" },
    { name: "Manipal Hospital Old Airport Rd", type: "Private", area: "HAL Airport Rd, Bangalore", dist: "4.5 km", wait: "20 mins" },
    { name: "Apollo Hospitals Bannerghatta", type: "Private", area: "Bannerghatta Rd, Bangalore", dist: "5.2 km", wait: "17 mins" },
    { name: "Fortis Multi-Specialty Hospital", type: "Private", area: "Cunningham Rd, Bangalore", dist: "2.9 km", wait: "14 mins" },
    { name: "Narayana Health City", type: "Private", area: "Bommasandra, Bangalore", dist: "8.4 km", wait: "18 mins" },
    { name: "Aster CMI Hospital", type: "Private", area: "Hebbal, Bangalore", dist: "6.0 km", wait: "12 mins" },
    { name: "Sakra World Hospital", type: "Private", area: "Marathahalli, Bangalore", dist: "5.7 km", wait: "16 mins" },
    { name: "St. John's Medical College Hospital", type: "Private", area: "Koramangala, Bangalore", dist: "3.8 km", wait: "21 mins" }
  ],
  Nanjangud: [
    { name: "General Government Hospital Nanjangud", type: "Government", area: "Station Road, Nanjangud", dist: "0.9 km", wait: "10 mins" },
    { name: "Taluk Public Health Center", type: "Government", area: "Chamundi Street, Nanjangud", dist: "1.4 km", wait: "8 mins" },
    { name: "Srikanteshwara Multi-Specialty Care", type: "Private", area: "MG Road, Nanjangud", dist: "1.1 km", wait: "12 mins" },
    { name: "Kapila Nursing Home & Multi-Care", type: "Private", area: "Ooty Main Rd, Nanjangud", dist: "1.8 km", wait: "10 mins" },
    { name: "Cauvery Multi-Specialty Clinic", type: "Private", area: "Rastra Pathi Rd, Nanjangud", dist: "1.5 km", wait: "14 mins" },
    { name: "Arogya Seva Multi-Specialty Hospital", type: "Private", area: "Debur Road, Nanjangud", dist: "2.3 km", wait: "9 mins" }
  ],
  Dharwad: [
    { name: "District Civil Hospital Dharwad", type: "Government", area: "Civil Hospital Rd, Dharwad", dist: "1.3 km", wait: "16 mins" },
    { name: "KIMS Associated Govt Care Unit", type: "Government", area: "PB Road, Dharwad", dist: "2.5 km", wait: "14 mins" },
    { name: "SDM College of Medical Sciences", type: "Private", area: "Sattur, Dharwad", dist: "4.2 km", wait: "18 mins" },
    { name: "Spandana Multi-Specialty Hospital", type: "Private", area: "Jubilee Circle, Dharwad", dist: "1.0 km", wait: "11 mins" },
    { name: "German Multi-Specialty Hospital", type: "Private", area: "Malamaddi, Dharwad", dist: "1.9 km", wait: "13 mins" },
    { name: "Sushruta Multi-Specialty Care", type: "Private", area: "Vidyanagar, Dharwad", dist: "2.2 km", wait: "10 mins" }
  ],
  Gadag: [
    { name: "GIMS District Government Hospital", type: "Government", area: "Mallasamudra, Gadag", dist: "2.4 km", wait: "15 mins" },
    { name: "Gadag-Betageri Govt Urban Health", type: "Government", area: "Betageri, Gadag", dist: "1.5 km", wait: "10 mins" },
    { name: "Chirayu Multi-Specialty Hospital", type: "Private", area: "Station Road, Gadag", dist: "1.1 km", wait: "12 mins" },
    { name: "Bhoomreddi Multi-Specialty Care", type: "Private", area: "Hudco Colony, Gadag", dist: "1.8 km", wait: "11 mins" },
    { name: "Kappatagiri Multi-Specialty Hospital", type: "Private", area: "Pala-Badami Rd, Gadag", dist: "2.0 km", wait: "14 mins" },
    { name: "Sanjeevini Multi-Specialty Hospital", type: "Private", area: "Mulagund Naka, Gadag", dist: "1.6 km", wait: "9 mins" }
  ]
};

// 2. DISEASES & MULTI-SPECIALTY DOCTORS
const DISEASES = [
  "All Specialties",
  "Fever & Headache",
  "Skin Care & Dermatologist",
  "Cardiologist (Heart)",
  "Orthopedics (Bone & Joint)",
  "PCOD & Gynecology",
  "Gastric & Stomach Pain",
  "Eye Problem (Ophthalmology)",
  "Dental Care"
];

const DOCTORS = [
  {
    id: 1,
    name: "Dr. Rajeshwari Kulkarni",
    specialty: "General Physician",
    experience: "16 Years Experience",
    treats: ["Fever & Headache", "Gastric & Stomach Pain"],
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop",
    nextSlot: "10 mins"
  },
  {
    id: 2,
    name: "Dr. Praveen Gowda",
    specialty: "Senior Cardiologist",
    experience: "19 Years Experience",
    treats: ["Cardiologist (Heart)", "Fever & Headache"],
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop",
    nextSlot: "15 mins"
  },
  {
    id: 3,
    name: "Dr. Sneha Deshpande",
    specialty: "Dermatologist & Skin Specialist",
    experience: "11 Years Experience",
    treats: ["Skin Care & Dermatologist"],
    photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop",
    nextSlot: "10 mins"
  },
  {
    id: 4,
    name: "Dr. Manjunath Hegde",
    specialty: "Orthopedic Surgeon",
    experience: "14 Years Experience",
    treats: ["Orthopedics (Bone & Joint)"],
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop",
    nextSlot: "12 mins"
  },
  {
    id: 5,
    name: "Dr. Kavitha Murthy",
    specialty: "Gynecologist & PCOD Specialist",
    experience: "15 Years Experience",
    treats: ["PCOD & Gynecology", "Fever & Headache"],
    photo: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=200&h=200&fit=crop",
    nextSlot: "10 mins"
  },
  {
    id: 6,
    name: "Dr. Siddharth Patil",
    specialty: "Gastroenterologist",
    experience: "13 Years Experience",
    treats: ["Gastric & Stomach Pain", "Fever & Headache"],
    photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop",
    nextSlot: "14 mins"
  },
  {
    id: 7,
    name: "Dr. Ananya Rao",
    specialty: "Ophthalmologist (Eye Specialist)",
    experience: "10 Years Experience",
    treats: ["Eye Problem (Ophthalmology)", "Fever & Headache"],
    photo: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=200&h=200&fit=crop",
    nextSlot: "10 mins"
  },
  {
    id: 8,
    name: "Dr. Kiran Shetty",
    specialty: "Senior Dental Surgeon",
    experience: "12 Years Experience",
    treats: ["Dental Care"],
    photo: "https://images.unsplash.com/photo-1618498082410-b4aa22193b38?w=200&h=200&fit=crop",
    nextSlot: "10 mins"
  }
];

// 3. APPLICATION STATE
let state = {
  mobile: "",
  patient: null,
  city: "Mysore",
  hospitalType: "All",
  selectedHospital: null,
  selectedDisease: "All Specialties",
  selectedDoctor: null,
  userTokenNumber: null,
  queue: [
    { token: 1, name: "Ramesh K.", disease: "Fever & Headache", time: "10:00 AM", status: "Consulting" },
    { token: 2, name: "Lakshmi Devi", disease: "Gastric & Stomach Pain", time: "10:15 AM", status: "Booked" },
    { token: 3, name: "Suresh Babu", disease: "Cardiologist (Heart)", time: "10:30 AM", status: "Cancelled" }
  ],
  medicines: [
    { name: "Dolo 650mg (After Food)", time: "09:00" },
    { name: "Vitamin D3 Capsule", time: "14:00" }
  ]
};

// 4. NAVIGATION HANDLER
function goToStep(stepNumber) {
  if (stepNumber > 1 && !state.mobile) {
    alert("Please complete Step 1: Patient Login first.");
    return;
  }
  if (stepNumber > 2 && !state.patient) {
    alert("Please complete Step 2: Patient Details first.");
    return;
  }
  if (stepNumber > 3 && !state.selectedHospital) {
    alert("Please select a Hospital in Step 3 first.");
    return;
  }
  if (stepNumber > 4 && !state.selectedDoctor) {
    alert("Please book a Doctor in Step 4 first.");
    return;
  }

  for (let i = 1; i <= 5; i++) {
    document.getElementById(`page${i}`).classList.add("hidden");
    document.getElementById(`stepNav${i}`).classList.remove("active");
  }
  document.getElementById(`page${stepNumber}`).classList.remove("hidden");
  document.getElementById(`stepNav${stepNumber}`).classList.add("active");
}

// 5. STEP 1: LOGIN SUBMIT
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const mobile = document.getElementById("loginMobile").value.trim();
  if (mobile.length !== 10 || isNaN(mobile)) {
    alert("Please enter a valid 10-digit mobile number.");
    return;
  }
  state.mobile = mobile;
  const badge = document.getElementById("userBadge");
  badge.textContent = `📱 +91 ${mobile}`;
  badge.classList.remove("hidden");
  goToStep(2);
});

// 6. STEP 2: PATIENT DETAILS SUBMIT
document.getElementById("detailsForm").addEventListener("submit", function (e) {
  e.preventDefault();
  state.patient = {
    name: document.getElementById("patientName").value.trim(),
    age: document.getElementById("patientAge").value,
    gender: document.getElementById("patientGender").value,
    blood: document.getElementById("patientBlood").value,
    address: document.getElementById("patientAddress").value.trim()
  };
  document.getElementById("userBadge").textContent = `👤 ${state.patient.name} (+91 ${state.mobile})`;
  renderHospitals();
  goToStep(3);
});

// 7. STEP 3: CITY & HOSPITAL RENDERING
function setHospitalType(type, btnElement) {
  state.hospitalType = type;
  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
  btnElement.classList.add("active");
  renderHospitals();
}

function renderHospitals() {
  state.city = document.getElementById("citySelect").value;
  const listEl = document.getElementById("hospitalList");
  const hospitals = HOSPITALS_BY_CITY[state.city].filter(h =>
    state.hospitalType === "All" ? true : h.type === state.hospitalType
  );

  listEl.innerHTML = hospitals.map((h, idx) => `
    <div class="item-card">
      <div>
        <span class="badge ${h.type === 'Government' ? 'gov' : 'pvt'}">${h.type} Multi-Specialty</span>
        <h3 style="margin-top:0.5rem;">${h.name}</h3>
        <p style="font-size:0.88rem; color:#64748b;">📍 ${h.area} (${h.dist} away)</p>
        <p style="font-size:0.88rem; color:#0f766e; font-weight:600; margin-top:0.3rem;">⏱ Current Queue Wait: ~${h.wait}</p>
      </div>
      <button class="btn-primary" onclick="selectHospital('${h.name.replace(/'/g, "\\'")}', '${h.type}', '${h.area}')">
        Select Hospital →
      </button>
    </div>
  `).join("");
}

function selectHospital(name, type, area) {
  state.selectedHospital = { name, type, area };
  document.getElementById("selectedHospitalBanner").innerHTML =
    `🏥 Selected Hospital: <strong>${name}</strong> (${type}) — ${area}, ${state.city}`;
  renderDiseaseChips();
  renderDoctors();
  goToStep(4);
}

// 8. STEP 4: DISEASES & DOCTORS RENDERING
function renderDiseaseChips() {
  const chipContainer = document.getElementById("diseaseChips");
  chipContainer.innerHTML = DISEASES.map(disease => `
    <button type="button" class="chip ${state.selectedDisease === disease ? 'active' : ''}"
      onclick="selectDisease('${disease}')">${disease}</button>
  `).join("");
}

function selectDisease(disease) {
  state.selectedDisease = disease;
  renderDiseaseChips();
  renderDoctors();
}

function renderDoctors() {
  const docContainer = document.getElementById("doctorList");
  const filteredDocs = DOCTORS.filter(doc =>
    state.selectedDisease === "All Specialties" ? true : doc.treats.includes(state.selectedDisease)
  );

  docContainer.innerHTML = filteredDocs.map(doc => `
    <div class="item-card">
      <div class="doc-header">
        <img src="${doc.photo}" alt="${doc.name}" class="doc-photo" />
        <div>
          <h3>${doc.name}</h3>
          <div class="doc-exp">⭐ ${doc.experience}</div>
          <small>${doc.specialty}</small>
        </div>
      </div>
      <p class="doc-treats"><strong>Treats:</strong> ${doc.treats.join(", ")}</p>
      <p style="font-size:0.85rem; color:#0284c7;">📲 10-Min Alert Window: Next slot in ${doc.nextSlot}</p>
      <button class="btn-primary" onclick="bookAppointment(${doc.id})">Book Appointment &amp; Get Token</button>
    </div>
  `).join("");
}

// 9. STEP 5: BOOKING, LIVE QUEUE & CANCELLATION
function bookAppointment(doctorId) {
  const doc = DOCTORS.find(d => d.id === doctorId);
  state.selectedDoctor = doc;

  // Remove any previous active token by this user if re-booking
  state.queue = state.queue.filter(item => !item.isCurrentUser);

  const nextToken = state.queue.length + 1;
  state.userTokenNumber = nextToken;

  const diseaseLabel = state.selectedDisease === "All Specialties" ? doc.treats[0] : state.selectedDisease;

  state.queue.push({
    token: nextToken,
    name: state.patient.name,
    disease: diseaseLabel,
    time: "10:45 AM",
    status: "Booked",
    isCurrentUser: true
  });

  renderConfirmation(false);
  renderQueueTable();
  renderMedicines();
  goToStep(5);
}

function renderConfirmation(isCancelled) {
  const box = document.getElementById("bookingConfirmation");
  if (!isCancelled) {
    box.classList.remove("cancelled-state");
    box.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
        <div>
          <span style="color:#16a34a; font-weight:800;">✅ APPOINTMENT BOOKING SUCCESSFUL!</span>
          <h3>${state.selectedDoctor.name} (${state.selectedHospital.name})</h3>
          <p>Patient: <strong>${state.patient.name}</strong> | Condition: <strong>${state.selectedDisease}</strong></p>
          <p style="color:#0284c7; font-weight:600; margin-top:0.3rem;">
            📲 Alert sent to +91 ${state.mobile}: "Please arrive at ${state.selectedHospital.name} within 10 minutes of your turn (10:35 AM) for instant checkup."
          </p>
        </div>
        <div style="text-align:center;">
          <small>YOUR TOKEN NUMBER</small>
          <div class="token-big">#${state.userTokenNumber}</div>
          <button class="btn-danger" onclick="cancelAppointment()">Cancel Booking</button>
        </div>
      </div>
    `;
  } else {
    box.classList.add("cancelled-state");
    box.innerHTML = `
      <h3 style="color:#dc2626;">❌ Appointment Cancelled (Token #${state.userTokenNumber})</h3>
      <p>Your token has been marked as <strong>Cancelled</strong> in the live hospital queue.</p>
      <button class="btn-primary" style="margin-top:0.75rem;" onclick="bookAppointment(${state.selectedDoctor.id})">
        Re-Book Appointment
      </button>
    `;
  }
}

function cancelAppointment() {
  const entry = state.queue.find(q => q.token === state.userTokenNumber);
  if (entry) {
    entry.status = "Cancelled";
  }
  renderConfirmation(true);
  renderQueueTable();
}

function renderQueueTable() {
  const tbody = document.getElementById("queueTableBody");
  tbody.innerHTML = state.queue.map(row => {
    let statusClass = "status-booked";
    if (row.status === "Cancelled") statusClass = "status-cancelled";
    if (row.status === "Consulting") statusClass = "status-consulting";

    return `
      <tr style="${row.isCurrentUser ? 'background:#f0fdfa; font-weight:600;' : ''}">
        <td><strong>#${row.token}</strong></td>
        <td>${row.name} ${row.isCurrentUser ? '(You)' : ''}</td>
        <td>${row.disease}</td>
        <td>${row.time}</td>
        <td class="${statusClass}">${row.status}</td>
      </tr>
    `;
  }).join("");
}

// 10. MEDICINE REMINDER
function renderMedicines() {
  const list = document.getElementById("medList");
  list.innerHTML = state.medicines.map((m, i) => `
    <li>
      <span>💊 <strong>${m.name}</strong> — ⏰ ${m.time}</span>
      <button type="button" style="background:none; border:none; color:#dc2626; cursor:pointer; font-weight:700;"
        onclick="removeMedicine(${i})">✕</button>
    </li>
  `).join("");
}

function addMedicine() {
  const nameInput = document.getElementById("medName");
  const timeInput = document.getElementById("medTime");
  if (!nameInput.value.trim()) return;

  state.medicines.push({ name: nameInput.value.trim(), time: timeInput.value });
  nameInput.value = "";
  renderMedicines();
}

function removeMedicine(index) {
  state.medicines.splice(index, 1);
  renderMedicines();
}

// 11. EMERGENCY AMBULANCE & GPS TRACKER
function showEmergencyModal() {
  document.getElementById("emergencyModal").classList.remove("hidden");
}

function closeEmergencyModal() {
  document.getElementById("emergencyModal").classList.add("hidden");
}

function dispatchAmbulance() {
  const statusBox = document.getElementById("ambulanceStatus");
  const details = document.getElementById("ambDetails");
  const coords = document.getElementById("gpsCoords");
  const icon = document.getElementById("ambulanceIcon");

  statusBox.classList.remove("hidden");
  const nearestHosp = HOSPITALS_BY_CITY[state.city][0].name;

  details.innerHTML = `Nearest Hospital: <strong>${nearestHosp} (${state.city})</strong><br/>
    ETA to Patient Location: <strong>6 Minutes</strong> | Emergency Doctor alerted for immediate treatment.`;

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        coords.textContent = `Live Patient GPS: Lat ${pos.coords.latitude.toFixed(4)}, Lng ${pos.coords.longitude.toFixed(4)} • Tracking Active`;
      },
      () => {
        coords.textContent = `Live GPS Locked (${state.city} Zone): Lat 12.2958, Lng 76.6394 • Tracking Active`;
      }
    );
  }

  setTimeout(() => {
    icon.style.transform = "translateX(60px)";
  }, 400);
}
function calculateWaitingTime() {

    let current = Number(
        document.getElementById("currentToken").value
    );

    let yours = Number(
        document.getElementById("yourToken").value
    );

    let time = Number(
        document.getElementById("consultTime").value
    );

    if (current <= 0 || yours <= 0 || time <= 0 ||
        yours < current) {
        document.getElementById("result").innerText =
            "Please enter valid token details.";
        return;
    }

    let patientsAhead = yours - current;

    let waitingTime = patientsAhead * time;

    document.getElementById("result").innerText =
        "Estimated Waiting Time: " +
        waitingTime + " minutes";
}