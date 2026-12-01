/* ==========================================================================
   CAMPUSPULSE — PER-EVENT QR ROSTER, SWITCH AUTH & RESPONSIVE ENGINE
   ========================================================================== */

const STORAGE_KEY = 'campuspulse_events_qr_v1_db';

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
      desc: 'Hands-on session on modern software architecture, cloud tools, and smart workflows.'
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
      desc: 'Practical talk on neural networks, applied AI assistants, and real-world use cases.'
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
      desc: 'Team coding sprint building fast prototypes and solving algorithmic challenges.'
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
      desc: 'Data visualization, Python pipelines, and predictive analytics lab.'
    },
    {
      id: 5,
      title: 'Career & Leadership Day',
      category: 'Technology',
      date: '2026-12-22',
      monthShort: 'DEC',
      dayNum: '22',
      time: '10:30 AM',
      location: 'Central Plaza',
      capacity: 200,
      registeredCount: 165,
      imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=640&q=80',
      desc: 'Portfolio reviews, leadership panels, and career networking.'
    }
  ],
  students: [
    {
      id: '2026101',
      pass: '1234',
      name: 'Laila Hassan',
      faculty: 'Computer Science',
      group: 'CS-1A',
      subjects: ['Programming Fundamentals', 'Discrete Math', 'Cloud Basics'],
      registeredEventIds: [1, 2, 3],
      attendedCount: 8,
      totalEligible: 10
    },
    {
      id: '2026102',
      pass: '1234',
      name: 'Youssef Nabil',
      faculty: 'Computer Science',
      group: 'CS-1B',
      subjects: ['Programming Fundamentals', 'Data Structures'],
      registeredEventIds: [1, 4],
      attendedCount: 7,
      totalEligible: 9
    },
    {
      id: '2026103',
      pass: '1234',
      name: 'Mona Sherif',
      faculty: 'Engineering',
      group: 'ENG-2A',
      subjects: ['Embedded Systems', 'Digital Logic'],
      registeredEventIds: [3, 5],
      attendedCount: 6,
      totalEligible: 8
    },
    {
      id: '2026104',
      pass: '1234',
      name: 'Tariq Mansour',
      faculty: 'Design & Media',
      group: 'DES-1A',
      subjects: ['UI/UX Systems', 'Motion Graphics'],
      registeredEventIds: [2, 5],
      attendedCount: 9,
      totalEligible: 10
    }
  ],
  // Separate attendance records keyed by eventId -> array of { studentId, studentName, faculty, time }
  eventAttendance: {
    1: [
      { studentId: '2026101', studentName: 'Laila Hassan', faculty: 'Computer Science', time: '09:50 AM' },
      { studentId: '2026102', studentName: 'Youssef Nabil', faculty: 'Computer Science', time: '09:56 AM' }
    ],
    2: [
      { studentId: '2026104', studentName: 'Tariq Mansour', faculty: 'Design & Media', time: '12:55 PM' }
    ],
    3: [
      { studentId: '2026103', studentName: 'Mona Sherif', faculty: 'Engineering', time: '08:48 AM' }
    ],
    4: [],
    5: []
  },
  activities: [
    { type: 'green', text: '<strong>Laila Hassan</strong> checked in via QR at <em>Tech Innovation Workshop</em>', time: '5 mins ago' },
    { type: 'blue', text: '<strong>Admin</strong> created <em>Career & Leadership Day</em>', time: '1 hour ago' },
    { type: 'orange', text: '<strong>Mona Sherif</strong> checked in via QR at <em>Coding Hackathon</em>', time: '3 hours ago' }
  ],
  notifications: [
    { id: 1, title: 'New Event: AI Workshop', desc: 'Registration is open for AI & Data Science Workshop.', time: '10 mins ago' },
    { id: 2, title: 'Reminder: Tech Innovation Workshop', desc: 'Starts at 10:00 AM at Main Hall — bring your QR pass.', time: '2 hours ago' },
    { id: 3, title: 'QR Pass Ready', desc: 'Your personal QR code is active for quick check-in.', time: '1 day ago' }
  ],
  colleges: [
    { name: 'Computer Science & AI', lead: 'Dr. Hany Kamel', members: 1120, eventsHosted: 9 },
    { name: 'Engineering & Robotics', lead: 'Dr. Nadia Farid', members: 980, eventsHosted: 7 },
    { name: 'Design & Digital Media', lead: 'Dr. Rami Gaber', members: 650, eventsHosted: 4 },
    { name: 'Business & Analytics', lead: 'Dr. Salma Ibrahim', members: 500, eventsHosted: 4 }
  ],
  subjects: [
    { code: 'TRK101', name: 'Software & Web Track', college: 'Computer Science & AI', groups: 'G1, G2, G3', linkedEvent: 'Coding Hackathon' },
    { code: 'TRK104', name: 'Applied AI & Data', college: 'Computer Science & AI', groups: 'G1, G2', linkedEvent: 'AI & Machine Learning Seminar' },
    { code: 'TRK202', name: 'Smart Hardware & IoT', college: 'Engineering & Robotics', groups: 'E1, E2', linkedEvent: 'Tech Innovation Workshop' },
    { code: 'TRK110', name: 'Product & Leadership', college: 'Business & Analytics', groups: 'B1', linkedEvent: 'Career & Leadership Day' }
  ]
};

