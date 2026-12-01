/* ==========================================================================
   OUST CAMPUS EVENTS PORTAL — REALISTIC QR & INTERACTIVE STATE ENGINE (v5)
   ========================================================================== */

const STORAGE_KEY = 'oust_campus_portal_v5_db';

const DEFAULT_DB = {
  events: [
    {
      id: 1,
      title: 'Tech Innovation Workshop',
      category: 'Technology',
      date: '2026-12-10',
      monthShort: 'DEC',
      dayNum: '10',
      time: '10:00 AM',
      location: 'Main Hall',
      capacity: 150,
      registeredCount: 120,
      imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=640&q=80',
      desc: 'Hands-on workshop exploring modern software engineering, cloud deployment, and smart campus solutions.'
    },
    {
      id: 2,
      title: 'AI & Machine Learning Seminar',
      category: 'AI',
      date: '2026-12-12',
      monthShort: 'DEC',
      dayNum: '12',
      time: '01:00 PM',
      location: 'Online',
      capacity: 150,
      registeredCount: 95,
      imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=640&q=80',
      desc: 'Deep dive into neural networks, generative AI models, and applied machine learning in healthcare and industry.'
    },
    {
      id: 3,
      title: 'Coding Hackathon',
      category: 'Competitions',
      date: '2026-12-15',
      monthShort: 'DEC',
      dayNum: '15',
      time: '09:00 AM',
      location: 'Lab B1',
      capacity: 100,
      registeredCount: 75,
      imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=640&q=80',
      desc: '8-hour team programming challenge solving real-world university automation and algorithmic problems.'
    },
    {
      id: 4,
      title: 'AI & Data Science Workshop',
      category: 'AI',
      date: '2026-12-18',
      monthShort: 'DEC',
      dayNum: '18',
      time: '11:00 AM',
      location: 'Auditorium 2',
      capacity: 150,
      registeredCount: 90,
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=640&q=80',
      desc: 'Practical data visualization, Python analytics pipelines, and predictive modeling for CS students.'
    },
    {
      id: 5,
      title: 'Career & Leadership Day',
      category: 'Technology',
      date: '2026-12-22',
      monthShort: 'DEC',
      dayNum: '22',
      time: '10:30 AM',
      location: 'Campus Plaza',
      capacity: 200,
      registeredCount: 165,
      imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=640&q=80',
      desc: 'Meet top tech recruiters, refine your CV, and attend mock technical interviews.'
    }
  ],
  students: [
    {
      id: '2026101',
      pass: '1234',
      name: 'Mohamed Elsayed',
      faculty: 'Computer Science',
      group: 'CS-1A',
      subjects: ['Structured Programming (C++)', 'Discrete Mathematics', 'Computer Architecture'],
      registeredEventIds: [1, 2, 3],
      attendedCount: 8,
      totalEligible: 10
    },
    {
      id: '2026102',
      pass: '1234',
      name: 'Sara Mahmoud',
      faculty: 'Computer Science',
      group: 'CS-1B',
      subjects: ['Structured Programming (C++)', 'Discrete Mathematics', 'English Academic Writing'],
      registeredEventIds: [1, 4],
      attendedCount: 7,
      totalEligible: 9
    },
    {
      id: '2026103',
      pass: '1234',
      name: 'Omar Adel',
      faculty: 'Engineering',
      group: 'ENG-2A',
      subjects: ['Embedded Systems', 'Digital Logic', 'Engineering Math'],
      registeredEventIds: [3, 5],
      attendedCount: 6,
      totalEligible: 8
    },
    {
      id: '2026104',
      pass: '1234',
      name: 'Nourhan Tarek',
      faculty: 'Pharmacy',
      group: 'PHM-1A',
      subjects: ['Organic Chemistry', 'Clinical Biochemistry'],
      registeredEventIds: [2, 5],
      attendedCount: 9,
      totalEligible: 10
    }
  ],
  activities: [
    { type: 'green', text: '<strong>Ahmed</strong> registered for <em>AI Workshop</em>', time: '5 mins ago' },
    { type: 'blue', text: '<strong>Admin</strong> created <em>Career Day</em>', time: '1 hour ago' },
    { type: 'orange', text: '<strong>Sara</strong> attended <em>Tech Seminar</em>', time: '3 hours ago' },
    { type: 'green', text: '<strong>Omar Adel</strong> checked in via QR at <em>Coding Hackathon</em>', time: '5 hours ago' }
  ],
  notifications: [
    { id: 1, title: 'New Event: AI Workshop', desc: 'Registration is now open for AI & Data Science Workshop.', time: '10 mins ago' },
    { id: 2, title: 'Event Reminder: Tomorrow 10:00 AM', desc: 'Don’t forget Tech Innovation Workshop at Main Hall.', time: '2 hours ago' },
    { id: 3, title: 'Your Event Registration Confirmed', desc: 'Your QR code pass is active for Coding Hackathon.', time: '1 day ago' }
  ],
  colleges: [
    { name: 'Faculty of Computer Science & AI', dean: 'Prof. Dr. Hesham El-Deeb', students: 1120, eventsHosted: 9 },
    { name: 'Faculty of Engineering & Technology', dean: 'Prof. Dr. Tarek Mansour', students: 980, eventsHosted: 7 },
    { name: 'Faculty of Pharmacy', dean: 'Prof. Dr. Mona Abdelrahman', students: 650, eventsHosted: 4 },
    { name: 'Faculty of Business & BIS', dean: 'Prof. Dr. Khaled Nassar', students: 500, eventsHosted: 4 }
  ],
  subjects: [
    { code: 'CS101', name: 'Structured Programming (C++)', college: 'Computer Science', groups: 'CS-1A, CS-1B, CS-1C', linkedEvent: 'Coding Hackathon' },
    { code: 'CS104', name: 'Discrete Mathematics', college: 'Computer Science', groups: 'CS-1A, CS-1B', linkedEvent: 'AI & Machine Learning Seminar' },
    { code: 'ENG202', name: 'Digital Systems & IoT', college: 'Engineering', groups: 'ENG-2A, ENG-2B', linkedEvent: 'Tech Innovation Workshop' },
    { code: 'BUS110', name: 'Entrepreneurship & Leadership', college: 'Business & BIS', groups: 'BIS-1A', linkedEvent: 'Career & Leadership Day' }
  ],
  checkinLogs: [
    { studentId: '2026101', studentName: 'Mohamed Elsayed', eventTitle: 'Tech Innovation Workshop', time: 'Today, 09:52 AM' }
  ]
};

