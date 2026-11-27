/**
 * Jnana Sagara School - Master Application Bundle
 * Complete Standalone Client-Side Application
 * Includes Data Store, Attendance, Marks, Score Card Generator & UI Controllers
 */

/* =========================================================================
   1. DATA STORE & LOCAL STORAGE ENGINE
   ========================================================================= */
const JS_INITIAL_DATA = {
  schoolInfo: {
    name: "Jnana Sagara International School",
    shortName: "Jnana Sagara",
    motto: "Jnanam Paramam Balam • Nurturing Wisdom, Inspiring Excellence",
    affiliation: "Affiliated to CBSE, New Delhi (Affiliation No: 1930482 | School Code: 41290)",
    established: 1998,
    address: "Jnana Sagara Knowledge Park, Vidyanagar, Bengaluru, Karnataka - 560064",
    phone: "+91 80 2846 1199 / +91 98450 12345",
    email: "admissions@jnanasagara.edu.in",
    website: "www.jnanasagara.edu.in",
    principal: "Dr. Radhika Sundaram, M.Sc., M.Ed., Ph.D.",
    academicYear: "2026 - 2027",
    stats: {
      studentsCount: 2450,
      teachersCount: 140,
      classroomsCount: 85,
      boardPassRate: "100%",
      distinctionsRate: "92.4%",
      sportsTrophies: 185
    }
  },

  houseStandings: [
    { name: "Prithvi House", color: "#10b981", bg: "bg-emerald-500", text: "text-emerald-700", border: "border-emerald-300", points: 1450, rank: 1, emblem: "🌿" },
    { name: "Agni House", color: "#ef4444", bg: "bg-red-500", text: "text-red-700", border: "border-red-300", points: 1420, rank: 2, emblem: "🔥" },
    { name: "Vayu House", color: "#3b82f6", bg: "bg-blue-500", text: "text-blue-700", border: "border-blue-300", points: 1380, rank: 3, emblem: "💨" },
    { name: "Jal House", color: "#f59e0b", bg: "bg-amber-500", text: "text-amber-700", border: "border-amber-300", points: 1310, rank: 4, emblem: "🌊" }
  ],

  classes: [
    "Class 6-A", "Class 6-B",
    "Class 7-A", "Class 7-B",
    "Class 8-A", "Class 8-B",
    "Class 9-A", "Class 9-B",
    "Class 10-A", "Class 10-B",
    "Class 11-Science", "Class 11-Commerce",
    "Class 12-Science", "Class 12-Commerce"
  ],

  subjects: [
    { code: "ENG101", name: "English Language & Lit", maxTheory: 80, maxIA: 20 },
    { code: "MAT102", name: "Mathematics", maxTheory: 80, maxIA: 20 },
    { code: "SCI103", name: "Science (Phy/Chem/Bio)", maxTheory: 80, maxIA: 20 },
    { code: "SOC104", name: "Social Science", maxTheory: 80, maxIA: 20 },
    { code: "LAN105", name: "Second Language (Kan/Hin)", maxTheory: 80, maxIA: 20 },
    { code: "COM106", name: "Computer App & AI", maxTheory: 50, maxIA: 50 }
  ],

  students: [
    {
      id: "JS-2026-1001",
      rollNo: 1,
      name: "Aarav Sharma",
      class: "Class 10-A",
      gender: "Male",
      dob: "2011-04-12",
      bloodGroup: "O+",
      fatherName: "Rajesh Sharma",
      motherName: "Sunita Sharma",
      phone: "+91 98451 22334",
      email: "rajesh.sharma@example.com",
      address: "No 42, Lotus Boulevard, Sahakar Nagar, Bengaluru",
      house: "Agni House",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 188,
        absentDays: 7,
        lateDays: 3,
        statusToday: "Present"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 74, ia: 19 },
          "MAT102": { theory: 78, ia: 20 },
          "SCI103": { theory: 76, ia: 19 },
          "SOC104": { theory: 72, ia: 18 },
          "LAN105": { theory: 75, ia: 19 },
          "COM106": { theory: 48, ia: 49 }
        },
        "Mid-Term (SA-1)": {
          "ENG101": { theory: 72, ia: 18 },
          "MAT102": { theory: 75, ia: 19 },
          "SCI103": { theory: 74, ia: 18 },
          "SOC104": { theory: 70, ia: 18 },
          "LAN105": { theory: 71, ia: 17 },
          "COM106": { theory: 46, ia: 48 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "A",
        healthPhysical: "A",
        discipline: "A"
      },
      teacherRemarks: "Exemplary academic focus with commendable leadership in robotics club.",
      feesStatus: "Paid"
    },
    {
      id: "JS-2026-1002",
      rollNo: 2,
      name: "Ananya Rao",
      class: "Class 10-A",
      gender: "Female",
      dob: "2011-08-25",
      bloodGroup: "B+",
      fatherName: "K. S. Rao",
      motherName: "Vidya Rao",
      phone: "+91 97412 88765",
      email: "ksrao.eng@example.com",
      address: "Villa 12, Green Glen Layout, Bellandur, Bengaluru",
      house: "Prithvi House",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 194,
        absentDays: 3,
        lateDays: 1,
        statusToday: "Present"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 78, ia: 20 },
          "MAT102": { theory: 80, ia: 20 },
          "SCI103": { theory: 79, ia: 20 },
          "SOC104": { theory: 77, ia: 19 },
          "LAN105": { theory: 79, ia: 20 },
          "COM106": { theory: 50, ia: 50 }
        },
        "Mid-Term (SA-1)": {
          "ENG101": { theory: 76, ia: 19 },
          "MAT102": { theory: 79, ia: 20 },
          "SCI103": { theory: 78, ia: 19 },
          "SOC104": { theory: 75, ia: 19 },
          "LAN105": { theory: 76, ia: 19 },
          "COM106": { theory: 49, ia: 49 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "A",
        healthPhysical: "A",
        discipline: "A"
      },
      teacherRemarks: "Outstanding school topper! Shows remarkable analytical and oratory prowess.",
      feesStatus: "Paid"
    },
    {
      id: "JS-2026-1003",
      rollNo: 3,
      name: "Rohan Kulkarni",
      class: "Class 10-A",
      gender: "Male",
      dob: "2011-02-14",
      bloodGroup: "A+",
      fatherName: "Anand Kulkarni",
      motherName: "Meera Kulkarni",
      phone: "+91 99801 44552",
      email: "anand.kulkarni@example.com",
      address: "Flat 304, Prestige Misty Waters, Hebbal, Bengaluru",
      house: "Vayu House",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 172,
        absentDays: 18,
        lateDays: 8,
        statusToday: "Late"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 62, ia: 16 },
          "MAT102": { theory: 58, ia: 15 },
          "SCI103": { theory: 64, ia: 17 },
          "SOC104": { theory: 60, ia: 16 },
          "LAN105": { theory: 65, ia: 16 },
          "COM106": { theory: 42, ia: 44 }
        }
      },
      coScholastic: {
        workEducation: "B",
        artEducation: "A",
        healthPhysical: "A",
        discipline: "B"
      },
      teacherRemarks: "Energetic sports participant. Needs more consistency in Mathematics practice.",
      feesStatus: "Partial"
    },
    {
      id: "JS-2026-1004",
      rollNo: 4,
      name: "Priya Nair",
      class: "Class 10-A",
      gender: "Female",
      dob: "2011-06-19",
      bloodGroup: "AB+",
      fatherName: "Santhosh Nair",
      motherName: "Deepa Nair",
      phone: "+91 94481 33221",
      email: "santhosh.nair@example.com",
      address: "18/A, 5th Cross, Indiranagar, Bengaluru",
      house: "Jal House",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 185,
        absentDays: 10,
        lateDays: 3,
        statusToday: "Present"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 75, ia: 19 },
          "MAT102": { theory: 70, ia: 18 },
          "SCI103": { theory: 73, ia: 19 },
          "SOC104": { theory: 76, ia: 19 },
          "LAN105": { theory: 78, ia: 20 },
          "COM106": { theory: 45, ia: 47 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "A",
        healthPhysical: "B",
        discipline: "A"
      },
      teacherRemarks: "Very polite and creative. Strong grasp in languages and social studies.",
      feesStatus: "Paid"
    },
    {
      id: "JS-2026-1005",
      rollNo: 5,
      name: "Mohammed Zaid",
      class: "Class 10-A",
      gender: "Male",
      dob: "2011-11-03",
      bloodGroup: "O-",
      fatherName: "Tariq Zaid",
      motherName: "Shabana Zaid",
      phone: "+91 98860 77112",
      email: "tariq.zaid@example.com",
      address: "7th Block, Koramangala, Bengaluru",
      house: "Agni House",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 168,
        absentDays: 25,
        lateDays: 5,
        statusToday: "Absent"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 68, ia: 17 },
          "MAT102": { theory: 65, ia: 17 },
          "SCI103": { theory: 69, ia: 18 },
          "SOC104": { theory: 64, ia: 16 },
          "LAN105": { theory: 67, ia: 17 },
          "COM106": { theory: 44, ia: 46 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "B",
        healthPhysical: "A",
        discipline: "B"
      },
      teacherRemarks: "Capable student. Irregular attendance affects performance. PTM scheduled.",
      feesStatus: "Pending"
    },
    {
      id: "JS-2026-1006",
      rollNo: 6,
      name: "Sneha Patil",
      class: "Class 10-A",
      gender: "Female",
      dob: "2011-05-30",
      bloodGroup: "B+",
      fatherName: "Basavaraj Patil",
      motherName: "Gangambika Patil",
      phone: "+91 94800 66554",
      email: "b.patil@example.com",
      address: "Plot 88, Judicial Layout, Yelahanka, Bengaluru",
      house: "Prithvi House",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 191,
        absentDays: 5,
        lateDays: 2,
        statusToday: "Present"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 76, ia: 19 },
          "MAT102": { theory: 74, ia: 19 },
          "SCI103": { theory: 75, ia: 19 },
          "SOC104": { theory: 78, ia: 20 },
          "LAN105": { theory: 80, ia: 20 },
          "COM106": { theory: 47, ia: 48 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "A",
        healthPhysical: "A",
        discipline: "A"
      },
      teacherRemarks: "Diligent, soft-spoken, and shines brightly in classical music and Kannada literature.",
      feesStatus: "Paid"
    },
    {
      id: "JS-2026-0901",
      rollNo: 1,
      name: "Tanvi Hegde",
      class: "Class 9-A",
      gender: "Female",
      dob: "2012-07-14",
      bloodGroup: "O+",
      fatherName: "Manjunath Hegde",
      motherName: "Poornima Hegde",
      phone: "+91 97311 22889",
      email: "m.hegde@example.com",
      address: "Cross 4, Malleshwaram, Bengaluru",
      house: "Prithvi House",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 192,
        absentDays: 4,
        lateDays: 2,
        statusToday: "Present"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 77, ia: 20 },
          "MAT102": { theory: 76, ia: 19 },
          "SCI103": { theory: 78, ia: 20 },
          "SOC104": { theory: 74, ia: 19 },
          "LAN105": { theory: 77, ia: 19 },
          "COM106": { theory: 49, ia: 49 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "A",
        healthPhysical: "A",
        discipline: "A"
      },
      teacherRemarks: "National Taekwondo champion & academic star. Tremendous pride of the school.",
      feesStatus: "Paid"
    },
    {
      id: "JS-2026-0801",
      rollNo: 1,
      name: "Keerthana Gowda",
      class: "Class 8-A",
      gender: "Female",
      dob: "2013-03-21",
      bloodGroup: "B+",
      fatherName: "Naveen Gowda",
      motherName: "Sowmya Gowda",
      phone: "+91 99002 11345",
      email: "naveen.gowda@example.com",
      address: "Vijayanagar 2nd Stage, Bengaluru",
      house: "Jal House",
      avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
      attendance: {
        totalDays: 198,
        presentDays: 195,
        absentDays: 2,
        lateDays: 1,
        statusToday: "Present"
      },
      marks: {
        "Annual Examination": {
          "ENG101": { theory: 76, ia: 19 },
          "MAT102": { theory: 78, ia: 20 },
          "SCI103": { theory: 77, ia: 19 },
          "SOC104": { theory: 75, ia: 19 },
          "LAN105": { theory: 79, ia: 20 },
          "COM106": { theory: 47, ia: 49 }
        }
      },
      coScholastic: {
        workEducation: "A",
        artEducation: "A",
        healthPhysical: "A",
        discipline: "A"
      },
      teacherRemarks: "Very sincere, neat presentations and great conduct.",
      feesStatus: "Paid"
    }
  ],

  teachers: [
    {
      id: "TCH-101",
      name: "Mrs. Meenakshi Sundaresan",
      gender: "Female",
      designation: "Senior Mathematics Teacher & HOD",
      department: "Mathematics",
      qualification: "M.Sc. (Maths), B.Ed.",
      experience: "14 Years",
      phone: "+91 98450 11221",
      email: "meenakshi.s@jnanasagara.edu.in",
      assignedClass: "Class 10-A",
      checkInTime: "07:52 AM",
      statusToday: "Present",
      leaveBalance: { casual: 6, medical: 8, earned: 14 },
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "TCH-102",
      name: "Dr. K. V. Narayana",
      gender: "Male",
      designation: "Senior Science Teacher (Physics)",
      department: "Science",
      qualification: "M.Sc., Ph.D. (Physics)",
      experience: "18 Years",
      phone: "+91 98452 44331",
      email: "narayana.kv@jnanasagara.edu.in",
      assignedClass: "Class 10-B",
      checkInTime: "07:45 AM",
      statusToday: "Present",
      leaveBalance: { casual: 5, medical: 10, earned: 15 },
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "TCH-103",
      name: "Ms. Shalini Thomas",
      gender: "Female",
      designation: "English Language Specialist",
      department: "Languages",
      qualification: "M.A. (English Lit), B.Ed.",
      experience: "9 Years",
      phone: "+91 97410 55662",
      email: "shalini.t@jnanasagara.edu.in",
      assignedClass: "Class 9-A",
      checkInTime: "08:02 AM",
      statusToday: "Late",
      leaveBalance: { casual: 8, medical: 6, earned: 10 },
      avatar: "https://images.unsplash.com/photo-1580894732454-d1000632ecff?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "TCH-104",
      name: "Mr. Suresh Babu",
      gender: "Male",
      designation: "Social Science & Heritage Club Coordinator",
      department: "Social Studies",
      qualification: "M.A. (History), M.Ed.",
      experience: "12 Years",
      phone: "+91 94480 33991",
      email: "suresh.babu@jnanasagara.edu.in",
      assignedClass: "Class 9-B",
      checkInTime: "--",
      statusToday: "On Leave",
      leaveBalance: { casual: 4, medical: 5, earned: 12 },
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "TCH-105",
      name: "Mrs. Revathi Prasad",
      gender: "Female",
      designation: "Second Language Coordinator (Kannada/Hindi)",
      department: "Languages",
      qualification: "M.A., Vidwan, B.Ed.",
      experience: "16 Years",
      phone: "+91 99801 88772",
      email: "revathi.p@jnanasagara.edu.in",
      assignedClass: "Class 8-A",
      checkInTime: "07:50 AM",
      statusToday: "Present",
      leaveBalance: { casual: 7, medical: 9, earned: 16 },
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "TCH-106",
      name: "Mr. Vikram Joshi",
      gender: "Male",
      designation: "Lead Computer Science & AI Instructor",
      department: "Information Technology",
      qualification: "M.Tech (CSE)",
      experience: "8 Years",
      phone: "+91 98457 22001",
      email: "vikram.j@jnanasagara.edu.in",
      assignedClass: "Robotics Lab Lead",
      checkInTime: "07:55 AM",
      statusToday: "Present",
      leaveBalance: { casual: 9, medical: 8, earned: 11 },
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "TCH-107",
      name: "Coach Raghavendra Rao",
      gender: "Male",
      designation: "Director of Physical Education & Sports",
      department: "Physical Education",
      qualification: "M.P.Ed., NIS Coach",
      experience: "15 Years",
      phone: "+91 94801 77663",
      email: "sports@jnanasagara.edu.in",
      assignedClass: "Athletic Director",
      checkInTime: "07:30 AM",
      statusToday: "Present",
      leaveBalance: { casual: 8, medical: 10, earned: 12 },
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
    }
  ],

  circulars: [
    {
      id: "CIR-2026-104",
      date: "November 02, 2026",
      title: "Admissions Open for Academic Year 2026-27 (Pre-KG to Grade XI)",
      target: "Prospective Parents",
      category: "Admissions",
      urgent: true,
      summary: "Online registrations for admissions to Pre-KG, Kindergarten, Primary, and Class XI (Science & Commerce) are officially open."
    },
    {
      id: "CIR-2026-103",
      date: "October 28, 2026",
      title: "Schedule for Periodic Assessment - II & Term Exams",
      target: "Classes VI to XII",
      category: "Academics",
      urgent: false,
      summary: "Detailed date-sheet, syllabus coverage, and reporting timings for Periodic Assessment - II commencing December 05, 2026."
    },
    {
      id: "CIR-2026-102",
      date: "October 18, 2026",
      title: "Annual Sports Day 'Khelotsav' Trials & House Auditions",
      target: "All Students",
      category: "Sports",
      urgent: false,
      summary: "Track selection trials for Agni, Vayu, Prithvi, and Jal houses will be held every evening between 3:45 PM and 5:15 PM."
    },
    {
      id: "CIR-2026-101",
      date: "October 10, 2026",
      title: "Parent-Teacher Meeting (PTM) & Mid-Term Progress Discussion",
      target: "Parents of Grade VI to X",
      category: "Administration",
      urgent: true,
      summary: "One-on-one progress review session with class teachers and subject faculty on Saturday, 10:00 AM to 1:30 PM."
    }
  ],

  timetable: {
    "Class 10-A": [
      { period: "Period 1 (08:30 - 09:15)", mon: "Mathematics", tue: "Physics", wed: "English", thu: "Chemistry", fri: "Mathematics", sat: "Social Science" },
      { period: "Period 2 (09:15 - 10:00)", mon: "Science (Biology)", tue: "Mathematics", wed: "Social Science", thu: "Mathematics", fri: "English", sat: "Physics" },
      { period: "Period 3 (10:15 - 11:00)", mon: "English Lit", tue: "Second Lang", wed: "Mathematics", thu: "Biology", fri: "Social Science", sat: "Computer AI" },
      { period: "Period 4 (11:00 - 11:45)", mon: "Social Science", tue: "English", wed: "Science Lab", thu: "Second Lang", fri: "Second Lang", sat: "Robotics Club" },
      { period: "Period 5 (12:30 - 01:15)", mon: "Computer AI", tue: "Science Lab", wed: "Physics", thu: "English", fri: "Physics Lab", sat: "Physical Ed / Sports" },
      { period: "Period 6 (01:15 - 02:00)", mon: "Second Lang", tue: "Social Science", wed: "Chemistry", thu: "Computer AI", fri: "Chemistry Lab", sat: "Arts & Music" },
      { period: "Period 7 (02:10 - 02:55)", mon: "Sports / PE", tue: "Robotics", wed: "Library", thu: "Sports / PE", fri: "Mathematics", sat: "Remedial / Mentoring" },
      { period: "Period 8 (02:55 - 03:30)", mon: "Club Activity", tue: "Doubt Clearance", wed: "Quiz Club", thu: "Art & Craft", fri: "Value Education", sat: "House Assembly" }
    ]
  }
};