let db = loadDatabase();
let currentUserRole = null;
let currentStudent = null;
let activeCategoryFilter = 'ALL';
let selectedQrEventId = null;
let webcamStream = null;
let cameraScanTimer = null;

function loadDatabase() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (!parsed.eventAttendance) parsed.eventAttendance = structuredClone(DEFAULT_DB.eventAttendance);
      return parsed;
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
  selectedQrEventId = db.events[0]?.id || null;
  saveDatabase();
  showToast('Demo data reset successfully.');
  renderAdminAll();
}

function showToast(msg) {
  const el = document.getElementById('toastNotification');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3200);
}

/* ==================== MOBILE DRAWER ==================== */
function toggleMobileSidebar(portalType) {
  const sidebarId = portalType === 'admin' ? 'adminSidebar' : 'studentSidebar';
  const sidebar = document.getElementById(sidebarId);
  const backdrop = document.getElementById('mobileDrawerBackdrop');
  if (!sidebar) return;
  const willOpen = !sidebar.classList.contains('mobile-open');
  closeMobileSidebars();
  if (willOpen) {
    sidebar.classList.add('mobile-open');
    if (backdrop) backdrop.classList.add('open');
  }
}

function closeMobileSidebars() {
  document.querySelectorAll('.sidebar').forEach((s) => s.classList.remove('mobile-open'));
  const backdrop = document.getElementById('mobileDrawerBackdrop');
  if (backdrop) backdrop.classList.remove('open');
}

/* ==================== DARK MODE ==================== */
function applySavedTheme() {
  const isDark = localStorage.getItem('campuspulse_dark_mode') === 'true';
  document.body.classList.toggle('dark-mode', isDark);
  updateThemeButtonsUI(isDark);
}

function toggleDarkMode() {
  const isDark = !document.body.classList.contains('dark-mode');
  document.body.classList.toggle('dark-mode', isDark);
  localStorage.setItem('campuspulse_dark_mode', isDark);
  updateThemeButtonsUI(isDark);
  showToast(isDark ? 'Dark theme active' : 'Light theme active');
}

function updateThemeButtonsUI(isDark) {
  document.querySelectorAll('.theme-toggle-btn').forEach((btn) => {
    const icon = btn.querySelector('i');
    const label = btn.querySelector('span');
    if (icon) icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    if (label) label.textContent = isDark ? 'Light' : 'Dark';
  });
}

applySavedTheme();

/* ==================== ROLE SWITCH ON LANDING ==================== */
function setAuthRole(role) {
  const stuBtn = document.getElementById('switchStudentBtn');
  const admBtn = document.getElementById('switchAdminBtn');
  const stuBox = document.getElementById('studentLoginBox');
  const admBox = document.getElementById('adminLoginBox');

  if (role === 'admin') {
    stuBtn.classList.remove('active');
    admBtn.classList.add('active');
    stuBox.style.display = 'none';
    admBox.style.display = 'block';
  } else {
    admBtn.classList.remove('active');
    stuBtn.classList.add('active');
    admBox.style.display = 'none';
    stuBox.style.display = 'block';
  }
}

function buildGoogleAiEventUrl(ev) {
  const query = `نبذة عن ${ev.title} (${ev.category}) ${ev.desc || ''}`;
  return `https://www.google.com/search?udm=50&q=${encodeURIComponent(query)}`;
}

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
  showToast('Student demo filled (2026101 / 1234)');
}

