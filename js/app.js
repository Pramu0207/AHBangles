/**
 * Jnana Sagara School - Master Application Controller
 * Manages routing, tabs, admissions submission, gallery filtering, modals, and notifications
 */

const App = {
  currentView: 'public', // 'public' or 'portal'
  currentPortalTab: 'attendance',

  init() {
    this.bindGlobalEvents();
    this.bindAdmissionsForm();
    this.bindGalleryFilters();
    this.renderPublicDynamicData();
    this.renderTimetable();
    this.renderFeeOverview();

    // Initialize modules
    AttendanceModule.init();
    MarksModule.init();
    ReportCardModule.init();
    ReportCardModule.populateStudentDropdown();
    ReportCardModule.renderReportCard();

    // Check URL hash if user navigated to #portal or #admissions
    const hash = window.location.hash.replace('#', '');
    if (hash === 'portal') {
      this.switchView('portal');
    } else if (hash.startsWith('portal-')) {
      const tab = hash.replace('portal-', '');
      this.switchView('portal');
      this.switchPortalTab(tab);
    }
  },

  bindGlobalEvents() {
    // Switch between Public website and School Management Portal
    document.querySelectorAll('[data-action="open-portal"]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        this.switchView('portal');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    document.querySelectorAll('[data-action="open-public"]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        this.switchView('public');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Portal Navigation Tabs
    const portalTabs = document.querySelectorAll('.portal-tab-btn');
    portalTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-tab');
        this.switchPortalTab(target);
      });
    });

    // Mobile Hamburger Menu
    const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu-dropdown');
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
    }

    // Reset Demo Data Button
    const resetDataBtn = document.getElementById('btn-reset-demo-data');
    if (resetDataBtn) {
      resetDataBtn.addEventListener('click', () => {
        if (confirm("Reset all attendance, marks, and applications to default demo state?")) {
          window.jsStore.reset();
          App.showToast("Data reset to initial state!", "info");
          location.reload();
        }
      });
    }
  },

  switchView(viewName) {
    this.currentView = viewName;
    const publicView = document.getElementById('view-public-website');
    const portalView = document.getElementById('view-school-portal');

    if (viewName === 'portal') {
      if (publicView) publicView.classList.add('hidden');
      if (portalView) portalView.classList.remove('hidden');
      document.title = "School ERP Management System • Jnana Sagara School";
    } else {
      if (portalView) portalView.classList.add('hidden');
      if (publicView) publicView.classList.remove('hidden');
      document.title = "Jnana Sagara International School • Nurturing Wisdom, Inspiring Excellence";
    }
  },

  switchPortalTab(tabName) {
    this.currentPortalTab = tabName;

    // Update Tab UI Buttons
    document.querySelectorAll('.portal-tab-btn').forEach(btn => {
      if (btn.getAttribute('data-tab') === tabName) {
        btn.classList.add('tab-active');
        btn.classList.remove('text-slate-500');
      } else {
        btn.classList.remove('tab-active');
        btn.classList.add('text-slate-500');
      }
    });

    // Update Content Sections
    document.querySelectorAll('.portal-tab-content').forEach(sec => {
      sec.classList.add('hidden');
    });

    const targetSec = document.getElementById(`portal-tab-${tabName}`);
    if (targetSec) {
      targetSec.classList.remove('hidden');
    }

    if (tabName === 'scorecard') {
      ReportCardModule.populateStudentDropdown();
      ReportCardModule.renderReportCard();
    } else if (tabName === 'attendance') {
      AttendanceModule.renderStudentAttendance();
    } else if (tabName === 'staff') {
      AttendanceModule.renderStaffAttendance();
    } else if (tabName === 'marks') {
      MarksModule.renderMarksEntryTable();
    }
  },

  bindAdmissionsForm() {
    const form = document.getElementById('admission-online-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const studentName = document.getElementById('adm-student-name')?.value.trim();
      const grade = document.getElementById('adm-grade-select')?.value;
      const dob = document.getElementById('adm-dob')?.value;
      const gender = document.getElementById('adm-gender')?.value;
      const parentName = document.getElementById('adm-parent-name')?.value.trim();
      const phone = document.getElementById('adm-phone')?.value.trim();
      const email = document.getElementById('adm-email')?.value.trim();
      const address = document.getElementById('adm-address')?.value.trim();
      const prevSchool = document.getElementById('adm-prev-school')?.value.trim();

      if (!studentName || !grade || !parentName || !phone) {
        App.showToast("Please fill in all mandatory admission fields.", "error");
        return;
      }

      const application = window.jsStore.addAdmissionApplication({
        studentName,
        grade,
        dob,
        gender,
        parentName,
        phone,
        email,
        address,
        prevSchool,
        status: "Application Under Review"
      });

      // Show Confirmation Modal
      const modal = document.getElementById('modal-admission-success');
      const refEl = document.getElementById('admission-ref-number');
      const nameEl = document.getElementById('admission-confirm-name');
      const gradeEl = document.getElementById('admission-confirm-grade');

      if (refEl) refEl.textContent = application.refId;
      if (nameEl) nameEl.textContent = application.studentName;
      if (gradeEl) gradeEl.textContent = application.grade;

      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }

      form.reset();
      App.showToast("Admission Application Submitted Successfully!", "success");
    });
  },

  bindGalleryFilters() {
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    const items = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-filter');

        filterBtns.forEach(b => {
          b.classList.remove('bg-blue-900', 'text-white', 'shadow-sm');
          b.classList.add('bg-slate-100', 'text-slate-600');
        });
        btn.classList.remove('bg-slate-100', 'text-slate-600');
        btn.classList.add('bg-blue-900', 'text-white', 'shadow-sm');

        items.forEach(item => {
          if (cat === 'all' || item.getAttribute('data-category') === cat) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  },

  renderPublicDynamicData() {
    // Render Circulars
    const circContainer = document.getElementById('public-circulars-container');
    if (circContainer) {
      circContainer.innerHTML = window.jsStore.state.circulars.map(c => `
        <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-xs hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="flex items-start gap-4">
            <div class="p-3 rounded-xl bg-blue-50 text-blue-900 shrink-0">
              <span class="font-bold text-xs font-mono block">${c.date.slice(0, 6)}</span>
              <span class="text-xs text-slate-500 font-mono">${c.date.slice(-4)}</span>
            </div>
            <div>
              <div class="flex items-center gap-2 mb-1">
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${c.urgent ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'}">
                  ${c.category}
                </span>
                <span class="text-xs text-slate-400">For: ${c.target}</span>
              </div>
              <h4 class="font-bold text-slate-900 text-base hover:text-blue-900 cursor-pointer">${c.title}</h4>
              <p class="text-xs text-slate-600 mt-1">${c.summary}</p>
            </div>
          </div>
          <button onclick="App.showNoticeModal('${c.id}')" class="shrink-0 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 self-start md:self-center">
            View Official Notice →
          </button>
        </div>
      `).join('');
    }

    // Render House Points
    const houseGrid = document.getElementById('house-points-grid');
    if (houseGrid) {
      houseGrid.innerHTML = window.jsStore.state.houseStandings.map(h => `
        <div class="p-4 rounded-xl border ${h.border} bg-white shadow-xs">
          <div class="flex items-center justify-between mb-2">
            <div class="flex items-center gap-2">
              <span class="text-xl">${h.emblem}</span>
              <span class="font-bold text-slate-900 text-sm">${h.name}</span>
            </div>
            <span class="text-xs font-mono font-bold px-2 py-0.5 rounded ${h.bg} text-white">#${h.rank}</span>
          </div>
          <div class="flex items-baseline justify-between mt-3">
            <span class="text-xs text-slate-400 font-medium">Khelotsav Points</span>
            <span class="text-lg font-black text-slate-900">${h.points} <span class="text-xs text-slate-400 font-normal">pts</span></span>
          </div>
        </div>
      `).join('');
    }
  },

  renderTimetable() {
    const tableBody = document.getElementById('timetable-tbody');
    if (!tableBody) return;

    const schedule = window.jsStore.state.timetable["Class 10-A"] || [];
    tableBody.innerHTML = schedule.map((row, idx) => `
      <tr class="${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'} border-b border-slate-100">
        <td class="py-3 px-4 font-bold text-slate-900 text-xs font-mono">${row.period}</td>
        <td class="py-3 px-4 text-xs font-semibold text-slate-800">${row.mon}</td>
        <td class="py-3 px-4 text-xs font-semibold text-slate-800">${row.tue}</td>
        <td class="py-3 px-4 text-xs font-semibold text-slate-800">${row.wed}</td>
        <td class="py-3 px-4 text-xs font-semibold text-slate-800">${row.thu}</td>
        <td class="py-3 px-4 text-xs font-semibold text-slate-800">${row.fri}</td>
        <td class="py-3 px-4 text-xs font-semibold text-slate-800">${row.sat}</td>
      </tr>
    `).join('');
  },

  renderFeeOverview() {
    const tableBody = document.getElementById('fee-overview-tbody');
    if (!tableBody) return;

    const students = window.jsStore.state.students;
    tableBody.innerHTML = students.map(s => {
      const isPaid = s.feesStatus === 'Paid';
      const isPartial = s.feesStatus === 'Partial';

      return `
        <tr class="border-b border-slate-100 hover:bg-slate-50/70">
          <td class="py-3 px-4 font-mono font-semibold text-xs text-slate-700">${s.id}</td>
          <td class="py-3 px-4 font-bold text-slate-900 text-sm">${s.name}</td>
          <td class="py-3 px-4 text-xs text-slate-600">${s.class}</td>
          <td class="py-3 px-4 text-xs font-mono font-bold text-slate-800">₹ 1,28,000</td>
          <td class="py-3 px-4">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
              isPaid ? 'bg-emerald-100 text-emerald-800' : (isPartial ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800')
            }">
              ${s.feesStatus}
            </span>
          </td>
          <td class="py-3 px-4 text-right">
            <button onclick="App.openFeeReceipt('${s.id}')" class="text-xs font-bold text-blue-600 hover:underline">
              Receipt Slip →
            </button>
          </td>
        </tr>
      `;
    }).join('');
  },

  openFeeReceipt(studentId) {
    const student = window.jsStore.getStudentById(studentId);
    if (!student) return;

    const receiptNo = "JS-REC-" + Math.floor(100000 + Math.random() * 900000);
    const dateStr = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

    alert(
      `--- JNANA SAGARA INTERNATIONAL SCHOOL ---\n` +
      `OFFICIAL FEE ACKNOWLEDGMENT RECEIPT\n` +
      `Receipt No: ${receiptNo}\n` +
      `Date: ${dateStr}\n\n` +
      `Student: ${student.name} (${student.id})\n` +
      `Class: ${student.class} | Roll: #${student.rollNo}\n` +
      `Parent: ${student.fatherName}\n` +
      `Status: ${student.feesStatus}\n` +
      `Amount: ₹ 1,28,000/- (Term 1 & 2 Composite Fee)\n` +
      `Payment Mode: Net Banking / Unified Payments\n` +
      `------------------------------------------\n` +
      `Thank you for keeping dues cleared!`
    );
  },

  showNoticeModal(circularId) {
    const circ = window.jsStore.state.circulars.find(c => c.id === circularId);
    if (!circ) return;

    alert(
      `[OFFICIAL CIRCULAR - JNANA SAGARA SCHOOL]\n` +
      `Reference: ${circ.id}\n` +
      `Date: ${circ.date}\n` +
      `Subject: ${circ.title}\n` +
      `Target: ${circ.target}\n\n` +
      `${circ.summary}\n\n` +
      `By Order: Office of the Principal & Academic Council`
    );
  },

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast-msg toast-${type}`;

    let icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '❌';
    if (type === 'warning') icon = '⚠️';

    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
};

// Global Boot
window.addEventListener('DOMContentLoaded', () => {
  App.init();
});