let db = loadDatabase();
let currentUserRole = null;
let currentStudent = null;
let activeCategoryFilter = 'ALL';
let webcamStream = null;
let cameraScanTimer = null;

function loadDatabase() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      return structuredClone(DEFAULT_DB);
    }
  }
  return structuredClone(DEFAULT_DB);
}

function saveDatabase() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function resetDemoDatabase() {
  localStorage.removeItem(STORAGE_KEY);
  db = structuredClone(DEFAULT_DB);
  saveDatabase();
  showToast('Database reset to default OUST demo data.');
  renderAdminAll();
}

function showToast(msg) {
  const el = document.getElementById('toastNotification');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3200);
}

/* ==================== DARK MODE ENGINE ==================== */
function applySavedTheme() {
  const isDark = localStorage.getItem('oust_dark_mode') === 'true';
  document.body.classList.toggle('dark-mode', isDark);
  updateThemeButtonsUI(isDark);
}

function toggleDarkMode() {
  const isDark = !document.body.classList.contains('dark-mode');
  document.body.classList.toggle('dark-mode', isDark);
  localStorage.setItem('oust_dark_mode', isDark);
  updateThemeButtonsUI(isDark);
  showToast(isDark ? 'Dark Mode enabled 🌙' : 'Light Mode enabled ☀️');
}

function updateThemeButtonsUI(isDark) {
  document.querySelectorAll('.theme-toggle-btn').forEach((btn) => {
    const icon = btn.querySelector('i');
    const label = btn.querySelector('span');
    if (icon) icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    if (label) label.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  });
}

applySavedTheme();

/* Helper: Build Google Search / Google AI Overview URL for any event */
function buildGoogleAiEventUrl(ev) {
  const query = `نبذة عن ${ev.title} (${ev.category}) ${ev.desc || ''}`;
  // udm=50 opens Google Search AI Mode directly with a summary about the event
  return `https://www.google.com/search?udm=50&q=${encodeURIComponent(query)}`;
}

/* ==================== AUTHENTICATION & DEMO HELPERS ==================== */
function togglePasswordVisibility(inputId, btn) {
  const inp = document.getElementById(inputId);
  const icon = btn.querySelector('i');
  if (inp.type === 'password') {
    inp.type = 'text';
    icon.className = 'fa-regular fa-eye';
  } else {
    inp.type = 'password';
    icon.className = 'fa-regular fa-eye-slash';
  }
}

function fillStudentDemo() {
  document.getElementById('stuLoginId').value = '2026101';
  document.getElementById('stuLoginPass').value = '1234';
  showToast('Student Demo credentials filled (2026101 / 1234)');
}

function fillAdminDemo() {
  document.getElementById('adminLoginUser').value = 'admin';
  document.getElementById('adminLoginPass').value = 'admin123';
  showToast('Admin Demo credentials filled (admin / admin123)');
}

document.getElementById('studentLoginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('stuLoginId').value.trim();
  const pass = document.getElementById('stuLoginPass').value.trim();
  const found = db.students.find((s) => s.id === id && s.pass === pass);
  if (!found) {
    showToast('Invalid University ID or Password. Try 2026101 / 1234');
    return;
  }
  currentUserRole = 'student';
  currentStudent = found;
  enterStudentPortal();
});

document.getElementById('adminLoginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const user = document.getElementById('adminLoginUser').value.trim();
  const pass = document.getElementById('adminLoginPass').value.trim();
  if (user === 'admin' && pass === 'admin123') {
    currentUserRole = 'admin';
    enterAdminPortal();
  } else {
    showToast('Invalid Admin credentials. Try admin / admin123');
  }
});

function logoutUser() {
  stopLiveCameraScanner();
  currentUserRole = null;
  currentStudent = null;
  document.getElementById('adminPortal').style.display = 'none';
  document.getElementById('studentPortal').style.display = 'none';
  document.getElementById('authScreen').style.display = 'flex';
  showToast('Logged out successfully.');
}

function openRegisterModal() {
  document.getElementById('modalBackdrop').style.display = 'grid';
  document.getElementById('registerStudentModal').style.display = 'block';
}

function closeAllModals() {
  document.getElementById('modalBackdrop').style.display = 'none';
  document.getElementById('registerStudentModal').style.display = 'none';
  const certModal = document.getElementById('certificateModal');
  if (certModal) certModal.style.display = 'none';
}

function openCertificateModal(eventTitle, eventDate) {
  if (!currentStudent) return;
  document.getElementById('certStudentName').textContent = currentStudent.name;
  document.getElementById('certStudentFaculty').textContent = `Faculty of ${currentStudent.faculty} • ID: ${currentStudent.id}`;
  document.getElementById('certEventTitle').textContent = eventTitle;
  document.getElementById('certEventDate').textContent = eventDate || '2026-12-15';
  document.getElementById('modalBackdrop').style.display = 'flex';
  document.getElementById('registerStudentModal').style.display = 'none';
  document.getElementById('certificateModal').style.display = 'block';
}

function printCertificate() {
  window.print();
}

document.getElementById('registerStudentForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('regStuId').value.trim();
  const name = document.getElementById('regStuName').value.trim();
  const faculty = document.getElementById('regStuFaculty').value;
  const pass = document.getElementById('regStuPass').value.trim();

  if (db.students.some((s) => s.id === id)) {
    showToast('University ID already exists!');
    return;
  }

  const newStu = {
    id,
    pass,
    name,
    faculty,
    group: 'NEW-1A',
    subjects: ['University Orientation', 'Digital Skills'],
    registeredEventIds: [1],
    attendedCount: 1,
    totalEligible: 2
  };
  db.students.push(newStu);
  db.activities.unshift({
    type: 'green',
    text: `<strong>${name}</strong> created a new student account`,
    time: 'Just now'
  });
  saveDatabase();
  closeAllModals();
  showToast(`Welcome ${name}! Account created.`);

  if (currentUserRole === 'admin') {
    renderAdminAll();
  } else {
    currentUserRole = 'student';
    currentStudent = newStu;
    enterStudentPortal();
  }
});