function fillAdminDemo() {
  document.getElementById('adminLoginUser').value = 'admin';
  document.getElementById('adminLoginPass').value = 'admin123';
  showToast('Admin demo filled (admin / admin123)');
}

document.getElementById('studentLoginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('stuLoginId').value.trim();
  const pass = document.getElementById('stuLoginPass').value.trim();
  const found = db.students.find((s) => s.id === id && s.pass === pass);
  if (!found) {
    showToast('Invalid ID or password. Try 2026101 / 1234');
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
    showToast('Invalid admin credentials. Try admin / admin123');
  }
});

function logoutUser() {
  stopLiveCameraScanner();
  closeMobileSidebars();
  currentUserRole = null;
  currentStudent = null;
  document.getElementById('adminPortal').style.display = 'none';
  document.getElementById('studentPortal').style.display = 'none';
  document.getElementById('authScreen').style.display = 'flex';
  setAuthRole('student');
  showToast('Signed out.');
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
  document.getElementById('certStudentFaculty').textContent = `${currentStudent.faculty} • ID: ${currentStudent.id}`;
  document.getElementById('certEventTitle').textContent = eventTitle;
  document.getElementById('certEventDate').textContent = eventDate || '2026-12-15';
  document.getElementById('modalBackdrop').style.display = 'grid';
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
    showToast('Member ID already exists.');
    return;
  }

  const newStu = {
    id,
    pass,
    name,
    faculty,
    group: 'G-NEW',
    subjects: ['Onboarding', 'Digital Skills'],
    registeredEventIds: [1],
    attendedCount: 1,
    totalEligible: 2
  };
  db.students.push(newStu);
  db.activities.unshift({
    type: 'green',
    text: `<strong>${name}</strong> joined CampusPulse`,
    time: 'Just now'
  });
  saveDatabase();
  closeAllModals();
  showToast(`Welcome ${name}! Account ready.`);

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
    features: 'CampusPulse keeps a separate QR attendance roster for each event and adapts cleanly to mobile & desktop.',
    events: 'Switch between Student and Admin login on the right card, or fill demo credentials in one click.',
    support: 'Need help with QR check-in or event rosters? Contact the Event Operations Desk.'
  };
  showToast(msgs[section] || 'CampusPulse');
}

/* ==================== ADMIN PORTAL & PER-EVENT QR ROSTER ==================== */
function enterAdminPortal() {
  document.getElementById('authScreen').style.display = 'none';
  document.getElementById('studentPortal').style.display = 'none';
  document.getElementById('adminPortal').style.display = 'flex';
  if (!selectedQrEventId && db.events.length > 0) {
    selectedQrEventId = db.events[0].id;
  }
  switchAdminTab('admin-dashboard');
  renderAdminAll();
  showToast('Welcome to Admin Console');
}

function switchAdminTab(tabId, btnEl) {
  closeMobileSidebars();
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

  if (tabId === 'admin-qr') {
    renderPerEventAttendeesList();
  }
}

function openEventQrRoster(eventId) {
  selectedQrEventId = parseInt(eventId, 10);
  const sel = document.getElementById('qrEventSelect');
  if (sel) sel.value = String(selectedQrEventId);
  switchAdminTab('admin-qr');
  renderPerEventAttendeesList();
}

function onQrEventChanged(val) {
  selectedQrEventId = parseInt(val, 10);
  renderPerEventAttendeesList();
}

function renderPerEventAttendeesList() {
  const evId = selectedQrEventId || parseInt(document.getElementById('qrEventSelect')?.value || '1', 10);
  const ev = db.events.find((e) => e.id === evId) || db.events[0];
  const tbody = document.getElementById('perEventAttendeesTableBody');
  const subtitle = document.getElementById('selectedEventRosterSubtitle');
  const badge = document.getElementById('selectedEventRosterCount');

  if (!tbody) return;
  const list = (db.eventAttendance && db.eventAttendance[ev?.id]) ? db.eventAttendance[ev.id] : [];

  if (subtitle && ev) {
    subtitle.textContent = `QR check-in list for "${ev.title}" (${ev.date})`;
  }
  if (badge) {
    badge.textContent = `${list.length} Present`;
  }

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="4" class="text-muted text-center">No QR check-ins recorded for this event yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = list
    .map(
      (item, idx) => `
      <tr>
        <td><strong>${idx + 1}</strong></td>
        <td><span class="reg-count-pill">${item.studentId}</span></td>
        <td><strong>${item.studentName}</strong></td>
        <td>${item.time}</td>
      </tr>
    `
    )
    .join('');
}

