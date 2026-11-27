/**
 * Jnana Sagara School - Attendance Module
 * Handles Student Attendance & Staff/Teacher Attendance Tracking
 */

const AttendanceModule = {
  currentStudentClass: 'Class 10-A',
  currentStudentFilter: 'ALL',
  currentSearchQuery: '',
  currentStaffDept: 'ALL',

  init() {
    this.bindEvents();
    this.renderStudentAttendance();
    this.renderStaffAttendance();
  },

  bindEvents() {
    // Class selector
    const classSelect = document.getElementById('attendance-class-select');
    if (classSelect) {
      classSelect.addEventListener('change', (e) => {
        this.currentStudentClass = e.target.value;
        this.renderStudentAttendance();
      });
    }

    // Status Filter buttons (All, Present, Absent, Late)
    const filterBtns = document.querySelectorAll('.att-filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('bg-navy', 'text-white', 'bg-blue-600'));
        filterBtns.forEach(b => b.classList.add('bg-slate-100', 'text-slate-600'));
        btn.classList.remove('bg-slate-100', 'text-slate-600');
        btn.classList.add('bg-blue-600', 'text-white');
        this.currentStudentFilter = btn.getAttribute('data-status');
        this.renderStudentAttendance();
      });
    });

    // Student Search Input
    const searchInput = document.getElementById('attendance-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.currentSearchQuery = e.target.value.toLowerCase().trim();
        this.renderStudentAttendance();
      });
    }

    // Mark All Present
    const markAllBtn = document.getElementById('btn-mark-all-present');
    if (markAllBtn) {
      markAllBtn.addEventListener('click', () => {
        window.jsStore.markAllStudentsAttendance(this.currentStudentClass, 'Present');
        App.showToast(`All students in ${this.currentStudentClass} marked Present!`, 'success');
        this.renderStudentAttendance();
      });
    }

    // Notify Absentees
    const notifyBtn = document.getElementById('btn-notify-absentees');
    if (notifyBtn) {
      notifyBtn.addEventListener('click', () => {
        this.openAbsenteeNotifyModal();
      });
    }

    // Export CSV
    const exportBtn = document.getElementById('btn-export-attendance-csv');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        this.exportAttendanceCSV();
      });
    }

    // Staff Department Filter
    const staffDeptSelect = document.getElementById('staff-dept-select');
    if (staffDeptSelect) {
      staffDeptSelect.addEventListener('change', (e) => {
        this.currentStaffDept = e.target.value;
        this.renderStaffAttendance();
      });
    }
  },

  renderStudentAttendance() {
    const tableBody = document.getElementById('student-attendance-tbody');
    if (!tableBody) return;

    let students = window.jsStore.getStudents(this.currentStudentClass);

    // Filter by status if selected
    if (this.currentStudentFilter !== 'ALL') {
      students = students.filter(s => s.attendance.statusToday === this.currentStudentFilter);
    }

    // Filter by search query
    if (this.currentSearchQuery) {
      students = students.filter(s => 
        s.name.toLowerCase().includes(this.currentSearchQuery) ||
        s.id.toLowerCase().includes(this.currentSearchQuery) ||
        String(s.rollNo).includes(this.currentSearchQuery)
      );
    }

    // Update Live Metrics
    const allInClass = window.jsStore.getStudents(this.currentStudentClass);
    const totalCount = allInClass.length;
    const presentCount = allInClass.filter(s => s.attendance.statusToday === 'Present').length;
    const absentCount = allInClass.filter(s => s.attendance.statusToday === 'Absent').length;
    const lateCount = allInClass.filter(s => s.attendance.statusToday === 'Late').length;
    const rate = totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0;

    const elTotal = document.getElementById('stat-att-total');
    const elPresent = document.getElementById('stat-att-present');
    const elAbsent = document.getElementById('stat-att-absent');
    const elRate = document.getElementById('stat-att-rate');

    if (elTotal) elTotal.textContent = totalCount;
    if (elPresent) elPresent.textContent = presentCount;
    if (elAbsent) elAbsent.textContent = absentCount;
    if (elRate) elRate.textContent = `${rate}%`;

    // Render Table
    if (students.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="7" class="py-10 text-center text-slate-400">
            <i class="lucide-user-x text-3xl mb-2 block mx-auto text-slate-300"></i>
            No students found matching your criteria.
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = students.map(s => {
      const status = s.attendance.statusToday;
      const isPresent = status === 'Present';
      const isAbsent = status === 'Absent';
      const isLate = status === 'Late';

      const overallPercent = Math.round((s.attendance.presentDays / s.attendance.totalDays) * 100);

      return `
        <tr class="border-b border-slate-100 hover:bg-slate-50/80 transition-colors">
          <td class="py-3 px-4 font-semibold text-slate-800 text-center w-12">#${s.rollNo}</td>
          <td class="py-3 px-4">
            <div class="flex items-center gap-3">
              <img src="${s.avatar}" alt="${s.name}" class="w-9 h-9 rounded-full object-cover border border-slate-200" />
              <div>
                <span class="font-bold text-slate-900 block">${s.name}</span>
                <span class="text-xs text-slate-500 font-mono">${s.id}</span>
              </div>
            </div>
          </td>
          <td class="py-3 px-4 text-slate-600 text-sm hidden md:table-cell">
            <div>
              <span class="block font-medium">${s.fatherName}</span>
              <span class="text-xs text-slate-500">${s.phone}</span>
            </div>
          </td>
          <td class="py-3 px-4 text-center">
            <div class="inline-flex items-center gap-2">
              <div class="w-16 bg-slate-200 rounded-full h-2 overflow-hidden">
                <div class="h-full ${overallPercent >= 85 ? 'bg-emerald-500' : (overallPercent >= 75 ? 'bg-amber-500' : 'bg-red-500')}" style="width: ${overallPercent}%"></div>
              </div>
              <span class="text-xs font-semibold ${overallPercent >= 85 ? 'text-emerald-700' : 'text-slate-700'}">${overallPercent}%</span>
            </div>
          </td>
          <td class="py-3 px-4 text-center">
            <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
              isPresent ? 'badge-present' : (isAbsent ? 'badge-absent' : 'badge-late')
            }">
              <span class="w-1.5 h-1.5 rounded-full mr-1.5 ${
                isPresent ? 'bg-emerald-500' : (isAbsent ? 'bg-red-500' : 'bg-amber-500')
              }"></span>
              ${status}
            </span>
          </td>
          <td class="py-3 px-4 text-right">
            <div class="inline-flex rounded-lg border border-slate-200 bg-white p-1 shadow-sm gap-1">
              <button 
                onclick="AttendanceModule.setStudentStatus('${s.id}', 'Present')"
                title="Mark Present" 
                class="px-2.5 py-1 rounded text-xs font-medium transition-all ${isPresent ? 'bg-emerald-600 text-white font-bold shadow' : 'text-slate-600 hover:bg-slate-100'}">
                P
              </button>
              <button 
                onclick="AttendanceModule.setStudentStatus('${s.id}', 'Absent')"
                title="Mark Absent" 
                class="px-2.5 py-1 rounded text-xs font-medium transition-all ${isAbsent ? 'bg-red-600 text-white font-bold shadow' : 'text-slate-600 hover:bg-slate-100'}">
                A
              </button>
              <button 
                onclick="AttendanceModule.setStudentStatus('${s.id}', 'Late')"
                title="Mark Late" 
                class="px-2.5 py-1 rounded text-xs font-medium transition-all ${isLate ? 'bg-amber-500 text-white font-bold shadow' : 'text-slate-600 hover:bg-slate-100'}">
                L
              </button>
            </div>
          </td>
          <td class="py-3 px-4 text-center">
            <button onclick="ReportCardModule.openReportCard('${s.id}')" class="text-blue-600 hover:text-blue-800 text-xs font-semibold hover:underline">
              View Card
            </button>
          </td>
        </tr>
      `;
    }).join('');
  },

  setStudentStatus(studentId, newStatus) {
    window.jsStore.updateStudentAttendance(studentId, newStatus);
    this.renderStudentAttendance();
    const student = window.jsStore.getStudentById(studentId);
    App.showToast(`Updated ${student ? student.name : 'Student'} to ${newStatus}`, 'info');
  },

  openAbsenteeNotifyModal() {
    const allInClass = window.jsStore.getStudents(this.currentStudentClass);
    const absentees = allInClass.filter(s => s.attendance.statusToday === 'Absent');

    const modal = document.getElementById('modal-notify-absentees');
    const container = document.getElementById('absentee-list-container');
    const countBadge = document.getElementById('absentee-modal-count');

    if (!modal || !container) return;

    if (countBadge) countBadge.textContent = absentees.length;

    if (absentees.length === 0) {
      container.innerHTML = `
        <div class="p-6 text-center text-slate-500 bg-slate-50 rounded-xl">
          <p class="font-medium text-emerald-600">Great news! No absentees recorded in ${this.currentStudentClass} today.</p>
        </div>
      `;
    } else {
      container.innerHTML = absentees.map(s => `
        <div class="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-white">
          <div class="flex items-center gap-3">
            <span class="w-7 h-7 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-xs">${s.rollNo}</span>
            <div>
              <p class="font-bold text-slate-900 text-sm">${s.name}</p>
              <p class="text-xs text-slate-500">Parent: ${s.fatherName} (${s.phone})</p>
            </div>
          </div>
          <span class="text-xs bg-red-50 text-red-700 font-semibold px-2 py-1 rounded border border-red-200">Absent Today</span>
        </div>
      `).join('');
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  },

  sendAbsenteeBroadcast() {
    const allInClass = window.jsStore.getStudents(this.currentStudentClass);
    const absentees = allInClass.filter(s => s.attendance.statusToday === 'Absent');
    
    document.getElementById('modal-notify-absentees')?.classList.add('hidden');
    App.showToast(`SMS & WhatsApp alerts successfully broadcasted to ${absentees.length} parents!`, 'success');
  },

  exportAttendanceCSV() {
    const students = window.jsStore.getStudents(this.currentStudentClass);
    let csv = "Roll No,Student ID,Name,Class,Parent Name,Phone,Status Today,Overall Attendance %\n";
    
    students.forEach(s => {
      const pct = Math.round((s.attendance.presentDays / s.attendance.totalDays) * 100);
      csv += `"${s.rollNo}","${s.id}","${s.name}","${s.class}","${s.fatherName}","${s.phone}","${s.attendance.statusToday}","${pct}%"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `Jnana_Sagara_Attendance_${this.currentStudentClass.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    App.showToast("Attendance CSV downloaded successfully!", "success");
  },

  /* =========================================================================
     STAFF & TEACHERS ATTENDANCE
     ========================================================================= */
  renderStaffAttendance() {
    const staffGrid = document.getElementById('staff-attendance-grid');
    if (!staffGrid) return;

    let teachers = window.jsStore.getTeachers(this.currentStaffDept);

    const totalStaff = window.jsStore.getTeachers().length;
    const presentStaff = window.jsStore.getTeachers().filter(t => t.statusToday === 'Present').length;
    const onLeaveStaff = window.jsStore.getTeachers().filter(t => t.statusToday === 'On Leave').length;
    const lateStaff = window.jsStore.getTeachers().filter(t => t.statusToday === 'Late').length;

    const elStaffTotal = document.getElementById('stat-staff-total');
    const elStaffPresent = document.getElementById('stat-staff-present');
    const elStaffLeave = document.getElementById('stat-staff-leave');

    if (elStaffTotal) elStaffTotal.textContent = totalStaff;
    if (elStaffPresent) elStaffPresent.textContent = presentStaff;
    if (elStaffLeave) elStaffLeave.textContent = onLeaveStaff;

    // Check for substitute teacher recommendations
    const absentTeachers = window.jsStore.getTeachers().filter(t => t.statusToday === 'On Leave');
    const subNotice = document.getElementById('substitute-alert-container');
    if (subNotice) {
      if (absentTeachers.length > 0) {
        subNotice.innerHTML = `
          <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
            <span class="text-xl">⚠️</span>
            <div class="text-sm">
              <span class="font-bold text-amber-900 block">Substitute Arrangement Needed:</span>
              <p class="text-amber-800 mt-0.5">
                <strong>${absentTeachers[0].name}</strong> (${absentTeachers[0].department}) is on leave today. 
                Auto-assigned Substitute: <strong>Mr. Vikram Joshi</strong> (Available during Periods 3 & 6).
              </p>
            </div>
          </div>
        `;
        subNotice.classList.remove('hidden');
      } else {
        subNotice.classList.add('hidden');
      }
    }

    staffGrid.innerHTML = teachers.map(t => {
      const isPresent = t.statusToday === 'Present';
      const isLeave = t.statusToday === 'On Leave';
      const isLate = t.statusToday === 'Late';

      return `
        <div class="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <img src="${t.avatar}" alt="${t.name}" class="w-12 h-12 rounded-xl object-cover border border-slate-200 shadow-xs" />
              <div>
                <h4 class="font-bold text-slate-900 text-sm sm:text-base leading-snug">${t.name}</h4>
                <p class="text-xs text-blue-600 font-semibold">${t.designation}</p>
                <p class="text-xs text-slate-500 font-mono">${t.id} • ${t.department}</p>
              </div>
            </div>
            <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
              isPresent ? 'badge-present' : (isLeave ? 'badge-leave' : 'badge-late')
            }">
              ${t.statusToday}
            </span>
          </div>

          <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <div>
              <span class="text-slate-400 block">Today's Check-in</span>
              <span class="font-bold font-mono text-slate-800">${t.checkInTime}</span>
            </div>
            <div>
              <span class="text-slate-400 block">Class In-charge</span>
              <span class="font-semibold text-slate-700">${t.assignedClass}</span>
            </div>
            <div>
              <span class="text-slate-400 block">Casual Leave</span>
              <span class="font-bold text-slate-800">${t.leaveBalance.casual} Days</span>
            </div>
          </div>

          <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <span class="text-xs text-slate-500 font-medium">Quick Status:</span>
            <div class="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1 gap-1">
              <button 
                onclick="AttendanceModule.setStaffStatus('${t.id}', 'Present')" 
                class="px-2.5 py-1 rounded text-xs font-medium transition-all ${isPresent ? 'bg-emerald-600 text-white font-bold shadow-xs' : 'text-slate-600 hover:bg-white'}">
                Present
              </button>
              <button 
                onclick="AttendanceModule.setStaffStatus('${t.id}', 'On Leave')" 
                class="px-2.5 py-1 rounded text-xs font-medium transition-all ${isLeave ? 'bg-indigo-600 text-white font-bold shadow-xs' : 'text-slate-600 hover:bg-white'}">
                Leave
              </button>
              <button 
                onclick="AttendanceModule.setStaffStatus('${t.id}', 'Late')" 
                class="px-2.5 py-1 rounded text-xs font-medium transition-all ${isLate ? 'bg-amber-500 text-white font-bold shadow-xs' : 'text-slate-600 hover:bg-white'}">
                Late
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  setStaffStatus(teacherId, newStatus) {
    window.jsStore.updateTeacherStatus(teacherId, newStatus);
    this.renderStaffAttendance();
    const teacher = window.jsStore.getTeacherById(teacherId);
    App.showToast(`Updated ${teacher ? teacher.name : 'Teacher'} status to ${newStatus}`, 'info');
  }
};