function showInfoModal(section) {
  const msgs = {
    about: 'OUST Campus Events Portal connects Obour University students with workshops, seminars, and hackathons.',
    events: 'Login as a Student (2026101 / 1234) or Admin (admin / admin123) to explore live events.',
    contact: 'Student Activities Office — Building A, Ground Floor, Obour University for Science & Technology.'
  };
  showToast(msgs[section] || 'OUST Portal');
}

/* ==================== ADMIN PORTAL LOGIC ==================== */
function enterAdminPortal() {
  document.getElementById('authScreen').style.display = 'none';
  document.getElementById('studentPortal').style.display = 'none';
  document.getElementById('adminPortal').style.display = 'flex';
  switchAdminTab('admin-dashboard');
  renderAdminAll();
  showToast('Welcome back, Admin!');
}

function switchAdminTab(tabId, btnEl) {
  if (tabId !== 'admin-qr') {
    stopLiveCameraScanner();
  }
  document.querySelectorAll('.admin-view').forEach((v) => (v.style.display = 'none'));
  const target = document.getElementById(`view-${tabId}`);
  if (target) target.style.display = 'block';

  document.querySelectorAll('#adminSidebarNav .menu-item').forEach((m) => m.classList.remove('active'));
  if (btnEl) {
    btnEl.classList.add('active');
  } else {
    const matchingBtn = document.querySelector(`#adminSidebarNav .menu-item[data-tab="${tabId}"]`);
    if (matchingBtn) matchingBtn.classList.add('active');
  }
}

function renderAdminAll() {
  const totalEvents = 19 + db.events.length;
  const totalStudents = 3246 + db.students.length;
  const totalRegs = 2325 + db.events.reduce((acc, ev) => acc + ev.registeredCount, 0);
  const totalAttendees = 2412 + db.students.reduce((acc, s) => acc + s.attendedCount, 0);

  document.getElementById('kpiTotalEvents').textContent = totalEvents;
  document.getElementById('kpiTotalStudents').textContent = totalStudents.toLocaleString();
  document.getElementById('kpiTotalRegs').textContent = totalRegs.toLocaleString();
  document.getElementById('kpiTotalAttendees').textContent = totalAttendees.toLocaleString();
  document.getElementById('adminNotifBadge').textContent = db.notifications.length;
  document.getElementById('adminTopBellCount').textContent = db.notifications.length;

  drawAttendanceChart('month');

  const dashUpcoming = document.getElementById('adminDashboardUpcomingList');
  dashUpcoming.innerHTML = db.events
    .slice(0, 3)
    .map(
      (ev) => `
      <div class="mini-event-row">
        <div class="date-badge-box">
          <span class="mon">${ev.monthShort}</span>
          <span class="day">${ev.dayNum}</span>
        </div>
        <div class="mini-event-info">
          <h4>${ev.title}</h4>
          <p><i class="fa-regular fa-clock"></i> ${ev.time} &nbsp;•&nbsp; ${ev.location}</p>
        </div>
        <span class="reg-count-pill"><i class="fa-solid fa-users text-blue"></i> ${ev.registeredCount}/${ev.capacity} Registered</span>
      </div>
    `
    )
    .join('');

  document.getElementById('adminRecentActivityFeed').innerHTML = db.activities
    .slice(0, 5)
    .map(
      (act) => `
      <div class="activity-row">
        <div class="act-dot ${act.type}"><i class="fa-solid fa-check"></i></div>
        <div class="act-body">
          <p>${act.text}</p>
          <span>${act.time}</span>
        </div>
      </div>
    `
    )
    .join('');

  document.getElementById('adminEventsTableBody').innerHTML = db.events
    .map(
      (ev) => `
      <tr>
        <td><strong>${ev.title}</strong> <a href="${buildGoogleAiEventUrl(ev)}" target="_blank" rel="noopener noreferrer" class="mini-ai-link" title="Search overview on Google AI"><i class="fa-brands fa-google"></i> AI Info</a></td>
        <td><span class="reg-count-pill">${ev.category}</span></td>
        <td>${ev.date} (${ev.time})</td>
        <td>${ev.location}</td>
        <td><strong>${ev.registeredCount}</strong> / ${ev.capacity}</td>
        <td><span class="status-pill-registered">Active</span></td>
        <td>
          <button class="btn-danger-sm" onclick="deleteEvent(${ev.id})"><i class="fa-solid fa-trash"></i> Delete</button>
        </td>
      </tr>
    `
    )
    .join('');

  document.getElementById('adminStudentsTableBody').innerHTML = db.students
    .map(
      (stu) => `
      <tr>
        <td><strong>${stu.id}</strong></td>
        <td>${stu.name}</td>
        <td>${stu.faculty}</td>
        <td>${stu.group} (${stu.subjects.length} subjects)</td>
        <td><strong>${stu.attendedCount}</strong> events</td>
        <td>
          <button class="btn-danger-sm" onclick="deleteStudent('${stu.id}')">Remove</button>
        </td>
      </tr>
    `
    )
    .join('');

  document.getElementById('qrEventSelect').innerHTML = db.events
    .map((ev) => `<option value="${ev.id}">${ev.title} (${ev.date})</option>`)
    .join('');

  document.getElementById('qrCheckinLogs').innerHTML = db.checkinLogs
    .map(
      (log) => `
      <div class="activity-row">
        <div class="act-dot green"><i class="fa-solid fa-qrcode"></i></div>
        <div class="act-body">
          <p><strong>${log.studentName}</strong> (${log.studentId}) checked into <em>${log.eventTitle}</em></p>
          <span>${log.time}</span>
        </div>
      </div>
    `
    )
    .join('');

  // Filter ONLY students who actually attended at least 1 event
  const actualAttendees = db.students.filter((s) => s.attendedCount > 0);

  // Group actual attendees by Faculty / College
  const facultyStats = {};
  actualAttendees.forEach((stu) => {
    const fac = stu.faculty || 'General';
    if (!facultyStats[fac]) {
      facultyStats[fac] = { studentsCount: 0, totalEventsAttended: 0 };
    }
    facultyStats[fac].studentsCount += 1;
    facultyStats[fac].totalEventsAttended += stu.attendedCount;
  });

  const facultyNames = Object.keys(facultyStats);
  document.getElementById('reportsCollegeCards').innerHTML = facultyNames.length
    ? facultyNames
        .map(
          (fac) => `
        <div class="info-stat-box">
          <h4>Faculty of ${fac}</h4>
          <p class="text-muted mt-12">Attending Students: <strong>${facultyStats[fac].studentsCount} Students</strong></p>
          <p class="text-muted">Total Event Check-Ins: <strong>${facultyStats[fac].totalEventsAttended} Attendance(s)</strong></p>
        </div>
      `
        )
        .join('')
    : '<p class="text-muted">No verified event attendance recorded yet.</p>';

  // Render live preview table of actual attendees only
  const previewBody = document.getElementById('reportsAttendeesPreviewBody');
  if (previewBody) {
    previewBody.innerHTML = actualAttendees
      .map((stu) => {
        const eventTitles = stu.registeredEventIds
          .map((eid) => {
            const ev = db.events.find((e) => e.id === eid);
            return ev ? ev.title : null;
          })
          .filter(Boolean)
          .join(', ') || 'Campus Orientation';
        return `
        <tr>
          <td><strong>${stu.id}</strong></td>
          <td>${stu.name}</td>
          <td>${stu.faculty}</td>
          <td><span class="status-pill-registered">${stu.attendedCount} Events</span></td>
          <td>${eventTitles}</td>
        </tr>
      `;
      })
      .join('');
  }

  document.getElementById('collegesGrid').innerHTML = db.colleges
    .map(
      (c) => `
      <div class="info-stat-box">
        <h4>${c.name}</h4>
        <p class="text-muted mt-12">Dean: <strong>${c.dean}</strong></p>
        <p class="text-muted">Active Students: <strong>${c.students}</strong></p>
      </div>
    `
    )
    .join('');

  document.getElementById('subjectsTableBody').innerHTML = db.subjects
    .map(
      (sub) => `
      <tr>
        <td><strong>${sub.code}</strong></td>
        <td>${sub.name}</td>
        <td>${sub.college}</td>
        <td>${sub.groups}</td>
        <td><span class="reg-count-pill">${sub.linkedEvent}</span></td>
      </tr>
    `
    )
    .join('');

  document.getElementById('adminNotifHistoryList').innerHTML = db.notifications
    .map(
      (n) => `
      <div class="activity-row">
        <div class="act-dot blue"><i class="fa-solid fa-bell"></i></div>
        <div class="act-body">
          <p><strong>${n.title}</strong> — ${n.desc}</p>
          <span>${n.time}</span>
        </div>
      </div>
    `
    )
    .join('');
}