function renderAdminAll() {
  const totalCheckIns = Object.values(db.eventAttendance || {}).reduce((sum, arr) => sum + arr.length, 0);
  const totalEvents = 19 + db.events.length;
  const totalStudents = 3246 + db.students.length;
  const totalRegs = 2325 + db.events.reduce((acc, ev) => acc + ev.registeredCount, 0);
  const totalAttendees = 2410 + totalCheckIns;

  document.getElementById('kpiTotalEvents').textContent = totalEvents;
  document.getElementById('kpiTotalStudents').textContent = totalStudents.toLocaleString();
  document.getElementById('kpiTotalRegs').textContent = totalRegs.toLocaleString();
  document.getElementById('kpiTotalAttendees').textContent = totalAttendees.toLocaleString();
  document.getElementById('adminNotifBadge').textContent = db.notifications.length;
  document.getElementById('adminTopBellCount').textContent = db.notifications.length;

  drawAttendanceChart('month');

  document.getElementById('adminDashboardUpcomingList').innerHTML = db.events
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
          <p><i class="fa-regular fa-clock"></i> ${ev.time} • ${ev.location}</p>
        </div>
        <span class="reg-count-pill"><i class="fa-solid fa-qrcode text-blue"></i> ${(db.eventAttendance[ev.id] || []).length} QR</span>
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
    .map((ev) => {
      const qrCount = (db.eventAttendance[ev.id] || []).length;
      return `
      <tr>
        <td><strong>${ev.title}</strong> <a href="${buildGoogleAiEventUrl(ev)}" target="_blank" rel="noopener noreferrer" class="mini-ai-link"><i class="fa-brands fa-google"></i> AI</a></td>
        <td><span class="reg-count-pill">${ev.category}</span></td>
        <td>${ev.date} (${ev.time})</td>
        <td>${ev.location}</td>
        <td><strong>${ev.registeredCount}</strong> / ${ev.capacity}</td>
        <td><span class="status-pill-registered">${qrCount} Present</span></td>
        <td>
          <button class="btn-link-sm" onclick="openEventQrRoster(${ev.id})"><i class="fa-solid fa-qrcode"></i> QR List</button>
          <button class="btn-danger-sm" onclick="deleteEvent(${ev.id})"><i class="fa-solid fa-trash"></i></button>
        </td>
      </tr>
    `;
    })
    .join('');

  document.getElementById('adminStudentsTableBody').innerHTML = db.students
    .map(
      (stu) => `
      <tr>
        <td><strong>${stu.id}</strong></td>
        <td>${stu.name}</td>
        <td>${stu.faculty}</td>
        <td>${stu.group}</td>
        <td><strong>${stu.attendedCount}</strong> events</td>
        <td>
          <button class="btn-danger-sm" onclick="deleteStudent('${stu.id}')">Remove</button>
        </td>
      </tr>
    `
    )
    .join('');

  const qrSel = document.getElementById('qrEventSelect');
  if (qrSel) {
    if (!selectedQrEventId && db.events[0]) selectedQrEventId = db.events[0].id;
    qrSel.innerHTML = db.events
      .map((ev) => `<option value="${ev.id}" ${ev.id === selectedQrEventId ? 'selected' : ''}>${ev.title} (${ev.date})</option>`)
      .join('');
  }
  renderPerEventAttendeesList();

  // Flatten per-event attendance records for Department Breakdown & Reports
  const flatCheckins = [];
  db.events.forEach((ev) => {
    const arr = db.eventAttendance[ev.id] || [];
    arr.forEach((rec) => {
      flatCheckins.push({
        eventId: ev.id,
        eventTitle: ev.title,
        studentId: rec.studentId,
        studentName: rec.studentName,
        faculty: rec.faculty || 'General',
        time: rec.time
      });
    });
  });

  const facultyStats = {};
  flatCheckins.forEach((c) => {
    if (!facultyStats[c.faculty]) {
      facultyStats[c.faculty] = { count: 0, uniqueIds: new Set() };
    }
    facultyStats[c.faculty].count += 1;
    facultyStats[c.faculty].uniqueIds.add(c.studentId);
  });

  const facKeys = Object.keys(facultyStats);
  document.getElementById('reportsCollegeCards').innerHTML = facKeys.length
    ? facKeys
        .map(
          (fac) => `
        <div class="info-stat-box">
          <h4>${fac}</h4>
          <p class="text-muted mt-12">Unique Attendees: <strong>${facultyStats[fac].uniqueIds.size}</strong></p>
          <p class="text-muted">Event Check-Ins: <strong>${facultyStats[fac].count}</strong></p>
        </div>
      `
        )
        .join('')
    : '<p class="text-muted">No QR check-ins recorded yet.</p>';

  const previewBody = document.getElementById('reportsAttendeesPreviewBody');
  if (previewBody) {
    previewBody.innerHTML = flatCheckins.length
      ? flatCheckins
          .map(
            (r) => `
          <tr>
            <td><strong>${r.eventTitle}</strong></td>
            <td>${r.studentId}</td>
            <td>${r.studentName}</td>
            <td>${r.faculty}</td>
            <td>${r.time}</td>
          </tr>
        `
          )
          .join('')
      : `<tr><td colspan="5" class="text-muted text-center">No check-ins yet.</td></tr>`;
  }

  document.getElementById('collegesGrid').innerHTML = db.colleges
    .map(
      (c) => `
      <div class="info-stat-box">
        <h4>${c.name}</h4>
        <p class="text-muted mt-12">Lead: <strong>${c.lead}</strong></p>
        <p class="text-muted">Active Members: <strong>${c.members}</strong></p>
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
  const w = Math.max(240, rect.width || 420);
  canvas.width = w * dpr;
  canvas.height = 195 * dpr;
  ctx.scale(dpr, dpr);

  const height = 195;
  ctx.clearRect(0, 0, w, height);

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
    ctx.lineTo(w - 14, y);
    ctx.stroke();
    ctx.fillText(val, 6, y + 4);
  });

  const barAreaWidth = (w - 60) / labels.length;
  const barW = Math.min(32, barAreaWidth * 0.55);

  labels.forEach((lbl, i) => {
    const x = 52 + i * barAreaWidth;
    const barH = (values[i] / maxVal) * (height - 45);
    const y = height - 28 - barH;

    const grad = ctx.createLinearGradient(0, y, 0, height - 28);
    grad.addColorStop(0, '#6366f1');
    grad.addColorStop(1, '#06b6d4');
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.roundRect(x, y, barW, barH, [6, 6, 0, 0]);
    ctx.fill();

    ctx.fillStyle = '#64748b';
    ctx.fillText(lbl, x + 4, height - 10);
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
    Design: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=640&q=80'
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
  db.eventAttendance[newEvent.id] = [];
  selectedQrEventId = newEvent.id;

  db.activities.unshift({
    type: 'blue',
    text: `<strong>Admin</strong> created <em>${title}</em>`,
    time: 'Just now'
  });
  db.notifications.unshift({
    id: Date.now(),
    title: `New Event: ${title}`,
    desc: `${title} on ${date} at ${location}.`,
    time: 'Just now'
  });

  saveDatabase();
  e.target.reset();
  renderAdminAll();
  switchAdminTab('admin-events');
  showToast(`Event "${title}" created with its own QR list!`);
});

function deleteEvent(eventId) {
  db.events = db.events.filter((ev) => ev.id !== eventId);
  if (db.eventAttendance) delete db.eventAttendance[eventId];
  if (selectedQrEventId === eventId) {
    selectedQrEventId = db.events[0]?.id || null;
  }
  saveDatabase();
  renderAdminAll();
  showToast('Event deleted.');
}

function deleteStudent(stuId) {
  db.students = db.students.filter((s) => s.id !== stuId);
  saveDatabase();
  renderAdminAll();
  showToast('Member removed.');
}

/* ==================== QR VERIFICATION PER EVENT ==================== */
function parseStudentIdFromQrPayload(rawText) {
  const clean = rawText.trim();
  if (clean.startsWith('PULSE:') || clean.startsWith('OUST:')) {
    const body = clean.split(':')[1] || '';
    return body.split('|')[0].trim();
  }
  return clean;
}

function verifyAndCheckInStudent(rawPayload) {
  const eventId = parseInt(document.getElementById('qrEventSelect').value, 10);
  selectedQrEventId = eventId;
  const stuId = parseStudentIdFromQrPayload(rawPayload);
  const resultBox = document.getElementById('qrScanResultBox');

  const student = db.students.find((s) => s.id === stuId);
  const event = db.events.find((ev) => ev.id === eventId);

  if (!student || !event) {
    resultBox.className = 'scan-result-error';
    resultBox.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> Member ID "${stuId}" not found. Try 2026101.`;
    return;
  }

  if (!db.eventAttendance[event.id]) db.eventAttendance[event.id] = [];

  const alreadyCheckedIn = db.eventAttendance[event.id].some((r) => r.studentId === student.id);
  const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  if (!alreadyCheckedIn) {
    db.eventAttendance[event.id].unshift({
      studentId: student.id,
      studentName: student.name,
      faculty: student.faculty,
      time: nowStr
    });
    student.attendedCount += 1;
    if (!student.registeredEventIds.includes(event.id)) {
      student.registeredEventIds.push(event.id);
      event.registeredCount += 1;
    }
    db.activities.unshift({
      type: 'green',
      text: `<strong>${student.name}</strong> (${student.id}) checked in at <em>${event.title}</em>`,
      time: 'Just now'
    });
  }

  saveDatabase();
  renderAdminAll();
  resultBox.className = 'scan-result-success';
  resultBox.innerHTML = `<i class="fa-solid fa-circle-check"></i> <strong>${student.name}</strong> (ID: ${student.id}) added to <strong>${event.title}</strong> attendance list!`;
  showToast(`Checked in ${student.name} for ${event.title}`);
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
    showToast('Camera unavailable in this browser.');
    return;
  }
  try {
    webcamStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    video.srcObject = webcamStream;
    area.style.display = 'block';
    showToast('Camera started.');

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
    }
  } catch (err) {
    showToast('Could not open camera. Try Scan QR PNG or enter Member ID.');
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
  const idMatch = file.name.match(/(\d{5,9})/);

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
    showToast('QR code not detected in image.');
  }
  event.target.value = '';
}

