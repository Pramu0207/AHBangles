/**
 * Jnana Sagara School - Score Card & Report Card Generator Module
 * Generates official CBSE-compliant Student Report Cards with Print/PDF export
 */

const ReportCardModule = {
  currentStudentId: 'JS-2026-1002', // Default: Ananya Rao (Topper)
  currentExam: 'Annual Examination',

  init() {
    this.bindEvents();
  },

  bindEvents() {
    const studentSelect = document.getElementById('report-student-select');
    const examSelect = document.getElementById('report-exam-select');

    if (studentSelect) {
      studentSelect.addEventListener('change', (e) => {
        this.currentStudentId = e.target.value;
        this.renderReportCard();
      });
    }

    if (examSelect) {
      examSelect.addEventListener('change', (e) => {
        this.currentExam = e.target.value;
        this.renderReportCard();
      });
    }
  },

  populateStudentDropdown() {
    const select = document.getElementById('report-student-select');
    if (!select) return;

    const students = window.jsStore.state.students;
    select.innerHTML = students.map(s => `
      <option value="${s.id}" ${s.id === this.currentStudentId ? 'selected' : ''}>
        ${s.class} • Roll #${s.rollNo}: ${s.name}
      </option>
    `).join('');
  },

  openReportCard(studentId, examName = 'Annual Examination') {
    this.currentStudentId = studentId;
    this.currentExam = examName;
    
    // Switch to portal and report tab
    App.switchView('portal');
    App.switchPortalTab('scorecard');

    this.populateStudentDropdown();
    this.renderReportCard();

    // Scroll to report container
    document.getElementById('scorecard-section')?.scrollIntoView({ behavior: 'smooth' });
  },

  calculateGradePoint(total) {
    if (total >= 91) return { grade: 'A1', point: 10.0, remark: 'Outstanding' };
    if (total >= 81) return { grade: 'A2', point: 9.0, remark: 'Excellent' };
    if (total >= 71) return { grade: 'B1', point: 8.0, remark: 'Very Good' };
    if (total >= 61) return { grade: 'B2', point: 7.0, remark: 'Good' };
    if (total >= 51) return { grade: 'C1', point: 6.0, remark: 'Above Average' };
    if (total >= 41) return { grade: 'C2', point: 5.0, remark: 'Average' };
    if (total >= 33) return { grade: 'D', point: 4.0, remark: 'Pass' };
    return { grade: 'E', point: 0.0, remark: 'Needs Improvement' };
  },

  renderReportCard() {
    const container = document.getElementById('report-card-render-target');
    if (!container) return;

    const student = window.jsStore.getStudentById(this.currentStudentId);
    if (!student) {
      container.innerHTML = `<div class="p-8 text-center text-slate-400">Please select a valid student.</div>`;
      return;
    }

    const school = window.jsStore.state.schoolInfo;
    const subjects = window.jsStore.state.subjects;
    const studentExamMarks = (student.marks && student.marks[this.currentExam]) || {};

    let totalMaxMarks = 0;
    let totalObtained = 0;
    let totalGradePoints = 0;
    let passedCount = 0;

    const rowsHtml = subjects.map((sub, idx) => {
      const marksData = studentExamMarks[sub.code] || { theory: 0, ia: 0 };
      const theory = Number(marksData.theory) || 0;
      const ia = Number(marksData.ia) || 0;
      const total = theory + ia;
      const subMax = sub.maxTheory + sub.maxIA;

      totalMaxMarks += subMax;
      totalObtained += total;

      const gradeInfo = this.calculateGradePoint(total);
      totalGradePoints += gradeInfo.point;

      if (total >= 33) passedCount++;

      return `
        <tr class="${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}">
          <td class="text-center font-mono font-semibold text-slate-700">${sub.code}</td>
          <td class="font-bold text-slate-900">${sub.name}</td>
          <td class="text-center font-medium">${theory} <span class="text-xs text-slate-400">/${sub.maxTheory}</span></td>
          <td class="text-center font-medium">${ia} <span class="text-xs text-slate-400">/${sub.maxIA}</span></td>
          <td class="text-center font-extrabold text-blue-900">${total} <span class="text-xs text-slate-400">/${subMax}</span></td>
          <td class="text-center">
            <span class="inline-block px-2 py-0.5 rounded text-xs font-bold ${
              gradeInfo.grade.startsWith('A') ? 'bg-emerald-100 text-emerald-800' :
              gradeInfo.grade.startsWith('B') ? 'bg-blue-100 text-blue-800' :
              gradeInfo.grade.startsWith('C') ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
            }">
              ${gradeInfo.grade}
            </span>
          </td>
          <td class="text-center font-mono font-bold text-slate-800">${gradeInfo.point.toFixed(1)}</td>
        </tr>
      `;
    }).join('');

    const percentage = totalMaxMarks > 0 ? ((totalObtained / totalMaxMarks) * 100).toFixed(1) : 0;
    const cgpa = (totalGradePoints / subjects.length).toFixed(2);
    const attPct = Math.round((student.attendance.presentDays / student.attendance.totalDays) * 100);

    const isPromoted = percentage >= 35 && passedCount >= subjects.length;

    container.innerHTML = `
      <div class="report-card-container print-area p-6 sm:p-10 relative bg-white">
        <!-- Background watermark -->
        <div class="report-watermark">JNANA SAGARA</div>

        <!-- School Official Header -->
        <div class="relative z-10 border-b-2 border-slate-900 pb-6 text-center">
          <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-900 to-indigo-950 flex items-center justify-center text-white shadow-md border-2 border-amber-400">
              <span class="font-crest font-black text-2xl text-amber-400">JS</span>
            </div>
            <div class="flex-1 text-center">
              <h2 class="font-crest text-xl sm:text-2xl md:text-3xl font-black text-slate-950 tracking-wide uppercase">
                ${school.name}
              </h2>
              <p class="text-xs sm:text-sm font-semibold text-blue-900 mt-1">
                ${school.affiliation}
              </p>
              <p class="text-xs text-slate-500 mt-0.5">
                ${school.address} • Ph: ${school.phone}
              </p>
              <div class="mt-2 inline-block px-4 py-1 rounded-full bg-slate-900 text-amber-400 font-crest text-xs font-bold tracking-widest uppercase">
                Official Student Progress Report • Academic Year ${school.academicYear}
              </div>
            </div>
            <div class="w-20 text-center hidden sm:block">
              <div class="w-16 h-20 border border-slate-300 rounded overflow-hidden p-0.5 bg-slate-50 shadow-inner">
                <img src="${student.avatar}" alt="${student.name}" class="w-full h-full object-cover" />
              </div>
              <span class="text-[10px] text-slate-400 font-mono block mt-1">STUDENT</span>
            </div>
          </div>
        </div>

        <!-- Student Identification Meta Box -->
        <div class="relative z-10 my-6 p-4 rounded-xl bg-slate-50 border border-slate-200">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-y-3 gap-x-4 text-xs">
            <div>
              <span class="text-slate-400 block font-medium">Student Name:</span>
              <span class="font-bold text-slate-900 text-sm">${student.name}</span>
            </div>
            <div>
              <span class="text-slate-400 block font-medium">Enrollment No:</span>
              <span class="font-mono font-bold text-slate-800">${student.id}</span>
            </div>
            <div>
              <span class="text-slate-400 block font-medium">Class & Section:</span>
              <span class="font-bold text-blue-900">${student.class} (Roll #${student.rollNo})</span>
            </div>
            <div>
              <span class="text-slate-400 block font-medium">Assigned House:</span>
              <span class="font-bold text-emerald-800">${student.house}</span>
            </div>
            <div>
              <span class="text-slate-400 block font-medium">Father's Name:</span>
              <span class="font-semibold text-slate-800">${student.fatherName}</span>
            </div>
            <div>
              <span class="text-slate-400 block font-medium">Mother's Name:</span>
              <span class="font-semibold text-slate-800">${student.motherName}</span>
            </div>
            <div>
              <span class="text-slate-400 block font-medium">Date of Birth:</span>
              <span class="font-semibold text-slate-800">${student.dob}</span>
            </div>
            <div>
              <span class="text-slate-400 block font-medium">Blood Group:</span>
              <span class="font-semibold text-red-700">${student.bloodGroup}</span>
            </div>
          </div>
        </div>

        <!-- Part 1: Scholastic Performance -->
        <div class="relative z-10 mb-6">
          <div class="flex items-center justify-between mb-2">
            <h4 class="font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
              <span class="w-2.5 h-2.5 bg-blue-900 rounded-sm"></span> Part 1: Scholastic Assessment (${this.currentExam})
            </h4>
            <span class="text-xs text-slate-500 font-mono">Grading Scale: 8-Point CBSE</span>
          </div>

          <div class="overflow-x-auto border border-slate-300 rounded-lg">
            <table class="w-full text-left table-marks">
              <thead>
                <tr>
                  <th class="w-16">Code</th>
                  <th>Subject</th>
                  <th class="w-24">Theory (80)</th>
                  <th class="w-24">IA / Prac (20)</th>
                  <th class="w-24">Total (100)</th>
                  <th class="w-20">Grade</th>
                  <th class="w-16">GP</th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Performance Summary Metric Cards -->
        <div class="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div class="p-3 rounded-lg border border-slate-200 bg-white text-center">
            <span class="text-xs text-slate-500 block font-medium">Total Marks</span>
            <span class="text-xl font-extrabold text-slate-900">${totalObtained} <span class="text-xs text-slate-400">/ ${totalMaxMarks}</span></span>
          </div>
          <div class="p-3 rounded-lg border border-slate-200 bg-white text-center">
            <span class="text-xs text-slate-500 block font-medium">Aggregate %</span>
            <span class="text-xl font-black text-blue-900">${percentage}%</span>
          </div>
          <div class="p-3 rounded-lg border border-slate-200 bg-white text-center">
            <span class="text-xs text-slate-500 block font-medium">Cumulative GPA</span>
            <span class="text-xl font-black text-emerald-700">${cgpa} / 10</span>
          </div>
          <div class="p-3 rounded-lg border border-slate-200 bg-white text-center">
            <span class="text-xs text-slate-500 block font-medium">Attendance Rate</span>
            <span class="text-xl font-black ${attPct >= 85 ? 'text-emerald-700' : 'text-amber-600'}">
              ${attPct}% <span class="text-xs font-normal text-slate-400">(${student.attendance.presentDays}/${student.attendance.totalDays} Days)</span>
            </span>
          </div>
        </div>

        <!-- Part 2: Co-Scholastic & Behavioral Assessment -->
        <div class="relative z-10 mb-6">
          <h4 class="font-bold text-slate-900 text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
            <span class="w-2.5 h-2.5 bg-amber-500 rounded-sm"></span> Part 2: Co-Scholastic Areas (3-Point Scale: A=Outstanding, B=Very Good, C=Fair)
          </h4>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div class="p-2.5 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between">
              <span class="font-medium text-slate-700">Work Education</span>
              <span class="w-6 h-6 rounded-full bg-blue-100 text-blue-900 font-bold flex items-center justify-center">${student.coScholastic.workEducation}</span>
            </div>
            <div class="p-2.5 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between">
              <span class="font-medium text-slate-700">Art & Visual Education</span>
              <span class="w-6 h-6 rounded-full bg-purple-100 text-purple-900 font-bold flex items-center justify-center">${student.coScholastic.artEducation}</span>
            </div>
            <div class="p-2.5 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between">
              <span class="font-medium text-slate-700">Health & Physical Ed</span>
              <span class="w-6 h-6 rounded-full bg-emerald-100 text-emerald-900 font-bold flex items-center justify-center">${student.coScholastic.healthPhysical}</span>
            </div>
            <div class="p-2.5 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between">
              <span class="font-medium text-slate-700">Discipline & Conduct</span>
              <span class="w-6 h-6 rounded-full bg-amber-100 text-amber-900 font-bold flex items-center justify-center">${student.coScholastic.discipline}</span>
            </div>
          </div>
        </div>

        <!-- Teacher Remarks & Result Banner -->
        <div class="relative z-10 mb-8 p-4 rounded-xl border border-slate-200 bg-slate-50">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span class="text-xs text-slate-500 block font-semibold uppercase">Class Teacher's Qualitative Remarks:</span>
              <p class="text-sm font-medium text-slate-800 italic mt-0.5">"${student.teacherRemarks}"</p>
            </div>
            <div class="px-4 py-2 rounded-xl text-center ${isPromoted ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'} shadow-sm shrink-0">
              <span class="text-[10px] uppercase font-bold tracking-widest block opacity-90">Final Result</span>
              <span class="text-sm font-extrabold tracking-wide">${isPromoted ? 'QUALIFIED & PROMOTED' : 'NEEDS RE-EVALUATION'}</span>
            </div>
          </div>
        </div>

        <!-- Official Signatures & Seal Section -->
        <div class="relative z-10 pt-6 border-t border-slate-300">
          <div class="grid grid-cols-3 gap-6 text-center text-xs">
            <div>
              <div class="h-12 flex items-end justify-center font-serif italic text-slate-700 text-sm">
                Mrs. Meenakshi S.
              </div>
              <div class="border-t border-slate-400 pt-1">
                <span class="font-bold text-slate-800 block">Class Teacher</span>
                <span class="text-[10px] text-slate-400">Class 10-A</span>
              </div>
            </div>

            <div>
              <div class="h-12 flex items-center justify-center">
                <div class="w-12 h-12 rounded-full border-2 border-dashed border-slate-400 flex items-center justify-center text-[9px] text-slate-400 font-bold uppercase rotate-[-12deg]">
                  SEAL
                </div>
              </div>
              <div class="border-t border-slate-400 pt-1">
                <span class="font-bold text-slate-800 block">Exam In-Charge</span>
                <span class="text-[10px] text-slate-400">Office of Registrar</span>
              </div>
            </div>

            <div>
              <div class="h-12 flex items-end justify-center font-serif italic text-blue-900 text-sm font-bold">
                Dr. Radhika Sundaram
              </div>
              <div class="border-t border-slate-400 pt-1">
                <span class="font-bold text-slate-800 block">Principal</span>
                <span class="text-[10px] text-slate-400">Jnana Sagara School</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  printScoreCard() {
    window.print();
  }
};