function drawAttendanceChart(period) {
  const canvas = document.getElementById('attendanceChartCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = (rect.width || 460) * dpr;
  canvas.height = 195 * dpr;
  ctx.scale(dpr, dpr);

  const width = rect.width || 460;
  const height = 195;
  ctx.clearRect(0, 0, width, height);

  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const values = period === 'month' ? [420, 560, 480, 650, 740, 880] : [510, 620, 590, 710, 820, 940];
  const maxVal = 1000;

  ctx.strokeStyle = '#e2e8f0';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '11px Inter, sans-serif';
  [0, 200, 400, 600, 800, 1000].forEach((val) => {
    const y = height - 28 - (val / maxVal) * (height - 45);
    ctx.beginPath();
    ctx.moveTo(42, y);
    ctx.lineTo(width - 16, y);
    ctx.stroke();
    ctx.fillText(val, 6, y + 4);
  });

  const barAreaWidth = (width - 65) / labels.length;
  const barW = Math.min(34, barAreaWidth * 0.55);

  labels.forEach((lbl, i) => {
    const x = 55 + i * barAreaWidth;
    const barH = (values[i] / maxVal) * (height - 45);
    const y = height - 28 - barH;

    const grad = ctx.createLinearGradient(0, y, 0, height - 28);
    grad.addColorStop(0, '#3b82f6');
    grad.addColorStop(1, '#1d4ed8');
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.roundRect(x, y, barW, barH, [6, 6, 0, 0]);
    ctx.fill();

    ctx.fillStyle = '#475569';
    ctx.fillText(lbl, x + 5, height - 10);
  });
}

function updateAnalyticsChart(period) {
  drawAttendanceChart(period);
}

document.getElementById('createEventForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('evTitle').value.trim();
  const category = document.getElementById('evCategory').value;
  const date = document.getElementById('evDate').value;
  const time = document.getElementById('evTime').value.trim();
  const location = document.getElementById('evLocation').value.trim();
  const capacity = parseInt(document.getElementById('evCapacity').value, 10) || 150;
  const desc = document.getElementById('evDesc').value.trim();

  const dateObj = new Date(date + 'T00:00:00');
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const monthShort = months[dateObj.getMonth()] || 'DEC';
  const dayNum = String(dateObj.getDate() || 20).padStart(2, '0');

  const categoryPhotos = {
    Technology: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=640&q=80',
    AI: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=640&q=80',
    Competitions: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=640&q=80',
    Engineering: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=640&q=80',
    Pharmacy: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=640&q=80'
  };

  const newEvent = {
    id: Date.now(),
    title,
    category,
    date,
    monthShort,
    dayNum,
    time,
    location,
    capacity,
    registeredCount: 1,
    imageUrl: categoryPhotos[category] || categoryPhotos.Technology,
    desc
  };

  db.events.unshift(newEvent);
  db.activities.unshift({
    type: 'blue',
    text: `<strong>Admin</strong> created <em>${title}</em>`,
    time: 'Just now'
  });
  db.notifications.unshift({
    id: Date.now(),
    title: `New Event: ${title}`,
    desc: `${title} scheduled on ${date} at ${location}.`,
    time: 'Just now'
  });

  saveDatabase();
  e.target.reset();
  renderAdminAll();
  switchAdminTab('admin-events');
  showToast(`Event "${title}" published and broadcasted!`);
});