document.getElementById('broadcastForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('notifTitle').value.trim();
  const desc = document.getElementById('notifMessage').value.trim();

  db.notifications.unshift({ id: Date.now(), title, desc, time: 'Just now' });
  db.activities.unshift({ type: 'blue', text: `<strong>Admin</strong> sent broadcast: <em>${title}</em>`, time: 'Just now' });

  saveDatabase();
  e.target.reset();
  renderAdminAll();
  showToast('Broadcast sent!');
});

function exportAttendanceExcel() {
  const rows = [];
  db.events.forEach((ev) => {
    const list = db.eventAttendance[ev.id] || [];
    list.forEach((rec, i) => {
      rows.push({
        'Event Title': ev.title,
        'Event Date': ev.date,
        '#': i + 1,
        'Member ID': rec.studentId,
        'Attendee Name': rec.studentName,
        'Department': rec.faculty || 'General',
        'Check-In Time': rec.time
      });
    });
  });

  if (!rows.length) {
    showToast('No QR attendance entries to export yet.');
    return;
  }

  if (typeof XLSX !== 'undefined') {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(rows);
    ws['!cols'] = [{ wch: 26 }, { wch: 14 }, { wch: 6 }, { wch: 14 }, { wch: 22 }, { wch: 20 }, { wch: 14 }];
    XLSX.utils.book_append_sheet(wb, ws, 'Per-Event QR Attendance');
    XLSX.writeFile(wb, 'CampusPulse_Event_QR_Attendance_2026.xlsx');
    showToast('Excel (.xlsx) downloaded!');
  }
}

