
const $ = id => document.getElementById(id);

const districts = [
  "Bagalkote","Ballari","Belagavi","Bengaluru Rural",
  "Bengaluru South","Bengaluru Urban","Bidar","Chamarajanagar",
  "Chikkaballapura","Chikkamagaluru","Chitradurga",
  "Dakshina Kannada","Davanagere","Dharwad","Gadag",
  "Hassan","Haveri","Kalaburagi","Kodagu","Kolar","Koppal",
  "Mandya","Mysuru","Raichur","Shivamogga","Tumakuru",
  "Udupi","Uttara Kannada","Vijayanagara","Vijayapura","Yadgir"
];

const taluks = {
  Mysuru:["Mysuru","Nanjangud","Hunsur","T. Narasipura","H.D. Kote","K.R. Nagar","Periyapatna"],
  Bengaluru:["Bengaluru North","Bengaluru South","Anekal","Yelahanka"],
  Kalaburagi:["Kalaburagi","Afzalpur","Aland","Chincholi","Chittapur","Jevargi","Sedam"],
  Mandya:["Mandya","Maddur","Malavalli","Pandavapura","Srirangapatna","Nagamangala"],
  Hassan:["Hassan","Arsikere","Belur","Channarayapatna","Holenarasipura","Sakleshpur"],
  Tumakuru:["Tumakuru","Tiptur","Gubbi","Kunigal","Sira","Madhugiri"],
  Kodagu:["Madikeri","Somwarpet","Virajpet"],
  Dakshina:["Mangaluru","Bantwal","Puttur","Belthangady","Sullia"]
};