function deleteEvent(eventId) {
  db.events = db.events.filter((ev) => ev.id !== eventId);
  saveDatabase();
  renderAdminAll();
  showToast('Event removed from schedule.');
}

function deleteStudent(stuId) {
  db.students = db.students.filter((s) => s.id !== stuId);
  saveDatabase();
  renderAdminAll();
  showToast('Student record removed.');
}

/* ==================== REAL QR VERIFICATION & WEBCAM/PNG SCANNER ==================== */
function parseStudentIdFromQrPayload(rawText) {
  const clean = rawText.trim();
  // Format generated by OUST QR Pass: OUST:2026101|Mohamed Elsayed|Computer Science
  if (clean.startsWith('OUST:')) {
    const body = clean.slice(5);
    return body.split('|')[0].trim();
  }
  return clean;
}

function verifyAndCheckInStudent(rawPayload) {
  const eventId = parseInt(document.getElementById('qrEventSelect').value, 10);
  const stuId = parseStudentIdFromQrPayload(rawPayload);
  const resultBox = document.getElementById('qrScanResultBox');

  const student = db.students.find((s) => s.id === stuId);
  const event = db.events.find((ev) => ev.id === eventId);

  if (!student) {
    resultBox.className = 'scan-result-error';
    resultBox.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> Unrecognized QR / Student ID "${stuId}". Try 2026101.`;
    return;
  }

  if (!student.registeredEventIds.includes(eventId)) {
    student.registeredEventIds.push(eventId);
    event.registeredCount += 1;
  }

  student.attendedCount += 1;
  const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  db.checkinLogs.unshift({
    studentId: student.id,
    studentName: student.name,
    eventTitle: event.title,
    time: `Today, ${nowStr}`
  });
  db.activities.unshift({
    type: 'green',
    text: `<strong>${student.name}</strong> checked in via QR at <em>${event.title}</em>`,
    time: 'Just now'
  });

  saveDatabase();
  renderAdminAll();
  resultBox.className = 'scan-result-success';
  resultBox.innerHTML = `<i class="fa-solid fa-circle-check"></i> Verified QR Pass: <strong>${student.name}</strong> (ID: ${student.id} • ${student.faculty}) checked into <strong>${event.title}</strong>!`;
  showToast(`QR Check-in verified for ${student.name}`);
}

document.getElementById('qrScanForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const val = document.getElementById('qrStudentIdInput').value;
  verifyAndCheckInStudent(val);
  document.getElementById('qrStudentIdInput').value = '';
});

async function startLiveCameraScanner() {
  const area = document.getElementById('webcamScannerArea');
  const video = document.getElementById('qrVideoPreview');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast('Camera access is not supported in this browser.');
    return;
  }
  try {
    webcamStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    video.srcObject = webcamStream;
    area.style.display = 'block';
    showToast('Camera active — hold student QR code up to camera.');

    if ('BarcodeDetector' in window) {
      const detector = new BarcodeDetector({ formats: ['qr_code'] });
      cameraScanTimer = setInterval(async () => {
        try {
          const codes = await detector.detect(video);
          if (codes.length > 0 && codes[0].rawValue) {
            verifyAndCheckInStudent(codes[0].rawValue);
            stopLiveCameraScanner();
          }
        } catch (err) {}
      }, 650);
    } else {
      showToast('Live camera preview open. Use "Scan Uploaded QR PNG" or enter ID if BarcodeDetector is unavailable.');
    }
  } catch (err) {
    showToast('Unable to access webcam. You can upload a QR PNG image instead.');
  }
}

function stopLiveCameraScanner() {
  if (cameraScanTimer) {
    clearInterval(cameraScanTimer);
    cameraScanTimer = null;
  }
  if (webcamStream) {
    webcamStream.getTracks().forEach((t) => t.stop());
    webcamStream = null;
  }
  const area = document.getElementById('webcamScannerArea');
  if (area) area.style.display = 'none';
}

async function scanQrImageFile(event) {
  const file = event.target.files[0];
  if (!file) return;

  // Check if filename contains student ID fallback when BarcodeDetector is unavailable
  const idMatch = file.name.match(/(\d{7})/);

  if ('BarcodeDetector' in window) {
    try {
      const bitmap = await createImageBitmap(file);
      const detector = new BarcodeDetector({ formats: ['qr_code'] });
      const codes = await detector.detect(bitmap);
      if (codes.length > 0 && codes[0].rawValue) {
        verifyAndCheckInStudent(codes[0].rawValue);
        event.target.value = '';
        return;
      }
    } catch (e) {}
  }

  if (idMatch) {
    verifyAndCheckInStudent(idMatch[1]);
  } else {
    showToast('Could not detect QR in image. Make sure it is a clear OUST QR PNG.');
  }
  event.target.value = '';
}

document.getElementById('broadcastForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('notifTitle').value.trim();
  const desc = document.getElementById('notifMessage').value.trim();

  db.notifications.unshift({
    id: Date.now(),
    title,
    desc,
    time: 'Just now'
  });
  db.activities.unshift({
    type: 'blue',
    text: `<strong>Admin</strong> broadcasted: <em>${title}</em>`,
    time: 'Just now'
  });

  saveDatabase();
  e.target.reset();
  renderAdminAll();
  showToast('Broadcast sent to all student portals!');
});

function exportAttendanceExcel() {
  // 1. Include ONLY students who actually attended events (attendedCount > 0)
  const actualAttendees = db.students.filter((s) => s.attendedCount > 0);

  if (actualAttendees.length === 0) {
    showToast('No verified attendees to export yet.');
    return;
  }

  // 2. Build Sheet 1: Faculty / College Summary Breakdown
  const facultyMap = {};
  actualAttendees.forEach((s) => {
    const fac = s.faculty || 'General';
    if (!facultyMap[fac]) {
      facultyMap[fac] = { students: 0, totalAttendance: 0 };
    }
    facultyMap[fac].students += 1;
    facultyMap[fac].totalAttendance += s.attendedCount;
  });

  const summaryRows = Object.keys(facultyMap).map((fac) => ({
    'Faculty / College': fac,
    'Attending Students Count': facultyMap[fac].students,
    'Total Events Attended': facultyMap[fac].totalAttendance
  }));

  // Add Grand Total row
  summaryRows.push({
    'Faculty / College': 'TOTAL ALL FACULTIES',
    'Attending Students Count': actualAttendees.length,
    'Total Events Attended': actualAttendees.reduce((sum, s) => sum + s.attendedCount, 0)
  });

  // 3. Build Sheet 2: Detailed Verified Attendees List
  const attendeeRows = actualAttendees.map((s) => {
    const attendedTitles = s.registeredEventIds
      .map((eid) => {
        const ev = db.events.find((e) => e.id === eid);
        return ev ? ev.title : null;
      })
      .filter(Boolean)
      .join(' | ') || 'Campus Orientation';

    return {
      'University ID': s.id,
      'Student Name': s.name,
      'Faculty / College': s.faculty,
      'Academic Group': s.group,
      'Events Attended Count': s.attendedCount,
      'Attended Events': attendedTitles
    };
  });

  // 4. Generate real .xlsx file using SheetJS (or fallback to Excel-compatible table if offline)
  if (typeof XLSX !== 'undefined') {
    const wb = XLSX.utils.book_new();
    const wsSummary = XLSX.utils.json_to_sheet(summaryRows);
    const wsDetails = XLSX.utils.json_to_sheet(attendeeRows);

    wsSummary['!cols'] = [{ wch: 28 }, { wch: 26 }, { wch: 24 }];
    wsDetails['!cols'] = [{ wch: 16 }, { wch: 24 }, { wch: 22 }, { wch: 16 }, { wch: 22 }, { wch: 45 }];

    XLSX.utils.book_append_sheet(wb, wsSummary, 'Faculty Summary');
    XLSX.utils.book_append_sheet(wb, wsDetails, 'Verified Attendees');
    XLSX.writeFile(wb, 'OUST_Event_Attendees_Report_2026.xlsx');
    showToast('Ready Excel (.xlsx) report downloaded!');
  } else {
    // Offline fallback: CSV with UTF-8 BOM so Excel opens it cleanly
    let csv = '\uFEFFUniversity ID,Student Name,Faculty,Events Attended,Attended Events\n';
    attendeeRows.forEach((r) => {
      csv += `${r['University ID']},"${r['Student Name']}","${r['Faculty / College']}",${r['Events Attended Count']},"${r['Attended Events']}"\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'OUST_Event_Attendees_Report_2026.csv';
    a.click();
    showToast('Attendance report downloaded!');
  }
}