class SchoolStore {
  constructor() {
    this.STORAGE_KEY = 'JS_SCHOOL_PORTAL_STATE_V1';
    this.init();
  }

  init() {
    const existing = localStorage.getItem(this.STORAGE_KEY);
    if (!existing) {
      this.state = JSON.parse(JSON.stringify(JS_INITIAL_DATA));
      this.save();
    } else {
      try {
        this.state = JSON.parse(existing);
      } catch (e) {
        this.state = JSON.parse(JSON.stringify(JS_INITIAL_DATA));
        this.save();
      }
    }
  }

  save() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.warn("Storage write error", e);
    }
  }

  reset() {
    this.state = JSON.parse(JSON.stringify(JS_INITIAL_DATA));
    this.save();
    return this.state;
  }

  getStudents(className = null) {
    if (!className || className === 'ALL') return this.state.students;
    return this.state.students.filter(s => s.class === className);
  }

  getStudentById(id) {
    return this.state.students.find(s => s.id === id);
  }

  updateStudentAttendance(studentId, newStatus) {
    const student = this.getStudentById(studentId);
    if (student) {
      student.attendance.statusToday = newStatus;
      this.save();
      return true;
    }
    return false;
  }

  markAllStudentsAttendance(className, status) {
    const targetStudents = this.getStudents(className);
    targetStudents.forEach(s => {
      s.attendance.statusToday = status;
    });
    this.save();
  }

  getTeachers(dept = null) {
    if (!dept || dept === 'ALL') return this.state.teachers;
    return this.state.teachers.filter(t => t.department === dept);
  }

  getTeacherById(id) {
    return this.state.teachers.find(t => t.id === id);
  }

  updateTeacherStatus(teacherId, newStatus) {
    const teacher = this.getTeacherById(teacherId);
    if (teacher) {
      teacher.statusToday = newStatus;
      if (newStatus === 'Present' && teacher.checkInTime === '--') {
        const now = new Date();
        teacher.checkInTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      } else if (newStatus !== 'Present') {
        teacher.checkInTime = '--';
      }
      this.save();
      return true;
    }
    return false;
  }

  updateStudentMarks(studentId, examName, subjectCode, theoryMarks, iaMarks) {
    const student = this.getStudentById(studentId);
    if (student) {
      if (!student.marks[examName]) {
        student.marks[examName] = {};
      }
      student.marks[examName][subjectCode] = {
        theory: Number(theoryMarks),
        ia: Number(iaMarks)
      };
      this.save();
      return true;
    }
    return false;
  }

  addAdmissionApplication(appData) {
    if (!this.state.admissionApplications) {
      this.state.admissionApplications = [];
    }
    const refId = 'JS-ADM-' + Math.floor(100000 + Math.random() * 900000);
    const newRecord = {
      refId,
      submittedAt: new Date().toISOString(),
      ...appData
    };
    this.state.admissionApplications.unshift(newRecord);
    this.save();
    return newRecord;
  }
}