function handleAdminSearch(query) {
  const q = query.toLowerCase();
  if (!q) return;
  const matchedEvent = db.events.find((ev) => ev.title.toLowerCase().includes(q));
  if (matchedEvent) switchAdminTab('admin-events');
}

/* ==================== MEMBER PORTAL ==================== */
function enterStudentPortal() {
  document.getElementById('authScreen').style.display = 'none';
  document.getElementById('adminPortal').style.display = 'none';
  document.getElementById('studentPortal').style.display = 'flex';
  switchStudentTab('stu-dashboard');
  renderStudentAll();
  showToast(`Welcome, ${currentStudent.name}!`);
}

function switchStudentTab(tabId, btnEl) {
  closeMobileSidebars();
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
  const qrPayload = `PULSE:${student.id}|${student.name}|${student.faculty}`;
  const dashContainer = document.getElementById('studentDashboardQrContainer');
  const largeContainer = document.getElementById('studentLargeQrContainer');

  if (dashContainer) {
    dashContainer.innerHTML = '';
    new QRCode(dashContainer, {
      text: qrPayload,
      width: 132,
      height: 132,
      colorDark: '#0f172a',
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
      colorDark: '#0f172a',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.H
    });
  }

  document.getElementById('stuQrCaptionId').textContent = `PULSE:${student.id}`;
  document.getElementById('qrPassStudentName').textContent = student.name;
  document.getElementById('qrPassStudentId').textContent = `ID: ${student.id} • ${student.faculty}`;
}