function handleAdminSearch(query) {
  const q = query.toLowerCase();
  if (!q) return;
  const matchedEvent = db.events.find((ev) => ev.title.toLowerCase().includes(q));
  if (matchedEvent) {
    switchAdminTab('admin-events');
  }
}

/* ==================== STUDENT PORTAL LOGIC ==================== */
function enterStudentPortal() {
  document.getElementById('authScreen').style.display = 'none';
  document.getElementById('adminPortal').style.display = 'none';
  document.getElementById('studentPortal').style.display = 'flex';
  switchStudentTab('stu-dashboard');
  renderStudentAll();
  showToast(`Welcome back, ${currentStudent.name}!`);
}

function switchStudentTab(tabId, btnEl) {
  document.querySelectorAll('.student-view').forEach((v) => (v.style.display = 'none'));
  const target = document.getElementById(`view-${tabId}`);
  if (target) target.style.display = 'block';

  document.querySelectorAll('#studentSidebarNav .menu-item').forEach((m) => m.classList.remove('active'));
  if (btnEl) {
    btnEl.classList.add('active');
  } else {
    const matching = document.querySelector(`#studentSidebarNav .menu-item[data-tab="${tabId}"]`);
    if (matching) matching.classList.add('active');
  }
}

function renderRealQrCodes(student) {
  const qrPayload = `OUST:${student.id}|${student.name}|${student.faculty}`;

  const dashContainer = document.getElementById('studentDashboardQrContainer');
  const largeContainer = document.getElementById('studentLargeQrContainer');

  if (dashContainer) {
    dashContainer.innerHTML = '';
    new QRCode(dashContainer, {
      text: qrPayload,
      width: 132,
      height: 132,
      colorDark: '#0a1f3d',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });
  }

  if (largeContainer) {
    largeContainer.innerHTML = '';
    new QRCode(largeContainer, {
      text: qrPayload,
      width: 210,
      height: 210,
      colorDark: '#0a1f3d',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });
  }

  document.getElementById('stuQrCaptionId').textContent = `OUST:${student.id}`;
  document.getElementById('qrPassStudentName').textContent = student.name;
  document.getElementById('qrPassStudentId').textContent = `ID: ${student.id} • ${student.faculty}`;
}