window.jsStore = new SchoolStore();

/* =========================================================================
   2. ATTENDANCE MODULE
   ========================================================================= */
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
    const classSelect = document.getElementById('attendance-class-select');
    if (classSelect) {
      classSelect.addEventListener('change', (e) => {
        this.currentStudentClass = e.target.value;
        this.renderStudentAttendance();
      });
    }

    const filterBtns = document.querySelectorAll('.att-filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('bg-blue-600', 'text-white', 'font-bold');
          b.classList.add('text-slate-600');
        });
        btn.classList.remove('text-slate-600');
        btn.classList.add('bg-blue-600', 'text-white', 'font-bold');
        this.currentStudentFilter = btn.getAttribute('data-status');
        this.renderStudentAttendance();
      });
    });

    const searchInput = document.getElementById('attendance-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.currentSearchQuery = e.target.value.toLowerCase().trim();
        this.renderStudentAttendance();
      });
    }

    const markAllBtn = document.getElementById('btn-mark-all-present');
    if (markAllBtn) {
      markAllBtn.addEventListener('click', () => {
        window.jsStore.markAllStudentsAttendance(this.currentStudentClass, 'Present');
        App.showToast(`All students in ${this.currentStudentClass} marked Present!`, 'success');
        this.renderStudentAttendance();
      });
    }

    const notifyBtn = document.getElementById('btn-notify-absentees');
    if (notifyBtn) {
      notifyBtn.addEventListener('click', () => {
        this.openAbsenteeNotifyModal();
      });
    }

    const exportBtn = document.getElementById('btn-export-attendance-csv');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        this.exportAttendanceCSV();
      });
    }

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

    if (this.currentStudentFilter !== 'ALL') {
      students = students.filter(s => s.attendance.statusToday === this.currentStudentFilter);
    }

    if (this.currentSearchQuery) {
      students = students.filter(s => 
        s.name.toLowerCase().includes(this.currentSearchQuery) ||
        s.id.toLowerCase().includes(this.currentSearchQuery) ||
        String(s.rollNo).includes(this.currentSearchQuery)
      );
    }

    const allInClass = window.jsStore.getStudents(this.currentStudentClass);
    const totalCount = allInClass.length;
    const presentCount = allInClass.filter(s => s.attendance.statusToday === 'Present').length;
    const absentCount = allInClass.filter(s => s.attendance.statusToday === 'Absent').length;
    const rate = totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0;

    const elTotal = document.getElementById('stat-att-total');
    const elPresent = document.getElementById('stat-att-present');
    const elAbsent = document.getElementById('stat-att-absent');
    const elRate = document.getElementById('stat-att-rate');

    if (elTotal) elTotal.textContent = totalCount;
    if (elPresent) elPresent.textContent = presentCount;
    if (elAbsent) elAbsent.textContent = absentCount;
    if (elRate) elRate.textContent = `${rate}%`;

    if (students.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="7" class="py-10 text-center text-slate-400">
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

    if (!modal || !container) return;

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
    App.showToast(`SMS alerts successfully broadcasted to ${absentees.length} parents!`, 'success');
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
    link.href = URL.createObjectURL(blob);
    link.download = `Jnana_Sagara_Attendance_${this.currentStudentClass.replace(/\s+/g, '_')}.csv`;
    link.click();
    App.showToast("Attendance CSV downloaded successfully!", "success");
  },

  renderStaffAttendance() {
    const staffGrid = document.getElementById('staff-attendance-grid');
    if (!staffGrid) return;

    let teachers = window.jsStore.getTeachers(this.currentStaffDept);
    const totalStaff = window.jsStore.getTeachers().length;
    const presentStaff = window.jsStore.getTeachers().filter(t => t.statusToday === 'Present').length;
    const onLeaveStaff = window.jsStore.getTeachers().filter(t => t.statusToday === 'On Leave').length;

    const elStaffTotal = document.getElementById('stat-staff-total');
    const elStaffPresent = document.getElementById('stat-staff-present');
    const elStaffLeave = document.getElementById('stat-staff-leave');

    if (elStaffTotal) elStaffTotal.textContent = totalStaff;
    if (elStaffPresent) elStaffPresent.textContent = presentStaff;
    if (elStaffLeave) elStaffLeave.textContent = onLeaveStaff;

    const absentTeachers = window.jsStore.getTeachers().filter(t => t.statusToday === 'On Leave');
    const subNotice = document.getElementById('substitute-alert-container');
    if (subNotice) {
      if (absentTeachers.length > 0) {
        subNotice.innerHTML = `
          <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
            <span class="text-xl">⚠️</span>
            <div class="text-sm">
              <span class="font-bold text-amber-900 block">Substitute Allocation Alert:</span>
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
              <span class="text-slate-400 block">Check-in</span>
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

/* =========================================================================
   3. INTERNAL MARKS MODULE
   ========================================================================= */
const MarksModule = {
  currentClass: 'Class 10-A',
  currentExam: 'Annual Examination',
  currentSubject: 'MAT102',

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

/* =========================================================================
   4. SCORE CARD & REPORT CARD GENERATOR
   ========================================================================= */
const ReportCardModule = {
  currentStudentId: 'JS-2026-1002',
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
    
    App.switchView('portal');
    App.switchPortalTab('scorecard');

    this.populateStudentDropdown();
    this.renderReportCard();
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

        <!-- Student Meta -->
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

        <!-- Part 1: Scholastic -->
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

        <!-- Performance Summary -->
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

        <!-- Part 2: Co-Scholastic -->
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

        <!-- Remarks -->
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

        <!-- Signatures -->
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

/* =========================================================================
   5. MASTER APP CONTROLLER
   ========================================================================= */
const App = {
  currentView: 'public',
  currentPortalTab: 'attendance',

  init() {
    this.bindGlobalEvents();
    this.bindAdmissionsForm();
    this.bindGalleryFilters();
    this.renderPublicDynamicData();
    this.renderTimetable();
    this.renderFeeOverview();

    AttendanceModule.init();
    MarksModule.init();
    ReportCardModule.init();
    ReportCardModule.populateStudentDropdown();
    ReportCardModule.renderReportCard();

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

    const portalTabs = document.querySelectorAll('.portal-tab-btn');
    portalTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-tab');
        this.switchPortalTab(target);
      });
    });

    const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu-dropdown');
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
    }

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

    document.querySelectorAll('.portal-tab-btn').forEach(btn => {
      if (btn.getAttribute('data-tab') === tabName) {
        btn.classList.add('tab-active');
        btn.classList.remove('text-slate-500');
      } else {
        btn.classList.remove('tab-active');
        btn.classList.add('text-slate-500');
      }
    });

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
          b.classList.add('bg-slate-800', 'text-slate-300');
        });
        btn.classList.remove('bg-slate-800', 'text-slate-300');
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
      `Amount: ₹ 1,28,000/- (Composite Fee 2026-27)\n` +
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

window.addEventListener('DOMContentLoaded', () => {
  App.init();
});