const doctors = [
  {name:"Dr. Ananya Rao",dept:"General Medicine",exp:"8 years",days:"Mon–Sat",time:["09:00 AM","10:00 AM","11:00 AM","02:00 PM"],photo:"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600"},
  {name:"Dr. Rahul Sharma",dept:"General Medicine",exp:"12 years",days:"Mon–Fri",time:["09:30 AM","11:30 AM","03:00 PM"],photo:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600"},
  {name:"Dr. Meera Nair",dept:"Cardiology",exp:"10 years",days:"Mon–Sat",time:["10:00 AM","12:00 PM","04:00 PM"],photo:"https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600"},
  {name:"Dr. Arjun Rao",dept:"Cardiology",exp:"15 years",days:"Mon–Fri",time:["09:00 AM","01:00 PM"],photo:"https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600"},
  {name:"Dr. Kavya Shetty",dept:"Orthopedics",exp:"9 years",days:"Mon–Sat",time:["09:00 AM","11:00 AM","02:00 PM"],photo:"https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600"},
  {name:"Dr. Vivek Kumar",dept:"Dermatology",exp:"7 years",days:"Tue–Sun",time:["10:00 AM","12:00 PM","03:00 PM"],photo:"https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600"},
  {name:"Dr. Pooja Rao",dept:"Pediatrics",exp:"11 years",days:"Mon–Sat",time:["09:00 AM","12:00 PM","04:00 PM"],photo:"https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600"},
  {name:"Dr. Nikhil Bhat",dept:"Neurology",exp:"13 years",days:"Mon–Fri",time:["10:00 AM","01:00 PM"],photo:"https://images.unsplash.com/photo-1622902046580-2b47f47f5471?w=600"},
  {name:"Dr. Divya Kumar",dept:"Gynecology",exp:"10 years",days:"Mon–Sat",time:["09:30 AM","11:30 AM","02:30 PM"],photo:"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600"},
  {name:"Dr. Sandeep Rao",dept:"ENT",exp:"8 years",days:"Mon–Sat",time:["09:00 AM","12:00 PM","03:00 PM"],photo:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600"}
];

const read = key => JSON.parse(localStorage.getItem(key) || "null");
const save = (key,value) => localStorage.setItem(key,JSON.stringify(value));

let currentPatient = read("qklinik_patient");
let appointment = read("qklinik_appointment");

function showDashboard() {
  if (!currentPatient) return;
  $("login").classList.add("hidden");
  $("registerPanel").classList.add("hidden");
  $("dashboard").classList.remove("hidden");
  $("patientName").textContent = currentPatient.name;
  $("reminderPhone").value = currentPatient.phone || "";
  renderQueue();
}

function showDoctors() {
  $("doctorCards").innerHTML = doctors.map(d => `
    <article class="doctor-card">
      <img src="${d.photo}" alt="Sample doctor profile" loading="lazy">
      <div class="doctor-info">
        <h3>${d.name}</h3>
        <p class="tag">${d.dept}</p>
        <p>Experience: ${d.exp}</p>
        <p>Availability: ${d.days}</p>
      </div>
    </article>`).join("");
}

function loadDistricts() {
  $("district").innerHTML =
    '<option value="">Select district</option>' +
    districts.map(d => `<option>${d}</option>`).join("");
}

$("district").addEventListener("change", () => {
  const selected = $("district").value;
  const list = taluks[selected] || ["Main Taluk","Other Taluk"];
  $("taluk").innerHTML =
    '<option value="">Select taluk</option>' +
    list.map(t => `<option>${t}</option>`).join("");
});

$("showRegister").addEventListener("click", () => {
  $("registerPanel").classList.remove("hidden");
  $("registerPanel").scrollIntoView({behavior:"smooth"});
});

$("registerForm").addEventListener("submit", event => {
  event.preventDefault();

  const patient = {
    name:$("regName").value.trim(),
    age:$("regAge").value,
    phone:$("regPhone").value,
    password:$("regPassword").value,
    gender:$("regGender").value,
    address:$("regAddress").value.trim(),
    district:$("district").value,
    taluk:$("taluk").value,
    village:$("village").value.trim()
  };

  if (!patient.district || !patient.taluk) {
    alert("Please select your district and taluk.");
    return;
  }

  // Demo only: do not use real passwords or sensitive patient data here.
  save("qklinik_patient",patient);
  currentPatient = patient;
  alert("Registration successful! Welcome to QKlinik.");
  showDashboard();
});

$("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  const saved = read("qklinik_patient");

  if (!saved ||
      saved.name.toLowerCase() !== $("loginName").value.trim().toLowerCase() ||
      saved.password !== $("loginPassword").value) {
    alert("Patient account not found or password is incorrect. Please register or try again.");
    return;
  }

  currentPatient = saved;
  showDashboard();
});

$("logoutBtn").addEventListener("click", () => {
  currentPatient = null;
  $("dashboard").classList.add("hidden");
  $("login").classList.remove("hidden");
  $("loginForm").reset();
  window.location.hash = "login";
});

$("department").addEventListener("change", () => {
  const dept = $("department").value;
  const matches = doctors.filter(d => d.dept === dept);
  $("doctor").innerHTML = '<option value="">Select doctor</option>' +
    matches.map(d => `<option value="${d.name}">${d.name} — ${d.exp}</option>`).join("");
  $("slot").innerHTML = '<option value="">Select doctor first</option>';
});

$("doctor").addEventListener("change", () => {
  const selected = doctors.find(d => d.name === $("doctor").value);
  $("slot").innerHTML = '<option value="">Select time</option>' +
    (selected ? selected.time.map(t => `<option>${t}</option>`).join("") : "");
});

function renderQueue() {
  const area = $("queueDetails");
  if (!appointment || appointment.status !== "Booked") {
    area.innerHTML = "<p>No active appointment. Book an appointment to receive your token.</p>";
    $("cancelBtn").classList.add("hidden");
    return;
  }

  area.innerHTML = `
    <div class="success-box">
      <h3>Appointment confirmed</h3>
      <h2>${appointment.token}</h2>
      <p><b>Doctor:</b> ${appointment.doctor}</p>
      <p><b>Hospital:</b> ${appointment.hospital}</p>
      <p><b>Date:</b> ${appointment.date}</p>
      <p><b>Time:</b> ${appointment.slot}</p>
      <p><b>Estimated queue position:</b> ${appointment.position}</p>
      <p><b>Room number:</b> ${appointment.room}</p>
      <p><b>Status:</b> ${appointment.status}</p>
      <p>Arrive before your appointment time and confirm your room with hospital staff.</p>
    </div>`;
  $("cancelBtn").classList.remove("hidden");
}

$("appointmentForm").addEventListener("submit", event => {
  event.preventDefault();

  if (!currentPatient) {
    alert("Please login or register before booking.");
    $("login").scrollIntoView({behavior:"smooth"});
    return;
  }

  const date = $("appointmentDate").value;
  const selectedDate = new Date(date + "T00:00:00");
  const today = new Date();
  today.setHours(0,0,0,0);

  if (selectedDate < today) {
    alert("Please choose today or a future date.");
    return;
  }

  const doctor = doctors.find(d => d.name === $("doctor").value);
  if (!doctor) {
    alert("Please select a doctor.");
    return;
  }

  appointment = {
    token:"QK" + Date.now().toString().slice(-7),
    patient:currentPatient.name,
    doctor:doctor.name,
    hospital:$("hospital").value,
    department:$("department").value,
    symptoms:$("symptoms").value,
    duration:$("duration").value,
    date,
    slot:$("slot").value,
    phone:$("reminderPhone").value,
    position:1,
    room:Math.floor(Math.random()*100)+1,
    status:"Booked"
  };

  save("qklinik_appointment",appointment);
  renderQueue();

  $("bookingResult").classList.remove("hidden");
  $("bookingResult").innerHTML =
    `<b>Appointment booked successfully!</b><br>
     Your digital token is <b>${appointment.token}</b>.
     Your room number is ${appointment.room}.`;

  alert("Appointment confirmed! Your token is " + appointment.token);
  $("queue").scrollIntoView({behavior:"smooth"});
  notifyUser("QKlinik appointment booked", "Your token is " + appointment.token);
});

$("cancelBtn").addEventListener("click", () => {
  if (!appointment || !confirm("Are you sure you want to cancel this appointment?")) return;

  appointment.status = "Cancelled";
  save("qklinik_appointment",appointment);
  renderQueue();
  alert("Your appointment has been cancelled.");
});

function notifyUser(title,message) {
  // Browser notification only. This does not send an SMS.
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(title,{body:message});
  }
}