function renderStudentAll() {
  currentStudent = db.students.find((s) => s.id === currentStudent.id) || currentStudent;

  const firstName = currentStudent.name.split(' ')[0];
  document.getElementById('stuWelcomeFirstName').textContent = firstName;
  document.getElementById('stuTopName').textContent = currentStudent.name;
  document.getElementById('stuTopAvatar').src = `https://ui-avatars.com/api/?name=${encodeURIComponent(currentStudent.name)}&background=0B6EF6&color=fff&bold=true`;

  document.getElementById('stuKpiUpcoming').textContent = db.events.length;
  document.getElementById('stuKpiMyEvents').textContent = currentStudent.registeredEventIds.length;
  document.getElementById('stuKpiAttended').textContent = currentStudent.attendedCount;
  const rate = Math.min(100, Math.round((currentStudent.attendedCount / Math.max(1, currentStudent.totalEligible)) * 100));
  document.getElementById('stuKpiRate').textContent = `${rate}%`;

  document.getElementById('stuSidebarNotifBadge').textContent = db.notifications.length;
  document.getElementById('stuTopBellCount').textContent = db.notifications.length;
  document.getElementById('stuCardNotifCount').textContent = db.notifications.length;

  // Generate real scannable ISO-18004 QR codes
  renderRealQrCodes(currentStudent);

  // Dashboard Upcoming Events (top 3 with realistic event photography)
  document.getElementById('stuDashboardEventsGrid').innerHTML = db.events
    .slice(0, 3)
    .map((ev) => buildEventCardHTML(ev))
    .join('');

  // All Events Grid
  const filtered =
    activeCategoryFilter === 'ALL'
      ? db.events
      : db.events.filter((ev) => ev.category === activeCategoryFilter);

  document.getElementById('stuAllEventsGrid').innerHTML = filtered
    .map((ev) => buildEventCardHTML(ev))
    .join('');

  // Registered Events List
  const myEvents = db.events.filter((ev) => currentStudent.registeredEventIds.includes(ev.id));
  const regHTML = myEvents.length
    ? myEvents
        .map(
          (ev) => `
        <div class="reg-row-item">
          <div class="reg-row-left">
            <div class="date-badge-box">
              <span class="mon">${ev.monthShort}</span>
              <span class="day">${ev.dayNum}</span>
            </div>
            <div>
              <h4>${ev.title} <a href="${buildGoogleAiEventUrl(ev)}" target="_blank" rel="noopener noreferrer" class="mini-ai-link"><i class="fa-brands fa-google"></i> نبذة AI</a></h4>
              <span><i class="fa-regular fa-clock"></i> ${ev.time} &nbsp;•&nbsp; ${ev.location}</span>
            </div>
          </div>
          <span class="status-pill-registered"><i class="fa-solid fa-circle-check"></i> Registered</span>
        </div>
      `
        )
        .join('')
    : '<p class="text-muted">You have not registered for any upcoming events yet.</p>';

  document.getElementById('stuDashboardRegisteredList').innerHTML = regHTML;
  document.getElementById('stuFullRegisteredList').innerHTML = regHTML;

  // Notifications
  const notifHTML = db.notifications
    .map(
      (n) => `
      <div class="activity-row">
        <div class="act-dot blue"><i class="fa-solid fa-bell"></i></div>
        <div class="act-body">
          <p><strong>${n.title}</strong></p>
          <span>${n.desc} • ${n.time}</span>
        </div>
      </div>
    `
    )
    .join('');

  document.getElementById('stuDashboardNotifList').innerHTML = notifHTML;
  document.getElementById('stuFullNotifList').innerHTML = notifHTML;

  // Helper to get badge title from activity points
  const getStudentBadge = (pts) => {
    if (pts >= 800) return '🏆 Tech Pioneer';
    if (pts >= 600) return '⭐ Campus Star';
    return '🚀 Active Explorer';
  };

  // Sort students by attendedCount descending for Leaderboard
  const rankedStudents = [...db.students].sort((a, b) => b.attendedCount - a.attendedCount);
  const myRank = rankedStudents.findIndex((s) => s.id === currentStudent.id) + 1;
  const myPoints = currentStudent.attendedCount * 100;
  const myBadge = getStudentBadge(myPoints);

  const badgePill = document.getElementById('stuBadgePill');
  if (badgePill) badgePill.textContent = `${myBadge} • ${myPoints} pts`;

  const pointsSummary = document.getElementById('stuPointsSummaryGrid');
  if (pointsSummary) {
    pointsSummary.innerHTML = `
      <div class="info-stat-box">
        <h4>Total Activity Points</h4>
        <p class="text-muted mt-12">Score: <strong>${myPoints} Points</strong> (100 pts / event)</p>
      </div>
      <div class="info-stat-box">
        <h4>Campus Rank</h4>
        <p class="text-muted mt-12">Position: <strong>#${myRank}</strong> out of ${rankedStudents.length} active students</p>
      </div>
      <div class="info-stat-box">
        <h4>Current Honor Badge</h4>
        <p class="text-muted mt-12">Title: <strong>${myBadge}</strong></p>
      </div>
    `;
  }

  const leaderboardBody = document.getElementById('stuLeaderboardBody');
  if (leaderboardBody) {
    leaderboardBody.innerHTML = rankedStudents
      .map((stu, idx) => {
        const pts = stu.attendedCount * 100;
        const isMe = stu.id === currentStudent.id;
        return `
        <tr style="${isMe ? 'background:#eff6ff; font-weight:600;' : ''}">
          <td><strong>#${idx + 1}</strong></td>
          <td>${stu.name} ${isMe ? '(You)' : ''}</td>
          <td>${stu.faculty}</td>
          <td>${stu.attendedCount} Events</td>
          <td><strong>${pts} pts</strong></td>
          <td><span class="reg-count-pill">${getStudentBadge(pts)}</span></td>
        </tr>
      `;
      })
      .join('');
  }

  // Digital Attendance Certificates for events the student registered/attended
  const certGrid = document.getElementById('stuCertificatesGrid');
  if (certGrid) {
    const earnedEvents = db.events.filter((ev) => currentStudent.registeredEventIds.includes(ev.id));
    certGrid.innerHTML = earnedEvents.length
      ? earnedEvents
          .map(
            (ev) => `
          <div class="info-stat-box" style="border-left: 4px solid #c49a2c;">
            <h4><i class="fa-solid fa-award text-gold"></i> ${ev.title}</h4>
            <p class="text-muted mt-12">Date: <strong>${ev.date}</strong> • ${ev.location}</p>
            <button class="btn-primary mt-12" style="padding:7px 14px; font-size:12px;" onclick="openCertificateModal('${ev.title.replace(/'/g, "\'")}', '${ev.date}')">
              <i class="fa-solid fa-eye"></i> View &amp; Print Certificate
            </button>
          </div>
        `
          )
          .join('')
      : '<p class="text-muted">Attend an event via QR check-in to unlock your official digital certificate!</p>';
  }

  // Profile Details
  document.getElementById('stuProfileDetails').innerHTML = `
    <div class="form-field"><label>Full Name</label><input type="text" value="${currentStudent.name}" readonly /></div>
    <div class="form-field"><label>University ID</label><input type="text" value="${currentStudent.id}" readonly /></div>
    <div class="form-field"><label>Faculty / College</label><input type="text" value="${currentStudent.faculty}" readonly /></div>
    <div class="form-field"><label>Academic Group</label><input type="text" value="${currentStudent.group}" readonly /></div>
  `;
}