function renderStudentAll() {
  currentStudent = db.students.find((s) => s.id === currentStudent.id) || currentStudent;

  const firstName = currentStudent.name.split(' ')[0];
  document.getElementById('stuWelcomeFirstName').textContent = firstName;
  document.getElementById('stuTopName').textContent = currentStudent.name;
  document.getElementById('stuTopAvatar').src = `https://ui-avatars.com/api/?name=${encodeURIComponent(currentStudent.name)}&background=4F46E5&color=fff&bold=true`;

  document.getElementById('stuKpiUpcoming').textContent = db.events.length;
  document.getElementById('stuKpiMyEvents').textContent = currentStudent.registeredEventIds.length;
  document.getElementById('stuKpiAttended').textContent = currentStudent.attendedCount;
  const rate = Math.min(100, Math.round((currentStudent.attendedCount / Math.max(1, currentStudent.totalEligible)) * 100));
  document.getElementById('stuKpiRate').textContent = `${rate}%`;

  document.getElementById('stuSidebarNotifBadge').textContent = db.notifications.length;
  document.getElementById('stuTopBellCount').textContent = db.notifications.length;
  document.getElementById('stuCardNotifCount').textContent = db.notifications.length;

  renderRealQrCodes(currentStudent);

  document.getElementById('stuDashboardEventsGrid').innerHTML = db.events
    .slice(0, 3)
    .map((ev) => buildEventCardHTML(ev))
    .join('');

  const filtered =
    activeCategoryFilter === 'ALL'
      ? db.events
      : db.events.filter((ev) => ev.category === activeCategoryFilter);

  document.getElementById('stuAllEventsGrid').innerHTML = filtered
    .map((ev) => buildEventCardHTML(ev))
    .join('');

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
              <h4>${ev.title} <a href="${buildGoogleAiEventUrl(ev)}" target="_blank" rel="noopener noreferrer" class="mini-ai-link"><i class="fa-brands fa-google"></i> AI</a></h4>
              <span><i class="fa-regular fa-clock"></i> ${ev.time} • ${ev.location}</span>
            </div>
          </div>
          <span class="status-pill-registered"><i class="fa-solid fa-circle-check"></i> Registered</span>
        </div>
      `
        )
        .join('')
    : '<p class="text-muted">No registered events yet.</p>';

  document.getElementById('stuDashboardRegisteredList').innerHTML = regHTML;
  document.getElementById('stuFullRegisteredList').innerHTML = regHTML;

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

  const getStudentBadge = (pts) => {
    if (pts >= 800) return '🏆 Top Trailblazer';
    if (pts >= 600) return '⭐ Rising Star';
    return '🚀 Active Member';
  };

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
        <h4>Activity Points</h4>
        <p class="text-muted mt-12"><strong>${myPoints} Points</strong> (100 pts / event)</p>
      </div>
      <div class="info-stat-box">
        <h4>Leaderboard Rank</h4>
        <p class="text-muted mt-12"><strong>#${myRank}</strong> of ${rankedStudents.length}</p>
      </div>
      <div class="info-stat-box">
        <h4>Current Badge</h4>
        <p class="text-muted mt-12"><strong>${myBadge}</strong></p>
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
        <tr style="${isMe ? 'background:#eef2ff; font-weight:600;' : ''}">
          <td><strong>#${idx + 1}</strong></td>
          <td>${stu.name} ${isMe ? '(You)' : ''}</td>
          <td>${stu.faculty}</td>
          <td>${stu.attendedCount}</td>
          <td><strong>${pts} pts</strong></td>
          <td><span class="reg-count-pill">${getStudentBadge(pts)}</span></td>
        </tr>
      `;
      })
      .join('');
  }

  const certGrid = document.getElementById('stuCertificatesGrid');
  if (certGrid) {
    const earnedEvents = db.events.filter((ev) => currentStudent.registeredEventIds.includes(ev.id));
    certGrid.innerHTML = earnedEvents.length
      ? earnedEvents
          .map(
            (ev) => `
          <div class="info-stat-box" style="border-left: 4px solid #4f46e5;">
            <h4><i class="fa-solid fa-award text-gold"></i> ${ev.title}</h4>
            <p class="text-muted mt-12">Date: <strong>${ev.date}</strong> • ${ev.location}</p>
            <button class="btn-primary mt-12" style="padding:7px 14px; font-size:12px;" onclick="openCertificateModal('${ev.title.replace(/'/g, "\'")}', '${ev.date}')">
              <i class="fa-solid fa-eye"></i> Certificate
            </button>
          </div>
        `
          )
          .join('')
      : '<p class="text-muted">Register for an event to view its certificate.</p>';
  }

  document.getElementById('stuProfileDetails').innerHTML = `
    <div class="form-field"><label>Full Name</label><input type="text" value="${currentStudent.name}" readonly /></div>
    <div class="form-field"><label>Member ID</label><input type="text" value="${currentStudent.id}" readonly /></div>
    <div class="form-field"><label>Department</label><input type="text" value="${currentStudent.faculty}" readonly /></div>
    <div class="form-field"><label>Group</label><input type="text" value="${currentStudent.group}" readonly /></div>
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
          <span><i class="fa-regular fa-calendar"></i> ${ev.monthShort} ${ev.dayNum}, 2026 • ${ev.time}</span>
          <span><i class="fa-solid fa-location-dot"></i> ${ev.location} • ${ev.registeredCount}/${ev.capacity}</span>
        </div>
        <div class="event-card-actions">
          <button class="btn-register-event ${isReg ? 'registered' : ''}" onclick="toggleStudentEventRegistration(${ev.id})">
            ${isReg ? '<i class="fa-solid fa-check"></i> Registered' : 'Register Now'}
          </button>
          <a href="${googleAiUrl}" target="_blank" rel="noopener noreferrer" class="btn-google-ai">
            <i class="fa-brands fa-google"></i> Event Overview (AI)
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
    showToast(`Registered for "${ev.title}"!`);
  } else {
    currentStudent.registeredEventIds.splice(idx, 1);
    ev.registeredCount = Math.max(0, ev.registeredCount - 1);
    showToast(`Cancelled "${ev.title}".`);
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
  const qrCanvas =
    document.querySelector('#studentLargeQrContainer canvas') ||
    document.querySelector('#studentDashboardQrContainer canvas');

  if (!qrCanvas) {
    showToast('QR code is generating...');
    return;
  }

  const passCanvas = document.createElement('canvas');
  passCanvas.width = 460;
  passCanvas.height = 560;
  const ctx = passCanvas.getContext('2d');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, passCanvas.width, passCanvas.height);

  const grad = ctx.createLinearGradient(0, 0, 460, 110);
  grad.addColorStop(0, '#0f172a');
  grad.addColorStop(0.55, '#4f46e5');
  grad.addColorStop(1, '#06b6d4');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 460, 110);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('CAMPUSPULSE', 230, 52);
  ctx.fillStyle = '#e0e7ff';
  ctx.font = '13px Arial';
  ctx.fillText('EVENT CHECK-IN QR PASS', 230, 80);

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.strokeRect(105, 142, 250, 250);
  ctx.drawImage(qrCanvas, 120, 157, 220, 220);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 21px Arial';
  ctx.fillText(currentStudent.name, 230, 434);

  ctx.fillStyle = '#4f46e5';
  ctx.font = 'bold 16px monospace';
  ctx.fillText(`ID: ${currentStudent.id}`, 230, 462);

  ctx.fillStyle = '#475569';
  ctx.font = '14px Arial';
  ctx.fillText(`${currentStudent.faculty} • ${currentStudent.group}`, 230, 488);

  const link = document.createElement('a');
  link.download = `CampusPulse_Pass_${currentStudent.id}.png`;
  link.href = passCanvas.toDataURL('image/png');
  link.click();
  showToast(`Downloaded QR pass for ${currentStudent.name}`);
}