if ("Notification" in window && Notification.permission === "default") {
  Notification.requestPermission();
}

$("reminderForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!currentPatient) {
    alert("Please login first.");
    return;
  }

  const item = {
    medicine:$("medicineName").value.trim(),
    time:$("medicineTime").value
  };

  const reminders = read("qklinik_reminders") || [];
  reminders.push(item);
  save("qklinik_reminders",reminders);
  renderReminders();
  $("reminderForm").reset();
  alert("Reminder saved. Follow only the treating doctor's prescription.");
});

function renderReminders() {
  const reminders = read("qklinik_reminders") || [];
  $("medicineList").innerHTML = reminders.length
    ? reminders.map(r => `<p class="success-box"><b>${r.medicine}</b><br>Reminder: ${new Date(r.time).toLocaleString()}</p>`).join("")
    : "<p>No doctor instructions added yet.</p>";
}

$("locationBtn").addEventListener("click", () => {
  const status = $("locationStatus");
  if (!navigator.geolocation) {
    status.textContent = "Location services are not supported by this browser.";
    return;
  }

  status.textContent = "Requesting your location...";
  navigator.geolocation.getCurrentPosition(
    position => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      status.textContent = "Location found. Opening nearby hospitals in Maps.";
      window.open(
        `https://www.google.com/maps/search/hospitals/@${lat},${lon},14z`,
        "_blank"
      );
    },
    () => {
      status.textContent = "Location permission was not granted. You can search by city instead.";
    },
    {enableHighAccuracy:true,timeout:10000}
  );
});

$("cityMapBtn").addEventListener("click", () => {
  const city = $("citySearch").value;
  window.open(
    "https://www.google.com/maps/search/hospitals+in+" + encodeURIComponent(city),
    "_blank"
  );
});

// Prevent booking a date in the past.
const dateInput = $("appointmentDate");
dateInput.min = new Date().toISOString().split("T")[0];

loadDistricts();
showDoctors();
renderReminders();
if (currentPatient) showDashboard();
if (appointment) renderQueue();
