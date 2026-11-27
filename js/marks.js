/**
 * Jnana Sagara School - Internal Marks & Grading Module
 * Handles entry of Theory & Internal Assessment marks with CBSE grading logic
 */

const MarksModule = {
  currentClass: 'Class 10-A',
  currentExam: 'Annual Examination',
  currentSubject: 'MAT102', // Default: Mathematics

  init() {
    this.bindEvents();
    this.renderMarksEntryTable();
  },

  bindEvents() {
    const classSelect = document.getElementById('marks-class-select');
    const examSelect = document.getElementById('marks-exam-select');
    const subjectSelect = document.getElementById('marks-subject-select');
    const saveBtn = document.getElementById('btn-save-all-marks');

    if (classSelect) {
      classSelect.addEventListener('change', (e) => {
        this.currentClass = e.target.value;
        this.renderMarksEntryTable();
      });
    }

    if (examSelect) {
      examSelect.addEventListener('change', (e) => {
        this.currentExam = e.target.value;
        this.renderMarksEntryTable();
      });
    }

    if (subjectSelect) {
      subjectSelect.addEventListener('change', (e) => {
        this.currentSubject = e.target.value;
        this.renderMarksEntryTable();
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        this.saveAllMarks();
      });
    }
  },

  getSubjectMeta(code) {
    return window.jsStore.state.subjects.find(s => s.code === code) || {
      name: "Subject",
      maxTheory: 80,
      maxIA: 20
    };
  },

  calculateGrade(totalScore) {
    if (totalScore >= 91) return { grade: 'A1', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
    if (totalScore >= 81) return { grade: 'A2', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    if (totalScore >= 71) return { grade: 'B1', color: 'bg-blue-100 text-blue-800 border-blue-300' };
    if (totalScore >= 61) return { grade: 'B2', color: 'bg-blue-50 text-blue-700 border-blue-200' };
    if (totalScore >= 51) return { grade: 'C1', color: 'bg-yellow-100 text-yellow-800 border-yellow-300' };
    if (totalScore >= 41) return { grade: 'C2', color: 'bg-amber-100 text-amber-800 border-amber-300' };
    if (totalScore >= 33) return { grade: 'D', color: 'bg-orange-100 text-orange-800 border-orange-300' };
    return { grade: 'E', color: 'bg-red-100 text-red-800 border-red-300' };
  },

  renderMarksEntryTable() {
    const tableBody = document.getElementById('marks-entry-tbody');
    const headerInfo = document.getElementById('marks-subject-header-info');
    if (!tableBody) return;

    const sub = this.getSubjectMeta(this.currentSubject);
    if (headerInfo) {
      headerInfo.innerHTML = `
        <span class="font-bold text-slate-800">${sub.name}</span>
        <span class="text-xs text-slate-500 font-normal ml-2">(Theory Max: ${sub.maxTheory} | Internal Assessment Max: ${sub.maxIA} | Total: ${sub.maxTheory + sub.maxIA})</span>
      `;
    }

    const students = window.jsStore.getStudents(this.currentClass);

    if (students.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="7" class="py-8 text-center text-slate-400">
            No students found in ${this.currentClass}.
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = students.map(s => {
      const studentExam = s.marks[this.currentExam] || {};
      const subjectMarks = studentExam[this.currentSubject] || { theory: '', ia: '' };
      const theory = subjectMarks.theory !== '' ? Number(subjectMarks.theory) : 0;
      const ia = subjectMarks.ia !== '' ? Number(subjectMarks.ia) : 0;
      const total = theory + ia;
      const gradeInfo = this.calculateGrade(total);

      return `
        <tr class="border-b border-slate-100 hover:bg-slate-50/70 transition-colors" data-student-id="${s.id}">
          <td class="py-3 px-4 font-semibold text-slate-800 text-center w-12">#${s.rollNo}</td>
          <td class="py-3 px-4">
            <div class="flex items-center gap-3">
              <img src="${s.avatar}" alt="${s.name}" class="w-8 h-8 rounded-full object-cover" />
              <div>
                <span class="font-bold text-slate-900 block text-sm">${s.name}</span>
                <span class="text-xs text-slate-500 font-mono">${s.id}</span>
              </div>
            </div>
          </td>
          <td class="py-3 px-4 text-center">
            <input 
              type="number" 
              min="0" 
              max="${sub.maxTheory}" 
              value="${subjectMarks.theory !== '' ? subjectMarks.theory : ''}"
              placeholder="0-${sub.maxTheory}"
              class="theory-input w-24 px-3 py-1.5 text-center font-bold text-slate-800 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              oninput="MarksModule.onMarksInputChange('${s.id}')"
            />
          </td>
          <td class="py-3 px-4 text-center">
            <input 
              type="number" 
              min="0" 
              max="${sub.maxIA}" 
              value="${subjectMarks.ia !== '' ? subjectMarks.ia : ''}"
              placeholder="0-${sub.maxIA}"
              class="ia-input w-24 px-3 py-1.5 text-center font-bold text-slate-800 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              oninput="MarksModule.onMarksInputChange('${s.id}')"
            />
          </td>
          <td class="py-3 px-4 text-center font-extrabold text-slate-900 text-base total-display">
            ${subjectMarks.theory !== '' ? total : '--'}
          </td>
          <td class="py-3 px-4 text-center">
            <span class="grade-badge inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${gradeInfo.color}">
              ${subjectMarks.theory !== '' ? gradeInfo.grade : '--'}
            </span>
          </td>
          <td class="py-3 px-4 text-center">
            <button 
              onclick="ReportCardModule.openReportCard('${s.id}', '${this.currentExam}')" 
              class="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline">
              View Score Card →
            </button>
          </td>
        </tr>
      `;
    }).join('');
  },

  onMarksInputChange(studentId) {
    const row = document.querySelector(`tr[data-student-id="${studentId}"]`);
    if (!row) return;

    const theoryInput = row.querySelector('.theory-input');
    const iaInput = row.querySelector('.ia-input');
    const totalDisplay = row.querySelector('.total-display');
    const gradeBadge = row.querySelector('.grade-badge');

    const sub = this.getSubjectMeta(this.currentSubject);

    let theoryVal = parseFloat(theoryInput.value);
    let iaVal = parseFloat(iaInput.value);

    // Validate boundaries
    if (theoryVal > sub.maxTheory) {
      theoryInput.value = sub.maxTheory;
      theoryVal = sub.maxTheory;
    }
    if (iaVal > sub.maxIA) {
      iaInput.value = sub.maxIA;
      iaVal = sub.maxIA;
    }

    if (isNaN(theoryVal) && isNaN(iaVal)) {
      totalDisplay.textContent = '--';
      gradeBadge.textContent = '--';
      gradeBadge.className = 'grade-badge inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border bg-slate-100 text-slate-600 border-slate-200';
      return;
    }

    const t = isNaN(theoryVal) ? 0 : theoryVal;
    const i = isNaN(iaVal) ? 0 : iaVal;
    const total = t + i;

    totalDisplay.textContent = total;
    const gradeInfo = this.calculateGrade(total);
    gradeBadge.textContent = gradeInfo.grade;
    gradeBadge.className = `grade-badge inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${gradeInfo.color}`;
  },

  saveAllMarks() {
    const rows = document.querySelectorAll('#marks-entry-tbody tr[data-student-id]');
    let count = 0;

    rows.forEach(row => {
      const studentId = row.getAttribute('data-student-id');
      const theoryInput = row.querySelector('.theory-input');
      const iaInput = row.querySelector('.ia-input');

      const theoryVal = theoryInput.value !== '' ? Number(theoryInput.value) : 0;
      const iaVal = iaInput.value !== '' ? Number(iaInput.value) : 0;

      window.jsStore.updateStudentMarks(studentId, this.currentExam, this.currentSubject, theoryVal, iaVal);
      count++;
    });

    const sub = this.getSubjectMeta(this.currentSubject);
    App.showToast(`Successfully saved ${sub.name} marks for ${count} students in ${this.currentClass}!`, 'success');
  }
};