function buildEventCardHTML(ev) {
  const isReg = currentStudent.registeredEventIds.includes(ev.id);
  const bgImg = ev.imageUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=640&q=80';
  const googleAiUrl = buildGoogleAiEventUrl(ev);
  return `
    <div class="event-visual-card">
      <div class="event-banner-img" style="background-image: url('${bgImg}');">
        <span class="event-cat-badge">${ev.category}</span>
      </div>
      <div class="event-card-body">
        <h4>${ev.title}</h4>
        <div class="event-meta">
          <span><i class="fa-regular fa-calendar"></i> ${ev.monthShort} ${ev.dayNum}, 2026 &nbsp;•&nbsp; ${ev.time}</span>
          <span><i class="fa-solid fa-location-dot"></i> ${ev.location} &nbsp;•&nbsp; ${ev.registeredCount}/${ev.capacity} seats</span>
        </div>
        <div class="event-card-actions">
          <button class="btn-register-event ${isReg ? 'registered' : ''}" onclick="toggleStudentEventRegistration(${ev.id})">
            ${isReg ? '<i class="fa-solid fa-check"></i> Registered' : 'Register Now'}
          </button>
          <a href="${googleAiUrl}" target="_blank" rel="noopener noreferrer" class="btn-google-ai">
            <i class="fa-brands fa-google"></i> نبذة عن الإيفنت (Google AI)
          </a>
        </div>
      </div>
    </div>
  `;
}

function toggleStudentEventRegistration(eventId) {
  const ev = db.events.find((e) => e.id === eventId);
  if (!ev) return;

  const idx = currentStudent.registeredEventIds.indexOf(eventId);
  if (idx === -1) {
    currentStudent.registeredEventIds.push(eventId);
    ev.registeredCount += 1;
    db.activities.unshift({
      type: 'green',
      text: `<strong>${currentStudent.name}</strong> registered for <em>${ev.title}</em>`,
      time: 'Just now'
    });
    showToast(`Registered for "${ev.title}"! Your QR pass is ready.`);
  } else {
    currentStudent.registeredEventIds.splice(idx, 1);
    ev.registeredCount = Math.max(0, ev.registeredCount - 1);
    showToast(`Registration cancelled for "${ev.title}".`);
  }

  saveDatabase();
  renderStudentAll();
}

function filterCategory(cat, btn) {
  activeCategoryFilter = cat;
  document.querySelectorAll('.filter-pills .pill-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  renderStudentAll();
}

function filterStudentEvents(query) {
  const q = query.toLowerCase();
  const filtered = db.events.filter(
    (ev) => ev.title.toLowerCase().includes(q) || ev.category.toLowerCase().includes(q)
  );
  document.getElementById('stuAllEventsGrid').innerHTML = filtered
    .map((ev) => buildEventCardHTML(ev))
    .join('');
  switchStudentTab('stu-all-events');
}

function downloadStudentQR() {
  // Find the canvas generated by QRCode.js inside the dashboard or large QR box
  const qrCanvas =
    document.querySelector('#studentLargeQrContainer canvas') ||
    document.querySelector('#studentDashboardQrContainer canvas');

  if (!qrCanvas) {
    showToast('QR Code is generating, please try again.');
    return;
  }

  // Compose an Official Branded OUST Student Event Pass PNG
  const passCanvas = document.createElement('canvas');
  passCanvas.width = 460;
  passCanvas.height = 580;
  const ctx = passCanvas.getContext('2d');

  // Card Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, passCanvas.width, passCanvas.height);

  // Header Banner (OUST Navy + Teal)
  const headerGrad = ctx.createLinearGradient(0, 0, 460, 115);
  headerGrad.addColorStop(0, '#0a1f3d');
  headerGrad.addColorStop(1, '#0b4f54');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(0, 0, 460, 115);

  // Gold Accent Bar
  ctx.fillStyle = '#c49a2c';
  ctx.fillRect(0, 115, 460, 6);

  // Header Text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('OBOUR UNIVERSITY', 230, 48);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '13px Arial';
  ctx.fillText('FOR SCIENCE & TECHNOLOGY', 230, 70);
  ctx.fillStyle = '#e6c15a';
  ctx.font = 'bold 14px Arial';
  ctx.fillText('OFFICIAL STUDENT EVENT QR PASS', 230, 96);

  // QR Frame
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.strokeRect(105, 148, 250, 250);

  // Draw the real scannable QR code onto the pass
  ctx.drawImage(qrCanvas, 120, 163, 220, 220);

  // Student Details
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 21px Arial';
  ctx.fillText(currentStudent.name, 230, 442);

  ctx.fillStyle = '#0b6ef6';
  ctx.font = 'bold 16px monospace';
  ctx.fillText(`ID: ${currentStudent.id}`, 230, 470);

  ctx.fillStyle = '#475569';
  ctx.font = '14px Arial';
  ctx.fillText(`${currentStudent.faculty} • Group ${currentStudent.group}`, 230, 496);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '11px Arial';
  ctx.fillText('Scan at venue gate • ISO-18004 Verified Pass', 230, 545);

  const link = document.createElement('a');
  link.download = `OUST_Pass_${currentStudent.id}.png`;
  link.href = passCanvas.toDataURL('image/png');
  link.click();
  showToast(`Official OUST QR Pass downloaded for ${currentStudent.name}!`);
}
